import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center px-6 text-center">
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
    </main>
  );
}
