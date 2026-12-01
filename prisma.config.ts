import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Prisma 7 does not load env files itself; .env.local is used by the Neon CLI.
loadEnv({ path: ".env.local" });
loadEnv();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Migrations run over the direct (non-pooled) connection. On Vercel, the
    // Neon-Managed integration injects DATABASE_URL_UNPOOLED per preview branch
    // (D-177); DIRECT_URL remains the local/CI fallback. The placeholder keeps
    // `prisma generate` (postinstall) working on fresh clones without env; DB
    // commands then fail on connect instead of at config load.
    url:
      process.env.DATABASE_URL_UNPOOLED ??
      process.env.DIRECT_URL ??
      "postgresql://placeholder@localhost:5432/placeholder",
  },
});
