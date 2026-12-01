import { describe, expect, it } from "vitest";

import { staffChangeGuard } from "../../src/features/admin/staff-rules";

const base = {
  actorId: "owner_1",
  targetId: "owner_2",
  currentRole: "OWNER" as const,
  currentIsActive: true,
  activeOwnerIds: ["owner_1", "owner_2"],
};

describe("staff account change rules", () => {
  it("blocks an owner from changing their own role or deactivating themselves", () => {
    expect(staffChangeGuard({ ...base, targetId: "owner_1", nextRole: "STAFF" })).toBe(
      "SELF_CHANGE",
    );
    expect(staffChangeGuard({ ...base, targetId: "owner_1", nextIsActive: false })).toBe(
      "SELF_CHANGE",
    );
    expect(staffChangeGuard({ ...base, targetId: "owner_1", nextRole: "OWNER" })).toBeNull();
  });

  it("protects the last active owner from demotion or deactivation", () => {
    // Concurrency/defence-in-depth: the actor may already be inactive by the
    // time the guard runs, so the target is the only remaining owner.
    const lastOwner = { ...base, targetId: "owner_2", activeOwnerIds: ["owner_2"] };
    expect(staffChangeGuard({ ...lastOwner, nextRole: "STAFF" })).toBe("LAST_OWNER");
    expect(staffChangeGuard({ ...lastOwner, nextIsActive: false })).toBe("LAST_OWNER");
    expect(staffChangeGuard({ ...lastOwner, nextRole: "OWNER" })).toBeNull();
  });

  it("allows owner changes while another active owner remains", () => {
    expect(staffChangeGuard({ ...base, nextRole: "STAFF" })).toBeNull();
    expect(staffChangeGuard({ ...base, nextIsActive: false })).toBeNull();
  });

  it("allows staff account changes", () => {
    expect(
      staffChangeGuard({
        ...base,
        targetId: "staff_1",
        currentRole: "STAFF",
        nextIsActive: false,
      }),
    ).toBeNull();
    expect(
      staffChangeGuard({
        ...base,
        targetId: "staff_1",
        currentRole: "STAFF",
        nextRole: "OWNER",
      }),
    ).toBeNull();
  });

  it("does not treat an already inactive owner as the last active owner", () => {
    expect(
      staffChangeGuard({
        ...base,
        targetId: "owner_2",
        currentIsActive: false,
        activeOwnerIds: ["owner_1"],
        nextRole: "STAFF",
      }),
    ).toBeNull();
  });
});
