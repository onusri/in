import { describe, expect, it } from "vitest";

import {
  consumePasswordCheck,
  hashPassword,
  verifyPassword,
} from "../../src/features/accounts/lib/password";

describe("password hashing", () => {
  it("hashes and verifies a password", async () => {
    const hash = await hashPassword("correct horse battery staple");
    expect(hash.startsWith("scrypt$")).toBe(true);
    await expect(verifyPassword("correct horse battery staple", hash)).resolves.toBe(true);
  });

  it("rejects an incorrect password", async () => {
    const hash = await hashPassword("correct horse battery staple");
    await expect(verifyPassword("wrong password", hash)).resolves.toBe(false);
  });

  it("uses a unique salt per hash", async () => {
    const first = await hashPassword("same password");
    const second = await hashPassword("same password");
    expect(first).not.toBe(second);
    await expect(verifyPassword("same password", first)).resolves.toBe(true);
    await expect(verifyPassword("same password", second)).resolves.toBe(true);
  });

  it("rejects malformed stored hashes", async () => {
    await expect(verifyPassword("anything", "")).resolves.toBe(false);
    await expect(verifyPassword("anything", "bcrypt$123$abc")).resolves.toBe(false);
    await expect(verifyPassword("anything", "scrypt$16384$8$1$short$short")).resolves.toBe(false);
  });

  it("runs a dummy check for unknown identifiers without throwing", async () => {
    await expect(consumePasswordCheck("anything")).resolves.toBeUndefined();
  });
});
