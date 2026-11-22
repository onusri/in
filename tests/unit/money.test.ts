import { describe, expect, it } from "vitest";

import { formatInr, paiseToRupees, rupeesToPaise } from "../../src/lib/money";

describe("money", () => {
  it("converts rupees to paise", () => {
    expect(rupeesToPaise(1999)).toBe(199900);
  });

  it("converts paise to rupees", () => {
    expect(paiseToRupees(199900)).toBe(1999);
  });

  it("formats INR with Indian digit grouping", () => {
    expect(formatInr(12500000)).toBe("₹1,25,000");
  });
});
