import { describe, expect, it } from "vitest";

import {
  calculateShippingPaise,
  calculateSubtotalPaise,
  calculateTotalPaise,
} from "../../src/features/cart/lib/totals";

describe("cart totals", () => {
  it("sums line totals", () => {
    expect(
      calculateSubtotalPaise([
        { unitPricePaise: 189900, quantity: 1 },
        { unitPricePaise: 249900, quantity: 2 },
      ]),
    ).toBe(689700);
  });

  it("charges flat shipping below the threshold", () => {
    expect(calculateShippingPaise(100000, 199900, 9900)).toBe(9900);
  });

  it("gives free shipping at or above the threshold", () => {
    expect(calculateShippingPaise(199900, 199900, 9900)).toBe(0);
    expect(calculateShippingPaise(250000, 199900, 9900)).toBe(0);
  });

  it("has no shipping for an empty cart", () => {
    expect(calculateShippingPaise(0, 199900, 9900)).toBe(0);
  });

  it("adds shipping to the total", () => {
    expect(calculateTotalPaise(100000, 9900)).toBe(109900);
  });
});
