import { describe, expect, it } from "vitest";

import {
  buildSku,
  formatRupeesInput,
  isValidImageUrl,
  isValidSku,
  parseInventoryQuantity,
  parseLeadTimeDays,
  parseRupeesToPaise,
  slugifyProduct,
} from "../../src/features/admin/lib/product-input";

describe("admin product input", () => {
  it("normalises product slugs", () => {
    expect(slugifyProduct("Kundan Jhumka Earrings")).toBe("kundan-jhumka-earrings");
    expect(slugifyProduct("  Red & Gold  ")).toBe("red-gold");
    expect(slugifyProduct("Dhulbiri Necklace")).toBe("dhulbiri-necklace");
  });

  it("parses rupee inputs into paise", () => {
    expect(parseRupeesToPaise("2499")).toBe(249900);
    expect(parseRupeesToPaise("2,499.50")).toBe(249950);
    expect(parseRupeesToPaise("0")).toBeNull();
    expect(parseRupeesToPaise("1.999")).toBeNull();
    expect(parseRupeesToPaise("-1")).toBeNull();
    expect(parseRupeesToPaise("1000000")).toBe(100_000_000);
    expect(parseRupeesToPaise("1000001")).toBeNull();
  });

  it("formats paise for the editor", () => {
    expect(formatRupeesInput(249900)).toBe("2499");
    expect(formatRupeesInput(249950)).toBe("2499.50");
    expect(formatRupeesInput(249905)).toBe("2499.05");
  });

  it("parses inventory quantities", () => {
    expect(parseInventoryQuantity("0")).toBe(0);
    expect(parseInventoryQuantity("12")).toBe(12);
    expect(parseInventoryQuantity("-1")).toBeNull();
    expect(parseInventoryQuantity("1.5")).toBeNull();
    expect(parseInventoryQuantity("1000001")).toBeNull();
  });

  it("parses lead times", () => {
    expect(parseLeadTimeDays("21")).toBe(21);
    expect(parseLeadTimeDays("")).toBeNull();
    expect(parseLeadTimeDays("0")).toBeNull();
    expect(parseLeadTimeDays("1.5")).toBeNull();
  });

  it("generates and validates SKUs", () => {
    expect(buildSku("dhulbiri-necklace", "M", 0)).toBe("ONU-DHULBIRI-NECKLACE-M");
    expect(buildSku("dhulbiri necklace", "Gold / Tone", 0)).toBe("ONU-DHULBIRI-NECKLACE-GOLD-TONE");
    expect(isValidSku("ONU-DHULBIRI-NECKLACE-M")).toBe(true);
    expect(isValidSku("bad sku")).toBe(false);
    expect(isValidSku("-LEADING")).toBe(false);
  });

  it("accepts local or ImageKit image URLs only", () => {
    expect(isValidImageUrl("/images/products/test.jpg")).toBe(true);
    expect(isValidImageUrl("https://ik.imagekit.io/onusri/test.jpg")).toBe(true);
    expect(isValidImageUrl("https://cdn.example.com/test.jpg")).toBe(false);
    expect(isValidImageUrl("javascript:alert(1)")).toBe(false);
    expect(isValidImageUrl("ftp://example.com/test.jpg")).toBe(false);
  });
});
