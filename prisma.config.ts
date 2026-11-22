import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Prisma CLI loads dotenv itself, but not .env.local (used by the Neon CLI).
loadEnv({ path: ".env.local" });
loadEnv();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    seed: "tsx prisma/seed.ts",
  },
});
