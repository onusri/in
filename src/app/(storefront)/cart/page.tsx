import { BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CartLine } from "@/features/cart/components/cart-line";
import { calculateShippingPaise, calculateTotalPaise } from "@/features/cart/lib/totals";
import { getCart } from "@/features/cart/queries";
import { formatInr } from "@/lib/money";
import { getSetting } from "@/lib/settings";

export const metadata = {
  title: "Your bag",
  robots: { index: false, follow: false },
};

export default async function CartPage() {
  const [cart, freeShippingThresholdPaise, flatShippingPaise] = await Promise.all([
    getCart(),
    getSetting("commerce.freeShippingThresholdPaise"),
    getSetting("commerce.flatShippingPaise"),
  ]);

  if (cart.lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Your bag</p>
        <h1 className="mt-3 font-display text-h1 text-ink">Your bag is empty</h1>
        <p className="mt-4 text-muted">
          Pieces you add will stay here for 30 days. Start with the bridal edit.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/collections" className={buttonVariants({ variant: "primary" })}>
            Explore the collections
          </Link>
        </div>
      </div>
    );
  }

  const shippingPaise = calculateShippingPaise(
    cart.subtotalPaise,
    freeShippingThresholdPaise,
    flatShippingPaise,
  );
  const totalPaise = calculateTotalPaise(cart.subtotalPaise, shippingPaise);
  const remainingForFreeShipping = Math.max(freeShippingThresholdPaise - cart.subtotalPaise, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.22em] text-muted uppercase">Your bag</p>
          <h1 className="mt-2 font-display text-h1 text-ink">Your bag</h1>
          <p className="mt-1 text-sm text-muted">
            {cart.itemCount} {cart.itemCount === 1 ? "piece" : "pieces"}
          </p>
        </div>
        <Link href="/collections" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          Explore collections
        </Link>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_0.7fr]">
        <div>
          {cart.lines.map((line) => (
            <CartLine key={line.id} line={line} />
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-border bg-surface p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-h3 text-ink">Order summary</h2>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Subtotal</dt>
              <dd className="text-ink tabular-nums">{formatInr(cart.subtotalPaise)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Shipping</dt>
              <dd className="text-ink tabular-nums">
                {shippingPaise === 0 ? "Free" : formatInr(shippingPaise)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border pt-3 text-base font-semibold">
              <dt className="text-ink">Total</dt>
              <dd className="text-ink tabular-nums">{formatInr(totalPaise)}</dd>
            </div>
          </dl>

          <p className="mt-2 text-xs text-muted">All prices include GST.</p>

          {remainingForFreeShipping > 0 ? (
            <p className="mt-4 rounded-md bg-brass-soft/25 px-3 py-2 text-xs text-ink">
              Add {formatInr(remainingForFreeShipping)} more for free shipping.
            </p>
          ) : (
            <div className="mt-4">
              <Badge variant="success">Free shipping applied</Badge>
            </div>
          )}

          <Link
            href="/checkout"
            className={
              buttonVariants({ variant: "primary", fullWidth: true, size: "lg" }) + " mt-5"
            }
          >
            Proceed to checkout
          </Link>

          <div className="mt-6 grid gap-3 border-t border-border pt-5 text-xs text-muted">
            <div className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-accent" />
              Handcrafted in Duliajan
            </div>
            <div className="flex items-center gap-2">
              <Truck className="size-4 text-accent" />
              Delivery across Assam & the Northeast
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-accent" />
              Cash on Delivery available
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="size-4 text-accent" />
              7-day returns & size exchange
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
