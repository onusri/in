"use server";

import { randomBytes } from "node:crypto";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";

import { getDb } from "@/lib/db";

import { CART_COOKIE, getCart, type CartData } from "./queries";

type ActionResult = { ok: true; itemCount: number } | { ok: false; error: string };

/**
 * Read-only bag fetch for the cart drawer (`D-137`). `CartData` is a plain
 * JSON-safe DTO, so it crosses the server/client boundary intact.
 */
export async function fetchCart(): Promise<CartData> {
  return getCart();
}

const addSchema = z.object({
  variantId: z.string().min(1).max(64),
  quantity: z.number().int().min(1).max(10),
});

const updateSchema = z.object({
  itemId: z.string().min(1).max(64),
  quantity: z.number().int().min(1).max(10),
});

const removeSchema = z.object({ itemId: z.string().min(1).max(64) });

async function getOrCreateCartToken(): Promise<string> {
  const store = await cookies();
  const existing = store.get(CART_COOKIE)?.value;
  if (existing) return existing;

  const token = randomBytes(32).toString("base64url");
  store.set(CART_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: (process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("https://"),
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return token;
}

async function cartItemCount(cartId: string): Promise<number> {
  const result = await getDb().cartItem.aggregate({
    where: { cartId },
    _sum: { quantity: true },
  });
  return result._sum.quantity ?? 0;
}

export async function addToCart(input: {
  variantId: string;
  quantity?: number;
}): Promise<ActionResult> {
  const parsed = addSchema.safeParse({
    variantId: input.variantId,
    quantity: input.quantity ?? 1,
  });
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const db = getDb();
  const variant = await db.productVariant.findFirst({
    where: {
      id: parsed.data.variantId,
      isActive: true,
      product: { status: "PUBLISHED", deletedAt: null },
    },
    include: { inventory: true },
  });

  if (!variant) return { ok: false, error: "NOT_FOUND" };

  const available = variant.inventory
    ? Math.max(variant.inventory.quantity - variant.inventory.reserved, 0)
    : 0;
  if (available <= 0) return { ok: false, error: "OUT_OF_STOCK" };

  const token = await getOrCreateCartToken();
  const cart = await db.cart.upsert({
    where: { token },
    update: {},
    create: { token },
  });

  const existing = await db.cartItem.findUnique({
    where: { cartId_variantId: { cartId: cart.id, variantId: variant.id } },
  });

  const nextQuantity = Math.min(
    (existing?.quantity ?? 0) + parsed.data.quantity,
    available,
    10,
  );

  await db.cartItem.upsert({
    where: { cartId_variantId: { cartId: cart.id, variantId: variant.id } },
    update: { quantity: nextQuantity },
    create: { cartId: cart.id, variantId: variant.id, quantity: nextQuantity },
  });

  revalidatePath("/", "layout");
  revalidatePath("/cart");

  return { ok: true, itemCount: await cartItemCount(cart.id) };
}

export async function updateCartItem(input: {
  itemId: string;
  quantity: number;
}): Promise<ActionResult> {
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return { ok: false, error: "NO_CART" };

  const db = getDb();
  const cart = await db.cart.findUnique({ where: { token } });
  if (!cart) return { ok: false, error: "NO_CART" };

  const item = await db.cartItem.findFirst({
    where: { id: parsed.data.itemId, cartId: cart.id },
    include: {
      variant: {
        include: {
          inventory: true,
          product: { select: { status: true, deletedAt: true } },
        },
      },
    },
  });
  if (!item) return { ok: false, error: "NOT_FOUND" };

  if (
    !item.variant.isActive ||
    item.variant.product.status !== "PUBLISHED" ||
    item.variant.product.deletedAt
  ) {
    await db.cartItem.delete({ where: { id: item.id } });
    revalidatePath("/", "layout");
    revalidatePath("/cart");
    return { ok: true, itemCount: await cartItemCount(cart.id) };
  }

  const available = item.variant.inventory
    ? Math.max(item.variant.inventory.quantity - item.variant.inventory.reserved, 0)
    : 0;
  const nextQuantity = Math.min(parsed.data.quantity, available, 10);

  if (nextQuantity <= 0) {
    await db.cartItem.delete({ where: { id: item.id } });
  } else {
    await db.cartItem.update({ where: { id: item.id }, data: { quantity: nextQuantity } });
  }

  revalidatePath("/", "layout");
  revalidatePath("/cart");

  return { ok: true, itemCount: await cartItemCount(cart.id) };
}

export async function removeCartItem(input: { itemId: string }): Promise<ActionResult> {
  const parsed = removeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return { ok: false, error: "NO_CART" };

  const db = getDb();
  const cart = await db.cart.findUnique({ where: { token } });
  if (!cart) return { ok: false, error: "NO_CART" };

  const item = await db.cartItem.findFirst({
    where: { id: parsed.data.itemId, cartId: cart.id },
  });
  if (!item) return { ok: false, error: "NOT_FOUND" };

  await db.cartItem.delete({ where: { id: item.id } });

  revalidatePath("/", "layout");
  revalidatePath("/cart");

  return { ok: true, itemCount: await cartItemCount(cart.id) };
}
