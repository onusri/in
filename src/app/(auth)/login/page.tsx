"use client";

import Link from "next/link";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/cn";

import { AuthShell } from "@/features/accounts/components/auth-shell";
import { useOtpRequest } from "@/features/accounts/components/use-otp-request";
import { isSignInFailure } from "@/features/accounts/lib/auth-result";
import {
  INVALID_IDENTIFIER_MESSAGE,
  normalizeIdentifier,
} from "@/features/accounts/lib/identifier";

type Mode = "otp" | "password";
type Step = "identifier" | "code";

const modes: { value: Mode; label: string }[] = [
  { value: "otp", label: "One-time code" },
  { value: "password", label: "Password" },
];

export default function LoginPage() {
  const router = useRouter();
  const otp = useOtpRequest();
  const [mode, setMode] = useState<Mode>("otp");
  const [step, setStep] = useState<Step>("identifier");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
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

  function switchMode(next: Mode) {
    setMode(next);
    setStep("identifier");
    setCode("");
    setError(null);
    setIdentifierError(null);
    otp.reset();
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

  async function redirectAfterSignIn(): Promise<boolean> {
    let session = null;
    try {
      session = await getSession();
    } catch {
      return false;
    }

    if (!session?.user) return false;

    const role = session.user.role;
    const destination =
      role && role !== "CUSTOMER"
        ? "/admin"
        : session.user.name
          ? "/account"
          : "/account/profile?welcome=1";

    router.push(destination);
    router.refresh();
    return true;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!validateIdentifier()) return;

    if (mode === "password") {
      setIsLoading(true);
      let result: Awaited<ReturnType<typeof signIn>>;
      try {
        result = await signIn("password", { identifier, password, redirect: false });
      } catch {
        setIsLoading(false);
        setError("We couldn't sign you in. Please try again.");
        return;
      }
      setIsLoading(false);

      if (isSignInFailure(result)) {
        setError("Incorrect phone/email or password.");
        return;
      }

      const redirected = await redirectAfterSignIn();
      if (!redirected) setError("We couldn't complete sign-in. Please try again.");
      return;
    }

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

    const redirected = await redirectAfterSignIn();
    if (!redirected) {
      setError("We couldn't complete sign-in. Request a new code and try again.");
    }
  }

  const submitLabel =
    mode === "password" ? "Sign in" : step === "identifier" ? "Send code" : "Verify and sign in";

  return (
    <AuthShell
      title="Sign in to Onusri"
      description="Sign in with your password or a one-time code."
    >
      <div
        role="group"
        aria-label="Sign-in method"
        className="grid grid-cols-2 gap-1 rounded-md border border-border bg-surface p-1"
      >
        {modes.map((item) => {
          const active = mode === item.value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              disabled={isBusy}
              onClick={() => switchMode(item.value)}
              className={cn(
                "h-11 rounded-sm px-3 text-sm font-medium transition-colors disabled:opacity-60",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                active ? "bg-brass-soft/50 text-ink" : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {mode === "otp" && step === "code" ? (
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

        {mode === "otp" && step === "code" ? (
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

        {mode === "password" ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="password">Password</Label>
              <Link href="/forgot-password" className="text-xs text-accent underline">
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={72}
              disabled={isBusy}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
        ) : null}

        {mode === "otp" && step === "code" ? (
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
          isLoading={mode === "otp" && step === "identifier" ? otp.isSending : isLoading}
        >
          {submitLabel}
        </Button>

        {mode === "otp" && step === "code" && process.env.NODE_ENV !== "production" ? (
          <p className="text-xs text-muted">
            Development: use code <span className="font-mono">000000</span>.
          </p>
        ) : null}

        {mode === "password" ? (
          <p className="text-xs text-muted">
            No password yet? Sign in with a one-time code, then add one from your profile.
          </p>
        ) : null}

        <p className="text-center text-sm text-muted">
          New to Onusri?{" "}
          <Link href="/register" className="text-accent underline">
            Create an account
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
