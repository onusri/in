import type { Prisma } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

import { normalizeSearchTerm } from "./lib/search";

export type ProductCardData = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  pricePaise: number;
  compareAtPricePaise: number | null;
  imageUrl: string;
  imageAlt: string;
  categoryName: string;
  isMadeToOrder: boolean;
  isNew: boolean;
  inStock: boolean;
  variants: ProductVariantData[];
};

export type ProductVariantData = {
  id: string;
  label: string;
  pricePaise: number;
  compareAtPricePaise: number | null;
  inStock: boolean;
  optionValueIds: string[];
};

export type ProductOptionGroup = {
  id: string;
  name: string;
  values: { id: string; value: string }[];
};

export type ShopProduct = ProductCardData & {
  categorySlug: string;
  categorySortOrder: number;
  collections: { name: string; slug: string }[];
  occasion: string | null;
  isFeatured: boolean;
  createdAt: string;
  salesCount: number;
};

export type ProductDetailData = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  material: string | null;
  occasion: string | null;
  isMadeToOrder: boolean;
  leadTimeDays: number | null;
  category: {
    name: string;
    slug: string;
    sizeGuides: {
      id: string;
      name: string;
      unit: string;
      rows: Prisma.JsonValue;
      notes: string | null;
    }[];
  };
  images: { url: string; alt: string }[];
  variants: ProductVariantData[];
  options: ProductOptionGroup[];
  related: ProductCardData[];
};

export const productCardInclude = {
  images: { orderBy: { position: "asc" as const }, take: 1 },
  variants: {
    where: { isActive: true },
    orderBy: { pricePaise: "asc" as const },
    include: {
      inventory: { select: { quantity: true, reserved: true } },
      optionValues: { include: { optionValue: { select: { value: true } } } },
    },
  },
  category: true,
} satisfies Prisma.ProductInclude;

const soldOrderStatuses = ["CONFIRMED", "PACKED", "SHIPPED", "DELIVERED"] as const;

export const shopProductInclude = {
  ...productCardInclude,
  collections: {
    where: { collection: { isActive: true, deletedAt: null } },
    include: { collection: { select: { name: true, slug: true } } },
  },
  orderItems: {
    where: { order: { status: { in: [...soldOrderStatuses] } } },
    select: { quantity: true },
  },
} satisfies Prisma.ProductInclude;

type ProductCardRecord = Prisma.ProductGetPayload<{ include: typeof productCardInclude }>;
type ShopProductRecord = Prisma.ProductGetPayload<{ include: typeof shopProductInclude }>;

const NEW_ARRIVAL_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

type VariantRecord = {
  id: string;
  sku: string;
  pricePaise: number;
  compareAtPricePaise: number | null;
  inventory: { quantity: number; reserved: number } | null;
  optionValues: { optionValueId: string; optionValue: { value: string } }[];
};

function toVariantData(variant: VariantRecord): ProductVariantData {
  const label =
    variant.optionValues
      .map((entry) => entry.optionValue.value)
      .sort()
      .join(" / ") || variant.sku;
  const available = variant.inventory ? variant.inventory.quantity - variant.inventory.reserved : 0;

  return {
    id: variant.id,
    label,
    pricePaise: variant.pricePaise,
    compareAtPricePaise: variant.compareAtPricePaise,
    inStock: available > 0,
    optionValueIds: variant.optionValues.map((entry) => entry.optionValueId),
  };
}

export function toProductCardData(product: ProductCardRecord): ProductCardData {
  const image = product.images[0];
  const variant = product.variants[0];
  const inStock = product.variants.some((candidate) => {
    const available = (candidate.inventory?.quantity ?? 0) - (candidate.inventory?.reserved ?? 0);
    return available > 0;
  });

  return {
    id: product.id,
    title: product.title,
    slug: product.slug,
    shortDescription: product.shortDescription,
    pricePaise: variant?.pricePaise ?? 0,
    compareAtPricePaise: variant?.compareAtPricePaise ?? null,
    imageUrl: image?.url ?? "/images/placeholder.svg",
    imageAlt: image?.alt ?? product.title,
    categoryName: product.category.name,
    isMadeToOrder: product.isMadeToOrder,
    isNew: Date.now() - product.createdAt.getTime() <= NEW_ARRIVAL_WINDOW_MS,
    inStock,
    variants: product.variants.map(toVariantData),
  };
}

export function toShopProductData(product: ShopProductRecord): ShopProduct {
  return {
    ...toProductCardData(product),
    categorySlug: product.category.slug,
    categorySortOrder: product.category.sortOrder,
    collections: product.collections.map((entry) => ({
      name: entry.collection.name,
      slug: entry.collection.slug,
    })),
    occasion: product.occasion,
    isFeatured: product.isFeatured,
    createdAt: product.createdAt.toISOString(),
    salesCount: product.orderItems.reduce((total, item) => total + item.quantity, 0),
  };
}

export async function getCategoriesWithCounts() {
  return getDb().category.findMany({
    where: { isActive: true, deletedAt: null },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: {
      _count: {
        select: {
          products: { where: { status: "PUBLISHED", deletedAt: null } },
        },
      },
    },
  });
}

export async function getPublishedProductSlugs(): Promise<string[]> {
  const rows = await getDb().product.findMany({
    where: { status: "PUBLISHED", deletedAt: null },
    select: { slug: true },
  });
  return rows.map((row) => row.slug);
}

export async function getVisibleCollectionSlugs(): Promise<string[]> {
  const rows = await getDb().collection.findMany({
    where: visibleCollectionWhere(),
    select: { slug: true },
  });
  return rows.map((row) => row.slug);
}

export function visibleCollectionWhere(now = new Date()): Prisma.CollectionWhereInput {
  return {
    isActive: true,
    deletedAt: null,
    AND: [
      { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
      { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
    ],
  };
}

export async function getCollections() {
  return getDb().collection.findMany({
    where: visibleCollectionWhere(),
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
  });
}

export async function getCollectionBySlug(slug: string) {
  const collection = await getDb().collection.findFirst({
    where: { slug, ...visibleCollectionWhere() },
    include: {
      products: {
        where: { product: { status: "PUBLISHED", deletedAt: null } },
        include: { product: { include: shopProductInclude } },
      },
    },
  });

  if (!collection) return null;

  return {
    collection,
    products: collection.products.map((entry) => toShopProductData(entry.product)),
  };
}

export async function getAllProducts(): Promise<ShopProduct[]> {
  const products = await getDb().product.findMany({
    where: {
      status: "PUBLISHED",
      deletedAt: null,
      category: { isActive: true, deletedAt: null },
      variants: { some: { isActive: true } },
    },
    include: shopProductInclude,
    orderBy: { createdAt: "desc" },
  });

  return products.map(toShopProductData);
}

export async function getShopProductsByCategory(slug: string) {
  const db = getDb();
  const category = await db.category.findFirst({
    where: { slug, isActive: true, deletedAt: null },
    include: {
      _count: {
        select: {
          products: { where: { status: "PUBLISHED", deletedAt: null } },
        },
      },
    },
  });

  if (!category) return null;

  const products = await db.product.findMany({
    where: {
      categoryId: category.id,
      status: "PUBLISHED",
      deletedAt: null,
      variants: { some: { isActive: true } },
    },
    include: shopProductInclude,
    orderBy: { createdAt: "desc" },
  });

  return { category, products: products.map(toShopProductData) };
}

export async function getProductsByCategory(
  slug: string,
  options: { sort?: string; minPaise?: number; maxPaise?: number } = {},
) {
  const db = getDb();
  const category = await db.category.findFirst({
    where: { slug, isActive: true, deletedAt: null },
    include: {
      _count: {
        select: {
          products: { where: { status: "PUBLISHED", deletedAt: null } },
        },
      },
    },
  });

  if (!category) return null;

  const priceFilter =
    options.minPaise !== undefined || options.maxPaise !== undefined
      ? {
          pricePaise: {
            ...(options.minPaise !== undefined ? { gte: options.minPaise } : {}),
            ...(options.maxPaise !== undefined ? { lte: options.maxPaise } : {}),
          },
        }
      : {};

  const products = await db.product.findMany({
    where: {
      categoryId: category.id,
      status: "PUBLISHED",
      deletedAt: null,
      variants: { some: { isActive: true, ...priceFilter } },
    },
    include: productCardInclude,
    orderBy:
      options.sort === "price-asc" || options.sort === "price-desc"
        ? undefined
        : { createdAt: "desc" },
  });

  let cards = products.map(toProductCardData);

  if (options.sort === "price-asc") cards = cards.sort((a, b) => a.pricePaise - b.pricePaise);
  if (options.sort === "price-desc") cards = cards.sort((a, b) => b.pricePaise - a.pricePaise);

  return { category, products: cards };
}

export async function getFeaturedProducts(limit = 4) {
  const products = await getDb().product.findMany({
    where: { isFeatured: true, status: "PUBLISHED", deletedAt: null },
    include: productCardInclude,
    orderBy: { updatedAt: "desc" },
    take: limit,
  });

  return products.map(toProductCardData);
}

export async function getNewArrivals(limit = 4) {
  const products = await getDb().product.findMany({
    where: { status: "PUBLISHED", deletedAt: null },
    include: productCardInclude,
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  return products.map(toProductCardData);
}

export async function searchProducts(query: string, limit = 48): Promise<ShopProduct[]> {
  const term = normalizeSearchTerm(query);
  if (term.length < 2) return [];

  const products = await getDb().product.findMany({
    where: {
      status: "PUBLISHED",
      deletedAt: null,
      OR: [
        { title: { contains: term, mode: "insensitive" } },
        { shortDescription: { contains: term, mode: "insensitive" } },
        { description: { contains: term, mode: "insensitive" } },
        { material: { contains: term, mode: "insensitive" } },
        { occasion: { contains: term, mode: "insensitive" } },
        { category: { name: { contains: term, mode: "insensitive" } } },
      ],
    },
    include: shopProductInclude,
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: limit,
  });

  return products.map(toShopProductData);
}

export async function getProductBySlug(slug: string): Promise<ProductDetailData | null> {
  const db = getDb();

  const product = await db.product.findFirst({
    where: { slug, status: "PUBLISHED", deletedAt: null },
    include: {
      category: { include: { sizeGuides: true } },
      images: { orderBy: { position: "asc" } },
      options: {
        orderBy: { position: "asc" },
        include: { values: { orderBy: { position: "asc" } } },
      },
      variants: {
        where: { isActive: true },
        include: {
          inventory: true,
          optionValues: {
            include: { optionValue: { include: { option: true } } },
          },
        },
      },
    },
  });

  if (!product) return null;

  const related = await db.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      status: "PUBLISHED",
      deletedAt: null,
    },
    include: productCardInclude,
    orderBy: { createdAt: "desc" },
    take: 4,
  });

  const variants: ProductVariantData[] = product.variants.map(toVariantData);
  const options: ProductOptionGroup[] = product.options.map((option) => ({
    id: option.id,
    name: option.name,
    values: option.values.map((value) => ({ id: value.id, value: value.value })),
  }));

  return {
    id: product.id,
    title: product.title,
    slug: product.slug,
    description: product.description,
    shortDescription: product.shortDescription,
    material: product.material,
    occasion: product.occasion,
    isMadeToOrder: product.isMadeToOrder,
    leadTimeDays: product.leadTimeDays,
    category: {
      name: product.category.name,
      slug: product.category.slug,
      sizeGuides: product.category.sizeGuides.map((guide) => ({
        id: guide.id,
        name: guide.name,
        unit: guide.unit,
        rows: guide.rows,
        notes: guide.notes,
      })),
    },
    images: product.images.map((image) => ({ url: image.url, alt: image.alt ?? product.title })),
    variants,
    options,
    related: related.map(toProductCardData),
  };
}
