import { getDb } from "@/lib/db";

import {
  COD_OTP_MAX_ATTEMPTS,
  COD_OTP_MAX_PER_CART,
  COD_OTP_MAX_PER_PHONE,
  COD_OTP_PROOF_TTL_MS,
  COD_OTP_RATE_WINDOW_MS,
  COD_OTP_RESEND_COOLDOWN_MS,
  COD_OTP_RETENTION_MS,
  COD_OTP_TTL_MS,
  generateCodOtpCode,
  hashCartToken,
  hashCodOtp,
  verifyCodOtpCode,
} from "./lib/cod-otp";

export type CodOtpError =
  | "INVALID_PHONE"
  | "EMPTY_CART"
  | "OTP_RATE_LIMITED"
  | "OTP_COOLDOWN"
  | "OTP_UNAVAILABLE"
  | "OTP_EXPIRED"
  | "OTP_INVALID"
  | "OTP_LOCKED";

export type RequestCodOtpResult =
  | { ok: true; devCode?: string }
  | { ok: false; error: CodOtpError };

export type VerifyCodOtpResult =
  | { ok: true }
  | { ok: false; error: CodOtpError; attemptsRemaining?: number };

export async function requestCodOtp({
  token,
  phone,
}: {
  token: string;
  phone: string;
}): Promise<RequestCodOtpResult> {
  if (!/^[6-9]\d{9}$/.test(phone)) return { ok: false, error: "INVALID_PHONE" };

  const db = getDb();
  const cart = await db.cart.findUnique({
    where: { token },
    select: { _count: { select: { items: true } } },
  });
  if (!cart || cart._count.items === 0) return { ok: false, error: "EMPTY_CART" };

  const now = new Date();
  const cartHash = hashCartToken(token);

  await db.codOtp.deleteMany({
    where: { createdAt: { lt: new Date(now.getTime() - COD_OTP_RETENTION_MS) } },
  });

  const windowStart = new Date(now.getTime() - COD_OTP_RATE_WINDOW_MS);
  const [phoneCount, cartCount, latest] = await Promise.all([
    db.codOtp.count({ where: { phone, createdAt: { gte: windowStart } } }),
    db.codOtp.count({ where: { cartHash, createdAt: { gte: windowStart } } }),
    db.codOtp.findFirst({
      where: { phone },
      orderBy: { createdAt: "desc" },
      select: { createdAt: true },
    }),
  ]);

  if (phoneCount >= COD_OTP_MAX_PER_PHONE || cartCount >= COD_OTP_MAX_PER_CART) {
    return { ok: false, error: "OTP_RATE_LIMITED" };
  }
  if (latest && now.getTime() - latest.createdAt.getTime() < COD_OTP_RESEND_COOLDOWN_MS) {
    return { ok: false, error: "OTP_COOLDOWN" };
  }

  const { code, isDev } = generateCodOtpCode();
  if (!isDev) return { ok: false, error: "OTP_UNAVAILABLE" };

  const { salt, hash } = hashCodOtp(code);

  await db.codOtp.updateMany({
    where: { phone, cartHash, usedAt: null, verifiedAt: null },
    data: { expiresAt: now },
  });

  await db.codOtp.create({
    data: {
      phone,
      cartHash,
      codeHash: hash,
      salt,
      expiresAt: new Date(now.getTime() + COD_OTP_TTL_MS),
    },
  });

  return { ok: true, devCode: isDev ? code : undefined };
}

export async function verifyCodOtp({
  token,
  phone,
  code,
}: {
  token: string;
  phone: string;
  code: string;
}): Promise<VerifyCodOtpResult> {
  if (!/^[6-9]\d{9}$/.test(phone)) return { ok: false, error: "INVALID_PHONE" };
  if (!/^\d{6}$/.test(code)) return { ok: false, error: "OTP_INVALID" };

  const db = getDb();
  const now = new Date();
  const cartHash = hashCartToken(token);

  const challenge = await db.codOtp.findFirst({
    where: { phone, cartHash, usedAt: null, verifiedAt: null },
    orderBy: { createdAt: "desc" },
  });

  if (!challenge || challenge.expiresAt <= now) return { ok: false, error: "OTP_EXPIRED" };
  if (challenge.attempts >= COD_OTP_MAX_ATTEMPTS) return { ok: false, error: "OTP_LOCKED" };

  if (!verifyCodOtpCode(code, challenge.salt, challenge.codeHash)) {
    const updated = await db.codOtp.update({
      where: { id: challenge.id },
      data: { attempts: { increment: 1 } },
      select: { attempts: true },
    });

    return {
      ok: false,
      error: updated.attempts >= COD_OTP_MAX_ATTEMPTS ? "OTP_LOCKED" : "OTP_INVALID",
      attemptsRemaining: Math.max(0, COD_OTP_MAX_ATTEMPTS - updated.attempts),
    };
  }

  const verified = await db.codOtp.updateMany({
    where: {
      id: challenge.id,
      usedAt: null,
      verifiedAt: null,
      expiresAt: { gt: now },
    },
    data: { verifiedAt: now },
  });

  if (verified.count !== 1) return { ok: false, error: "OTP_EXPIRED" };

  return { ok: true };
}

export async function findVerifiedCodOtp({
  token,
  phone,
}: {
  token: string;
  phone: string;
}): Promise<{ id: string } | null> {
  return getDb().codOtp.findFirst({
    where: {
      phone,
      cartHash: hashCartToken(token),
      usedAt: null,
      verifiedAt: { gt: new Date(Date.now() - COD_OTP_PROOF_TTL_MS) },
    },
    orderBy: { verifiedAt: "desc" },
    select: { id: true },
  });
}
