import { describe, expect, it } from "vitest";

import {
  nameSchema,
  passwordPairSchema,
  passwordSchema,
  resetPasswordSchema,
} from "../../src/features/accounts/profile-schema";

describe("profile schemas", () => {
  it("trims and accepts a name", () => {
    expect(nameSchema.parse("  Anjali Gogoi  ")).toBe("Anjali Gogoi");
  });

  it("rejects empty and overly long names", () => {
    expect(nameSchema.safeParse("").success).toBe(false);
    expect(nameSchema.safeParse("   ").success).toBe(false);
    expect(nameSchema.safeParse("a".repeat(81)).success).toBe(false);
  });

  it("enforces the password length range", () => {
    expect(passwordSchema.safeParse("short").success).toBe(false);
    expect(passwordSchema.safeParse("12345678").success).toBe(true);
    expect(passwordSchema.safeParse("a".repeat(73)).success).toBe(false);
  });

  it("rejects mismatched password confirmation", () => {
    const result = passwordPairSchema.safeParse({
      password: "strongpass1",
      confirmPassword: "strongpass2",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.confirmPassword).toContain("Passwords do not match.");
    }
  });

  it("validates the reset form", () => {
    const valid = resetPasswordSchema.safeParse({
      identifier: "9876543210",
      code: "000000",
      password: "strongpass1",
      confirmPassword: "strongpass1",
    });
    expect(valid.success).toBe(true);

    const invalid = resetPasswordSchema.safeParse({
      identifier: "",
      code: "",
      password: "short",
      confirmPassword: "different",
    });
    expect(invalid.success).toBe(false);
  });
});
