import type { Prisma } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

import type {
  AdminCollectionEditorData,
  AdminCollectionListRow,
  AdminCollectionView,
} from "./collection-types";
import { formatCollectionDate, getCollectionState } from "./lib/collection-input";

export async function getAdminCollections(params: {
  search?: string;
  view?: AdminCollectionView;
}): Promise<AdminCollectionListRow[]> {
  const where: Prisma.CollectionWhereInput = {};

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

  const rows = await getDb().collection.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    take: 200,
    include: { _count: { select: { products: true } } },
  });

  const now = new Date();

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    state: getCollectionState(row, now),
    startsAt: row.startsAt,
    endsAt: row.endsAt,
    productCount: row._count.products,
    updatedAt: row.updatedAt,
  }));
}

export async function getAdminCollectionEditorData(
  id: string,
): Promise<AdminCollectionEditorData | null> {
  const row = await getDb().collection.findUnique({
    where: { id },
    include: { _count: { select: { products: true } } },
  });

  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    heroImage: row.heroImage ?? "",
    isActive: row.isActive,
    startsAt: formatCollectionDate(row.startsAt),
    endsAt: formatCollectionDate(row.endsAt),
    archived: Boolean(row.deletedAt),
    productCount: row._count.products,
  };
}
