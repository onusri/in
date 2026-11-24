import { describe, expect, it } from "vitest";

import {
  buildShopFilterOptions,
  buildShopFilterQuery,
  filterShopProducts,
  getActiveShopFilterCount,
  getShopFacetCounts,
  parseShopFilterQuery,
  sortShopProducts,
} from "../../src/features/catalog/lib/shop-filter";
import type { ShopProduct } from "../../src/features/catalog/queries";

function product(overrides: Partial<ShopProduct> = {}): ShopProduct {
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
    categorySlug: "rings",
    categorySortOrder: 5,
    collections: [],
    occasion: null,
    isFeatured: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    salesCount: 0,
    ...overrides,
  };
}

const products = [
  product({
    id: "a",
    categorySlug: "rings",
    categoryName: "Rings",
    categorySortOrder: 5,
    collections: [{ name: "Festive", slug: "festive" }],
    occasion: "Festive",
    pricePaise: 100_000,
    isFeatured: true,
    createdAt: "2026-01-03T00:00:00.000Z",
    salesCount: 5,
  }),
  product({
    id: "b",
    categorySlug: "necklaces",
    categoryName: "Necklaces",
    categorySortOrder: 1,
    collections: [{ name: "Bridal", slug: "bridal" }],
    occasion: "Festive",
    isMadeToOrder: true,
    inStock: false,
    pricePaise: 200_000,
    createdAt: "2026-01-02T00:00:00.000Z",
    salesCount: 10,
  }),
  product({
    id: "c",
    categorySlug: "earrings",
    categoryName: "Earrings",
    categorySortOrder: 2,
    collections: [{ name: "Festive", slug: "festive" }],
    occasion: "Everyday",
    pricePaise: 300_000,
    createdAt: "2026-01-01T00:00:00.000Z",
  }),
];

describe("shop filters", () => {
  it("builds dynamic bounds and category order from products", () => {
    const options = buildShopFilterOptions(products);

    expect(options.bounds).toEqual({ minPrice: 1_000, maxPrice: 3_000 });
    expect(options.categories.map((category) => category.value)).toEqual([
      "necklaces",
      "earrings",
      "rings",
    ]);
    expect(options.collections.map((collection) => collection.value)).toEqual([
      "bridal",
      "festive",
    ]);
    expect(options.occasions.map((occasion) => occasion.value)).toEqual(["everyday", "festive"]);
  });

  it("uses OR within a group and AND between groups", () => {
    const state = {
      ...parseShopFilterQuery({}, products),
      categories: ["rings", "necklaces"],
    };

    expect(filterShopProducts(products, state).map((entry) => entry.id)).toEqual(["a", "b"]);

    expect(
      filterShopProducts(products, {
        ...state,
        categories: ["rings", "necklaces"],
        collections: ["bridal"],
      }).map((entry) => entry.id),
    ).toEqual(["b"]);

    expect(
      filterShopProducts(products, {
        ...state,
        availability: ["made-to-order" as const],
      }).map((entry) => entry.id),
    ).toEqual(["b"]);

    expect(
      filterShopProducts(products, {
        ...parseShopFilterQuery({}, products),
        minPrice: 1_500,
        maxPrice: 3_000,
      }).map((entry) => entry.id),
    ).toEqual(["b", "c"]);
  });

  it("counts facets against the other active groups", () => {
    const options = buildShopFilterOptions(products);
    const state = {
      ...parseShopFilterQuery({}, products),
      categories: ["rings"],
      collections: ["festive"],
    };
    const counts = getShopFacetCounts(products, state, options);

    expect(counts.categories.rings).toBe(1);
    expect(counts.categories.earrings).toBe(1);
    expect(counts.categories.necklaces).toBe(0);
    expect(counts.collections.festive).toBe(1);
    expect(counts.collections.bridal).toBe(0);
    expect(counts.availability["in-stock"]).toBe(1);
    expect(counts.availability["made-to-order"]).toBe(0);
  });

  it("sorts without changing the source array", () => {
    expect(sortShopProducts(products, "price-asc").map((entry) => entry.id)).toEqual([
      "a",
      "b",
      "c",
    ]);
    expect(sortShopProducts(products, "price-desc").map((entry) => entry.id)).toEqual([
      "c",
      "b",
      "a",
    ]);
    expect(sortShopProducts(products, "newest").map((entry) => entry.id)).toEqual(["a", "b", "c"]);
    expect(sortShopProducts(products, "bestselling").map((entry) => entry.id)).toEqual([
      "b",
      "a",
      "c",
    ]);
    expect(sortShopProducts(products, "featured").map((entry) => entry.id)).toEqual([
      "a",
      "b",
      "c",
    ]);
    expect(products.map((entry) => entry.id)).toEqual(["a", "b", "c"]);
  });

  it("parses and serialises multi-value URL state, clamping price", () => {
    const state = parseShopFilterQuery(
      {
        sort: "price-desc",
        category: "rings,unknown",
        collection: "festive",
        availability: "in-stock,made-to-order",
        occasion: "festive",
        minPrice: "1200",
        maxPrice: "99999",
      },
      products,
    );

    expect(state.sort).toBe("price-desc");
    expect(state.categories).toEqual(["rings"]);
    expect(state.collections).toEqual(["festive"]);
    expect(state.availability).toEqual(["in-stock", "made-to-order"]);
    expect(state.occasions).toEqual(["festive"]);
    expect(state.minPrice).toBe(1_200);
    expect(state.maxPrice).toBe(3_000);

    const query = buildShopFilterQuery(state, { minPrice: 1_000, maxPrice: 3_000 });
    expect(query).toContain("sort=price-desc");
    expect(query).toContain("category=rings");
    expect(query).toContain("collection=festive");
    expect(query).toContain("availability=in-stock%2Cmade-to-order");
    expect(query).toContain("occasion=festive");
    expect(query).toContain("minPrice=1200");
    expect(query).toContain("maxPrice=3000");
    expect(getActiveShopFilterCount(state, { minPrice: 1_000, maxPrice: 3_000 })).toBe(6);
  });

  it("defaults to featured with the full price range", () => {
    const state = parseShopFilterQuery({}, products);
    const bounds = { minPrice: 1_000, maxPrice: 3_000 };

    expect(state.sort).toBe("featured");
    expect(state.categories).toEqual([]);
    expect(state.minPrice).toBe(1_000);
    expect(state.maxPrice).toBe(3_000);
    expect(buildShopFilterQuery(state, bounds)).toBe("");
    expect(getActiveShopFilterCount(state, bounds)).toBe(0);
  });
});
