import Link from "next/link";

import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { requireCustomer } from "@/features/accounts/auth";
import { getCustomerOrders } from "@/features/accounts/queries";
import { formatInr } from "@/lib/money";

export const metadata = { title: "Your orders" };

export default async function AccountOrdersPage() {
  const session = await requireCustomer();
  const orders = await getCustomerOrders(session.user.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">History</p>
        <h2 className="font-display text-2xl text-ink">Orders</h2>
        <p className="text-sm text-muted">{orders.length} order(s)</p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <p className="font-display text-xl text-ink">No orders yet</p>
          <p className="mt-2 text-sm text-muted">
            When you place an order, it will appear here with tracking.
          </p>
          <Link
            href="/collections"
            className={buttonVariants({ variant: "primary", size: "sm" }) + " mt-4"}
          >
            Explore the collections
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-border rounded-lg border border-border bg-surface">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm"
            >
              <div>
                <Link href={`/account/orders/${order.id}`} className="font-medium underline">
                  {order.orderNumber}
                </Link>
                <p className="text-xs text-muted">
                  {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                    order.placedAt,
                  )}{" "}
                  · {order._count.items} item(s) · {order.paymentMethod}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span>{formatInr(order.totalPaise)}</span>
                <OrderStatusBadge status={order.status} />
                <Link href={`/account/orders/${order.id}`} className="underline">
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
