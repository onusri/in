import { Prisma } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

import { normalizeIdentifier } from "./lib/identifier";

/**
 * OTP-first auth: the first verified OTP for an email/phone creates the Customer.
 * Existing identifiers return the existing Customer so no duplicate is created.
 */
export async function findOrCreateCustomerWithStatus(identifier: string) {
  const normalized = normalizeIdentifier(identifier);
  if (!normalized) return null;

  const db = getDb();
  const where =
    "email" in normalized ? { email: normalized.email } : { phone: normalized.phone };

  let customer = await db.customer.findFirst({ where });
  if (customer) return { customer, created: false };

  try {
    customer = await db.customer.create({ data: where });
    return { customer, created: true };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      customer = await db.customer.findFirst({ where });
      return customer ? { customer, created: false } : null;
    }
    throw error;
  }
}

export async function findCustomerByIdentifier(identifier: string) {
  const normalized = normalizeIdentifier(identifier);
  if (!normalized) return null;

  return getDb().customer.findFirst({
    where: "email" in normalized ? { email: normalized.email } : { phone: normalized.phone },
  });
}

export async function setCustomerName(customerId: string, name: string) {
  return getDb().customer.update({ where: { id: customerId }, data: { name } });
}

export async function setCustomerPasswordHash(customerId: string, passwordHash: string) {
  return getDb().customer.update({
    where: { id: customerId },
    data: { passwordHash, failedLoginAttempts: 0, lockedUntil: null },
  });
}

export async function roleForIdentifier(
  identifier: string,
): Promise<"OWNER" | "STAFF" | "CUSTOMER"> {
  const normalized = normalizeIdentifier(identifier);
  if (!normalized || !("email" in normalized)) return "CUSTOMER";

  const admin = await getDb().adminUser.findUnique({ where: { email: normalized.email } });
  if (!admin || !admin.isActive) return "CUSTOMER";

  return admin.role;
}
