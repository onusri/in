import type { Metadata } from "next";
import Link from "next/link";
import {
  HelpCircle,
  History,
  MessageCircle,
  MessagesSquare,
  PackageCheck,
  PenLine,
  Phone,
  Truck,
} from "lucide-react";

import { ChapterLabel } from "@/components/common/chapter-label";
import { buttonVariants } from "@/components/ui/button";
import { getCustomerOrders, getCustomerProfile } from "@/features/accounts/queries";
import {
  SupportRequestForm,
  type SupportOrderOption,
} from "@/features/support/components/support-request-form";
import { auth } from "@/lib/auth";
import { brand } from "@/lib/brand";
import { isDatabaseDegraded, withDbRead } from "@/lib/db-resilience";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Order, product, payment, and return support for ONUSRI Axomiya Gohona. Send a written request, attach your order, and follow replies. For visits and calls, use Contact.",
  alternates: { canonical: "/support" },
};

const quickLinks = [
  { label: "Read the FAQ", href: "/faq", icon: HelpCircle },
  { label: "Shipping & returns", href: "/shipping-returns", icon: Truck },
];

export default async function SupportPage() {
  const session = await auth();
  const customerId = session?.user?.id;

  let profile: Awaited<ReturnType<typeof getCustomerProfile>> = null;
  let orders: Awaited<ReturnType<typeof getCustomerOrders>> = [];

  if (customerId) {
    [profile, orders] = await Promise.all([
      withDbRead("support profile", () => getCustomerProfile(customerId), null),
      withDbRead("support orders", () => getCustomerOrders(customerId, 10), []),
    ]);
  }

  const degraded = isDatabaseDegraded();

  const orderOptions: SupportOrderOption[] = orders.map((order) => ({
    id: order.id,
    label: `${order.orderNumber} · ${order.status.replaceAll("_", " ").toLowerCase()}`,
  }));

  const contactLine = profile?.email ?? profile?.phone ?? null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="max-w-2xl min-w-0 space-y-4">
          <ChapterLabel label="Support" />
          <h1 className="font-display text-h1 text-ink text-balance">Order support, sorted.</h1>
          <p className="text-muted">
            For help with an order, a piece, payment, a return, or your account, send a written
            request here. Our team replies in the thread, so nothing gets lost.
          </p>
          <p className="text-sm text-muted">
            Visiting the store, calling, WhatsApp, or planning a bespoke piece?{" "}
            <Link
              href="/contact"
              className="text-accent underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Use the Contact page
            </Link>
            .
          </p>
        </div>

        <section
          aria-label="What happens next"
          className="rounded-lg border border-border bg-surface p-5"
        >
          <h2 className="font-display text-xl text-ink">What happens next</h2>
          <ol className="mt-3 space-y-3 text-sm">
            <li className="flex gap-3">
              <PenLine className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-muted">
                <span className="font-medium text-ink">Send a written request</span> with your
                order or piece details.
              </p>
            </li>
            <li className="flex gap-3 border-t border-border pt-3">
              <MessagesSquare className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-muted">
                <span className="font-medium text-ink">We reply in the thread</span>, so nothing
                gets lost.
              </p>
            </li>
            <li className="flex gap-3 border-t border-border pt-3">
              <History className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-muted">
                <span className="font-medium text-ink">Follow anytime</span> — saved in your
                account, or a private link for guests.
              </p>
            </li>
          </ol>
        </section>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="min-w-0 space-y-6">
          {customerId && !degraded ? (
            <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted">
                Signed in{profile?.name ? ` as ${profile.name}` : ""}. Your requests are saved in
                your account.
              </p>
              <Link
                href="/account/support"
                className={buttonVariants({ variant: "secondary", size: "sm" }) + " shrink-0"}
              >
                View your requests
              </Link>
            </div>
          ) : null}

          {degraded ? (
            <div className="space-y-4 rounded-lg border border-warning/40 bg-warning/5 p-6">
              <div>
                <p className="text-xs tracking-widest text-muted uppercase">Temporary issue</p>
                <h2 className="font-display text-2xl text-ink">Support is temporarily unavailable</h2>
                <p className="mt-2 text-sm text-muted">
                  Our request system cannot load right now. Please message or call us and we will
                  create your request as soon as systems are back.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={brand.whatsapp.href}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "primary", size: "sm" })}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp us
                </a>
                <a
                  href={brand.phones[0]?.href}
                  className={buttonVariants({ variant: "secondary", size: "sm" })}
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call the store
                </a>
              </div>
            </div>
          ) : (
            <SupportRequestForm
              signedIn={Boolean(customerId)}
              profileName={profile?.name ?? session?.user?.name ?? null}
              contactLine={contactLine}
              orders={orderOptions}
            />
          )}
        </div>

        <aside className="space-y-4">
          <section className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-display text-xl text-ink">Support or Contact?</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-ink">Support</dt>
                <dd className="mt-0.5 text-muted">
                  Order, delivery, product, sizing, payment, return, or account issue. Creates a
                  written request you can follow.
                </dd>
              </div>
              <div className="border-t border-border pt-3">
                <dt className="font-medium text-ink">Contact</dt>
                <dd className="mt-0.5 text-muted">
                  Visit, call, WhatsApp, bespoke consultation, or general store questions.
                </dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="mt-3 inline-block rounded-sm text-sm text-accent underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Go to Contact
            </Link>
          </section>

          <section className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-display text-xl text-ink">Quick help</h2>
            <ul className="mt-3 space-y-1">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <a
                  href={brand.whatsapp.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={brand.phones[0]?.href}
                  className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  Call the store
                </a>
              </li>
            </ul>
          </section>

          <section className="rounded-lg border border-border bg-brass-soft/20 p-5 text-sm">
            <p className="flex items-center gap-2 font-medium text-ink">
              <PackageCheck className="size-4 text-accent" aria-hidden="true" />
              No account needed
            </p>
            <p className="mt-2 text-muted">
              After sending, you will get a private link to check replies. Email notifications are
              coming later.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
