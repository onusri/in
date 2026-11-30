import type { Customer } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";
import { consumeRateLimit } from "@/lib/rate-limit";

import { normalizeIdentifier } from "./lib/identifier";
import { consumePasswordCheck, verifyPassword } from "./lib/password";

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = 15;
const IP_ATTEMPTS_PER_WINDOW = 20;
const IP_WINDOW_MINUTES = 15;

async function recordFailure(customerId: string): Promise<void> {
  const db = getDb();
  const updated = await db.customer.update({
    where: { id: customerId },
    data: { failedLoginAttempts: { increment: 1 } },
    select: { failedLoginAttempts: true },
  });

  if (updated.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
    await db.customer.update({
      where: { id: customerId },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60_000),
      },
    });
  }
}

export async function authenticatePassword(
  identifier: string,
  password: string,
): Promise<Customer | null> {
  const ipLimit = await consumeRateLimit(
    "password-login",
    IP_ATTEMPTS_PER_WINDOW,
    IP_WINDOW_MINUTES * 60_000,
  );
  if (!ipLimit.allowed) {
    await consumePasswordCheck(password);
    return null;
  }

  const normalized = normalizeIdentifier(identifier);

  if (!normalized) {
    await consumePasswordCheck(password);
    return null;
  }

  const db = getDb();
  const customer = await db.customer.findFirst({
    where: "email" in normalized ? { email: normalized.email } : { phone: normalized.phone },
  });

  if (!customer?.passwordHash) {
    await consumePasswordCheck(password);
    return null;
  }

  const now = new Date();
  if (customer.lockedUntil && customer.lockedUntil > now) {
    await consumePasswordCheck(password);
    return null;
  }

  const valid = await verifyPassword(password, customer.passwordHash);
  if (!valid) {
    await recordFailure(customer.id);
    return null;
  }

  if (customer.failedLoginAttempts > 0 || customer.lockedUntil) {
    await db.customer.update({
      where: { id: customer.id },
      data: { failedLoginAttempts: 0, lockedUntil: null },
    });
  }

  return customer;
}

export async function verifyCurrentPassword(
  customerId: string,
  password: string,
): Promise<boolean> {
  const customer = await getDb().customer.findUnique({
    where: { id: customerId },
    select: { passwordHash: true },
  });

  if (!customer?.passwordHash) return false;
  return verifyPassword(password, customer.passwordHash);
}
