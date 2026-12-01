"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

import { createStaffUserAction, type StaffActionState } from "../staff-actions";

const initialState: StaffActionState = { status: "idle" };

export function StaffAddForm() {
  const [round, setRound] = useState(0);

  async function submit(previous: StaffActionState, formData: FormData): Promise<StaffActionState> {
    const result = await createStaffUserAction(previous, formData);
    if (result.status === "success") setRound((current) => current + 1);
    return result;
  }

  const [state, formAction, isPending] = useActionState(submit, initialState);
  const fieldError = (name: string) => state.fieldErrors?.[name]?.[0];

  return (
    <form
      key={round}
      action={formAction}
      className="space-y-5 rounded-lg border border-border bg-surface p-6"
    >
      <div>
        <h2 className="font-display text-xl text-ink">Add staff</h2>
        <p className="mt-1 text-sm text-muted">
          They sign in with a one-time code sent to this email. No password is set.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" name="email" required error={fieldError("email")}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="off"
            maxLength={254}
            required
            aria-invalid={Boolean(fieldError("email"))}
            aria-describedby={fieldError("email") ? "email-error" : undefined}
          />
        </Field>

        <Field label="Name" name="name" marker="optional" error={fieldError("name")}>
          <Input
            id="name"
            name="name"
            autoComplete="off"
            maxLength={80}
            aria-invalid={Boolean(fieldError("name"))}
            aria-describedby={fieldError("name") ? "name-error" : undefined}
          />
        </Field>
      </div>

      <Field
        label="Role"
        name="role"
        required
        hint="Staff manage day-to-day admin; owners also manage staff and settings."
        error={fieldError("role")}
      >
        <Select
          id="role"
          name="role"
          defaultValue="STAFF"
          containerClassName="w-full sm:max-w-xs"
          required
          aria-invalid={Boolean(fieldError("role"))}
          aria-describedby={fieldError("role") ? "role-error" : "role-hint"}
        >
          <option value="STAFF">Staff</option>
          <option value="OWNER">Owner</option>
        </Select>
      </Field>

      {state.status === "error" && state.message ? (
        <p className="text-sm text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      {state.status === "success" && state.message ? (
        <p className="text-sm text-accent" role="status">
          {state.message}
        </p>
      ) : null}

      <Button type="submit" isLoading={isPending} disabled={isPending}>
        Add staff
      </Button>
    </form>
  );
}
