export type PaymentMethodOption = "COD" | "RAZORPAY";

/** GST is included in displayed prices; this extracts the included tax. */
export function calculateIncludedTaxPaise(subtotalPaise: number, ratePct: number): number {
  if (subtotalPaise <= 0 || ratePct <= 0) return 0;
  return Math.round((subtotalPaise * ratePct) / (100 + ratePct));
}

export function calculateShippingPaise(
  subtotalPaise: number,
  ratePaise: number,
  freeAbovePaise: number | null,
): number {
  if (subtotalPaise <= 0) return 0;
  if (freeAbovePaise !== null && subtotalPaise >= freeAbovePaise) return 0;
  return ratePaise;
}

export function calculateCodFeePaise(
  method: PaymentMethodOption,
  feePaise: number,
): number {
  return method === "COD" ? feePaise : 0;
}

export function calculateOrderTotalPaise(
  subtotalPaise: number,
  shippingPaise: number,
  codFeePaise: number,
): number {
  return subtotalPaise + shippingPaise + codFeePaise;
}

export function isCodOrderWithinCapPaise({
  subtotalPaise,
  shippingPaise,
  feePaise,
  capPaise,
}: {
  subtotalPaise: number;
  shippingPaise: number;
  feePaise: number;
  capPaise: number;
}): boolean {
  return subtotalPaise + shippingPaise + feePaise <= capPaise;
}
