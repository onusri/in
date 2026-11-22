import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Checkout</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Checkout is the next part</h1>
      <p className="mt-4 text-muted">
        Address, shipping, Razorpay, and Cash on Delivery are being built next. Your cart is saved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/cart" className={buttonVariants({ variant: "primary" })}>
          Back to cart
        </Link>
        <Link href="/collections" className={buttonVariants({ variant: "secondary" })}>
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
