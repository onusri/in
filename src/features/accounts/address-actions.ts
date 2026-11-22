"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auth } from "@/lib/auth";

import { addressSchema } from "./address-schema";
import {
  deleteAddressForCustomer,
  saveAddressForCustomer,
  setDefaultAddressForCustomer,
} from "./address-service";

export type AddressFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const idSchema = z.object({ id: z.string().min(1).max(64) });

const errorMessages: Record<string, string> = {
  ADDRESS_LIMIT: "You can save up to 10 addresses.",
  NOT_FOUND: "Address not found.",
  UNAUTHORIZED: "Please sign in.",
  ACTION_FAILED: "Could not update the address. Please try again.",
};

export async function saveAddressAction(
  _previous: AddressFormState,
  formData: FormData,
): Promise<AddressFormState> {
  const session = await auth();
  if (!session?.user?.id) return { status: "error", message: errorMessages.UNAUTHORIZED };

  const parsed = addressSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    line1: String(formData.get("line1") ?? ""),
    line2: String(formData.get("line2") ?? ""),
    city: String(formData.get("city") ?? ""),
    state: String(formData.get("state") ?? ""),
    pincode: String(formData.get("pincode") ?? ""),
    isDefault: formData.get("isDefault") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const addressId = String(formData.get("addressId") ?? "").trim() || undefined;

  try {
    await saveAddressForCustomer(session.user.id, parsed.data, addressId);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    return {
      status: "error",
      message: errorMessages[message] ?? errorMessages.ACTION_FAILED,
    };
  }

  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  return { status: "success", message: "Address saved." };
}

export async function deleteAddressAction(
  input: { id: string },
): Promise<{ ok: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = idSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  try {
    await deleteAddressForCustomer(session.user.id, parsed.data.id);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    return { ok: false, error: errorMessages[message] ?? "ACTION_FAILED" };
  }

  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  return { ok: true };
}

export async function setDefaultAddressAction(
  input: { id: string },
): Promise<{ ok: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { ok: false, error: "UNAUTHORIZED" };

  const parsed = idSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_INPUT" };

  try {
    await setDefaultAddressForCustomer(session.user.id, parsed.data.id);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    return { ok: false, error: errorMessages[message] ?? "ACTION_FAILED" };
  }

  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  return { ok: true };
}
