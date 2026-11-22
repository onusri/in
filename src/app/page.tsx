import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-4xl tracking-[0.12em] text-brand sm:text-6xl">ONUSRI</p>
      <h1 className="font-display text-2xl text-ink sm:text-3xl">
        Jewellery &amp; traditional outfits
      </h1>
      <p className="max-w-md text-muted">
        Foundation build in progress. The storefront is coming soon.
      </p>
      <span className="rounded-pill bg-accent px-5 py-2 text-sm font-medium text-white">
        Coming soon
      </span>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/login" className={buttonVariants({ variant: "primary" })}>
          Sign in
        </Link>
        <Link href="/account" className={buttonVariants({ variant: "secondary" })}>
          Account
        </Link>
        <Link href="/admin" className={buttonVariants({ variant: "ghost" })}>
          Admin
        </Link>
      </div>
      <p className="text-xs tracking-widest text-muted uppercase">Phase 1 · Foundation</p>
    </main>
  );
}
