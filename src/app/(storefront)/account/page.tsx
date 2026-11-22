import Link from "next/link";

import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { requireCustomer } from "@/features/accounts/auth";
import {
  getCustomerOrderCount,
  getCustomerOrders,
  getWishlistCount,
} from "@/features/accounts/queries";
import { formatInr } from "@/lib/money";

export const metadata = { title: "Your account" };

export default async function AccountOverviewPage() {
  const session = await requireCustomer();
  const customerId = session.user.id;

  const [orders, orderCount, wishlistCount] = await Promise.all([
    getCustomerOrders(customerId, 3),
    getCustomerOrderCount(customerId),
    getWishlistCount(customerId),
  ]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat title="Orders" value={orderCount} href="/account/orders" />
        <Stat title="Wishlist" value={wishlistCount} href="/account/wishlist" />
        <Stat title="Account" value={session.user.role ?? "CUSTOMER"} href="/account/profile" />
      </div>

      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl text-ink">Recent orders</h2>
          <Link href="/account/orders" className="text-sm underline">
            All orders
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="mt-4 space-y-3 text-sm text-muted">
            <p>No orders yet.</p>
            <Link
              href="/collections"
              className={buttonVariants({ variant: "primary", size: "sm" })}
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-border">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
              >
                <div>
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="font-medium underline"
                  >
                    {order.orderNumber}
                  </Link>
                  <p className="text-xs text-muted">
                    {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                      order.placedAt,
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span>{formatInr(order.totalPaise)}</span>
                  <OrderStatusBadge status={order.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({
  title,
  value,
  href,
}: {
  title: string;
  value: string | number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-border bg-surface p-5 hover:border-brand"
    >
      <p className="text-xs tracking-widest text-muted uppercase">{title}</p>
      <p className="mt-2 font-display text-2xl text-ink">{value}</p>
    </Link>
  );
}
