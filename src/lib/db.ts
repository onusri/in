import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function databaseUrl(): string | undefined {
  if (process.env.NODE_ENV === "development") {
    return process.env.DATABASE_URL_UNPOOLED ?? process.env.DIRECT_URL ?? process.env.DATABASE_URL;
  }

  // Preview deployments must use the Neon branch injected by the Neon-Managed
  // Vercel integration (D-177). Fail closed instead of falling back to a stale
  // manual URL that could be production.
  if (
    process.env.VERCEL_ENV === "preview" &&
    (!process.env.DATABASE_URL || !process.env.DATABASE_URL_UNPOOLED)
  ) {
    throw new Error(
      "Preview database isolation is not configured (Neon-Vercel integration missing).",
    );
  }

  return process.env.DATABASE_URL;
}

export function getDb(): PrismaClient {
  if (!globalForPrisma.prisma) {
    const adapter = new PrismaPg({
      connectionString: databaseUrl(),
      connectionTimeoutMillis: 5000,
    });
    globalForPrisma.prisma = new PrismaClient({ adapter });
  }
  return globalForPrisma.prisma;
}
