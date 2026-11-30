import type { Prisma, ProductStatus } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

import { formatRupeesInput } from "./lib/product-input";
import type {
  AdminCategoryOption,
  AdminCollectionOption,
  AdminProductEditorData,
} from "./product-types";

const productStatuses = new Set<string>(["DRAFT", "PUBLISHED", "ARCHIVED"]);

export type AdminProductListRow = {
  id: string;
  title: string;
  slug: string;
  status: string;
  categoryName: string;
  imageUrl: string | null;
  priceMinPaise: number;
  priceMaxPaise: number;
  stock: number;
  activeVariants: number;
  totalVariants: number;
  updatedAt: Date;
};

export async function getAdminProducts(params: {
  search?: string;
  status?: string;
  categoryId?: string;
}): Promise<AdminProductListRow[]> {
  const where: Prisma.ProductWhereInput = { deletedAt: null };

  if (params.status && productStatuses.has(params.status)) {
    where.status = params.status as ProductStatus;
  }
  if (params.categoryId) {
    where.categoryId = params.categoryId;
  }
  if (params.search) {
    const search = params.search.slice(0, 80);
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { slug: { contains: search, mode: "insensitive" } },
      { variants: { some: { sku: { contains: search, mode: "insensitive" } } } },
    ];
  }

  const products = await getDb().product.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    take: 200,
    include: {
      category: { select: { name: true } },
      images: { orderBy: { position: "asc" }, take: 1 },
      variants: {
        select: {
          isActive: true,
          pricePaise: true,
          inventory: { select: { quantity: true, reserved: true } },
        },
      },
    },
  });

  return products.map((product) => {
    const active = product.variants.filter((variant) => variant.isActive);
    const prices = active.map((variant) => variant.pricePaise);
    const stock = active.reduce((total, variant) => {
      const inventory = variant.inventory;
      return total + (inventory ? Math.max(0, inventory.quantity - inventory.reserved) : 0);
    }, 0);

    return {
      id: product.id,
      title: product.title,
      slug: product.slug,
      status: product.status,
      categoryName: product.category.name,
      imageUrl: product.images[0]?.url ?? null,
      priceMinPaise: prices.length > 0 ? Math.min(...prices) : 0,
      priceMaxPaise: prices.length > 0 ? Math.max(...prices) : 0,
      stock,
      activeVariants: active.length,
      totalVariants: product.variants.length,
      updatedAt: product.updatedAt,
    };
  });
}

export async function getAdminProductEditorData(
  id: string,
): Promise<AdminProductEditorData | null> {
  const product = await getDb().product.findFirst({
    where: { id, deletedAt: null },
    include: {
      images: { orderBy: { position: "asc" } },
      options: {
        orderBy: { position: "asc" },
        include: { values: { orderBy: { position: "asc" } } },
      },
      variants: {
        orderBy: { createdAt: "asc" },
        include: {
          inventory: true,
          optionValues: { include: { optionValue: true } },
        },
      },
      collections: { select: { collectionId: true } },
    },
  });

  if (!product) return null;

  return {
    id: product.id,
    title: product.title,
    slug: product.slug,
    shortDescription: product.shortDescription ?? "",
    description: product.description ?? "",
    categoryId: product.categoryId,
    status: product.status,
    productType: product.productType,
    brand: product.brand ?? "",
    material: product.material ?? "",
    occasion: product.occasion ?? "",
    seoTitle: product.seoTitle ?? "",
    seoDescription: product.seoDescription ?? "",
    ogImage: product.ogImage ?? "",
    isFeatured: product.isFeatured,
    isMadeToOrder: product.isMadeToOrder,
    leadTimeDays: product.leadTimeDays ? String(product.leadTimeDays) : "",
    optionName: product.options[0]?.name ?? "Size",
    images:
      product.images.length > 0
        ? product.images.map((image) => ({ url: image.url, alt: image.alt ?? "" }))
        : [{ url: "", alt: "" }],
    variants:
      product.variants.length > 0
        ? product.variants.map((variant) => ({
            id: variant.id,
            optionValue: variant.optionValues[0]?.optionValue.value ?? "",
            sku: variant.sku,
            priceRupees: formatRupeesInput(variant.pricePaise),
            compareAtRupees: variant.compareAtPricePaise
              ? formatRupeesInput(variant.compareAtPricePaise)
              : "",
            stock: String(variant.inventory?.quantity ?? 0),
            lowStockThreshold: String(variant.inventory?.lowStockThreshold ?? 5),
            isActive: variant.isActive,
          }))
        : [
            {
              optionValue: "",
              sku: "",
              priceRupees: "",
              compareAtRupees: "",
              stock: "0",
              lowStockThreshold: "5",
              isActive: true,
            },
          ],
    collectionIds: product.collections.map((entry) => entry.collectionId),
  };
}

export async function getAdminCategoryOptions(): Promise<AdminCategoryOption[]> {
  return getDb().category.findMany({
    where: { deletedAt: null },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true },
  });
}

export async function getAdminCollectionOptions(): Promise<AdminCollectionOption[]> {
  return getDb().collection.findMany({
    where: { deletedAt: null },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
}
