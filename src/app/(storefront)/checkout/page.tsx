import { randomUUID } from "node:crypto";

import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCart } from "@/features/cart/queries";
import { getCustomerAddresses } from "@/features/accounts/queries";
import { CheckoutForm } from "@/features/checkout/components/checkout-form";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
  const [cart, session] = await Promise.all([getCart(), auth()]);
  if (cart.lines.length === 0) redirect("/cart");

  const defaults = {
    name: session?.user?.name ?? "",
    email: session?.user?.email ?? "",
    phone: session?.user?.phone ?? "",
  };

  const addresses = session?.user?.id ? await getCustomerAddresses(session.user.id) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Checkout</p>
        <h1 className="font-display text-h1 text-ink">Checkout</h1>
        <p className="text-sm text-muted">
          Delivery across Assam and the Northeast. Cash on Delivery is available now; online
          payment is enabled after Razorpay KYC. All prices include GST.
        </p>
      </div>

      <div className="mt-8">
        <CheckoutForm
          cart={cart}
          addresses={addresses}
          checkoutKey={randomUUID()}
          defaults={defaults}
        />
      </div>
    </div>
  );
}
