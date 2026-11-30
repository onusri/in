import type { SupportMessage } from "@/generated/prisma/client";
import { User } from "lucide-react";

import { cn } from "@/lib/cn";

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

/**
 * Ticket conversation timeline (`D-163`): left-aligned rows with an identity
 * avatar, so long messages keep the full content width on mobile. Customer
 * cards stay on the page surface; Onusri replies carry the warm
 * `brass-soft/20` tint already used for support notices. No attachments
 * backend exists, so none are rendered.
 */
export function SupportMessageThread({
  messages,
}: {
  messages: Pick<SupportMessage, "id" | "authorType" | "body" | "createdAt">[];
}) {
  if (messages.length === 0) {
    return <p className="text-sm text-muted">No messages yet.</p>;
  }

  return (
    <ol className="space-y-5" aria-label="Conversation">
      {messages.map((message) => {
        if (message.authorType === "SYSTEM") {
          return (
            <li key={message.id} className="flex items-center gap-3" aria-label="Update">
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
              <span className="shrink-0 text-xs text-muted">{message.body}</span>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </li>
          );
        }

        const fromCustomer = message.authorType === "CUSTOMER";

        return (
          <li key={message.id} className="flex min-w-0 gap-3">
            {fromCustomer ? (
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface"
              >
                <User className="size-4 text-muted" />
              </span>
            ) : (
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm text-on-brand"
              >
                O
              </span>
            )}
            <div
              className={cn(
                "min-w-0 flex-1 rounded-lg border border-border p-4",
                fromCustomer ? "bg-surface" : "bg-brass-soft/20",
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="text-sm font-medium text-ink">
                  {fromCustomer ? "You" : "Onusri support"}
                </span>
                <time
                  dateTime={message.createdAt.toISOString()}
                  className="shrink-0 text-xs text-muted tabular-nums"
                >
                  {dateTimeFormatter.format(message.createdAt)}
                </time>
              </div>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink">
                {message.body}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
