"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auth } from "@/lib/auth";

import { isAdminRole } from "./auth";
import { archiveCollection, restoreCollection, saveCollection } from "./collections-service";
import { collectionInputSchema } from "./collections-schema";
import type { AdminCollectionFormPayload } from "./collection-types";

const saveEnvelopeSchema = z.object({
  id: z.string().max(64).optional(),
  values: collectionInputSchema,
});

const idEnvelopeSchema = z.object({
  id: z.string().min(1).max(64),
});

export type SaveCollectionActionResult =
  { ok: true; collectionId: string; slug: string } | { ok: false; error: string };

export type CollectionActionResult = { ok: true } | { ok: false; error: string };

async function isAuthorized(): Promise<boolean> {
  const session = await auth();
  return Boolean(session?.user && isAdminRole(session.user.role));
}

function revalidateCollections(collectionId?: string) {
  revalidatePath("/", "layout");
  revalidatePath("/collections");
  revalidatePath("/admin/collections");
  if (collectionId) revalidatePath(`/admin/collections/${collectionId}`);
  revalidatePath("/sitemap.xml");
}

export async function saveCollectionAction(input: {
  id?: string;
  values: AdminCollectionFormPayload;
}): Promise<SaveCollectionActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = saveEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await saveCollection({
    id: parsed.data.id,
    input: parsed.data.values,
  });

  if (result.ok) revalidateCollections(result.collectionId);

  return result;
}

export async function archiveCollectionAction(input: {
  id: string;
}): Promise<CollectionActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = idEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await archiveCollection(parsed.data.id);
  if (result.ok) revalidateCollections(parsed.data.id);

  return result;
}

export async function restoreCollectionAction(input: {
  id: string;
}): Promise<CollectionActionResult> {
  if (!(await isAuthorized())) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = idEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await restoreCollection(parsed.data.id);
  if (result.ok) revalidateCollections(parsed.data.id);

  return result;
}
