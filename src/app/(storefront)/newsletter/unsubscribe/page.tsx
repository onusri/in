import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { unsubscribeByToken } from "@/features/newsletter/service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Newsletter unsubscribe",
  robots: { index: false, follow: false },
};

export default async function NewsletterUnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const unsubscribed = token ? await unsubscribeByToken(token) : false;

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Newsletter</p>
      <h1 className="mt-3 font-display text-h1 text-ink">
        {unsubscribed ? "You're unsubscribed." : "This link is not valid."}
      </h1>
      <p className="mt-3 text-muted">
        {unsubscribed
          ? "You will not receive further newsletter emails from Onusri. You can subscribe again from the footer at any time."
          : "If you copied the link from an email, check that it is complete. You can also contact us and we will remove you from the list."}
      </p>
      <Link
        href="/"
        className={`${buttonVariants({ variant: "secondary", size: "sm" })} mt-6`}
      >
        Back to the store
      </Link>
    </main>
  );
}
