export const MAX_PRODUCT_PRICE_PAISE = 100_000_000;
export const MAX_INVENTORY_QUANTITY = 1_000_000;

export function slugifyProduct(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

export function parseRupeesToPaise(input: string): number | null {
  const normalized = input.replace(/,/g, "").trim();
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(normalized)) return null;

  const paise = Math.round(Number(normalized) * 100);
  if (!Number.isSafeInteger(paise) || paise <= 0 || paise > MAX_PRODUCT_PRICE_PAISE) {
    return null;
  }

  return paise;
}

export function formatRupeesInput(paise: number): string {
  return (paise / 100).toFixed(2).replace(/\.00$/, "");
}

export function parseInventoryQuantity(input: string): number | null {
  const normalized = input.trim();
  if (!/^\d+$/.test(normalized)) return null;

  const quantity = Number(normalized);
  if (!Number.isSafeInteger(quantity) || quantity < 0 || quantity > MAX_INVENTORY_QUANTITY) {
    return null;
  }

  return quantity;
}

export function parseLeadTimeDays(input: string): number | null {
  const normalized = input.trim();
  if (!normalized) return null;

  const days = Number(normalized);
  if (!Number.isSafeInteger(days) || days < 1 || days > 365) return null;

  return days;
}

export function buildSku(slug: string, optionValue: string, index: number): string {
  const value = optionValue.trim() || String(index + 1);
  return `ONU-${slug}-${value}`
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/g, "");
}

export function isValidSku(value: string): boolean {
  return /^[A-Z0-9][A-Z0-9-]{1,63}$/.test(value);
}

export function isValidImageUrl(value: string): boolean {
  return value.startsWith("/") || /^https:\/\/ik\.imagekit\.io\/\S+$/i.test(value);
}
