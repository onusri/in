import { randomBytes } from "node:crypto";

import {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  type Prisma,
} from "@prisma/client";

import { getDb } from "@/lib/db";
import { getSetting } from "@/lib/settings";

import { findVerifiedCodOtp } from "./cod-otp-service";
import {
  calculateCodFeePaise,
  calculateIncludedTaxPaise,
  calculateOrderTotalPaise,
  calculateShippingPaise,
  isCodOrderWithinCapPaise,
  type PaymentMethodOption,
} from "./lib/quote";

export type CheckoutQuote = {
  serviceable: boolean;
  codAvailable: boolean;
  codOtpRequired: boolean;
  subtotalPaise: number;
  shippingPaise: number;
  codFeePaise: number;
  taxPaise: number;
  taxRatePct: number;
  totalPaise: number;
  freeShippingRemainingPaise: number;
};

export type QuoteError =
  | "INVALID_PINCODE"
  | "EMPTY_CART"
  | "OUT_OF_STOCK"
  | "NOT_SERVICEABLE"
  | "NO_SHIPPING_RATE"
  | "COD_UNAVAILABLE";

export type PlaceOrderInput = {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: PaymentMethodOption;
  checkoutKey: string;
  customerId?: string;
};

export type PlaceOrderResult = { ok: true; orderId: string } | { ok: false; error: string };

const cartInclude = {
  items: {
    include: {
      variant: {
        include: {
          inventory: true,
          optionValues: { include: { optionValue: true } },
          product: {
            include: {
              images: { orderBy: { position: "asc" as const }, take: 1 },
            },
          },
        },
      },
    },
  },
} satisfies Prisma.CartInclude;

function generateOrderNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `ONU-${date}-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function quoteCart({
  token,
  pincode,
  paymentMethod,
}: {
  token: string;
  pincode: string;
  paymentMethod: PaymentMethodOption;
}): Promise<{ ok: true; quote: CheckoutQuote } | { ok: false; error: QuoteError }> {
  if (!/^\d{6}$/.test(pincode)) return { ok: false, error: "INVALID_PINCODE" };

  const db = getDb();
  const cart = await db.cart.findUnique({ where: { token }, include: cartInclude });
  if (!cart || cart.items.length === 0) return { ok: false, error: "EMPTY_CART" };

  let subtotalPaise = 0;
  for (const item of cart.items) {
    if (
      !item.variant.isActive ||
      item.variant.product.status !== "PUBLISHED" ||
      item.variant.product.deletedAt
    ) {
      return { ok: false, error: "OUT_OF_STOCK" };
    }

    const available = item.variant.inventory
      ? item.variant.inventory.quantity - item.variant.inventory.reserved
      : 0;
    if (available < item.quantity) return { ok: false, error: "OUT_OF_STOCK" };
    subtotalPaise += item.variant.pricePaise * item.quantity;
  }

  const zones = await db.shippingZone.findMany({
    where: { isActive: true },
    include: { rates: { orderBy: { minOrderPaise: "desc" } } },
  });
  const zone = zones.find(
    (candidate) => candidate.pincodes.length === 0 || candidate.pincodes.includes(pincode),
  );
  if (!zone) return { ok: false, error: "NOT_SERVICEABLE" };

  const rate = zone.rates.find((candidate) => subtotalPaise >= candidate.minOrderPaise) ??
    zone.rates[0];
  if (!rate) return { ok: false, error: "NO_SHIPPING_RATE" };

  const shippingPaise = calculateShippingPaise(
    subtotalPaise,
    rate.ratePaise,
    rate.freeAbovePaise ?? null,
  );
  const freeAbove = rate.freeAbovePaise ?? null;
  const freeShippingRemainingPaise =
    freeAbove !== null && subtotalPaise < freeAbove ? freeAbove - subtotalPaise : 0;

  const taxRatePct = await getSetting("tax.defaultRatePct");
  const taxPaise = calculateIncludedTaxPaise(subtotalPaise, taxRatePct);

  const codEnabled = await getSetting("cod.enabled");
  const codCapPaise = await getSetting("cod.capPaise");
  const codRules = await db.codRule.findMany({ where: { isActive: true } });
  const codRule = codRules.find(
    (candidate) => candidate.pincodes.length === 0 || candidate.pincodes.includes(pincode),
  );
  const codFeeCandidate = codRule ? calculateCodFeePaise("COD", codRule.feePaise) : 0;
  const codAvailable =
    codEnabled &&
    Boolean(codRule) &&
    isCodOrderWithinCapPaise({
      subtotalPaise,
      shippingPaise,
      feePaise: codFeeCandidate,
      capPaise: codCapPaise,
    });
  const codFeePaise = codRule && codAvailable
    ? calculateCodFeePaise(paymentMethod, codRule.feePaise)
    : 0;
  const totalPaise = calculateOrderTotalPaise(subtotalPaise, shippingPaise, codFeePaise);

  return {
    ok: true,
    quote: {
      serviceable: true,
      codAvailable,
      codOtpRequired: codAvailable && Boolean(codRule?.otpRequired),
      subtotalPaise,
      shippingPaise,
      codFeePaise,
      taxPaise,
      taxRatePct,
      totalPaise,
      freeShippingRemainingPaise,
    },
  };
}

export async function createCodOrder({
  token,
  input,
}: {
  token: string;
  input: PlaceOrderInput;
}): Promise<PlaceOrderResult> {
  const db = getDb();

  const idempotent = await db.order.findUnique({
    where: { checkoutKey: input.checkoutKey },
  });
  if (idempotent) return { ok: true, orderId: idempotent.id };

  const quoteResult = await quoteCart({ token, pincode: input.pincode, paymentMethod: "COD" });
  if (!quoteResult.ok) return { ok: false, error: quoteResult.error };

  const quote = quoteResult.quote;
  if (!quote.codAvailable) return { ok: false, error: "COD_UNAVAILABLE" };

  const codOtp = quote.codOtpRequired
    ? await findVerifiedCodOtp({ token, phone: input.phone })
    : null;
  if (quote.codOtpRequired && !codOtp) return { ok: false, error: "OTP_REQUIRED" };

  try {
    const order = await db.$transaction(async (tx) => {
      const duplicate = await tx.order.findUnique({
        where: { checkoutKey: input.checkoutKey },
      });
      if (duplicate) return duplicate;

      const cart = await tx.cart.findUnique({ where: { token }, include: cartInclude });
      if (!cart || cart.items.length === 0) throw new Error("EMPTY_CART");

      const subtotalPaise = cart.items.reduce(
        (total, item) => total + item.variant.pricePaise * item.quantity,
        0,
      );
      if (subtotalPaise !== quote.subtotalPaise) throw new Error("CART_CHANGED");

      if (codOtp) {
        const claimed = await tx.codOtp.updateMany({
          where: { id: codOtp.id, usedAt: null, verifiedAt: { not: null } },
          data: { usedAt: new Date() },
        });
        if (claimed.count !== 1) throw new Error("OTP_REQUIRED");
      }

      const address = {
        name: input.name,
        phone: input.phone,
        email: input.email,
        line1: input.line1,
        line2: input.line2 ?? "",
        city: input.city,
        state: input.state,
        pincode: input.pincode,
        country: "IN",
      };

      const created = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          checkoutKey: input.checkoutKey,
          customerId: input.customerId ?? null,
          status: OrderStatus.CONFIRMED,
          paymentMethod: PaymentMethod.COD,
          subtotalPaise,
          shippingPaise: quote.shippingPaise,
          codFeePaise: quote.codFeePaise,
          taxPaise: quote.taxPaise,
          totalPaise: quote.totalPaise,
          currency: "INR",
          shippingAddress: address,
          billingAddress: address,
          items: {
            create: cart.items.map((item) => {
              const image = item.variant.product.images[0];
              const variantLabel =
                item.variant.optionValues
                  .map((entry) => entry.optionValue.value)
                  .sort()
                  .join(" / ") || item.variant.sku;

              return {
                variantId: item.variantId,
                productId: item.variant.productId,
                title: item.variant.product.title,
                variantLabel,
                sku: item.variant.sku,
                imageUrl: image?.url ?? null,
                unitPricePaise: item.variant.pricePaise,
                quantity: item.quantity,
                lineTotalPaise: item.variant.pricePaise * item.quantity,
                taxRatePct: quote.taxRatePct,
              };
            }),
          },
        },
      });

      for (const item of cart.items) {
        const rows = await tx.$queryRaw<{ quantity: number; reserved: number }[]>`
          SELECT "quantity", "reserved"
          FROM "Inventory"
          WHERE "variantId" = ${item.variantId}
          FOR UPDATE
        `;
        const inventory = rows[0];
        if (!inventory || inventory.quantity - inventory.reserved < item.quantity) {
          throw new Error("OUT_OF_STOCK");
        }

        await tx.inventory.update({
          where: { variantId: item.variantId },
          data: { quantity: { decrement: item.quantity } },
        });
      }

      await tx.payment.create({
        data: {
          orderId: created.id,
          provider: "cod",
          status: PaymentStatus.CREATED,
          amountPaise: quote.totalPaise,
          method: "COD",
        },
      });

      await tx.orderEvent.createMany({
        data: [
          { orderId: created.id, type: "PLACED", message: "Order placed" },
          { orderId: created.id, type: "CONFIRMED", message: "Cash on Delivery confirmed" },
        ],
      });

      await tx.cart.delete({ where: { id: cart.id } });

      return created;
    });

    return { ok: true, orderId: order.id };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (["EMPTY_CART", "OUT_OF_STOCK", "CART_CHANGED", "OTP_REQUIRED"].includes(message)) {
      return { ok: false, error: message };
    }

    const raced = await db.order.findUnique({
      where: { checkoutKey: input.checkoutKey },
    });
    if (raced) return { ok: true, orderId: raced.id };

    return { ok: false, error: "ORDER_FAILED" };
  }
}
