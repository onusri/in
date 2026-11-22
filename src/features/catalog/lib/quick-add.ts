import type { ProductVariantData } from "../queries";

export type QuickAddState =
  | { mode: "unavailable" }
  | { mode: "direct"; variant: ProductVariantData }
  | { mode: "choose" };

export function getQuickAddState(variants: ProductVariantData[]): QuickAddState {
  const available = variants.find((variant) => variant.inStock);

  if (!available) return { mode: "unavailable" };
  if (variants.length === 1) return { mode: "direct", variant: available };

  return { mode: "choose" };
}
