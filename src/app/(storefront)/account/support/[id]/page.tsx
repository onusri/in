import Link from "next/link";
import { notFound } from "next/navigation";

import { SupportMessageThread } from "@/features/support/components/support-message-thread";
import { SupportReplyForm } from "@/features/support/components/support-reply-form";
import { SupportStatusBadge } from "@/features/support/components/support-status-badge";
import { getSupportTicketForCustomer } from "@/features/support/support-service";
import { supportCategoryLabels } from "@/features/support/support-status";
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
      <Link href="/account/support" className="text-sm text-accent underline">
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
        <h1 className="font-display text-h1 text-ink">{ticket.subject}</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <SupportStatusBadge status={ticket.status} />
          <span>{supportCategoryLabels[ticket.category]}</span>
          <span aria-hidden="true">·</span>
          <span>Opened {dateFormatter.format(ticket.createdAt)}</span>
          {ticket.order ? (
            <>
              <span aria-hidden="true">·</span>
              <Link
                href={`/account/orders/${ticket.order.id}`}
                className="text-accent underline"
              >
                Order {ticket.order.orderNumber}
              </Link>
            </>
          ) : null}
        </div>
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
