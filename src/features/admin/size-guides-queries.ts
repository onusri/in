import type { Prisma } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

import { toEditorGrid } from "./lib/size-guide-input";
import type { AdminCategoryOption } from "./product-types";
import type { AdminSizeGuideEditorData, AdminSizeGuideListRow } from "./size-guide-types";

export async function getSizeGuideCategoryOptions(): Promise<AdminCategoryOption[]> {
  return getDb().category.findMany({
    where: { isActive: true, deletedAt: null },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true },
  });
}

export async function getAdminSizeGuides(params: {
  search?: string;
  categoryId?: string;
}): Promise<AdminSizeGuideListRow[]> {
  const where: Prisma.SizeGuideWhereInput = {};

  if (params.categoryId) where.categoryId = params.categoryId;

  if (params.search) {
    const search = params.search.slice(0, 80);
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { category: { name: { contains: search, mode: "insensitive" } } },
    ];
  }

  const guides = await getDb().sizeGuide.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    take: 200,
    include: { category: { select: { name: true } } },
  });

  return guides.map((guide) => ({
    id: guide.id,
    name: guide.name,
    categoryId: guide.categoryId,
    categoryName: guide.category?.name ?? "No category",
    unit: guide.unit,
    rowCount: Array.isArray(guide.rows) ? guide.rows.length : 0,
    updatedAt: guide.updatedAt,
  }));
}

export async function getAdminSizeGuideEditorData(
  id: string,
): Promise<AdminSizeGuideEditorData | null> {
  const guide = await getDb().sizeGuide.findUnique({
    where: { id },
    include: { category: { select: { name: true } } },
  });

  if (!guide) return null;

  const grid = toEditorGrid(guide.rows);

  return {
    id: guide.id,
    name: guide.name,
    categoryId: guide.categoryId ?? "",
    categoryName: guide.category?.name ?? "",
    unit: guide.unit,
    notes: guide.notes ?? "",
    columns: grid.columns,
    rows: grid.rows,
  };
}
