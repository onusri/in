import { describe, expect, it } from "vitest";

import {
  getCategoryState,
  parseCategorySortOrder,
} from "../../src/features/admin/lib/category-input";

describe("admin category input", () => {
  it("parses sort order values", () => {
    expect(parseCategorySortOrder("0")).toBe(0);
    expect(parseCategorySortOrder(" 5 ")).toBe(5);
    expect(parseCategorySortOrder("999")).toBe(999);
    expect(parseCategorySortOrder("")).toBeNull();
    expect(parseCategorySortOrder("1000")).toBeNull();
    expect(parseCategorySortOrder("-1")).toBeNull();
    expect(parseCategorySortOrder("1.5")).toBeNull();
    expect(parseCategorySortOrder("abc")).toBeNull();
  });

  it("derives the category state", () => {
    expect(getCategoryState({ isActive: true, deletedAt: null })).toBe("live");
    expect(getCategoryState({ isActive: false, deletedAt: null })).toBe("inactive");
    expect(getCategoryState({ isActive: true, deletedAt: new Date() })).toBe("archived");
    expect(getCategoryState({ isActive: false, deletedAt: new Date() })).toBe("archived");
  });
});
