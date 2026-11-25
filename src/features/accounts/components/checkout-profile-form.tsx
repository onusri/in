"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  saveCheckoutNameAction,
  type ProfileFormState,
} from "@/features/accounts/profile-actions";

const initialState: ProfileFormState = { status: "idle" };

export function CheckoutProfileForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveCheckoutNameAction, initialState);

  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-4 rounded-lg border border-border bg-surface p-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">First checkout</p>
        <h2 className="font-display text-2xl text-ink">Add your name</h2>
        <p className="mt-1 text-sm text-muted">
          We need your name for orders and invoices. It will be saved to your account for next time.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="checkout-name">Full name</Label>
        <Input
          id="checkout-name"
          name="name"
          autoComplete="name"
          maxLength={80}
          required
          aria-invalid={Boolean(state.fieldErrors?.name?.[0])}
          aria-describedby={state.fieldErrors?.name?.[0] ? "checkout-name-error" : undefined}
        />
        {state.fieldErrors?.name?.[0] ? (
          <p id="checkout-name-error" className="text-xs text-danger">
            {state.fieldErrors.name[0]}
          </p>
        ) : null}
      </div>

      {state.status === "error" && state.message ? (
        <p className="text-sm text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      <Button type="submit" isLoading={isPending}>
        Save and continue
      </Button>
    </form>
  );
}
