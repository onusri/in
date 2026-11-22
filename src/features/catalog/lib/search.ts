export const MAX_SEARCH_LENGTH = 80;

/**
 * Search terms are bound parameters (Prisma), so this is not an injection guard —
 * it is input hardening: cap length, strip LIKE wildcards/escape chars and control
 * characters, and normalise whitespace.
 */
export function normalizeSearchTerm(input: string): string {
  return input
    .trim()
    .slice(0, MAX_SEARCH_LENGTH)
    .replace(/[%_\\\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
