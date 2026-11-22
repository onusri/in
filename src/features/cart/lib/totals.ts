export function calculateSubtotalPaise(
  lines: { unitPricePaise: number; quantity: number }[],
): number {
  return lines.reduce((total, line) => total + line.unitPricePaise * line.quantity, 0);
}

export function calculateShippingPaise(
  subtotalPaise: number,
  freeAbovePaise: number,
  flatPaise: number,
): number {
  if (subtotalPaise <= 0) return 0;
  return subtotalPaise >= freeAbovePaise ? 0 : flatPaise;
}

export function calculateTotalPaise(subtotalPaise: number, shippingPaise: number): number {
  return subtotalPaise + shippingPaise;
}
