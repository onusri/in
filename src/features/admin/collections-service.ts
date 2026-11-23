import { getDb } from "@/lib/db";

import type { CollectionFormInput } from "./collections-schema";
import { parseCollectionDate } from "./lib/collection-input";
import { isValidImageUrl, slugifyProduct } from "./lib/product-input";

export type SaveCollectionResult =
  { ok: true; collectionId: string; slug: string } | { ok: false; error: string };

export type CollectionStatusResult = { ok: true } | { ok: false; error: string };

export async function saveCollection({
  id,
  input,
}: {
  id?: string;
  input: CollectionFormInput;
}): Promise<SaveCollectionResult> {
  const db = getDb();
  const slug = slugifyProduct(input.slug || input.name);
  if (!slug) return { ok: false, error: "SLUG_REQUIRED" };

  const startsAt = parseCollectionDate(input.startsAt, "start");
  if (!startsAt.ok) return { ok: false, error: "INVALID_DATE" };

  const endsAt = parseCollectionDate(input.endsAt, "end");
  if (!endsAt.ok) return { ok: false, error: "INVALID_DATE" };

  if (startsAt.date && endsAt.date && endsAt.date.getTime() < startsAt.date.getTime()) {
    return { ok: false, error: "INVALID_DATE_RANGE" };
  }

  const heroImage = input.heroImage.trim();
  if (heroImage && !isValidImageUrl(heroImage)) {
    return { ok: false, error: "INVALID_IMAGE_URL" };
  }

  if (id) {
    const existing = await db.collection.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) return { ok: false, error: "COLLECTION_NOT_FOUND" };
  }

  const slugConflict = await db.collection.findFirst({
    where: { slug, ...(id ? { id: { not: id } } : {}) },
    select: { id: true },
  });
  if (slugConflict) return { ok: false, error: "SLUG_TAKEN" };

  const data = {
    name: input.name.trim(),
    slug,
    description: input.description.trim() || null,
    heroImage: heroImage || null,
    isActive: input.isActive,
    startsAt: startsAt.date,
    endsAt: endsAt.date,
  };

  try {
    const collection = id
      ? await db.collection.update({ where: { id }, data })
      : await db.collection.create({ data });

    return { ok: true, collectionId: collection.id, slug: collection.slug };
  } catch (error) {
    const prismaError = error as { code?: string };
    if (prismaError.code === "P2002") return { ok: false, error: "SLUG_TAKEN" };
    return { ok: false, error: "SAVE_FAILED" };
  }
}

export async function archiveCollection(id: string): Promise<CollectionStatusResult> {
  const db = getDb();
  const existing = await db.collection.findUnique({
    where: { id },
    select: { id: true, deletedAt: true },
  });
  if (!existing) return { ok: false, error: "COLLECTION_NOT_FOUND" };
  if (existing.deletedAt) return { ok: true };

  await db.collection.update({
    where: { id },
    data: { deletedAt: new Date(), isActive: false },
  });

  return { ok: true };
}

export async function restoreCollection(id: string): Promise<CollectionStatusResult> {
  const existing = await getDb().collection.findUnique({
    where: { id },
    select: { id: true, deletedAt: true },
  });
  if (!existing) return { ok: false, error: "COLLECTION_NOT_FOUND" };
  if (!existing.deletedAt) return { ok: true };

  await getDb().collection.update({
    where: { id },
    data: { deletedAt: null, isActive: false },
  });

  return { ok: true };
}
