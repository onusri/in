import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ChapterLabel } from "@/components/common/chapter-label";
import { GuestLinkCopy } from "@/features/support/components/guest-link-copy";
import { SupportMessageThread } from "@/features/support/components/support-message-thread";
import { SupportReplyForm } from "@/features/support/components/support-reply-form";
import { SupportStatusBadge } from "@/features/support/components/support-status-badge";
import { getSupportTicketForGuest } from "@/features/support/support-service";
import {
  supportCategoryLabels,
  supportStatusNote,
} from "@/features/support/support-status";

export const metadata: Metadata = {
  title: "Support request",
  robots: { index: false, follow: false },
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function GuestSupportTicketPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  const { token } = await params;
  const { created } = await searchParams;

  let ticket: Awaited<ReturnType<typeof getSupportTicketForGuest>>;
  try {
    ticket = await getSupportTicketForGuest(token);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ChapterLabel label="Support request" />
        <Link href="/support" className="text-sm text-accent underline">
          New request
        </Link>
      </div>

      {created === "1" ? (
        <section className="mt-6 space-y-4 rounded-lg border border-brand/30 bg-brass-soft/20 p-5">
          <div>
            <h2 className="font-display text-xl text-ink">Request received</h2>
            <p className="mt-1 text-sm text-muted">
              Save this private link. It is the only way to check replies without an account.
            </p>
          </div>
          <GuestLinkCopy path={`/support/t/${token}`} />
        </section>
      ) : null}

      <div className="mt-6 space-y-3">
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
              <span>Order {ticket.order.orderNumber}</span>
            </>
          ) : null}
        </div>
        {supportStatusNote[ticket.status] ? (
          <p className="text-sm text-muted">{supportStatusNote[ticket.status]}</p>
        ) : null}
      </div>

      <div className="mt-6">
        <SupportMessageThread messages={ticket.messages} />
      </div>

      <div className="mt-6">
        {ticket.status === "CLOSED" ? (
          <p className="rounded-lg border border-border bg-surface p-5 text-sm text-muted">
            This request is closed.{" "}
            <Link href="/support" className="text-accent underline">
              Create a new request
            </Link>{" "}
            if you still need help.
          </p>
        ) : (
          <SupportReplyForm guestToken={token} />
        )}
      </div>

      {created !== "1" ? (
        <div className="mt-6">
          <GuestLinkCopy path={`/support/t/${token}`} />
        </div>
      ) : null}

      <p className="mt-6 text-xs text-muted">
        Need to visit or call instead?{" "}
        <Link href="/contact" className="text-accent underline">
          Contact the store
        </Link>
        .
      </p>
    </div>
  );
}
