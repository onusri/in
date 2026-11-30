import { Prisma } from "@/generated/prisma/client";
import { describe, expect, it } from "vitest";

import { isTransientDbError } from "../../src/lib/db-resilience";

describe("db resilience", () => {
  it("treats connection failures as transient", () => {
    const error = new Prisma.PrismaClientKnownRequestError("Can't reach database server", {
      code: "P1001",
      clientVersion: "6.19.3",
    });

    expect(isTransientDbError(error)).toBe(true);
  });

  it("treats initialization failures as transient", () => {
    const error = new Prisma.PrismaClientInitializationError(
      "Environment variable not found: DATABASE_URL",
      "6.19.3",
    );

    expect(isTransientDbError(error)).toBe(true);
  });

  it("does not treat application errors as transient", () => {
    const error = new Prisma.PrismaClientKnownRequestError("Unique constraint failed", {
      code: "P2002",
      clientVersion: "6.19.3",
    });

    expect(isTransientDbError(error)).toBe(false);
    expect(isTransientDbError(new Error("boom"))).toBe(false);
  });
});
