import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Your bag</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">Your cart is empty</h1>
      <p className="mt-4 text-muted">
        Add a piece to begin. Cart, checkout, Razorpay, and COD arrive in Phase 3.
      </p>
      <div className="mt-8 flex justify-center">
        <Link href="/collections" className={buttonVariants({ variant: "primary" })}>
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
