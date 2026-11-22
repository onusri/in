import type { ProductCardData } from "@/features/catalog/queries";
import { getDb } from "@/lib/db";

import type { AddressData } from "./address-types";

export async function getCustomerOrders(customerId: string, limit = 50) {
  return getDb().order.findMany({
    where: { customerId },
    orderBy: { placedAt: "desc" },
    take: limit,
    include: { _count: { select: { items: true } } },
  });
}

export async function getCustomerOrderCount(customerId: string): Promise<number> {
  return getDb().order.count({ where: { customerId } });
}

export async function getCustomerAddresses(customerId: string): Promise<AddressData[]> {
  const rows = await getDb().address.findMany({
    where: { customerId },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    phone: row.phone,
    line1: row.line1,
    line2: row.line2,
    city: row.city,
    state: row.state,
    pincode: row.pincode,
    isDefault: row.isDefault,
  }));
}

export async function getCustomerOrder(customerId: string, id: string) {
  return getDb().order.findFirst({
    where: { id, customerId },
    include: {
      items: { orderBy: { createdAt: "asc" } },
      events: { orderBy: { createdAt: "asc" } },
      payment: true,
      shipment: true,
    },
  });
}

export async function getWishlistCount(customerId: string): Promise<number> {
  return getDb().wishlistItem.count({ where: { customerId } });
}

export async function isWishlisted(customerId: string, productId: string): Promise<boolean> {
  const item = await getDb().wishlistItem.findUnique({
    where: { customerId_productId: { customerId, productId } },
    select: { id: true },
  });
  return Boolean(item);
}

export async function getWishlistProducts(customerId: string): Promise<ProductCardData[]> {
  const items = await getDb().wishlistItem.findMany({
    where: { customerId },
    orderBy: { createdAt: "desc" },
    include: {
      product: {
        include: {
          images: { orderBy: { position: "asc" }, take: 1 },
          variants: {
            where: { isActive: true },
            orderBy: { pricePaise: "asc" },
            include: { inventory: { select: { quantity: true, reserved: true } } },
          },
          category: true,
        },
      },
    },
  });

  return items
    .filter((item) => item.product.status === "PUBLISHED" && !item.product.deletedAt)
    .map((item) => {
      const product = item.product;
      const image = product.images[0];
      const variant = product.variants[0];
      const inStock = product.variants.some((candidate) => {
        const available =
          (candidate.inventory?.quantity ?? 0) - (candidate.inventory?.reserved ?? 0);
        return available > 0;
      });

      return {
        id: product.id,
        title: product.title,
        slug: product.slug,
        pricePaise: variant?.pricePaise ?? 0,
        compareAtPricePaise: variant?.compareAtPricePaise ?? null,
        imageUrl: image?.url ?? "/images/placeholder.svg",
        imageAlt: image?.alt ?? product.title,
        categoryName: product.category.name,
        isMadeToOrder: product.isMadeToOrder,
        inStock,
      };
    });
}
