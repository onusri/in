export type CategoryState = "live" | "inactive" | "archived";

export function parseCategorySortOrder(input: string): number | null {
  const normalized = input.trim();
  if (!/^\d{1,3}$/.test(normalized)) return null;

  const value = Number(normalized);
  if (!Number.isSafeInteger(value) || value < 0 || value > 999) return null;
  return value;
}

export function getCategoryState(category: {
  isActive: boolean;
  deletedAt: Date | null;
}): CategoryState {
  if (category.deletedAt) return "archived";
  if (!category.isActive) return "inactive";
  return "live";
}
