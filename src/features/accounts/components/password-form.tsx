"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  savePasswordAction,
  type ProfileFormState,
} from "@/features/accounts/profile-actions";

const initialState: ProfileFormState = { status: "idle" };

export function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const [state, formAction, isPending] = useActionState(savePasswordAction, initialState);

  return (
    <form action={formAction} className="space-y-4 rounded-lg border border-border bg-surface p-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Sign-in</p>
        <h2 className="font-display text-2xl text-ink">
          {hasPassword ? "Change password" : "Add a password"}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {hasPassword
            ? "Use your current password to set a new one. One-time code sign-in still works."
            : "Add a password for faster sign-in. One-time codes still work."}
        </p>
      </div>

      {hasPassword ? (
        <div className="space-y-2">
          <Label htmlFor="currentPassword">Current password</Label>
          <Input
            id="currentPassword"
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            maxLength={72}
            required
            aria-invalid={Boolean(state.fieldErrors?.currentPassword?.[0])}
            aria-describedby={
              state.fieldErrors?.currentPassword?.[0] ? "current-password-error" : undefined
            }
          />
          <FieldError
            id="current-password-error"
            error={state.fieldErrors?.currentPassword?.[0]}
          />
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="password">New password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          aria-invalid={Boolean(state.fieldErrors?.password?.[0])}
          aria-describedby={state.fieldErrors?.password?.[0] ? "password-error" : undefined}
        />
        <p className="text-xs text-muted">At least 8 characters.</p>
        <FieldError id="password-error" error={state.fieldErrors?.password?.[0]} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm new password</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          aria-invalid={Boolean(state.fieldErrors?.confirmPassword?.[0])}
          aria-describedby={
            state.fieldErrors?.confirmPassword?.[0] ? "confirm-password-error" : undefined
          }
        />
        <FieldError
          id="confirm-password-error"
          error={state.fieldErrors?.confirmPassword?.[0]}
        />
      </div>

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

      <Button type="submit" isLoading={isPending}>
        {hasPassword ? "Update password" : "Add password"}
      </Button>
    </form>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="text-xs text-danger">
      {error}
    </p>
  );
}
