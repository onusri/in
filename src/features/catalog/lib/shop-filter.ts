import { formatInr } from "../../../lib/money";

import type { ShopProduct } from "../queries";

export const SHOP_SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest Arrivals" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "bestselling", label: "Bestselling" },
] as const;

export type ShopSort = (typeof SHOP_SORT_OPTIONS)[number]["value"];

export const SHOP_AVAILABILITY_OPTIONS = [
  { value: "in-stock", label: "In Stock" },
  { value: "made-to-order", label: "Made to Order" },
] as const;

export type ShopAvailability = (typeof SHOP_AVAILABILITY_OPTIONS)[number]["value"];

export type ShopFacetOption = {
  value: string;
  label: string;
};

export type ShopPriceBounds = {
  minPrice: number;
  maxPrice: number;
};

export type ShopFilterOptions = {
  bounds: ShopPriceBounds;
  categories: ShopFacetOption[];
  collections: ShopFacetOption[];
  occasions: ShopFacetOption[];
  availability: ShopFacetOption[];
};

export type ShopFilterState = {
  sort: ShopSort;
  categories: string[];
  collections: string[];
  availability: ShopAvailability[];
  occasions: string[];
  minPrice: number;
  maxPrice: number;
};

export type ShopFacetCounts = {
  categories: Record<string, number>;
  collections: Record<string, number>;
  occasions: Record<string, number>;
  availability: Record<ShopAvailability, number>;
};

export type ShopFilterGroup = "categories" | "collections" | "availability" | "occasions";

export type ShopFilterQuery = Record<string, string | string[] | undefined>;

export type ActiveShopFilterChip = {
  id: string;
  group: ShopFilterGroup | "price";
  value?: string;
  label: string;
};

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function queryValues(value: string | string[] | undefined): string[] {
  const raw = Array.isArray(value) ? value : value === undefined ? [] : [value];
  return Array.from(
    new Set(
      raw
        .flatMap((entry) => entry.split(","))
        .map((entry) => entry.trim())
        .filter(Boolean),
    ),
  );
}

function queryInteger(value: string | string[] | undefined): number | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === undefined || raw.trim() === "") return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? Math.trunc(parsed) : undefined;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function getShopPriceBounds(products: ShopProduct[]): ShopPriceBounds {
  if (products.length === 0) return { minPrice: 0, maxPrice: 0 };

  const prices = products.map((product) => product.pricePaise);
  return {
    minPrice: Math.floor(Math.min(...prices) / 100),
    maxPrice: Math.ceil(Math.max(...prices) / 100),
  };
}

export function buildShopFilterOptions(products: ShopProduct[]): ShopFilterOptions {
  const categoryMap = new Map<string, { label: string; sortOrder: number }>();
  const collectionMap = new Map<string, string>();
  const occasionMap = new Map<string, string>();

  for (const product of products) {
    const currentCategory = categoryMap.get(product.categorySlug);
    if (!currentCategory || product.categorySortOrder < currentCategory.sortOrder) {
      categoryMap.set(product.categorySlug, {
        label: product.categoryName,
        sortOrder: product.categorySortOrder,
      });
    }

    for (const collection of product.collections) {
      collectionMap.set(collection.slug, collection.name);
    }

    if (product.occasion) {
      occasionMap.set(slugify(product.occasion), product.occasion.trim());
    }
  }

  const categories = Array.from(categoryMap.entries())
    .sort(([, a], [, b]) => a.sortOrder - b.sortOrder || a.label.localeCompare(b.label))
    .map(([value, entry]) => ({ value, label: entry.label }));

  const collections = Array.from(collectionMap.entries())
    .sort(([, a], [, b]) => a.localeCompare(b))
    .map(([value, label]) => ({ value, label }));

  const occasions = Array.from(occasionMap.entries())
    .sort(([, a], [, b]) => a.localeCompare(b))
    .map(([value, label]) => ({ value, label }));

  return {
    bounds: getShopPriceBounds(products),
    categories,
    collections,
    occasions,
    availability: SHOP_AVAILABILITY_OPTIONS.map((option) => ({ ...option })),
  };
}

export function parseShopFilterQuery(
  query: ShopFilterQuery,
  products: ShopProduct[],
): ShopFilterState {
  const options = buildShopFilterOptions(products);
  const categoryValues = new Set(options.categories.map((option) => option.value));
  const collectionValues = new Set(options.collections.map((option) => option.value));
  const occasionValues = new Set(options.occasions.map((option) => option.value));
  const availabilityValues = new Set<string>(options.availability.map((option) => option.value));

  const sortValue = Array.isArray(query.sort) ? query.sort[0] : query.sort;
  const sort = SHOP_SORT_OPTIONS.some((option) => option.value === sortValue)
    ? (sortValue as ShopSort)
    : "featured";

  const categories = queryValues(query.category).filter((value) => categoryValues.has(value));
  const collections = queryValues(query.collection).filter((value) => collectionValues.has(value));
  const occasions = queryValues(query.occasion).filter((value) => occasionValues.has(value));
  const availability = queryValues(query.availability).filter((value): value is ShopAvailability =>
    availabilityValues.has(value),
  );

  const parsedMin = queryInteger(query.minPrice);
  const parsedMax = queryInteger(query.maxPrice);
  let minPrice = clamp(
    parsedMin ?? options.bounds.minPrice,
    options.bounds.minPrice,
    options.bounds.maxPrice,
  );
  let maxPrice = clamp(
    parsedMax ?? options.bounds.maxPrice,
    options.bounds.minPrice,
    options.bounds.maxPrice,
  );

  if (minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  return {
    sort,
    categories,
    collections,
    availability,
    occasions,
    minPrice,
    maxPrice,
  };
}

export function isPriceFilterActive(
  state: Pick<ShopFilterState, "minPrice" | "maxPrice">,
  bounds: ShopPriceBounds,
): boolean {
  return state.minPrice > bounds.minPrice || state.maxPrice < bounds.maxPrice;
}

export function buildShopFilterQuery(state: ShopFilterState, bounds: ShopPriceBounds): string {
  const params = new URLSearchParams();

  if (state.sort !== "featured") params.set("sort", state.sort);
  if (state.categories.length > 0) params.set("category", state.categories.join(","));
  if (state.collections.length > 0) params.set("collection", state.collections.join(","));
  if (state.availability.length > 0) params.set("availability", state.availability.join(","));
  if (state.occasions.length > 0) params.set("occasion", state.occasions.join(","));
  if (isPriceFilterActive(state, bounds)) {
    params.set("minPrice", String(state.minPrice));
    params.set("maxPrice", String(state.maxPrice));
  }

  return params.toString();
}

export function getActiveShopFilterCount(state: ShopFilterState, bounds: ShopPriceBounds): number {
  return (
    state.categories.length +
    state.collections.length +
    state.availability.length +
    state.occasions.length +
    (isPriceFilterActive(state, bounds) ? 1 : 0)
  );
}

export function getActiveShopFilterChips(
  state: ShopFilterState,
  options: ShopFilterOptions,
): ActiveShopFilterChip[] {
  const categoryLabels = new Map(options.categories.map((option) => [option.value, option.label]));
  const collectionLabels = new Map(
    options.collections.map((option) => [option.value, option.label]),
  );
  const occasionLabels = new Map(options.occasions.map((option) => [option.value, option.label]));
  const availabilityLabels = new Map(
    options.availability.map((option) => [option.value, option.label]),
  );

  const chips: ActiveShopFilterChip[] = [];

  for (const value of state.categories) {
    const label = categoryLabels.get(value);
    if (label) chips.push({ id: `categories:${value}`, group: "categories", value, label });
  }
  for (const value of state.collections) {
    const label = collectionLabels.get(value);
    if (label) chips.push({ id: `collections:${value}`, group: "collections", value, label });
  }
  for (const value of state.availability) {
    const label = availabilityLabels.get(value);
    if (label) chips.push({ id: `availability:${value}`, group: "availability", value, label });
  }
  for (const value of state.occasions) {
    const label = occasionLabels.get(value);
    if (label) chips.push({ id: `occasions:${value}`, group: "occasions", value, label });
  }
  if (isPriceFilterActive(state, options.bounds)) {
    chips.push({
      id: "price",
      group: "price",
      label: `${formatInr(state.minPrice * 100)} – ${formatInr(state.maxPrice * 100)}`,
    });
  }

  return chips;
}

export function matchesShopFilters(
  product: ShopProduct,
  state: ShopFilterState,
  ignore?: ShopFilterGroup,
): boolean {
  if (
    ignore !== "categories" &&
    state.categories.length > 0 &&
    !state.categories.includes(product.categorySlug)
  ) {
    return false;
  }

  if (
    ignore !== "collections" &&
    state.collections.length > 0 &&
    !product.collections.some((collection) => state.collections.includes(collection.slug))
  ) {
    return false;
  }

  if (ignore !== "availability" && state.availability.length > 0) {
    const matchesAvailability = state.availability.some((value) =>
      value === "in-stock" ? product.inStock : product.isMadeToOrder,
    );
    if (!matchesAvailability) return false;
  }

  if (ignore !== "occasions" && state.occasions.length > 0) {
    const occasion = product.occasion ? slugify(product.occasion) : "";
    if (!occasion || !state.occasions.includes(occasion)) return false;
  }

  const minPaise = state.minPrice * 100;
  const maxPaise = state.maxPrice * 100;
  if (product.pricePaise < minPaise || product.pricePaise > maxPaise) return false;

  return true;
}

export function filterShopProducts(products: ShopProduct[], state: ShopFilterState): ShopProduct[] {
  return products.filter((product) => matchesShopFilters(product, state));
}

export function sortShopProducts(products: ShopProduct[], sort: ShopSort): ShopProduct[] {
  const sorted = [...products];

  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.pricePaise - b.pricePaise);
    case "price-desc":
      return sorted.sort((a, b) => b.pricePaise - a.pricePaise);
    case "newest":
      return sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    case "bestselling":
      return sorted.sort(
        (a, b) =>
          b.salesCount - a.salesCount ||
          Number(b.isFeatured) - Number(a.isFeatured) ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    case "featured":
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }
}

export function getShopFacetCounts(
  products: ShopProduct[],
  state: ShopFilterState,
  options: ShopFilterOptions,
): ShopFacetCounts {
  const categoryProducts = products.filter((product) =>
    matchesShopFilters(product, state, "categories"),
  );
  const collectionProducts = products.filter((product) =>
    matchesShopFilters(product, state, "collections"),
  );
  const availabilityProducts = products.filter((product) =>
    matchesShopFilters(product, state, "availability"),
  );
  const occasionProducts = products.filter((product) =>
    matchesShopFilters(product, state, "occasions"),
  );

  const categories: Record<string, number> = {};
  for (const option of options.categories) {
    categories[option.value] = categoryProducts.filter(
      (product) => product.categorySlug === option.value,
    ).length;
  }

  const collections: Record<string, number> = {};
  for (const option of options.collections) {
    collections[option.value] = collectionProducts.filter((product) =>
      product.collections.some((collection) => collection.slug === option.value),
    ).length;
  }

  const occasions: Record<string, number> = {};
  for (const option of options.occasions) {
    occasions[option.value] = occasionProducts.filter(
      (product) => product.occasion && slugify(product.occasion) === option.value,
    ).length;
  }

  return {
    categories,
    collections,
    occasions,
    availability: {
      "in-stock": availabilityProducts.filter((product) => product.inStock).length,
      "made-to-order": availabilityProducts.filter((product) => product.isMadeToOrder).length,
    },
  };
}

export function toggleShopFilterValue<T extends string>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((entry) => entry !== value) : [...values, value];
}
