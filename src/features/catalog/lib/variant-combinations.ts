import type { ProductOptionGroup, ProductVariantData } from "../queries";

/** optionId -> optionValueId for the currently chosen value in each group. */
export type VariantSelection = Record<string, string>;

/**
 * Resolve the selected option values to the single matching variant.
 * A variant matches when its option values are exactly the selected set.
 * Returns undefined when the combination does not exist.
 */
export function findVariantBySelection(
  variants: ProductVariantData[],
  selection: VariantSelection,
): ProductVariantData | undefined {
  const selectedIds = Object.values(selection);
  return variants.find(
    (variant) =>
      variant.optionValueIds.length === selectedIds.length &&
      selectedIds.every((id) => variant.optionValueIds.includes(id)),
  );
}

/**
 * Whether choosing `valueId` in `optionId` (keeping the current choices in all
 * other groups) can lead to an in-stock variant. Used to disable unavailable
 * combinations before the customer can pick them.
 */
export function isOptionValueAvailable(
  variants: ProductVariantData[],
  selection: VariantSelection,
  optionId: string,
  valueId: string,
): boolean {
  return variants.some(
    (variant) =>
      variant.inStock &&
      variant.optionValueIds.includes(valueId) &&
      Object.entries(selection).every(
        ([otherOptionId, otherValueId]) =>
          otherOptionId === optionId || variant.optionValueIds.includes(otherValueId),
      ),
  );
}

/**
 * Default selection: the option values of the first in-stock variant, so the
 * buy box is always actionable when anything can be bought. Falls back to the
 * first variant (all sold out) or the first value of each group.
 */
export function defaultVariantSelection(
  groups: ProductOptionGroup[],
  variants: ProductVariantData[],
): VariantSelection {
  const source = variants.find((variant) => variant.inStock) ?? variants[0];
  if (source && source.optionValueIds.length > 0) {
    const selection: VariantSelection = {};
    for (const group of groups) {
      const match = group.values.find((value) => source.optionValueIds.includes(value.id));
      if (match) selection[group.id] = match.id;
    }
    if (Object.keys(selection).length > 0) return selection;
  }
  const fallback: VariantSelection = {};
  for (const group of groups) {
    const first = group.values[0];
    if (first) fallback[group.id] = first.id;
  }
  return fallback;
}
