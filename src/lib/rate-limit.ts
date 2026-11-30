import { createHmac } from "node:crypto";
import { headers } from "next/headers";

import { getDb } from "@/lib/db";

export type RateLimitResult = { allowed: boolean; retryAfterSeconds?: number };

const DAY_MS = 24 * 60 * 60 * 1000;

async function clientKey(scope: string): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || headerStore.get("x-real-ip") || "unknown";
  const secret = process.env.AUTH_SECRET ?? "onusri-rate-limit";

  return createHmac("sha256", secret).update(`${scope}:${ip}`).digest("hex");
}

/**
 * Fixed-window per-IP limiter (D-164 gap closure). Only an HMAC of the IP is
 * stored — never the raw address. Fails closed: a DB error propagates and the
 * calling action rejects the request.
 */
export async function consumeRateLimit(
  scope: string,
  max: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const key = await clientKey(scope);
  const windowStart = new Date(Math.floor(Date.now() / windowMs) * windowMs);

  const bucket = await getDb().rateLimitBucket.upsert({
    where: { key_scope_windowStart: { key, scope, windowStart } },
    create: { key, scope, windowStart, count: 1 },
    update: { count: { increment: 1 } },
    select: { count: true },
  });

  if (bucket.count > max) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((windowStart.getTime() + windowMs - Date.now()) / 1000),
      ),
    };
  }

  return { allowed: true };
}

export async function cleanupRateLimitBuckets(): Promise<void> {
  await getDb().rateLimitBucket.deleteMany({
    where: { windowStart: { lt: new Date(Date.now() - DAY_MS) } },
  });
}
