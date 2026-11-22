import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function StorefrontNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">404</p>
      <h1 className="mt-3 font-display text-h1 text-ink">We could not find that page.</h1>
      <p className="mt-3 text-muted">
        The link may be old, or the piece may have moved. Explore the collections or start again
        from home.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/" className={buttonVariants({ variant: "primary" })}>
          Back home
        </Link>
        <Link href="/collections" className={buttonVariants({ variant: "secondary" })}>
          Shop collections
        </Link>
      </div>
    </div>
  );
}
