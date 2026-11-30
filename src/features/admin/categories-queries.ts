import type { Prisma } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

import type {
  AdminCategoryEditorData,
  AdminCategoryListRow,
  AdminCategoryView,
} from "./category-types";
import { getCategoryState } from "./lib/category-input";

export async function getAdminCategories(params: {
  search?: string;
  view?: AdminCategoryView;
}): Promise<AdminCategoryListRow[]> {
  const where: Prisma.CategoryWhereInput = {};

  if (params.view === "archived") {
    where.deletedAt = { not: null };
  } else if (params.view !== "all") {
    where.deletedAt = null;
  }

  if (params.search) {
    const search = params.search.slice(0, 80);
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { slug: { contains: search, mode: "insensitive" } },
    ];
  }

  const rows = await getDb().category.findMany({
    where,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    take: 200,
    include: { _count: { select: { products: true } } },
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    state: getCategoryState(row),
    sortOrder: row.sortOrder,
    productCount: row._count.products,
    updatedAt: row.updatedAt,
  }));
}

export async function getAdminCategoryEditorData(
  id: string,
): Promise<AdminCategoryEditorData | null> {
  const row = await getDb().category.findUnique({
    where: { id },
    include: { _count: { select: { products: true } } },
  });

  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    seoTitle: row.seoTitle ?? "",
    seoDescription: row.seoDescription ?? "",
    sortOrder: String(row.sortOrder),
    isActive: row.isActive,
    archived: Boolean(row.deletedAt),
    productCount: row._count.products,
  };
}
