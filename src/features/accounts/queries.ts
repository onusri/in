import type { ProductCardData } from "@/features/catalog/queries";
import { getDb } from "@/lib/db";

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
            take: 1,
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
      };
    });
}
