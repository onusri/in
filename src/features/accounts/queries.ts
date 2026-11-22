import {
  productCardInclude,
  toProductCardData,
  type ProductCardData,
} from "@/features/catalog/queries";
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

export async function getWishlistProductIds(
  customerId: string,
  productIds: string[],
): Promise<Set<string>> {
  if (productIds.length === 0) return new Set();

  const rows = await getDb().wishlistItem.findMany({
    where: { customerId, productId: { in: productIds } },
    select: { productId: true },
  });

  return new Set(rows.map((row) => row.productId));
}

export async function getWishlistProducts(customerId: string): Promise<ProductCardData[]> {
  const items = await getDb().wishlistItem.findMany({
    where: { customerId },
    orderBy: { createdAt: "desc" },
    include: { product: { include: productCardInclude } },
  });

  return items
    .filter((item) => item.product.status === "PUBLISHED" && !item.product.deletedAt)
    .map((item) => toProductCardData(item.product));
}
