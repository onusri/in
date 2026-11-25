export type NormalizedIdentifier = { email: string } | { phone: string };

export const INVALID_IDENTIFIER_MESSAGE = "Enter a valid phone number or email.";

export function normalizeIdentifier(identifier: string): NormalizedIdentifier | null {
  const value = identifier.trim().toLowerCase();
  if (!value) return null;

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return { email: value };
  }

  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);

  if (/^[6-9]\d{9}$/.test(digits)) return { phone: digits };
  return null;
}
