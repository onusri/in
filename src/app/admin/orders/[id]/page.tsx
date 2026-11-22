import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { OrderActions } from "@/features/admin/components/order-actions";
import { OrderStatusBadge } from "@/features/admin/components/order-status-badge";
import { requireAdmin } from "@/features/admin/auth";
import { getAdminOrderById } from "@/features/admin/queries";
import { formatInr } from "@/lib/money";

type AddressSnapshot = {
  name?: string;
  phone?: string;
  email?: string;
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  pincode?: string;
};

export default async function AdminOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const order = await getAdminOrderById(id);
  if (!order) notFound();

  const address = (order.shippingAddress ?? {}) as AddressSnapshot;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs tracking-widest text-muted uppercase">Order</p>
          <h1 className="font-display text-3xl text-ink">{order.orderNumber}</h1>
          <p className="text-sm text-muted">
            {new Intl.DateTimeFormat("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(order.placedAt)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OrderStatusBadge status={order.status} />
          <Link
            href={`/admin/orders/${order.id}/packing-slip`}
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            Packing slip
          </Link>
          <Link href="/admin/orders" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            Back
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-display text-xl text-ink">Items</h2>
            <div className="mt-3 divide-y divide-border">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-medium text-ink">{item.title}</p>
                    <p className="text-muted">
                      {item.variantLabel} · {item.sku}
                    </p>
                  </div>
                  <div className="text-right">
                    <p>
                      {item.quantity} × {formatInr(item.unitPricePaise)}
                    </p>
                    <p className="font-medium text-ink">{formatInr(item.lineTotalPaise)}</p>
                  </div>
                </div>
              ))}
            </div>

            <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Subtotal</dt>
                <dd>{formatInr(order.subtotalPaise)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Shipping</dt>
                <dd>{order.shippingPaise === 0 ? "Free" : formatInr(order.shippingPaise)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">COD fee</dt>
                <dd>{formatInr(order.codFeePaise)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">GST included</dt>
                <dd>{formatInr(order.taxPaise)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd>{formatInr(order.totalPaise)}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-display text-xl text-ink">Timeline</h2>
            <ol className="mt-3 space-y-3 text-sm">
              {order.events.map((event) => (
                <li key={event.id} className="flex gap-3">
                  <span className="shrink-0 text-xs text-muted">
                    {new Intl.DateTimeFormat("en-IN", {
                      dateStyle: "short",
                      timeStyle: "short",
                    }).format(event.createdAt)}
                  </span>
                  <span>
                    <span className="font-medium text-ink">{event.type}</span>
                    {event.message ? ` — ${event.message}` : ""}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-surface p-5 text-sm">
            <h2 className="font-display text-lg text-ink">Customer</h2>
            <p className="mt-2 font-medium text-ink">{address.name ?? "—"}</p>
            <p className="text-muted">{address.phone ?? "—"}</p>
            <p className="text-muted">{address.email ?? "—"}</p>
            <p className="mt-2 text-muted">
              {[address.line1, address.line2, address.city, address.state, address.pincode]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 text-sm">
            <h2 className="font-display text-lg text-ink">Payment</h2>
            <p className="mt-2">{order.paymentMethod}</p>
            <p className="text-muted">Status: {order.payment?.status ?? "—"}</p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 text-sm">
            <h2 className="font-display text-lg text-ink">Shipment</h2>
            {order.shipment ? (
              <div className="mt-2 space-y-1">
                <p>{order.shipment.courier}</p>
                <p className="text-muted">AWB: {order.shipment.awb}</p>
                <p className="text-muted">Status: {order.shipment.status}</p>
                {order.shipment.trackingUrl ? (
                  <a
                    href={order.shipment.trackingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    Tracking link
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="mt-2 text-muted">Not shipped yet.</p>
            )}
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-display text-lg text-ink">Actions</h2>
            <div className="mt-3">
              <OrderActions orderId={order.id} status={order.status} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
