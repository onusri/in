import { describe, expect, it } from "vitest";

import { getQuickAddState } from "../../src/features/catalog/lib/quick-add";
import type { ProductVariantData } from "../../src/features/catalog/queries";

function variant(id: string, inStock: boolean): ProductVariantData {
  return {
    id,
    label: id,
    pricePaise: 100_000,
    compareAtPricePaise: null,
    inStock,
    optionValueIds: [],
  };
}

describe("product card quick add", () => {
  it("is unavailable without active variants", () => {
    expect(getQuickAddState([])).toEqual({ mode: "unavailable" });
  });

  it("is unavailable when every variant is out of stock", () => {
    expect(getQuickAddState([variant("a", false), variant("b", false)])).toEqual({
      mode: "unavailable",
    });
  });

  it("adds the only variant directly", () => {
    const state = getQuickAddState([variant("a", true)]);
    expect(state).toEqual({ mode: "direct", variant: variant("a", true) });
  });

  it("asks the shopper to choose when a product has options", () => {
    expect(getQuickAddState([variant("a", true), variant("b", true)])).toEqual({
      mode: "choose",
    });
  });
});
