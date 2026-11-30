import type { OrderStatus } from "@/generated/prisma/client";

import {
  shopProductInclude,
  toShopProductData,
  type ShopProduct,
} from "@/features/catalog/queries";
import { getDb } from "@/lib/db";

import type { AddressData } from "./address-types";

export async function getCustomerOrders(
  customerId: string,
  limit = 50,
  statuses?: OrderStatus[],
) {
  return getDb().order.findMany({
    where: {
      customerId,
      ...(statuses && statuses.length > 0 ? { status: { in: statuses } } : {}),
    },
    orderBy: { placedAt: "desc" },
    take: limit,
    include: {
      _count: { select: { items: true } },
      items: {
        orderBy: { createdAt: "asc" },
        take: 3,
        select: { id: true, title: true, imageUrl: true, quantity: true },
      },
    },
  });
}

export type CustomerProfile = {
  id: string;
  name: string | null;
  email: string | null;
  emailVerified: Date | null;
  phone: string | null;
  hasPassword: boolean;
};

export async function getCustomerProfile(customerId: string): Promise<CustomerProfile | null> {
  const row = await getDb().customer.findUnique({
    where: { id: customerId },
    select: { id: true, name: true, email: true, emailVerified: true, phone: true, passwordHash: true },
  });

  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    emailVerified: row.emailVerified,
    phone: row.phone,
    hasPassword: Boolean(row.passwordHash),
  };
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

export async function getWishlistProducts(customerId: string): Promise<ShopProduct[]> {
  const items = await getDb().wishlistItem.findMany({
    where: { customerId },
    orderBy: { createdAt: "desc" },
    include: { product: { include: shopProductInclude } },
  });

  return items
    .filter((item) => item.product.status === "PUBLISHED" && !item.product.deletedAt)
    .map((item) => toShopProductData(item.product));
}
