"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import {
  replySupportTicketAction,
  type SupportFormState,
} from "../support-actions";

const initialState: SupportFormState = { status: "idle" };

export function SupportReplyForm({
  ticketId,
  guestToken,
}: {
  ticketId?: string;
  guestToken?: string;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    replySupportTicketAction,
    initialState,
  );

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      router.refresh();
    }
  }, [state, router]);

  const bodyError = state.fieldErrors?.body?.[0];

  return (
    <form
      ref={formRef}
      action={formAction}
      className="space-y-4 rounded-lg border border-border bg-surface p-6"
    >
      {ticketId ? <input type="hidden" name="ticketId" value={ticketId} /> : null}
      {guestToken ? <input type="hidden" name="guestToken" value={guestToken} /> : null}

      <Field label="Reply" name="body" required error={bodyError}>
        <Textarea
          id="body"
          name="body"
          rows={4}
          maxLength={5000}
          required
          placeholder="Add more detail or answer our question."
          aria-invalid={Boolean(bodyError)}
          aria-describedby={bodyError ? "body-error" : undefined}
        />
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
        Send reply
      </Button>
    </form>
  );
}
