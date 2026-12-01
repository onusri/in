"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import type { AdminRole } from "@/generated/prisma/client";

import { updateStaffUserAction, type StaffActionState } from "../staff-actions";

const initialState: StaffActionState = { status: "idle" };

export function StaffRowActions({
  id,
  email,
  role,
  isActive,
  isSelf,
  isLastActiveOwner,
}: {
  id: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  isSelf: boolean;
  isLastActiveOwner: boolean;
}) {
  const [state, formAction, isPending] = useActionState(updateStaffUserAction, initialState);

  const roleLocked = isSelf || isLastActiveOwner;
  const statusLocked = isSelf || (isActive && isLastActiveOwner);

  return (
    <div className="min-w-60 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <form action={formAction} className="flex items-center gap-2">
          <input type="hidden" name="id" value={id} />
          <Select
            key={role}
            name="role"
            defaultValue={role}
            disabled={roleLocked || isPending}
            aria-label={`Role for ${email}`}
            containerClassName="w-32"
          >
            <option value="STAFF">Staff</option>
            <option value="OWNER">Owner</option>
          </Select>
          <Button type="submit" variant="secondary" size="sm" disabled={roleLocked || isPending}>
            Save role
          </Button>
        </form>

        <form
          action={formAction}
          onSubmit={(event) => {
            if (
              isActive &&
              !window.confirm("Deactivate this staff account? Admin access is revoked immediately.")
            ) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="isActive" value={isActive ? "false" : "true"} />
          <Button
            type="submit"
            variant={isActive ? "danger" : "secondary"}
            size="sm"
            disabled={statusLocked || isPending}
          >
            {isActive ? "Deactivate" : "Activate"}
          </Button>
        </form>
      </div>

      {isSelf ? (
        <p className="text-xs text-muted">You can&apos;t change your own access.</p>
      ) : isLastActiveOwner ? (
        <p className="text-xs text-muted">Keep at least one active owner.</p>
      ) : null}

      {state.status === "error" && state.message ? (
        <p className="text-xs text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      {state.status === "success" && state.message ? (
        <p className="text-xs text-accent" role="status">
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
