import { describe, expect, it } from "vitest";

import { normalizeIdentifier } from "../../src/features/accounts/lib/identifier";

describe("normalizeIdentifier", () => {
  it("normalises emails", () => {
    expect(normalizeIdentifier("  User@Example.COM ")).toEqual({ email: "user@example.com" });
  });

  it("normalises Indian phone numbers", () => {
    expect(normalizeIdentifier("+91 98765 43210")).toEqual({ phone: "9876543210" });
    expect(normalizeIdentifier("09876543210")).toEqual({ phone: "9876543210" });
  });

  it("rejects invalid identifiers", () => {
    expect(normalizeIdentifier("not-an-account")).toBeNull();
    expect(normalizeIdentifier("12345")).toBeNull();
  });
});
