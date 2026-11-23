import { getDb } from "@/lib/db";

import { hasDuplicateColumns, toRowRecords } from "./lib/size-guide-input";
import type { SizeGuideFormInput } from "./size-guides-schema";

export type SaveSizeGuideResult = { ok: true; sizeGuideId: string } | { ok: false; error: string };

export type SizeGuideStatusResult = { ok: true } | { ok: false; error: string };

export async function saveSizeGuide({
  id,
  input,
}: {
  id?: string;
  input: SizeGuideFormInput;
}): Promise<SaveSizeGuideResult> {
  const db = getDb();

  const category = await db.category.findFirst({
    where: { id: input.categoryId, deletedAt: null },
    select: { id: true },
  });
  if (!category) return { ok: false, error: "CATEGORY_NOT_FOUND" };

  if (id) {
    const existing = await db.sizeGuide.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) return { ok: false, error: "SIZE_GUIDE_NOT_FOUND" };
  }

  const existingForCategory = await db.sizeGuide.findFirst({
    where: { categoryId: input.categoryId, ...(id ? { id: { not: id } } : {}) },
    select: { id: true },
  });
  if (existingForCategory) return { ok: false, error: "CATEGORY_GUIDE_EXISTS" };

  const columns = input.columns.map((column) => column.trim());
  if (hasDuplicateColumns(columns)) return { ok: false, error: "DUPLICATE_COLUMN" };

  const rows = input.rows.map((row) => row.map((value) => value.trim()));
  if (rows.some((row) => row.length !== columns.length)) {
    return { ok: false, error: "INVALID_ROW" };
  }
  if (rows.some((row) => row.every((value) => !value))) {
    return { ok: false, error: "EMPTY_ROW" };
  }

  const data = {
    name: input.name.trim(),
    categoryId: input.categoryId,
    unit: input.unit.trim() || "IN",
    notes: input.notes.trim() || null,
    rows: toRowRecords(columns, rows),
  };

  try {
    const guide = id
      ? await db.sizeGuide.update({ where: { id }, data })
      : await db.sizeGuide.create({ data });

    return { ok: true, sizeGuideId: guide.id };
  } catch {
    return { ok: false, error: "SAVE_FAILED" };
  }
}

export async function deleteSizeGuide(id: string): Promise<SizeGuideStatusResult> {
  const existing = await getDb().sizeGuide.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!existing) return { ok: false, error: "SIZE_GUIDE_NOT_FOUND" };

  await getDb().sizeGuide.delete({ where: { id } });
  return { ok: true };
}
