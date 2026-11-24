import type { ProductCardData } from "../queries";

export type CatalogFilterParams = {
  sort?: string;
  price?: string;
  availability?: string;
};

export function priceRange(price?: string): { minPaise?: number; maxPaise?: number } {
  if (price === "under-10k") return { maxPaise: 1_000_000 };
  if (price === "10k-25k") return { minPaise: 1_000_000, maxPaise: 2_500_000 };
  if (price === "25k-50k") return { minPaise: 2_500_000, maxPaise: 5_000_000 };
  if (price === "over-50k") return { minPaise: 5_000_000 };
  return {};
}

export function filterCatalogProducts(
  products: ProductCardData[],
  { sort, price, availability }: CatalogFilterParams,
): ProductCardData[] {
  const { minPaise, maxPaise } = priceRange(price);

  let visible = products.filter((product) => {
    if (minPaise !== undefined && product.pricePaise < minPaise) return false;
    if (maxPaise !== undefined && product.pricePaise > maxPaise) return false;
    if (availability === "in-stock" && !product.inStock) return false;
    if (availability === "made-to-order" && !product.isMadeToOrder) return false;
    return true;
  });

  if (sort === "price-asc") {
    visible = [...visible].sort((a, b) => a.pricePaise - b.pricePaise);
  }
  if (sort === "price-desc") {
    visible = [...visible].sort((a, b) => b.pricePaise - a.pricePaise);
  }

  return visible;
}
