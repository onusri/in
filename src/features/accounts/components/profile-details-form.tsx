"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { brand } from "@/lib/brand";

import {
  saveProfileNameAction,
  type ProfileFormState,
} from "@/features/accounts/profile-actions";

const initialState: ProfileFormState = { status: "idle" };

export function ProfileDetailsForm({
  name,
  email,
  emailVerified,
  phone,
}: {
  name: string | null;
  email: string | null;
  emailVerified: Date | null;
  phone: string | null;
}) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveProfileNameAction, initialState);
  const [baseline, setBaseline] = useState(name ?? "");
  const [dirty, setDirty] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      setBaseline(inputRef.current?.value ?? "");
      setDirty(false);
      router.refresh();
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-5 rounded-lg border border-border bg-surface p-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Editable</p>
        <h2 className="mt-1 font-display text-2xl text-ink">Your name</h2>
      </div>

      <div className="space-y-2">
        <Label htmlFor="profile-full-name">Full name</Label>
        <Input
          ref={inputRef}
          id="profile-full-name"
          name="name"
          autoComplete="name"
          defaultValue={name ?? ""}
          maxLength={80}
          required
          onChange={(event) => setDirty(event.target.value !== baseline)}
          aria-invalid={Boolean(state.fieldErrors?.name?.[0])}
          aria-describedby={state.fieldErrors?.name?.[0] ? "name-error" : undefined}
        />
        {state.fieldErrors?.name?.[0] ? (
          <p id="name-error" className="text-xs text-danger">
            {state.fieldErrors.name[0]}
          </p>
        ) : null}
      </div>

      <div className="space-y-3 rounded-md bg-bg p-4">
        <p className="text-xs tracking-widest text-muted uppercase">Sign-in identifiers · read-only</p>
        <dl className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <dt className="text-muted">Email</dt>
            <dd className="flex items-center gap-2 text-ink">
              {email ?? "Not added"}
              {emailVerified ? (
                <Badge variant="success">Verified</Badge>
              ) : null}
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <dt className="text-muted">Phone</dt>
            <dd className="text-ink">{phone ?? "Not added"}</dd>
          </div>
        </dl>
        <p className="text-xs text-muted">
          To change these,{" "}
          <a
            href={brand.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-accent underline"
          >
            message us on WhatsApp
          </a>{" "}
          or{" "}
          <a href={brand.phones[0]?.href} className="font-medium text-accent underline">
            call {brand.phones[0]?.label}
          </a>{" "}
          — we verify every update.
        </p>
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

      <Button type="submit" isLoading={isPending} disabled={isPending || !dirty}>
        Save changes
      </Button>
    </form>
  );
}
