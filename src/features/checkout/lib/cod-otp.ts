import {
  createHash,
  randomBytes,
  randomInt,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

export const COD_OTP_TTL_MS = 5 * 60_000;
export const COD_OTP_PROOF_TTL_MS = 10 * 60_000;
export const COD_OTP_MAX_ATTEMPTS = 5;
export const COD_OTP_RATE_WINDOW_MS = 10 * 60_000;
export const COD_OTP_MAX_PER_PHONE = 3;
export const COD_OTP_MAX_PER_CART = 10;
export const COD_OTP_RESEND_COOLDOWN_MS = 60_000;
export const COD_OTP_RETENTION_MS = 24 * 60 * 60_000;

export function hashCartToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function generateCodOtpCode(): { code: string; isDev: boolean } {
  if (process.env.NODE_ENV !== "production") {
    return { code: "000000", isDev: true };
  }

  return { code: randomInt(0, 1_000_000).toString().padStart(6, "0"), isDev: false };
}

export function hashCodOtp(
  code: string,
  salt = randomBytes(16).toString("hex"),
): { salt: string; hash: string } {
  return { salt, hash: scryptSync(code, salt, 32).toString("hex") };
}

export function verifyCodOtpCode(code: string, salt: string, hash: string): boolean {
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(code, salt, 32);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
