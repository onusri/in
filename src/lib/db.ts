import { PrismaClient } from "@prisma/client";

/**
 * Lazy Prisma singleton. Constructing lazily lets the app build without a
 * DATABASE_URL; any code path that actually queries the DB will fail fast.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getDb(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }
  return globalForPrisma.prisma;
}
