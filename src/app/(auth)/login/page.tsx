"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    const result = await signIn("credentials", {
      identifier,
      code,
      redirect: false,
      callbackUrl: "/account",
    });

    setIsLoading(false);

    if (!result?.ok) {
      setError("That code didn't work. Please try again.");
      return;
    }

    router.push("/account");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-6 px-6">
      <div className="space-y-2">
        <p className="font-display text-3xl tracking-[0.12em] text-brand">ONUSRI</p>
        <p className="text-xs tracking-[0.18em] text-muted uppercase">ONUSRI Axomiya Gohona</p>
        <h1 className="text-2xl font-semibold text-ink">Sign in to Onusri</h1>
        <p className="text-sm text-muted">
          Enter your phone or email. We&apos;ll send a one-time code. New to Onusri? Your account is
          created when you verify.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="identifier">Phone or email</Label>
          <Input
            id="identifier"
            name="identifier"
            autoComplete="username"
            required
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder="9876543210 or you@example.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="code">One-time code</Label>
          <Input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="000000"
          />
        </div>

        {error ? (
          <p className="text-sm text-danger" role="alert">
            {error}
          </p>
        ) : null}

        <Button type="submit" fullWidth isLoading={isLoading}>
          Continue
        </Button>

        {process.env.NODE_ENV !== "production" ? (
          <p className="text-xs text-muted">
            Development: use code <span className="font-mono">000000</span>.
          </p>
        ) : null}

        <p className="text-center text-xs text-muted">
          <Link href="/" className="text-accent underline">
            Back to the storefront
          </Link>
        </p>
      </form>
    </main>
  );
}
