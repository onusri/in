import { describe, expect, it } from "vitest";

import {
  defaultVariantSelection,
  findVariantBySelection,
  isOptionValueAvailable,
} from "../../src/features/catalog/lib/variant-combinations";
import type { ProductOptionGroup, ProductVariantData } from "../../src/features/catalog/queries";

const groups: ProductOptionGroup[] = [
  {
    id: "opt-length",
    name: "Length",
    values: [
      { id: "val-long", value: "Long" },
      { id: "val-short", value: "Short" },
    ],
  },
  {
    id: "opt-finish",
    name: "Finish",
    values: [
      { id: "val-gold", value: "Gold" },
      { id: "val-silver", value: "Silver" },
    ],
  },
];

function variant(
  id: string,
  optionValueIds: string[],
  inStock: boolean,
): ProductVariantData {
  return { id, label: id, pricePaise: 1000, compareAtPricePaise: null, inStock, optionValueIds };
}

const variants = [
  variant("long-gold", ["val-long", "val-gold"], true),
  variant("long-silver", ["val-long", "val-silver"], false),
  variant("short-gold", ["val-short", "val-gold"], true),
];

describe("findVariantBySelection", () => {
  it("resolves the exact matching variant", () => {
    expect(
      findVariantBySelection(variants, { "opt-length": "val-long", "opt-finish": "val-gold" })?.id,
    ).toBe("long-gold");
  });

  it("returns undefined for a combination with no variant", () => {
    expect(
      findVariantBySelection(variants, { "opt-length": "val-short", "opt-finish": "val-silver" }),
    ).toBeUndefined();
  });

  it("does not partially match a subset of values", () => {
    expect(findVariantBySelection(variants, { "opt-length": "val-long" })).toBeUndefined();
  });
});

describe("isOptionValueAvailable", () => {
  it("allows values that keep an in-stock combination", () => {
    expect(
      isOptionValueAvailable(
        variants,
        { "opt-length": "val-long", "opt-finish": "val-gold" },
        "opt-finish",
        "val-gold",
      ),
    ).toBe(true);
  });

  it("blocks values whose only combinations are sold out", () => {
    expect(
      isOptionValueAvailable(
        variants,
        { "opt-length": "val-long", "opt-finish": "val-gold" },
        "opt-finish",
        "val-silver",
      ),
    ).toBe(false);
  });

  it("re-evaluates against the other current choices", () => {
    expect(
      isOptionValueAvailable(
        variants,
        { "opt-length": "val-short", "opt-finish": "val-silver" },
        "opt-finish",
        "val-gold",
      ),
    ).toBe(true);
  });
});

describe("defaultVariantSelection", () => {
  it("prefers the first in-stock variant", () => {
    expect(defaultVariantSelection(groups, variants)).toEqual({
      "opt-length": "val-long",
      "opt-finish": "val-gold",
    });
  });

  it("falls back to the first variant when everything is sold out", () => {
    const soldOut = variants.map((v) => ({ ...v, inStock: false }));
    expect(defaultVariantSelection(groups, soldOut)).toEqual({
      "opt-length": "val-long",
      "opt-finish": "val-gold",
    });
  });

  it("falls back to first values when variants carry no option links", () => {
    const bare: ProductVariantData[] = [
      { id: "sku-1", label: "SKU-1", pricePaise: 1000, compareAtPricePaise: null, inStock: true, optionValueIds: [] },
    ];
    expect(defaultVariantSelection(groups, bare)).toEqual({
      "opt-length": "val-long",
      "opt-finish": "val-gold",
    });
  });
});
