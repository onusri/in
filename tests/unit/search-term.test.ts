import { describe, expect, it } from "vitest";

import {
  MAX_SEARCH_LENGTH,
  normalizeSearchTerm,
} from "../../src/features/catalog/lib/search";

describe("normalizeSearchTerm", () => {
  it("trims and collapses whitespace", () => {
    expect(normalizeSearchTerm("  gold   necklace  ")).toBe("gold necklace");
  });

  it("caps the length", () => {
    expect(normalizeSearchTerm("a".repeat(200))).toHaveLength(MAX_SEARCH_LENGTH);
  });

  it("strips LIKE wildcards and escape characters", () => {
    expect(normalizeSearchTerm("%_kundan%")).toBe("kundan");
    expect(normalizeSearchTerm("gold\\necklace")).toBe("gold necklace");
  });

  it("strips control characters", () => {
    expect(normalizeSearchTerm("\u0000gold\u001F")).toBe("gold");
  });
});
