import Link from "next/link";

import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { brand } from "@/lib/brand";
import { formatInr } from "@/lib/money";
import { requireCustomer } from "@/features/accounts/auth";
import { getCustomerOrders } from "@/features/accounts/queries";

export const metadata = { title: "Returns & exchanges" };

const RETURN_WINDOW_DAYS = 7;

/**
 * Returns desk (`D-145`): no return-request backend exists, so this page never
 * pretends a request was filed. It states the policy, lists DELIVERED orders
 * that may fall inside the window, and routes every request through the same
 * WhatsApp/call confirmation the policy already names.
 */
export default async function AccountReturnsPage() {
  const session = await requireCustomer();
  const orders = await getCustomerOrders(session.user.id, 50);
  const eligible = orders.filter((order) => order.status === "DELIVERED");
  const history = orders.filter((order) => order.status === "RETURNED" || order.status === "REFUNDED");

  return (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-1">
        <p className="text-xs tracking-widest text-muted uppercase">Shopping</p>
        <h1 className="font-display text-h1 text-ink">Returns &amp; exchanges</h1>
        <p className="text-sm text-muted">
          Unworn ready-to-ship pieces can be returned within {RETURN_WINDOW_DAYS} days of
          delivery. Custom and bespoke pieces are non-returnable.
        </p>
      </div>

      <section aria-labelledby="eligible-returns" className="space-y-3">
        <h2 id="eligible-returns" className="font-display text-xl text-ink">
          Orders that may be eligible
        </h2>
        {eligible.length === 0 ? (
          <p className="rounded-lg border border-border bg-surface p-5 text-sm text-muted">
            No delivered orders right now. Delivered pieces appear here while the
            return window is open.
          </p>
        ) : (
          <ul className="space-y-3">
            {eligible.map((order) => (
              <li
                key={order.id}
                className="rounded-lg border border-border bg-surface p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="font-medium text-ink hover:text-accent"
                  >
                    {order.orderNumber}
                  </Link>
                  <OrderStatusBadge status={order.status} />
                </div>
                <p className="mt-1 text-xs text-muted">
                  {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                    order.placedAt,
                  )}{" "}
                  · {order._count.items} {order._count.items === 1 ? "item" : "items"} ·{" "}
                  {formatInr(order.totalPaise)}
                </p>
                <p className="mt-2 text-sm text-muted">
                  If delivery was within the last {RETURN_WINDOW_DAYS} days, message us
                  with this order number and we will confirm the return address and
                  next steps. Return shipping is paid by the customer unless the item
                  is defective or incorrect.
                </p>
                <div className="mt-3">
                  <Link
                    href={`${brand.whatsapp.href}?text=${encodeURIComponent(`Hello Onusri, I would like to return or exchange order ${order.orderNumber}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: "secondary", size: "sm" })}
                  >
                    Start on WhatsApp
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {history.length > 0 ? (
        <section aria-labelledby="return-history" className="space-y-3">
          <h2 id="return-history" className="font-display text-xl text-ink">
            Past returns
          </h2>
          <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
            {history.map((order) => (
              <li key={order.id} className="flex items-center justify-between gap-3 p-4 text-sm">
                <Link
                  href={`/account/orders/${order.id}`}
                  className="font-medium text-ink hover:text-accent"
                >
                  {order.orderNumber}
                </Link>
                <OrderStatusBadge status={order.status} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="text-sm text-muted">
        Questions about eligibility?{" "}
        <Link href="/shipping-returns" className="font-medium text-accent underline">
          Read the shipping &amp; returns policy
        </Link>{" "}
        or <a href={brand.phones[0]?.href} className="font-medium text-accent underline">call us</a>.
      </p>
    </div>
  );
}
