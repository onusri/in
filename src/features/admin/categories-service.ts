import { getDb } from "@/lib/db";

import type { CategoryFormInput } from "./categories-schema";
import { parseCategorySortOrder } from "./lib/category-input";
import { slugifyProduct } from "./lib/product-input";

export type SaveCategoryResult =
  { ok: true; categoryId: string; slug: string } | { ok: false; error: string };

export type CategoryStatusResult = { ok: true } | { ok: false; error: string };

export async function saveCategory({
  id,
  input,
}: {
  id?: string;
  input: CategoryFormInput;
}): Promise<SaveCategoryResult> {
  const db = getDb();
  const slug = slugifyProduct(input.slug || input.name);
  if (!slug) return { ok: false, error: "SLUG_REQUIRED" };

  const sortOrder = parseCategorySortOrder(input.sortOrder);
  if (sortOrder === null) return { ok: false, error: "INVALID_SORT_ORDER" };

  if (id) {
    const existing = await db.category.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) return { ok: false, error: "CATEGORY_NOT_FOUND" };
  }

  const slugConflict = await db.category.findFirst({
    where: { slug, ...(id ? { id: { not: id } } : {}) },
    select: { id: true },
  });
  if (slugConflict) return { ok: false, error: "SLUG_TAKEN" };

  const data = {
    name: input.name.trim(),
    slug,
    description: input.description.trim() || null,
    seoTitle: input.seoTitle.trim() || null,
    seoDescription: input.seoDescription.trim() || null,
    sortOrder,
    isActive: input.isActive,
  };

  try {
    const category = id
      ? await db.category.update({ where: { id }, data })
      : await db.category.create({ data });

    return { ok: true, categoryId: category.id, slug: category.slug };
  } catch (error) {
    const prismaError = error as { code?: string };
    if (prismaError.code === "P2002") return { ok: false, error: "SLUG_TAKEN" };
    return { ok: false, error: "SAVE_FAILED" };
  }
}

export async function archiveCategory(id: string): Promise<CategoryStatusResult> {
  const db = getDb();
  const existing = await db.category.findUnique({
    where: { id },
    select: { id: true, deletedAt: true },
  });
  if (!existing) return { ok: false, error: "CATEGORY_NOT_FOUND" };
  if (existing.deletedAt) return { ok: true };

  const productCount = await db.product.count({ where: { categoryId: id } });
  if (productCount > 0) return { ok: false, error: "CATEGORY_HAS_PRODUCTS" };

  await db.category.update({
    where: { id },
    data: { deletedAt: new Date(), isActive: false },
  });

  return { ok: true };
}

export async function restoreCategory(id: string): Promise<CategoryStatusResult> {
  const existing = await getDb().category.findUnique({
    where: { id },
    select: { id: true, deletedAt: true },
  });
  if (!existing) return { ok: false, error: "CATEGORY_NOT_FOUND" };
  if (!existing.deletedAt) return { ok: true };

  await getDb().category.update({
    where: { id },
    data: { deletedAt: null, isActive: false },
  });

  return { ok: true };
}
