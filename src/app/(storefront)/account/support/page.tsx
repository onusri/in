import Link from "next/link";

import { SupportStatusBadge } from "@/features/support/components/support-status-badge";
import { listSupportTicketsForCustomer } from "@/features/support/support-service";
import { supportCategoryLabels } from "@/features/support/support-status";
import { requireCustomer } from "@/features/accounts/auth";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Support requests" };

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function AccountSupportPage() {
  const session = await requireCustomer();
  const tickets = await listSupportTicketsForCustomer(session.user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs tracking-widest text-muted uppercase">Help</p>
          <h1 className="font-display text-h1 text-ink">Support requests</h1>
          <p className="text-sm text-muted">
            Follow replies from our team, or send a new request.
          </p>
        </div>
        <Link href="/support" className={buttonVariants({ variant: "primary", size: "sm" })}>
          New request
        </Link>
      </div>

      {tickets.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <p className="font-display text-xl text-ink">No support requests yet</p>
          <p className="mt-2 text-sm text-muted">
            If something needs attention, send us a request and we will reply in the thread.
          </p>
          <Link
            href="/support"
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            Open Support
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
          {tickets.map((ticket) => (
            <li key={ticket.id}>
              <Link
                href={`/account/support/${ticket.id}`}
                className="flex min-h-16 flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-surface-hover"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">{ticket.subject}</p>
                  <p className="mt-1 text-xs text-muted">
                    {supportCategoryLabels[ticket.category]}
                    {ticket.order ? ` · Order ${ticket.order.orderNumber}` : ""} · Updated{" "}
                    {dateFormatter.format(ticket.lastMessageAt)}
                  </p>
                </div>
                <SupportStatusBadge status={ticket.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
