import { describe, expect, it } from "vitest";

import {
  calculateIncludedTaxPaise,
  calculateOrderTotalPaise,
  calculateShippingPaise,
} from "../../src/features/checkout/lib/quote";

describe("checkout quote", () => {
  it("extracts GST from inclusive prices", () => {
    expect(calculateIncludedTaxPaise(100000, 5)).toBe(4762);
    expect(calculateIncludedTaxPaise(0, 5)).toBe(0);
  });

  it("applies free shipping at the threshold", () => {
    expect(calculateShippingPaise(199900, 9900, 199900)).toBe(0);
    expect(calculateShippingPaise(199899, 9900, 199900)).toBe(9900);
  });

  it("sums subtotal and shipping", () => {
    expect(calculateOrderTotalPaise(100000, 9900)).toBe(109900);
  });
});
