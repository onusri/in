import { describe, expect, it } from "vitest";

import { newsletterCsv } from "../../src/features/newsletter/csv";
import {
  newsletterEmailSchema,
  newsletterTokenSchema,
} from "../../src/features/newsletter/schema";

describe("newsletter", () => {
  it("normalizes valid email addresses", () => {
    expect(newsletterEmailSchema.parse("  Hello@Example.COM ")).toBe("hello@example.com");
  });

  it("rejects invalid or empty email addresses", () => {
    expect(newsletterEmailSchema.safeParse("not-an-email").success).toBe(false);
    expect(newsletterEmailSchema.safeParse("").success).toBe(false);
  });

  it("caps email length", () => {
    expect(newsletterEmailSchema.safeParse(`${"a".repeat(250)}@example.com`).success).toBe(false);
  });

  it("accepts cuid-like unsubscribe tokens", () => {
    expect(newsletterTokenSchema.safeParse("cm3x9r4k00000abcd1234efgh").success).toBe(true);
    expect(newsletterTokenSchema.safeParse("../../etc/passwd").success).toBe(false);
  });

  it("sanitizes CSV cells", () => {
    const csv = newsletterCsv([
      {
        email: "=cmd|' /C calc'!A0",
        source: "footer",
        consentAt: new Date("2026-11-22T10:00:00.000Z"),
        createdAt: new Date("2026-11-22T10:00:00.000Z"),
      },
      {
        email: 'a"b@example.com',
        source: "footer",
        consentAt: new Date("2026-11-22T10:00:00.000Z"),
        createdAt: new Date("2026-11-22T10:00:00.000Z"),
      },
    ]);

    expect(csv).toContain(`"'=cmd|' /C calc'!A0"`);
    expect(csv).toContain(`"a""b@example.com"`);
  });
});
