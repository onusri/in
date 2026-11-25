import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { OrderStatusBadge } from "@/components/common/order-status-badge";
import { buttonVariants } from "@/components/ui/button";
import { requireCustomer } from "@/features/accounts/auth";
import { getCustomerOrder } from "@/features/accounts/queries";
import { formatInr } from "@/lib/money";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

export const metadata: Metadata = {
  title: "Order details",
  robots: { index: false, follow: false },
};

type AddressSnapshot = {
  name?: string;
  phone?: string;
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  pincode?: string;
};

export default async function AccountOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireCustomer();
  const { id } = await params;
  const order = await getCustomerOrder(session.user.id, id);
  if (!order) notFound();

  const address = (order.shippingAddress ?? {}) as AddressSnapshot;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs tracking-widest text-muted uppercase">Order</p>
          <h2 className="font-display text-2xl text-ink">{order.orderNumber}</h2>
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
            href="/account/orders"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Back to orders
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-surface p-5">
            <h3 className="font-display text-xl text-ink">Items</h3>
            <div className="mt-3 divide-y divide-border">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-3 py-3 text-sm">
                  <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-md bg-brass-soft/20">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="64px"
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-ink">{item.title}</p>
                    <p className="text-muted">
                      {item.variantLabel} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-ink">{formatInr(item.lineTotalPaise)}</p>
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
              <div className="flex justify-between gap-4 border-t border-border pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd>{formatInr(order.totalPaise)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-muted">
              Includes GST of {formatInr(order.taxPaise)}.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <h3 className="font-display text-xl text-ink">Tracking</h3>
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

            {order.shipment ? (
              <div className="mt-4 space-y-1 border-t border-border pt-4 text-sm">
                <p className="text-muted">
                  {order.shipment.courier} · AWB {order.shipment.awb}
                </p>
                {order.shipment.trackingUrl ? (
                  <a
                    href={order.shipment.trackingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    Track shipment
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-surface p-5 text-sm">
            <h3 className="font-display text-lg text-ink">Delivery address</h3>
            <p className="mt-2 font-medium text-ink">{address.name}</p>
            <p className="text-muted">
              {[address.line1, address.line2, address.city, address.state, address.pincode]
                .filter(Boolean)
                .join(", ")}
            </p>
            <p className="text-muted">{address.phone}</p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 text-sm">
            <h3 className="font-display text-lg text-ink">Payment</h3>
            <p className="mt-2">{order.paymentMethod}</p>
            <p className="text-muted">Status: {order.payment?.status ?? "—"}</p>
          </div>

          {order.status === "DELIVERED" ? (
            <div className="space-y-3 rounded-lg border border-brand/30 bg-brass-soft/20 p-5">
              <h3 className="font-display text-lg text-ink">Returns &amp; exchanges</h3>
              <p className="text-sm text-muted">
                Unworn ready-to-ship pieces can be returned within 7 days of delivery.
                Tell us the order number and we will confirm the next steps.
              </p>
              <Link
                href="/account/returns"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                Start a return or exchange
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
