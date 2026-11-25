"use client";

import Link from "next/link";
import { useActionState, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { AuthShell } from "@/features/accounts/components/auth-shell";
import { useOtpRequest } from "@/features/accounts/components/use-otp-request";
import {
  INVALID_IDENTIFIER_MESSAGE,
  normalizeIdentifier,
} from "@/features/accounts/lib/identifier";
import {
  resetPasswordAction,
  type ResetPasswordState,
} from "@/features/accounts/password-actions";

const initialState: ResetPasswordState = { status: "idle" };

type Step = "identifier" | "code";

export default function ForgotPasswordPage() {
  const otp = useOtpRequest();
  const [step, setStep] = useState<Step>("identifier");
  const [identifier, setIdentifier] = useState("");
  const [identifierError, setIdentifierError] = useState<string | null>(null);
  const [state, formAction, isPending] = useActionState(resetPasswordAction, initialState);

  const isBusy = isPending || otp.isSending;

  function validateIdentifier(): boolean {
    if (!normalizeIdentifier(identifier)) {
      setIdentifierError(INVALID_IDENTIFIER_MESSAGE);
      return false;
    }
    setIdentifierError(null);
    return true;
  }

  function changeIdentifier() {
    setStep("identifier");
    otp.reset();
  }

  async function resendCode() {
    if (!validateIdentifier()) return;
    await otp.send(identifier);
  }

  async function onRequestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateIdentifier()) return;
    const sent = await otp.send(identifier);
    if (sent) setStep("code");
  }

  return (
    <AuthShell
      title="Reset your password"
      description="Confirm your phone or email with a one-time code, then choose a new password."
    >
      {state.status === "success" ? (
        <div className="space-y-4">
          <div
            className="rounded-lg border border-border bg-surface p-4 text-sm text-ink"
            role="status"
          >
            {state.message}
          </div>
          <Link href="/login" className="text-sm text-accent underline">
            Back to sign in
          </Link>
        </div>
      ) : step === "identifier" ? (
        <form onSubmit={onRequestCode} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="identifier">Phone or email</Label>
            <Input
              id="identifier"
              name="identifier"
              autoComplete="username"
              required
              disabled={isBusy}
              value={identifier}
              onChange={(event) => {
                setIdentifier(event.target.value);
                setIdentifierError(null);
              }}
              placeholder="9876543210 or you@example.com"
              aria-invalid={Boolean(identifierError)}
              aria-describedby={identifierError ? "identifier-error" : undefined}
            />
            {identifierError ? (
              <p id="identifier-error" className="text-xs text-danger">
                {identifierError}
              </p>
            ) : null}
          </div>

          {otp.error ? (
            <p className="text-sm text-danger" role="alert">
              {otp.error}
            </p>
          ) : null}

          <Button type="submit" fullWidth disabled={isBusy} isLoading={otp.isSending}>
            Send code
          </Button>

          <p className="text-center text-xs text-muted">
            <Link href="/login" className="text-accent underline">
              Back to sign in
            </Link>
          </p>
        </form>
      ) : (
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="identifier" value={identifier} />

          <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface px-3 py-2.5 text-sm">
            <span className="truncate text-ink" title={identifier}>
              {identifier}
            </span>
            <button
              type="button"
              onClick={changeIdentifier}
              disabled={isBusy}
              className="shrink-0 text-xs text-accent underline disabled:opacity-60"
            >
              Change
            </button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="code">One-time code</Label>
            <Input
              id="code"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              autoFocus
              disabled={isBusy}
              placeholder="000000"
            />
            <FieldError error={state.fieldErrors?.code?.[0]} />
          </div>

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
              disabled={isBusy}
            />
            <p className="text-xs text-muted">At least 8 characters.</p>
            <FieldError error={state.fieldErrors?.password?.[0]} />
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
              disabled={isBusy}
            />
            <FieldError error={state.fieldErrors?.confirmPassword?.[0]} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={resendCode}
              disabled={otp.cooldown > 0 || isBusy}
              className="text-accent underline disabled:text-muted disabled:no-underline"
            >
              {otp.cooldown > 0
                ? `Resend code in ${otp.cooldown}s`
                : otp.isSending
                  ? "Sending..."
                  : "Resend code"}
            </button>
            <span className="text-muted">Code expires in 5 minutes.</span>
          </div>

          {otp.error ? (
            <p className="text-sm text-danger" role="alert">
              {otp.error}
            </p>
          ) : null}

          {state.status === "error" && state.message ? (
            <p className="text-sm text-danger" role="alert">
              {state.message}
            </p>
          ) : null}

          <Button type="submit" fullWidth disabled={isBusy} isLoading={isPending}>
            Update password
          </Button>

          {process.env.NODE_ENV !== "production" ? (
            <p className="text-xs text-muted">
              Development: use code <span className="font-mono">000000</span>.
            </p>
          ) : null}

          <p className="text-center text-xs text-muted">
            <Link href="/login" className="text-accent underline">
              Back to sign in
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}

function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return <p className="text-xs text-danger">{error}</p>;
}
