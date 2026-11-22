"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auth } from "@/lib/auth";

import { isAdminRole } from "./auth";
import { advanceOrder } from "./orders-service";

const updateOrderSchema = z.object({
  orderId: z.string().min(1).max(64),
  action: z.enum(["confirm", "pack", "ship", "deliver", "cancel"]),
  courier: z.string().max(80).optional(),
  awb: z.string().max(80).optional(),
  trackingUrl: z.string().url().optional().or(z.literal("")),
});

export type UpdateOrderInput = z.infer<typeof updateOrderSchema>;

export async function updateOrderStatus(
  input: UpdateOrderInput,
): Promise<{ ok: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user || !isAdminRole(session.user.role)) {
    return { ok: false, error: "UNAUTHORIZED" };
  }

  const parsed = updateOrderSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  const result = await advanceOrder(parsed.data);

  if (result.ok) {
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${parsed.data.orderId}`);
  }

  return result;
}
