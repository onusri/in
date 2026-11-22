import Link from "next/link";
import type { ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";

export function PolicyPage({
  eyebrow,
  title,
  updated,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="space-y-3">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">{eyebrow}</p>
        <h1 className="font-display text-h1 text-ink">{title}</h1>
        <p className="text-sm text-muted">Last updated: {updated}</p>
        <p className="text-muted">{intro}</p>
      </div>

      <div className="mt-8 space-y-8 border-t border-border pt-8">{children}</div>

      <div className="mt-10 rounded-lg border border-border bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Questions?</p>
          <p className="mt-2 text-sm text-ink">
            Call or WhatsApp us, Monday-Saturday, 10:00-19:00.
          </p>
        </div>
        <Link
          href="/contact"
          className={buttonVariants({ variant: "secondary", size: "sm" }) + " mt-4 sm:mt-0"}
        >
          Contact Onusri
        </Link>
      </div>
    </div>
  );
}

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-h3 text-ink">{title}</h2>
      <div className="space-y-3 text-sm text-muted">{children}</div>
    </section>
  );
}
