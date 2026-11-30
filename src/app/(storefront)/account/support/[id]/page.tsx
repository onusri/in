import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { SupportMessageThread } from "@/features/support/components/support-message-thread";
import { SupportReplyForm } from "@/features/support/components/support-reply-form";
import { SupportStatusBadge } from "@/features/support/components/support-status-badge";
import { getSupportTicketForCustomer } from "@/features/support/support-service";
import { supportCategoryLabels, supportStatusNote } from "@/features/support/support-status";
import { requireCustomer } from "@/features/accounts/auth";

export const metadata = { title: "Support request" };

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function AccountSupportTicketPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  const session = await requireCustomer();
  const { id } = await params;
  const { created } = await searchParams;

  let ticket: Awaited<ReturnType<typeof getSupportTicketForCustomer>>;
  try {
    ticket = await getSupportTicketForCustomer(id, session.user.id);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href="/account/support"
        className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to support requests
      </Link>

      {created === "1" ? (
        <p
          className="rounded-lg border border-brand/30 bg-brass-soft/20 p-4 text-sm text-ink"
          role="status"
        >
          Request received. We will reply in this thread.
        </p>
      ) : null}

      <div className="space-y-3">
        <h1 className="font-display text-h1 break-words text-ink text-balance">
          {ticket.subject}
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <SupportStatusBadge status={ticket.status} />
          <span>{supportCategoryLabels[ticket.category]}</span>
          <span aria-hidden="true">·</span>
          <span>Opened {dateFormatter.format(ticket.createdAt)}</span>
          <span aria-hidden="true">·</span>
          <span>Last activity {dateFormatter.format(ticket.lastMessageAt)}</span>
          {ticket.order ? (
            <>
              <span aria-hidden="true">·</span>
              <Link
                href={`/account/orders/${ticket.order.id}`}
                className="rounded-sm text-accent underline underline-offset-2 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Order {ticket.order.orderNumber}
              </Link>
            </>
          ) : null}
        </div>
        {supportStatusNote[ticket.status] ? (
          <p className="text-sm text-muted">{supportStatusNote[ticket.status]}</p>
        ) : null}
      </div>

      <SupportMessageThread messages={ticket.messages} />

      {ticket.status === "CLOSED" ? (
        <p className="rounded-lg border border-border bg-surface p-5 text-sm text-muted">
          This request is closed.{" "}
          <Link href="/support" className="text-accent underline">
            Create a new request
          </Link>{" "}
          if you still need help.
        </p>
      ) : (
        <SupportReplyForm ticketId={ticket.id} />
      )}
    </div>
  );
}
