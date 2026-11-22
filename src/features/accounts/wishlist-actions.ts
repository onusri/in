"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";

const schema = z.object({ productId: z.string().min(1).max(64) });

export type WishlistResult =
  | { ok: true; wishlisted: boolean }
  | { ok: false; error: string };

export async function toggleWishlist(input: { productId: string }): Promise<WishlistResult> {
  const session = await auth();
  if (!session?.user?.id) return { ok: false, error: "UNAUTHENTICATED" };

  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const db = getDb();
  const product = await db.product.findFirst({
    where: { id: parsed.data.productId, status: "PUBLISHED", deletedAt: null },
    select: { id: true, slug: true },
  });
  if (!product) return { ok: false, error: "NOT_FOUND" };

  const where = {
    customerId_productId: { customerId: session.user.id, productId: product.id },
  };
  const existing = await db.wishlistItem.findUnique({ where });
  let wishlisted: boolean;

  if (existing) {
    await db.wishlistItem.delete({ where });
    wishlisted = false;
  } else {
    try {
      await db.wishlistItem.create({
        data: { customerId: session.user.id, productId: product.id },
      });
      wishlisted = true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        wishlisted = true;
      } else {
        throw error;
      }
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/account");
  revalidatePath("/account/wishlist");
  revalidatePath(`/product/${product.slug}`);

  return { ok: true, wishlisted };
}
