import { cookies } from "next/headers";

import { getDb } from "@/lib/db";

export const CART_COOKIE = "onusri_cart";

export type CartLineData = {
  id: string;
  variantId: string;
  productSlug: string;
  title: string;
  variantLabel: string;
  imageUrl: string;
  imageAlt: string;
  unitPricePaise: number;
  compareAtPricePaise: number | null;
  quantity: number;
  lineTotalPaise: number;
  availableQuantity: number;
  isMadeToOrder: boolean;
};

export type CartData = {
  id: string | null;
  lines: CartLineData[];
  itemCount: number;
  subtotalPaise: number;
};

export const emptyCart: CartData = {
  id: null,
  lines: [],
  itemCount: 0,
  subtotalPaise: 0,
};

export async function getCart(): Promise<CartData> {
  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return emptyCart;

  const cart = await getDb().cart.findUnique({
    where: { token },
    include: {
      items: {
        orderBy: { createdAt: "asc" },
        include: {
          variant: {
            include: {
              inventory: true,
              product: {
                include: {
                  images: { orderBy: { position: "asc" as const }, take: 1 },
                },
              },
              optionValues: { include: { optionValue: true } },
            },
          },
        },
      },
    },
  });

  if (!cart) return emptyCart;

  const lines: CartLineData[] = cart.items.map((item) => {
    const variant = item.variant;
    const product = variant.product;
    const image = product.images[0];
    const available = variant.inventory
      ? Math.max(variant.inventory.quantity - variant.inventory.reserved, 0)
      : 0;
    const variantLabel =
      variant.optionValues
        .map((entry) => entry.optionValue.value)
        .sort()
        .join(" / ") || variant.sku;

    return {
      id: item.id,
      variantId: variant.id,
      productSlug: product.slug,
      title: product.title,
      variantLabel,
      imageUrl: image?.url ?? "/images/placeholder.svg",
      imageAlt: image?.alt ?? product.title,
      unitPricePaise: variant.pricePaise,
      compareAtPricePaise: variant.compareAtPricePaise,
      quantity: item.quantity,
      lineTotalPaise: variant.pricePaise * item.quantity,
      availableQuantity: available,
      isMadeToOrder: product.isMadeToOrder,
    };
  });

  const subtotalPaise = lines.reduce((total, line) => total + line.lineTotalPaise, 0);
  const itemCount = lines.reduce((total, line) => total + line.quantity, 0);

  return { id: cart.id, lines, itemCount, subtotalPaise };
}

export async function getCartCount(): Promise<number> {
  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return 0;

  const result = await getDb().cartItem.aggregate({
    where: { cart: { token } },
    _sum: { quantity: true },
  });

  return result._sum.quantity ?? 0;
}
