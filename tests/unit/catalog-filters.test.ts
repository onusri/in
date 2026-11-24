import { describe, expect, it } from "vitest";

import { filterCatalogProducts, priceRange } from "../../src/features/catalog/lib/filter-params";
import type { ProductCardData } from "../../src/features/catalog/queries";

function product(overrides: Partial<ProductCardData> = {}): ProductCardData {
  return {
    id: "p1",
    title: "Test piece",
    slug: "test-piece",
    shortDescription: null,
    pricePaise: 100_000,
    compareAtPricePaise: null,
    imageUrl: "/images/placeholder.svg",
    imageAlt: "Test piece",
    categoryName: "Rings",
    isMadeToOrder: false,
    isNew: true,
    inStock: true,
    variants: [],
    ...overrides,
  };
}

describe("catalog filter params", () => {
  it("maps price buckets to paise ranges", () => {
    expect(priceRange("under-10k")).toEqual({ maxPaise: 1_000_000 });
    expect(priceRange("10k-25k")).toEqual({ minPaise: 1_000_000, maxPaise: 2_500_000 });
    expect(priceRange("over-50k")).toEqual({ minPaise: 5_000_000 });
    expect(priceRange()).toEqual({});
  });

  it("filters by price and availability", () => {
    const products = [
      product({ id: "a", pricePaise: 500_000, inStock: true, isMadeToOrder: true }),
      product({ id: "b", pricePaise: 2_000_000, inStock: false }),
      product({ id: "c", pricePaise: 6_000_000, isMadeToOrder: false }),
    ];

    expect(filterCatalogProducts(products, { price: "under-10k" }).map((p) => p.id)).toEqual(["a"]);
    expect(filterCatalogProducts(products, { availability: "in-stock" }).map((p) => p.id)).toEqual([
      "a",
      "c",
    ]);
    expect(
      filterCatalogProducts(products, { availability: "made-to-order" }).map((p) => p.id),
    ).toEqual(["a"]);
  });

  it("sorts by price without mutating the source", () => {
    const products = [product({ id: "a", pricePaise: 300 }), product({ id: "b", pricePaise: 100 })];

    expect(filterCatalogProducts(products, { sort: "price-asc" }).map((p) => p.id)).toEqual([
      "b",
      "a",
    ]);
    expect(products.map((p) => p.id)).toEqual(["a", "b"]);
  });
});
