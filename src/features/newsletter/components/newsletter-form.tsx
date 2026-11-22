"use client";

import { useActionState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { subscribeAction } from "../actions";
import { initialNewsletterState } from "../types";

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(subscribeAction, initialNewsletterState);

  return (
    <form action={formAction} className="max-w-sm">
      <Label htmlFor="newsletter-email" className="sr-only">
        Email address
      </Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="Email address"
          aria-describedby="newsletter-note newsletter-status"
          disabled={isPending}
          className="h-11 bg-surface"
        />
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <Button
          type="submit"
          size="sm"
          isLoading={isPending}
          className="w-full shrink-0 focus-visible:outline-brass-soft! sm:w-auto"
        >
          Subscribe
        </Button>
      </div>
      <p id="newsletter-note" className="mt-2 text-xs text-on-brand/60">
        By subscribing you agree to receive occasional updates. See our{" "}
        <Link href="/privacy" className="underline hover:text-accent-soft">
          Privacy Policy
        </Link>
        .
      </p>
      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className={`mt-2 min-h-4 text-xs ${state.status === "error" ? "text-accent-soft" : "text-brass-soft"}`}
      >
        {state.message}
      </p>
    </form>
  );
}
