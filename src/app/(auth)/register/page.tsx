"use client";

import Link from "next/link";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { AuthShell } from "@/features/accounts/components/auth-shell";
import { useOtpRequest } from "@/features/accounts/components/use-otp-request";
import { isSignInFailure } from "@/features/accounts/lib/auth-result";
import {
  INVALID_IDENTIFIER_MESSAGE,
  normalizeIdentifier,
} from "@/features/accounts/lib/identifier";

type Step = "identifier" | "code";

export default function RegisterPage() {
  const router = useRouter();
  const otp = useOtpRequest();
  const [step, setStep] = useState<Step>("identifier");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [identifierError, setIdentifierError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isBusy = isLoading || otp.isSending;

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
    setCode("");
    setError(null);
    otp.reset();
  }

  async function resendCode() {
    if (!validateIdentifier()) return;
    const sent = await otp.send(identifier);
    if (sent) setCode("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!validateIdentifier()) return;

    if (step === "identifier") {
      const sent = await otp.send(identifier);
      if (sent) {
        setStep("code");
        setCode("");
      }
      return;
    }

    setIsLoading(true);
    let result: Awaited<ReturnType<typeof signIn>>;
    try {
      result = await signIn("otp", { identifier, code, redirect: false });
    } catch {
      setIsLoading(false);
      setError("We couldn't verify the code. Please try again.");
      return;
    }
    setIsLoading(false);

    if (isSignInFailure(result)) {
      setError("That code didn't work. Check the code or request a new one.");
      return;
    }

    let session = null;
    try {
      session = await getSession();
    } catch {
      setError("We couldn't complete sign-in. Please try again.");
      return;
    }

    if (!session?.user) {
      setError("We couldn't complete sign-in. Request a new code and try again.");
      return;
    }

    const role = session.user.role;
    const destination =
      role && role !== "CUSTOMER"
        ? "/admin"
        : session.user.isNewUser
          ? "/account/profile?welcome=1"
          : "/account?existing=1";

    router.push(destination);
    router.refresh();
  }

  return (
    <AuthShell
      title="Create your account"
      description="Verify your phone or email with a one-time code. Existing accounts are signed in instead of duplicated; new accounts add name and password next."
    >
      <form onSubmit={onSubmit} className="space-y-4">
        {step === "code" ? (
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
        ) : (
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
        )}

        {step === "code" ? (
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
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="000000"
            />
          </div>
        ) : null}

        {step === "code" ? (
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
        ) : null}

        {otp.error ? (
          <p className="text-sm text-danger" role="alert">
            {otp.error}
          </p>
        ) : null}

        {error ? (
          <p className="text-sm text-danger" role="alert">
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          fullWidth
          disabled={isBusy}
          isLoading={step === "identifier" ? otp.isSending : isLoading}
        >
          {step === "identifier" ? "Send code" : "Create account"}
        </Button>

        {step === "code" && process.env.NODE_ENV !== "production" ? (
          <p className="text-xs text-muted">
            Development: use code <span className="font-mono">000000</span>.
          </p>
        ) : null}

        <p className="text-center text-xs text-muted">
          Already have an account?{" "}
          <Link href="/login" className="text-accent underline">
            Sign in
          </Link>
        </p>

        <p className="text-center text-xs text-muted">
          <Link href="/" className="text-accent underline">
            Back to the storefront
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
