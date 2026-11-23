import { formatInr } from "../../../lib/money";

export const MAX_SETTING_PAISE = 100_000_000;

export function isPaiseSetting(key: string): boolean {
  return key.endsWith("Paise");
}

export function formatPaiseInput(paise: number): string {
  return (paise / 100).toFixed(2).replace(/\.00$/, "");
}

export function parsePaiseInput(input: string): number | null {
  const normalized = input.replace(/,/g, "").trim();
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(normalized)) return null;

  const paise = Math.round(Number(normalized) * 100);
  if (!Number.isSafeInteger(paise) || paise < 0 || paise > MAX_SETTING_PAISE) {
    return null;
  }

  return paise;
}

export function toSettingInputValue(key: string, value: unknown): string | boolean {
  if (typeof value === "boolean") return value;
  if (isPaiseSetting(key) && typeof value === "number") return formatPaiseInput(value);
  return String(value ?? "");
}

export function formatSettingValue(key: string, value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "boolean") return value ? "On" : "Off";
  if (isPaiseSetting(key) && typeof value === "number") return formatInr(value);
  if (key === "tax.defaultRatePct" && typeof value === "number") return `${value}%`;
  if (typeof value === "string") return value.trim() ? value : "—";
  return String(value);
}
