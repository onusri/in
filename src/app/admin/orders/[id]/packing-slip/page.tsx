import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { PrintButton } from "@/features/admin/components/print-button";
import { requireAdmin } from "@/features/admin/auth";
import { getAdminOrderById } from "@/features/admin/queries";

export const metadata: Metadata = {
  title: "Packing slip",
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

export default async function PackingSlipPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const order = await getAdminOrderById(id);
  if (!order) notFound();

  const address = (order.shippingAddress ?? {}) as AddressSnapshot;
  const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={`/admin/orders/${order.id}`} className={buttonVariants({ variant: "ghost", size: "sm" })}>
          Back to order
        </Link>
        <PrintButton />
      </div>

      <div className="rounded-lg border border-border bg-surface p-8 print:border-0 print:p-0">
        <div className="flex items-start justify-between gap-6">
          <Image
            src="/brand/onusri-wordmark-olive.svg"
            alt="Onusri"
            width={1231}
            height={237}
            className="h-8 w-auto"
          />
          <div className="text-right text-sm">
            <p className="font-display text-lg text-ink">Packing slip</p>
            <p className="text-muted">{order.orderNumber}</p>
            <p className="text-muted">
              {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(order.placedAt)}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-sm">
          <p className="text-xs tracking-widest text-muted uppercase">Ship to</p>
          <p className="mt-2 font-medium text-ink">{address.name}</p>
          <p className="text-muted">
            {[address.line1, address.line2, address.city, address.state, address.pincode]
              .filter(Boolean)
              .join(", ")}
          </p>
          <p className="text-muted">{address.phone}</p>
        </div>

        <table className="mt-8 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
              <th className="py-2 pr-4">Item</th>
              <th className="py-2 pr-4">Variant</th>
              <th className="py-2 text-right">Qty</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-border/60">
                <td className="py-3 pr-4">
                  <p className="font-medium text-ink">{item.title}</p>
                  <p className="text-xs text-muted">{item.sku}</p>
                </td>
                <td className="py-3 pr-4 text-muted">{item.variantLabel}</td>
                <td className="py-3 text-right">{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex justify-between border-t border-border pt-4 text-sm">
          <span className="text-muted">Total items</span>
          <span className="font-medium text-ink">{itemCount}</span>
        </div>

        <p className="mt-8 text-xs text-muted">
          Thank you for shopping with Onusri. Please check the pieces on delivery and contact us
          within 7 days for any issue.
        </p>
      </div>
    </div>
  );
}
