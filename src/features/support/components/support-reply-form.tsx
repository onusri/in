"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import {
  replySupportTicketAction,
  type SupportFormState,
} from "../support-actions";

const initialState: SupportFormState = { status: "idle" };
const MAX_LENGTH = 5000;

/**
 * Ticket reply composer (`D-163`): same `replySupportTicketAction` API and
 * validation, with a live character count and a submit guard for empty
 * messages. A successful send remounts the composer via `key` (clearing the
 * draft and count) and refreshes the thread — all from the submit action, so
 * no state-setting effect is needed. No attachment upload — no storage
 * backend exists. Enter keeps its native textarea behaviour; sending is
 * always via the button to avoid accidental submits.
 */
export function SupportReplyForm({
  ticketId,
  guestToken,
}: {
  ticketId?: string;
  guestToken?: string;
}) {
  const router = useRouter();
  const [round, setRound] = useState(0);
  const [bodyLength, setBodyLength] = useState(0);
  const [hasText, setHasText] = useState(false);

  async function submitReply(
    previous: SupportFormState,
    formData: FormData,
  ): Promise<SupportFormState> {
    const result = await replySupportTicketAction(previous, formData);
    if (result.status === "success") {
      setRound((current) => current + 1);
      setBodyLength(0);
      setHasText(false);
      router.refresh();
    }
    return result;
  }

  const [state, formAction, isPending] = useActionState(submitReply, initialState);

  function handleBodyChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setBodyLength(event.target.value.length);
    setHasText(event.target.value.trim().length > 0);
  }

  const bodyError = state.fieldErrors?.body?.[0];

  return (
    <form
      key={round}
      action={formAction}
      className="space-y-5 rounded-lg border border-border bg-surface p-6"
    >
      {ticketId ? <input type="hidden" name="ticketId" value={ticketId} /> : null}
      {guestToken ? <input type="hidden" name="guestToken" value={guestToken} /> : null}

      <div>
        <h2 className="font-display text-xl text-ink">Your reply</h2>
        <p className="mt-1 text-sm text-muted">We read every reply in this thread.</p>
      </div>

      <Field label="Message" name="body" required error={bodyError}>
        <Textarea
          id="body"
          name="body"
          rows={5}
          maxLength={MAX_LENGTH}
          required
          placeholder="Write your reply here."
          onChange={handleBodyChange}
          aria-invalid={Boolean(bodyError)}
          aria-describedby={bodyError ? "body-error" : "body-count"}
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="submit" isLoading={isPending} disabled={isPending || !hasText}>
          Send reply
        </Button>
        <p id="body-count" className="text-xs text-muted tabular-nums">
          {bodyLength}/{MAX_LENGTH}
        </p>
      </div>
    </form>
  );
}
