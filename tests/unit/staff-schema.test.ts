import { describe, expect, it } from "vitest";

import { staffCreateSchema, staffUpdateSchema } from "../../src/features/admin/staff-schema";

describe("staff account schemas", () => {
  it("normalises a valid staff account", () => {
    const parsed = staffCreateSchema.parse({
      email: "  Manager@Example.COM ",
      name: "  Support Lead ",
      role: "STAFF",
    });

    expect(parsed.email).toBe("manager@example.com");
    expect(parsed.name).toBe("Support Lead");
  });

  it("treats an empty name as absent", () => {
    const parsed = staffCreateSchema.parse({
      email: "owner@example.com",
      name: "",
      role: "OWNER",
    });

    expect(parsed.name).toBeUndefined();
  });

  it("rejects phone identifiers, malformed emails, and unknown roles", () => {
    expect(
      staffCreateSchema.safeParse({
        email: "9876543210",
        role: "STAFF",
      }).success,
    ).toBe(false);

    expect(
      staffCreateSchema.safeParse({
        email: "not-an-email",
        role: "STAFF",
      }).success,
    ).toBe(false);

    expect(
      staffCreateSchema.safeParse({
        email: "staff@example.com",
        role: "ADMIN",
      }).success,
    ).toBe(false);
  });

  it("requires at least one account change", () => {
    expect(staffUpdateSchema.safeParse({ id: "admin_1" }).success).toBe(false);
    expect(staffUpdateSchema.safeParse({ id: "admin_1", role: "OWNER" }).success).toBe(true);
    expect(staffUpdateSchema.safeParse({ id: "admin_1", isActive: false }).success).toBe(true);
  });
});
