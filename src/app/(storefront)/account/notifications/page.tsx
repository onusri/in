import Link from "next/link";

import { Badge } from "@/components/ui/badge";

/**
 * Notification preferences (`D-145`): there is no per-customer preference
 * backend, so this page does not render toggles that would pretend to save.
 * Transactional messages are listed as always-on (they run the account);
 * marketing runs through the newsletter, managed from every email.
 */
const transactional = [
  {
    title: "Order confirmations",
    text: "Receipts and confirmations for every order you place.",
  },
  {
    title: "One-time codes",
    text: "Sign-in codes. Never shared, expiring within minutes.",
  },
  {
    title: "Shipping & delivery",
    text: "Dispatch and delivery updates for your orders.",
  },
];

export const metadata = { title: "Notifications" };

export default function AccountNotificationsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-1">
        <p className="text-xs tracking-widest text-muted uppercase">Preferences</p>
        <h1 className="font-display text-h1 text-ink">Notifications</h1>
        <p className="text-sm text-muted">
          What we send, and why. Account messages cannot be switched off —
          they are how your orders and sign-in stay safe.
        </p>
      </div>

      <section aria-labelledby="transactional" className="space-y-3">
        <h2 id="transactional" className="font-display text-xl text-ink">
          Account messages · always on
        </h2>
        <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
          {transactional.map((item) => (
            <li key={item.title} className="flex items-start justify-between gap-4 p-4 sm:p-5">
              <div>
                <p className="font-medium text-ink">{item.title}</p>
                <p className="mt-0.5 text-sm text-muted">{item.text}</p>
              </div>
              <Badge variant="neutral" className="shrink-0">
                On
              </Badge>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="marketing" className="space-y-3 rounded-lg border border-border bg-surface p-5 sm:p-6">
        <h2 id="marketing" className="font-display text-xl text-ink">
          New pieces, quietly shared
        </h2>
        <p className="text-sm text-muted">
          Occasional arrivals, jewellery previews, and bespoke updates go out by
          email newsletter — never as account messages. Subscribe from any page
          footer; every email carries an unsubscribe link, and unsubscribing
          never affects your orders.
        </p>
        <p className="text-sm text-muted">
          Our use of your details is described in the{" "}
          <Link href="/privacy" className="font-medium text-accent underline">
            Privacy Policy
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
