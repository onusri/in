import { Prisma } from "@prisma/client";

import { getDb } from "@/lib/db";

import { normalizeIdentifier } from "./lib/identifier";

/**
 * OTP-first auth: the first verified OTP for an email/phone creates the Customer.
 * No password is ever stored.
 */
export async function findOrCreateCustomer(identifier: string) {
  const normalized = normalizeIdentifier(identifier);
  if (!normalized) return null;

  const db = getDb();
  const where =
    "email" in normalized ? { email: normalized.email } : { phone: normalized.phone };

  let customer = await db.customer.findFirst({ where });
  if (customer) return customer;

  try {
    customer = await db.customer.create({ data: where });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      customer = await db.customer.findFirst({ where });
    } else {
      throw error;
    }
  }

  return customer;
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
