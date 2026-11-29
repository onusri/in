import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

const TOKEN_BYTES = 32;

export function hashGuestAccessToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function issueGuestAccessToken(): { token: string; hash: string } {
  const token = randomBytes(TOKEN_BYTES).toString("base64url");
  return { token, hash: hashGuestAccessToken(token) };
}

export function guestTokenMatches(token: string, storedHash: string | null): boolean {
  if (!storedHash) return false;

  const candidate = Buffer.from(hashGuestAccessToken(token), "hex");
  const expected = Buffer.from(storedHash, "hex");

  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}
