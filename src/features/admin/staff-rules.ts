export type StaffGuardError = "SELF_CHANGE" | "LAST_OWNER";

/**
 * Owner-only account-change rules (`D-173`):
 * - an owner cannot change their own role or deactivate themselves;
 * - the last active owner can never be demoted or deactivated.
 *
 * Pure so the rules are unit-tested without a database.
 */
export function staffChangeGuard(input: {
  actorId: string;
  targetId: string;
  currentRole: "OWNER" | "STAFF";
  currentIsActive: boolean;
  activeOwnerIds: string[];
  nextRole?: "OWNER" | "STAFF";
  nextIsActive?: boolean;
}): StaffGuardError | null {
  const roleChanging = input.nextRole !== undefined && input.nextRole !== input.currentRole;
  const deactivating = input.nextIsActive === false && input.currentIsActive;

  if (input.actorId === input.targetId && (roleChanging || deactivating)) {
    return "SELF_CHANGE";
  }

  const demotingActiveOwner =
    input.currentRole === "OWNER" &&
    input.currentIsActive &&
    (input.nextRole === "STAFF" || input.nextIsActive === false);

  if (demotingActiveOwner) {
    const otherActiveOwners = input.activeOwnerIds.filter((id) => id !== input.targetId);
    if (otherActiveOwners.length === 0) return "LAST_OWNER";
  }

  return null;
}
