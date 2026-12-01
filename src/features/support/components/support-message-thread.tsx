import type { SupportMessage } from "@/generated/prisma/client";
import { User } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export type SupportThreadMessage = Pick<
  SupportMessage,
  "id" | "authorType" | "authorAdminId" | "body" | "createdAt" | "isInternal"
> & {
  authorAdmin?: { name: string | null; email: string } | null;
  authorCustomer?: { name: string | null } | null;
};

/**
 * Ticket conversation timeline (`D-163`), shared by the customer and admin
 * views. `perspective="staff"` shows internal notes with a clear marker and
 * names the staff author; the customer view never receives internal notes
 * (filtered server-side, defended here too). No attachments backend exists,
 * so none are rendered.
 */
export function SupportMessageThread({
  messages,
  perspective = "customer",
  viewerAdminId,
  customerName,
}: {
  messages: SupportThreadMessage[];
  perspective?: "customer" | "staff";
  viewerAdminId?: string;
  customerName?: string | null;
}) {
  const visibleMessages = messages.filter(
    (message) => perspective === "staff" || !message.isInternal,
  );

  if (visibleMessages.length === 0) {
    return <p className="text-sm text-muted">No messages yet.</p>;
  }

  return (
    <ol className="space-y-5" aria-label="Conversation">
      {visibleMessages.map((message) => {
        if (message.authorType === "SYSTEM") {
          return (
            <li key={message.id} className="flex items-center gap-3" aria-label="Update">
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
              <span className="shrink-0 text-center text-xs text-muted">
                {message.isInternal ? "Internal · " : ""}
                {message.body}
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </li>
          );
        }

        const fromCustomer = message.authorType === "CUSTOMER";
        const customerLabel =
          perspective === "staff"
            ? (customerName ?? message.authorCustomer?.name ?? "Customer")
            : "You";
        const staffLabel =
          perspective === "staff"
            ? message.authorAdminId === viewerAdminId
              ? "You"
              : (message.authorAdmin?.name ?? message.authorAdmin?.email ?? "Staff")
            : "Onusri support";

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
                message.isInternal && "border-dashed border-warning/50 bg-warning/5",
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink">
                  {fromCustomer ? customerLabel : staffLabel}
                  {message.isInternal ? <Badge variant="warning">Internal note</Badge> : null}
                </span>
                <time
                  dateTime={message.createdAt.toISOString()}
                  className="shrink-0 text-xs text-muted tabular-nums"
                >
                  {dateTimeFormatter.format(message.createdAt)}
                </time>
              </div>
              <p className="mt-2 text-sm leading-relaxed break-words whitespace-pre-wrap text-ink">
                {message.body}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
