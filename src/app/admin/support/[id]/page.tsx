import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { AdminSupportReplyForm } from "@/features/support/components/admin-support-reply-form";
import { AdminTicketControls } from "@/features/support/components/admin-ticket-controls";
import { SupportMessageThread } from "@/features/support/components/support-message-thread";
import { SupportPriorityBadge } from "@/features/support/components/support-priority-badge";
import { SupportStatusBadge } from "@/features/support/components/support-status-badge";
import { listSupportAssignees } from "@/features/support/support-admin-queries";
import { getSupportTicketForStaff, SupportError } from "@/features/support/support-service";
import { supportCategoryLabels } from "@/features/support/support-status";
import { requireAdminActor } from "@/features/admin/auth";

export const metadata = { title: "Support ticket" };

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function AdminSupportTicketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { admin } = await requireAdminActor();
  const { id } = await params;

  let ticket: Awaited<ReturnType<typeof getSupportTicketForStaff>>;
  let assignees: Awaited<ReturnType<typeof listSupportAssignees>>;

  try {
    [ticket, assignees] = await Promise.all([
      getSupportTicketForStaff(id, admin.id),
      listSupportAssignees(),
    ]);
  } catch (error) {
    if (error instanceof SupportError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/support"
        className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to support inbox
      </Link>

      <div className="space-y-3">
        <h1 className="font-display text-h1 text-balance break-words text-ink">{ticket.subject}</h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <SupportStatusBadge status={ticket.status} />
          <SupportPriorityBadge priority={ticket.priority} />
          <span>{supportCategoryLabels[ticket.category]}</span>
          <span aria-hidden="true">·</span>
          <span>Opened {dateTimeFormatter.format(ticket.createdAt)}</span>
          <span aria-hidden="true">·</span>
          <span>Last activity {dateTimeFormatter.format(ticket.lastMessageAt)}</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-display text-xl text-ink">Conversation</h2>
            <div className="mt-4">
              <SupportMessageThread
                messages={ticket.messages}
                perspective="staff"
                viewerAdminId={admin.id}
                customerName={ticket.customer?.name ?? ticket.contactName}
              />
            </div>
          </div>

          <AdminSupportReplyForm ticketId={ticket.id} closed={ticket.status === "CLOSED"} />
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-surface p-5 text-sm">
            <h2 className="font-display text-lg text-ink">Contact</h2>
            <p className="mt-2 font-medium text-ink">{ticket.contactName}</p>
            <p className="text-xs text-muted">
              {ticket.customer ? "Registered customer" : "Guest ticket"}
            </p>
            {ticket.contactEmail ? (
              <p className="mt-3 break-words">
                <a href={`mailto:${ticket.contactEmail}`} className="text-accent underline">
                  {ticket.contactEmail}
                </a>
              </p>
            ) : null}
            {ticket.contactPhone ? (
              <p className="mt-1">
                <a
                  href={`tel:${ticket.contactPhone.replace(/\s+/g, "")}`}
                  className="text-accent underline"
                >
                  {ticket.contactPhone}
                </a>
              </p>
            ) : null}
          </div>

          {ticket.order ? (
            <div className="rounded-lg border border-border bg-surface p-5 text-sm">
              <h2 className="font-display text-lg text-ink">Order</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Link
                  href={`/admin/orders/${ticket.order.id}`}
                  className="font-medium text-accent underline"
                >
                  {ticket.order.orderNumber}
                </Link>
                <OrderStatusBadge status={ticket.order.status} />
              </div>
              <p className="mt-1 text-muted">
                Placed {dateTimeFormatter.format(ticket.order.placedAt)}
              </p>
            </div>
          ) : null}

          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-display text-lg text-ink">Ticket controls</h2>
            <div className="mt-3">
              <AdminTicketControls
                ticketId={ticket.id}
                status={ticket.status}
                priority={ticket.priority}
                assignedToId={ticket.assignedToId}
                assignees={assignees}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
