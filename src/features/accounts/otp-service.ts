import { createHmac, timingSafeEqual } from "node:crypto";

import { getDb } from "@/lib/db";
import { cleanupRateLimitBuckets, consumeRateLimit } from "@/lib/rate-limit";

import { normalizeIdentifier, type NormalizedIdentifier } from "./lib/identifier";

const OTP_TTL_MINUTES = 5;
const RESEND_COOLDOWN_SECONDS = 30;
const MAX_SENDS_PER_WINDOW = 5;
const SEND_WINDOW_MINUTES = 15;
const MAX_ATTEMPTS = 5;
const IP_SENDS_PER_WINDOW = 10;

export type RequestOtpResult =
  | { ok: true }
  | {
      ok: false;
      error: "INVALID_IDENTIFIER" | "COOLDOWN" | "RATE_LIMITED" | "UNAVAILABLE" | "FAILED";
      retryAfterSeconds?: number;
    };

function identifierValue(normalized: NormalizedIdentifier): string {
  return "email" in normalized ? normalized.email : normalized.phone;
}

function channelFor(normalized: NormalizedIdentifier): "EMAIL" | "PHONE" {
  return "email" in normalized ? "EMAIL" : "PHONE";
}

function hashCode(identifier: string, code: string): Buffer {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET_MISSING");
  return createHmac("sha256", secret).update(`${identifier}:${code}`).digest();
}

export async function requestOtp(identifierInput: string): Promise<RequestOtpResult> {
  const normalized = normalizeIdentifier(identifierInput);
  if (!normalized) return { ok: false, error: "INVALID_IDENTIFIER" };

  // OTP delivery is not configured in production yet (MSG91/email pending, D-026).
  // Fail closed rather than pretending a code was sent.
  if (process.env.NODE_ENV === "production") return { ok: false, error: "UNAVAILABLE" };

  const ipLimit = await consumeRateLimit("otp-send", IP_SENDS_PER_WINDOW, SEND_WINDOW_MINUTES * 60_000);
  if (!ipLimit.allowed) {
    return { ok: false, error: "RATE_LIMITED", retryAfterSeconds: ipLimit.retryAfterSeconds };
  }

  const identifier = identifierValue(normalized);
  const db = getDb();
  const now = new Date();

  const latest = await db.otpChallenge.findFirst({
    where: { identifier },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });

  if (latest) {
    const elapsedMs = now.getTime() - latest.createdAt.getTime();
    const cooldownMs = RESEND_COOLDOWN_SECONDS * 1000;
    if (elapsedMs < cooldownMs) {
      return {
        ok: false,
        error: "COOLDOWN",
        retryAfterSeconds: Math.ceil((cooldownMs - elapsedMs) / 1000),
      };
    }
  }

  const recentSends = await db.otpChallenge.count({
    where: {
      identifier,
      createdAt: { gte: new Date(now.getTime() - SEND_WINDOW_MINUTES * 60_000) },
    },
  });

  if (recentSends >= MAX_SENDS_PER_WINDOW) return { ok: false, error: "RATE_LIMITED" };

  await db.otpChallenge.deleteMany({
    where: { expiresAt: { lt: new Date(now.getTime() - 24 * 60 * 60 * 1000) } },
  });
  await cleanupRateLimitBuckets();

  const code = process.env.DEV_OTP_CODE ?? "000000";
  let codeHash: Buffer;
  try {
    codeHash = hashCode(identifier, code);
  } catch {
    return { ok: false, error: "FAILED" };
  }

  await db.$transaction([
    db.otpChallenge.updateMany({
      where: { identifier, consumedAt: null },
      data: { consumedAt: now },
    }),
    db.otpChallenge.create({
      data: {
        identifier,
        channel: channelFor(normalized),
        codeHash: codeHash.toString("hex"),
        expiresAt: new Date(now.getTime() + OTP_TTL_MINUTES * 60_000),
      },
    }),
  ]);

  return { ok: true };
}

export async function verifyOtpChallenge(
  identifierInput: string,
  code: string,
): Promise<boolean> {
  const normalized = normalizeIdentifier(identifierInput);
  if (!normalized || !code) return false;

  const identifier = identifierValue(normalized);
  const db = getDb();

  const challenge = await db.otpChallenge.findFirst({
    where: { identifier, consumedAt: null },
    orderBy: { createdAt: "desc" },
  });

  if (!challenge) return false;

  if (challenge.expiresAt <= new Date()) {
    await db.otpChallenge.update({
      where: { id: challenge.id },
      data: { consumedAt: new Date() },
    });
    return false;
  }

  if (challenge.attempts >= MAX_ATTEMPTS) return false;

  let expected: Buffer;
  let actual: Buffer;
  try {
    expected = Buffer.from(challenge.codeHash, "hex");
    actual = hashCode(identifier, code);
  } catch {
    return false;
  }

  const valid = expected.length === actual.length && timingSafeEqual(expected, actual);

  if (!valid) {
    await db.otpChallenge.update({
      where: { id: challenge.id },
      data: { attempts: { increment: 1 } },
    });
    return false;
  }

  await db.otpChallenge.update({
    where: { id: challenge.id },
    data: { consumedAt: new Date() },
  });
  return true;
}
