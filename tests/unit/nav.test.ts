import { describe, expect, it } from "vitest";

import { pickCollectionNavLinks, toCategoryNavLinks } from "../../src/features/catalog/lib/nav";

describe("catalogue nav links", () => {
  it("maps categories to shop links in order", () => {
    expect(
      toCategoryNavLinks([
        { name: "Necklaces & Golpota", slug: "necklaces" },
        { name: "Rings", slug: "rings" },
      ]),
    ).toEqual([
      { label: "Necklaces & Golpota", href: "/shop/necklaces" },
      { label: "Rings", href: "/shop/rings" },
    ]);
  });

  it("prefers festive, new arrivals, then bridal", () => {
    const collections = [
      { name: "Bridal", slug: "bridal" },
      { name: "Copper Bridal Sets", slug: "copper-bridal-sets" },
      { name: "Festive", slug: "festive" },
      { name: "New Arrivals", slug: "new-arrivals" },
    ];

    expect(pickCollectionNavLinks(collections)).toEqual([
      { label: "Festive", href: "/collections/festive" },
      { label: "New Arrivals", href: "/collections/new-arrivals" },
      { label: "Bridal", href: "/collections/bridal" },
    ]);
  });

  it("fills from the remaining live collections and respects the limit", () => {
    const collections = [
      { name: "Bridal", slug: "bridal" },
      { name: "Copper Bridal Sets", slug: "copper-bridal-sets" },
      { name: "Kesaxun", slug: "kesaxun" },
    ];

    expect(pickCollectionNavLinks(collections, 2)).toEqual([
      { label: "Bridal", href: "/collections/bridal" },
      { label: "Copper Bridal Sets", href: "/collections/copper-bridal-sets" },
    ]);
  });

  it("skips missing preferred slugs without duplicating entries", () => {
    const collections = [
      { name: "New Arrivals", slug: "new-arrivals" },
      { name: "Golpota", slug: "golpota" },
    ];

    expect(pickCollectionNavLinks(collections)).toEqual([
      { label: "New Arrivals", href: "/collections/new-arrivals" },
      { label: "Golpota", href: "/collections/golpota" },
    ]);
  });

  it("returns no links for a zero limit", () => {
    expect(pickCollectionNavLinks([{ name: "Bridal", slug: "bridal" }], 0)).toEqual([]);
  });
});
