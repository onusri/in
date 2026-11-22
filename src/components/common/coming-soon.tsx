import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export function ComingSoon({
  title,
  description,
  note,
}: {
  title: string;
  description: string;
  note?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Onusri</p>
      <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{title}</h1>
      <p className="mt-4 text-muted">{description}</p>
      {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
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
