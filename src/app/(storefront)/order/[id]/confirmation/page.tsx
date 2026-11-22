import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getOrderForConfirmation } from "@/features/checkout/queries";
import { brand } from "@/lib/brand";
import { formatInr } from "@/lib/money";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

type AddressSnapshot = {
  name?: string;
  phone?: string;
  email?: string;
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country?: string;
};

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderForConfirmation(id);
  if (!order) notFound();

  const address = (order.shippingAddress ?? {}) as AddressSnapshot;
  const placedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(order.placedAt);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-3">
        <Badge variant="success">Order confirmed</Badge>
        <h1 className="font-display text-h1 text-ink">
          Thank you{address.name ? `, ${address.name}` : ""}.
        </h1>
        <p className="text-muted">
          Order <span className="font-medium text-ink">{order.orderNumber}</span> · {placedAt}
        </p>
        <p className="text-sm text-muted">
          Your order is confirmed. We will pack it in Duliajan and share tracking when it ships. Save this page or WhatsApp us with your order number.
        </p>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-surface p-6">
        <h2 className="font-display text-h3 text-ink">Your order</h2>
        <div className="mt-4 space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-md bg-brass-soft/20">
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="flex-1">
                <p className="font-medium text-ink">{item.title}</p>
                <p className="text-sm text-muted">
                  {item.variantLabel} · Qty {item.quantity}
                </p>
              </div>
              <p className="text-sm text-ink">{formatInr(item.lineTotalPaise)}</p>
            </div>
          ))}
        </div>

        <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Subtotal</dt>
            <dd className="text-ink">{formatInr(order.subtotalPaise)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Shipping</dt>
            <dd className="text-ink">
              {order.shippingPaise === 0 ? "Free" : formatInr(order.shippingPaise)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">COD fee</dt>
            <dd className="text-ink">{formatInr(order.codFeePaise)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-2 text-base font-semibold">
            <dt className="text-ink">Total</dt>
            <dd className="text-ink">{formatInr(order.totalPaise)}</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted">
          Includes GST of {formatInr(order.taxPaise)}. Pay {formatInr(order.totalPaise)} on
          delivery.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-xs tracking-widest text-muted uppercase">Delivery address</p>
          <p className="mt-2 text-sm text-ink">{address.name}</p>
          <p className="text-sm text-muted">
            {[address.line1, address.line2, address.city, address.state, address.pincode]
              .filter(Boolean)
              .join(", ")}
          </p>
          <p className="mt-1 text-sm text-muted">{address.phone}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-xs tracking-widest text-muted uppercase">Next</p>
          <p className="mt-2 text-sm text-ink">
            We&apos;ll confirm dispatch within 2–3 business days for ready pieces. Made-to-order
            pieces ship after their lead time.
          </p>
          <p className="mt-2 text-xs text-muted">
            Payment: {order.payment?.method ?? "COD"} · Status: {order.status}
          </p>
          <a
            href={brand.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-xs text-accent underline"
          >
            WhatsApp us about this order
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/collections" className={buttonVariants({ variant: "primary" })}>
          Explore the collections
        </Link>
        <Link href="/account" className={buttonVariants({ variant: "secondary" })}>
          Account
        </Link>
      </div>
    </div>
  );
}
