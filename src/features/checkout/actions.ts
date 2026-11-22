"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { CART_COOKIE } from "@/features/cart/queries";
import { auth } from "@/lib/auth";

import {
  createCodOrder,
  quoteCart,
  type CheckoutQuote,
} from "./service";
import { requestCodOtp, verifyCodOtp } from "./cod-otp-service";
import type { PaymentMethodOption } from "./lib/quote";

const quoteSchema = z.object({
  pincode: z.string().regex(/^\d{6}$/),
  paymentMethod: z.enum(["COD", "RAZORPAY"]).default("COD"),
});

export type QuoteActionResult =
  | { ok: true; quote: CheckoutQuote }
  | { ok: false; error: string };

export async function getCheckoutQuote(input: {
  pincode: string;
  paymentMethod?: PaymentMethodOption;
}): Promise<QuoteActionResult> {
  const parsed = quoteSchema.safeParse({
    pincode: input.pincode,
    paymentMethod: input.paymentMethod ?? "COD",
  });
  if (!parsed.success) return { ok: false, error: "INVALID_PINCODE" };

  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return { ok: false, error: "EMPTY_CART" };

  const result = await quoteCart({
    token,
    pincode: parsed.data.pincode,
    paymentMethod: parsed.data.paymentMethod,
  });

  return result.ok ? { ok: true, quote: result.quote } : { ok: false, error: result.error };
}

const placeOrderSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/),
  line1: z.string().trim().min(3).max(120),
  line2: z.string().trim().max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2).max(60),
  state: z.string().trim().min(2).max(60),
  pincode: z.string().trim().regex(/^\d{6}$/),
  paymentMethod: z.enum(["COD", "RAZORPAY"]),
  checkoutKey: z.string().uuid(),
});

const phoneSchema = z.string().trim().regex(/^[6-9]\d{9}$/);
const sendOtpSchema = z.object({
  phone: phoneSchema,
  pincode: z.string().trim().regex(/^\d{6}$/),
});
const verifyOtpSchema = z.object({
  phone: phoneSchema,
  code: z.string().trim().regex(/^\d{6}$/),
});

export type CodOtpActionResult =
  | { ok: true; devCode?: string }
  | { ok: false; error: string; attemptsRemaining?: number };

export async function sendCodOtpAction(input: {
  phone: string;
  pincode: string;
}): Promise<CodOtpActionResult> {
  const parsed = sendOtpSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "INVALID_PHONE" };

  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return { ok: false, error: "EMPTY_CART" };

  const quoteResult = await quoteCart({
    token,
    pincode: parsed.data.pincode,
    paymentMethod: "COD",
  });
  if (!quoteResult.ok) return { ok: false, error: quoteResult.error };
  if (!quoteResult.quote.codAvailable) return { ok: false, error: "COD_UNAVAILABLE" };
  if (!quoteResult.quote.codOtpRequired) return { ok: false, error: "OTP_NOT_REQUIRED" };

  return requestCodOtp({ token, phone: parsed.data.phone });
}

export async function verifyCodOtpAction(input: {
  phone: string;
  code: string;
}): Promise<CodOtpActionResult> {
  const parsed = verifyOtpSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "OTP_INVALID" };

  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return { ok: false, error: "EMPTY_CART" };

  return verifyCodOtp({
    token,
    phone: parsed.data.phone,
    code: parsed.data.code,
  });
}

export type PlaceOrderState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const errorMessages: Record<string, string> = {
  EMPTY_CART: "Your cart is empty.",
  OUT_OF_STOCK: "One of your pieces just sold out. Please review your cart.",
  NOT_SERVICEABLE: "We don't deliver to this pincode yet.",
  COD_UNAVAILABLE: "Cash on Delivery isn't available for this order.",
  CART_CHANGED: "Your cart changed. Please review it and try again.",
  OTP_REQUIRED: "Verify your phone number before placing this COD order.",
  ORDER_FAILED: "We couldn't place the order. Please try again.",
};

export async function placeOrderAction(
  _previous: PlaceOrderState,
  formData: FormData,
): Promise<PlaceOrderState> {
  const parsed = placeOrderSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    line1: String(formData.get("line1") ?? ""),
    line2: String(formData.get("line2") ?? ""),
    city: String(formData.get("city") ?? ""),
    state: String(formData.get("state") ?? ""),
    pincode: String(formData.get("pincode") ?? ""),
    paymentMethod: String(formData.get("paymentMethod") ?? "COD"),
    checkoutKey: String(formData.get("checkoutKey") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.paymentMethod === "RAZORPAY") {
    return {
      status: "error",
      message: "Online payment is enabled after Razorpay KYC. Please choose Cash on Delivery.",
    };
  }

  const store = await cookies();
  const token = store.get(CART_COOKIE)?.value;
  if (!token) return { status: "error", message: "Your cart is empty." };

  const session = await auth();
  const result = await createCodOrder({
    token,
    input: { ...parsed.data, customerId: session?.user?.id },
  });

  if (!result.ok) {
    return {
      status: "error",
      message: errorMessages[result.error] ?? errorMessages.ORDER_FAILED,
    };
  }

  store.delete(CART_COOKIE);
  revalidatePath("/", "layout");
  revalidatePath("/cart");
  redirect(`/order/${result.orderId}/confirmation`);
}
