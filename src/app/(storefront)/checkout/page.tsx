import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, MessageCircle } from "lucide-react";
import { redirect } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChapterLabel } from "@/components/common/chapter-label";
import { CheckoutProfileForm } from "@/features/accounts/components/checkout-profile-form";
import { getCustomerProfile } from "@/features/accounts/queries";
import { getCart } from "@/features/cart/queries";
import { auth } from "@/lib/auth";
import { brand } from "@/lib/brand";
import { formatInr } from "@/lib/money";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
  const cart = await getCart();
  if (cart.lines.length === 0) redirect("/cart");

  const session = await auth();
  const profile = session?.user?.id ? await getCustomerProfile(session.user.id) : null;
  const needsName = Boolean(profile && !profile.name);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-3">
        <ChapterLabel label="Secure checkout" />
        <h1 className="font-display text-h1 text-ink">Checkout</h1>
        <p className="text-sm text-muted">Delivery across India. All prices include GST.</p>
      </div>

      {needsName ? (
        <div className="mt-6">
          <CheckoutProfileForm />
        </div>
      ) : null}

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <CreditCard className="size-5 text-accent" aria-hidden="true" />
            Online payment is being enabled
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted">
          <p>
            We are finishing our secure Razorpay checkout. Orders are paused for now. Your bag is
            saved, and we will reopen checkout as soon as online payment is live.
          </p>
          <p>
            Need a piece sooner? Message us on WhatsApp and we will help you place the order
            directly.
          </p>
        </CardContent>
      </Card>

      <div className="mt-6 rounded-lg border border-border bg-surface p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted">
            {cart.itemCount} {cart.itemCount === 1 ? "piece" : "pieces"} in your bag
          </p>
          <p className="text-base font-semibold text-ink tabular-nums">
            {formatInr(cart.subtotalPaise)}
          </p>
        </div>
        <p className="mt-1 text-xs text-muted">Subtotal, incl. GST. Shipping is shown at payment.</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={brand.whatsapp.href}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: "primary" })}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Message us on WhatsApp
        </a>
        <Link href="/cart" className={buttonVariants({ variant: "secondary" })}>
          Back to bag
        </Link>
      </div>
    </div>
  );
}
