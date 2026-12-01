"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getAdminActor } from "./auth";
import { saveProduct } from "./products-service";
import { productInputSchema } from "./products-schema";
import type { AdminProductFormPayload } from "./product-types";

const saveEnvelopeSchema = z.object({
  id: z.string().max(64).optional(),
  values: productInputSchema,
});

export type SaveProductActionResult =
  { ok: true; productId: string; slug: string } | { ok: false; error: string };

export async function saveProductAction(input: {
  id?: string;
  values: AdminProductFormPayload;
}): Promise<SaveProductActionResult> {
  const admin = await getAdminActor();
  if (!admin) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = saveEnvelopeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await saveProduct({
    id: parsed.data.id,
    input: parsed.data.values,
  });

  if (result.ok) {
    revalidatePath("/", "layout");
    revalidatePath("/admin");
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${result.productId}`);
    revalidatePath("/sitemap.xml");
  }

  return result;
}
