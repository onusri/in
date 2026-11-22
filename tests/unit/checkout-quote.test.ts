import { describe, expect, it } from "vitest";

import {
  calculateCodFeePaise,
  calculateIncludedTaxPaise,
  calculateOrderTotalPaise,
  calculateShippingPaise,
  isCodOrderWithinCapPaise,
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

  it("charges the COD fee only for COD", () => {
    expect(calculateCodFeePaise("COD", 4900)).toBe(4900);
    expect(calculateCodFeePaise("RAZORPAY", 4900)).toBe(0);
  });

  it("sums subtotal, shipping, and COD fee", () => {
    expect(calculateOrderTotalPaise(100000, 9900, 4900)).toBe(114800);
  });

  it("applies the COD cap to the payable total", () => {
    expect(
      isCodOrderWithinCapPaise({
        subtotalPaise: 990000,
        shippingPaise: 0,
        feePaise: 4900,
        capPaise: 1000000,
      }),
    ).toBe(true);
    expect(
      isCodOrderWithinCapPaise({
        subtotalPaise: 995200,
        shippingPaise: 0,
        feePaise: 4900,
        capPaise: 1000000,
      }),
    ).toBe(false);
    expect(
      isCodOrderWithinCapPaise({
        subtotalPaise: 1000000,
        shippingPaise: 0,
        feePaise: 0,
        capPaise: 1000000,
      }),
    ).toBe(true);
  });
});
