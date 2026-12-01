"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState, type ChangeEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import {
  replyToSupportTicketAsStaff,
  type AdminSupportActionState,
} from "../support-admin-actions";

const initialState: AdminSupportActionState = { status: "idle" };
const MAX_LENGTH = 5000;

export function AdminSupportReplyForm({ ticketId, closed }: { ticketId: string; closed: boolean }) {
  const router = useRouter();
  const [round, setRound] = useState(0);
  const [bodyLength, setBodyLength] = useState(0);
  const [hasText, setHasText] = useState(false);
  const [isInternal, setIsInternal] = useState(closed);

  async function submitReply(
    previous: AdminSupportActionState,
    formData: FormData,
  ): Promise<AdminSupportActionState> {
    const result = await replyToSupportTicketAsStaff(previous, formData);
    if (result.status === "success") {
      setRound((current) => current + 1);
      setBodyLength(0);
      setHasText(false);
      setIsInternal(closed);
      router.refresh();
    }
    return result;
  }

  const [state, formAction, isPending] = useActionState(submitReply, initialState);
  const bodyError = state.fieldErrors?.body?.[0];
  const internal = closed || isInternal;

  function handleBodyChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setBodyLength(event.target.value.length);
    setHasText(event.target.value.trim().length > 0);
  }

  return (
    <form
      key={round}
      action={formAction}
      className="space-y-5 rounded-lg border border-border bg-surface p-6"
    >
      <input type="hidden" name="ticketId" value={ticketId} />
      {closed ? <input type="hidden" name="isInternal" value="on" /> : null}

      <div>
        <h2 className="font-display text-xl text-ink">Reply</h2>
        <p className="mt-1 text-sm text-muted">
          {closed
            ? "This ticket is closed. Reopen it from Ticket controls to send a public reply."
            : "Public replies are visible to the customer; internal notes are staff-only."}
        </p>
      </div>

      <Field label="Message" name="body" required error={bodyError}>
        <Textarea
          id="body"
          name="body"
          rows={5}
          maxLength={MAX_LENGTH}
          required
          placeholder={internal ? "Add a note for the support team." : "Write a reply."}
          onChange={handleBodyChange}
          aria-invalid={Boolean(bodyError)}
          aria-describedby={bodyError ? "body-error" : "body-count"}
        />
      </Field>

      {closed ? null : (
        <Checkbox
          name="isInternal"
          label="Internal note"
          hint="Not visible to the customer."
          checked={isInternal}
          onChange={(event) => setIsInternal(event.target.checked)}
        />
      )}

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
          {internal ? "Add internal note" : "Send reply"}
        </Button>
        <p id="body-count" className="text-xs text-muted tabular-nums">
          {bodyLength}/{MAX_LENGTH}
        </p>
      </div>
    </form>
  );
}
