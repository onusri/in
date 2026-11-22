import { describe, expect, it } from "vitest";

import {
  generateCodOtpCode,
  hashCartToken,
  hashCodOtp,
  verifyCodOtpCode,
} from "../../src/features/checkout/lib/cod-otp";

describe("COD OTP", () => {
  it("uses the fixed dev code outside production", () => {
    expect(generateCodOtpCode()).toEqual({ code: "000000", isDev: true });
  });

  it("verifies only the matching code", () => {
    const { salt, hash } = hashCodOtp("123456");
    expect(verifyCodOtpCode("123456", salt, hash)).toBe(true);
    expect(verifyCodOtpCode("123457", salt, hash)).toBe(false);
  });

  it("salts each OTP hash", () => {
    const first = hashCodOtp("000000");
    const second = hashCodOtp("000000");
    expect(first.salt).not.toBe(second.salt);
    expect(first.hash).not.toBe(second.hash);
  });

  it("binds the proof to a cart token hash", () => {
    expect(hashCartToken("cart-a")).toBe(hashCartToken("cart-a"));
    expect(hashCartToken("cart-a")).not.toBe(hashCartToken("cart-b"));
    expect(hashCartToken("cart-a")).toMatch(/^[a-f0-9]{64}$/);
  });
});
