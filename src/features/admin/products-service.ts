import { getDb } from "@/lib/db";

import {
  buildSku,
  isValidImageUrl,
  isValidSku,
  parseInventoryQuantity,
  parseLeadTimeDays,
  parseRupeesToPaise,
  slugifyProduct,
} from "./lib/product-input";
import type { ProductFormInput } from "./products-schema";

export type SaveProductResult =
  { ok: true; productId: string; slug: string } | { ok: false; error: string };

type ParsedVariant = {
  id?: string;
  optionValue: string;
  sku: string;
  pricePaise: number;
  compareAtPricePaise: number | null;
  stock: number;
  lowStockThreshold: number;
  isActive: boolean;
};

const knownErrors = new Set([
  "PRODUCT_NOT_FOUND",
  "CATEGORY_NOT_FOUND",
  "COLLECTION_NOT_FOUND",
  "IMAGE_REQUIRED",
  "INVALID_IMAGE_URL",
  "OPTION_REQUIRED",
  "DUPLICATE_OPTION",
  "INVALID_PRICE",
  "INVALID_COMPARE_AT",
  "INVALID_SKU",
  "DUPLICATE_SKU",
  "INVALID_STOCK",
  "INVALID_LOW_STOCK",
  "STOCK_BELOW_RESERVED",
  "INVALID_LEAD_TIME",
  "NO_ACTIVE_VARIANTS",
  "SLUG_TAKEN",
  "SLUG_REQUIRED",
]);

export async function saveProduct({
  id,
  input,
}: {
  id?: string;
  input: ProductFormInput;
}): Promise<SaveProductResult> {
  const db = getDb();
  const slug = slugifyProduct(input.slug || input.title);
  if (!slug) return { ok: false, error: "SLUG_REQUIRED" };

  const category = await db.category.findFirst({
    where: { id: input.categoryId, deletedAt: null },
    select: { id: true },
  });
  if (!category) return { ok: false, error: "CATEGORY_NOT_FOUND" };

  const collectionIds = [...new Set(input.collectionIds)];
  if (collectionIds.length > 0) {
    const [liveCollections, existingLinks] = await Promise.all([
      db.collection.findMany({
        where: { id: { in: collectionIds }, deletedAt: null },
        select: { id: true },
      }),
      id
        ? db.productCollection.findMany({
            where: { productId: id, collectionId: { in: collectionIds } },
            select: { collectionId: true },
          })
        : Promise.resolve([] as { collectionId: string }[]),
    ]);

    const allowedIds = new Set([
      ...liveCollections.map((collection) => collection.id),
      ...existingLinks.map((link) => link.collectionId),
    ]);

    if (collectionIds.some((collectionId) => !allowedIds.has(collectionId))) {
      return { ok: false, error: "COLLECTION_NOT_FOUND" };
    }
  }

  const optionName = input.optionName.trim();
  if (!optionName) return { ok: false, error: "OPTION_REQUIRED" };

  const variants: ParsedVariant[] = [];
  const seenSkus = new Set<string>();
  const seenOptions = new Set<string>();

  for (const [index, raw] of input.variants.entries()) {
    const optionValue = raw.optionValue.trim();
    const optionKey = optionValue.toLowerCase();
    if (seenOptions.has(optionKey)) return { ok: false, error: "DUPLICATE_OPTION" };
    seenOptions.add(optionKey);

    const pricePaise = parseRupeesToPaise(raw.priceRupees);
    if (pricePaise === null) return { ok: false, error: "INVALID_PRICE" };

    const compareInput = raw.compareAtRupees.trim();
    const compareAtPricePaise = compareInput ? parseRupeesToPaise(compareInput) : null;
    if (compareInput && compareAtPricePaise === null) {
      return { ok: false, error: "INVALID_COMPARE_AT" };
    }
    if (compareAtPricePaise !== null && compareAtPricePaise <= pricePaise) {
      return { ok: false, error: "INVALID_COMPARE_AT" };
    }

    const stock = parseInventoryQuantity(raw.stock);
    if (stock === null) return { ok: false, error: "INVALID_STOCK" };

    const lowStockThreshold = parseInventoryQuantity(raw.lowStockThreshold);
    if (lowStockThreshold === null) return { ok: false, error: "INVALID_LOW_STOCK" };

    const rawSku = raw.sku.trim().toUpperCase() || buildSku(slug, optionValue, index);
    if (!isValidSku(rawSku)) return { ok: false, error: "INVALID_SKU" };
    if (seenSkus.has(rawSku)) return { ok: false, error: "DUPLICATE_SKU" };
    seenSkus.add(rawSku);

    variants.push({
      id: raw.id,
      optionValue,
      sku: rawSku,
      pricePaise,
      compareAtPricePaise,
      stock,
      lowStockThreshold,
      isActive: raw.isActive,
    });
  }

  if (input.status === "PUBLISHED" && !variants.some((variant) => variant.isActive)) {
    return { ok: false, error: "NO_ACTIVE_VARIANTS" };
  }

  const variantIds = variants.flatMap((variant) => (variant.id ? [variant.id] : []));
  if (new Set(variantIds).size !== variantIds.length) {
    return { ok: false, error: "INVALID_INPUT" };
  }

  const leadTimeDays = input.isMadeToOrder ? parseLeadTimeDays(input.leadTimeDays) : null;
  if (input.isMadeToOrder && leadTimeDays === null) {
    return { ok: false, error: "INVALID_LEAD_TIME" };
  }

  const images = input.images
    .map((image) => ({ url: image.url.trim(), alt: image.alt.trim() }))
    .filter((image) => image.url.length > 0);

  for (const image of images) {
    if (!isValidImageUrl(image.url)) return { ok: false, error: "INVALID_IMAGE_URL" };
  }
  if (input.status === "PUBLISHED" && images.length === 0) {
    return { ok: false, error: "IMAGE_REQUIRED" };
  }

  const ogImage = input.ogImage.trim();
  if (ogImage && !isValidImageUrl(ogImage)) {
    return { ok: false, error: "INVALID_IMAGE_URL" };
  }

  if (id) {
    const existing = await db.product.findFirst({
      where: { id, deletedAt: null },
      select: { id: true },
    });
    if (!existing) return { ok: false, error: "PRODUCT_NOT_FOUND" };
  }

  const slugConflict = await db.product.findFirst({
    where: { slug, ...(id ? { id: { not: id } } : {}) },
    select: { id: true },
  });
  if (slugConflict) return { ok: false, error: "SLUG_TAKEN" };

  const productData = {
    title: input.title.trim(),
    slug,
    shortDescription: input.shortDescription.trim() || null,
    description: input.description.trim() || null,
    categoryId: input.categoryId,
    status: input.status,
    productType: input.productType,
    brand: input.brand.trim() || null,
    material: input.material.trim() || null,
    occasion: input.occasion.trim() || null,
    seoTitle: input.seoTitle.trim() || null,
    seoDescription: input.seoDescription.trim() || null,
    ogImage: ogImage || null,
    isFeatured: input.isFeatured,
    isMadeToOrder: input.isMadeToOrder,
    leadTimeDays,
  };

  try {
    const product = await db.$transaction(async (tx) => {
      const saved = id
        ? await tx.product.update({ where: { id }, data: productData })
        : await tx.product.create({ data: productData });

      await tx.productOption.deleteMany({ where: { productId: saved.id } });

      const uniqueOptionValues = [...new Set(variants.map((variant) => variant.optionValue))];
      const option = await tx.productOption.create({
        data: {
          productId: saved.id,
          name: optionName,
          position: 0,
          values: {
            create: uniqueOptionValues.map((value, index) => ({ value, position: index })),
          },
        },
        include: { values: true },
      });
      const optionValueIds = new Map(
        option.values.map((value) => [value.value, value.id] as const),
      );

      await tx.productImage.deleteMany({ where: { productId: saved.id } });
      if (images.length > 0) {
        await tx.productImage.createMany({
          data: images.map((image, index) => ({
            productId: saved.id,
            filePath: image.url,
            url: image.url,
            alt: image.alt || null,
            position: index,
            isPrimary: index === 0,
          })),
        });
      }

      await tx.productCollection.deleteMany({ where: { productId: saved.id } });
      if (collectionIds.length > 0) {
        await tx.productCollection.createMany({
          data: collectionIds.map((collectionId) => ({
            productId: saved.id,
            collectionId,
          })),
        });
      }

      const providedIds = [
        ...new Set(variants.flatMap((variant) => (variant.id ? [variant.id] : []))),
      ];
      if (providedIds.length > 0) {
        const owned = await tx.productVariant.findMany({
          where: { productId: saved.id, id: { in: providedIds } },
          select: { id: true },
        });
        if (owned.length !== providedIds.length) throw new Error("PRODUCT_NOT_FOUND");
      }

      const keptIds: string[] = [];

      for (const variant of variants) {
        let variantId: string;

        if (variant.id) {
          const inventoryRows = await tx.$queryRaw<{ reserved: number }[]>`
            SELECT "reserved"
            FROM "Inventory"
            WHERE "variantId" = ${variant.id}
            FOR UPDATE
          `;
          const reserved = inventoryRows[0]?.reserved ?? 0;
          if (variant.stock < reserved) {
            throw new Error("STOCK_BELOW_RESERVED");
          }

          const updated = await tx.productVariant.updateMany({
            where: { id: variant.id, productId: saved.id },
            data: {
              sku: variant.sku,
              pricePaise: variant.pricePaise,
              compareAtPricePaise: variant.compareAtPricePaise,
              isActive: variant.isActive,
            },
          });
          if (updated.count !== 1) throw new Error("PRODUCT_NOT_FOUND");

          await tx.inventory.upsert({
            where: { variantId: variant.id },
            update: {
              quantity: variant.stock,
              lowStockThreshold: variant.lowStockThreshold,
            },
            create: {
              variantId: variant.id,
              quantity: variant.stock,
              lowStockThreshold: variant.lowStockThreshold,
            },
          });

          variantId = variant.id;
        } else {
          const created = await tx.productVariant.create({
            data: {
              productId: saved.id,
              sku: variant.sku,
              pricePaise: variant.pricePaise,
              compareAtPricePaise: variant.compareAtPricePaise,
              isActive: variant.isActive,
              inventory: {
                create: {
                  quantity: variant.stock,
                  lowStockThreshold: variant.lowStockThreshold,
                },
              },
            },
          });
          variantId = created.id;
        }

        const optionValueId = optionValueIds.get(variant.optionValue);
        if (!optionValueId) throw new Error("OPTION_REQUIRED");

        await tx.variantOptionValue.create({
          data: { variantId, optionValueId },
        });
        keptIds.push(variantId);
      }

      await tx.productVariant.updateMany({
        where: { productId: saved.id, id: { notIn: keptIds } },
        data: { isActive: false },
      });

      return saved;
    });

    return { ok: true, productId: product.id, slug: product.slug };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (knownErrors.has(message)) return { ok: false, error: message };

    const prismaError = error as {
      code?: string;
      meta?: { target?: string[] | string };
    };
    if (prismaError.code === "P2002") {
      const target = Array.isArray(prismaError.meta?.target)
        ? prismaError.meta.target.join(",")
        : String(prismaError.meta?.target ?? "");
      return { ok: false, error: target.includes("slug") ? "SLUG_TAKEN" : "DUPLICATE_SKU" };
    }

    return { ok: false, error: "SAVE_FAILED" };
  }
}
