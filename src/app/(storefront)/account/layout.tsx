import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { AccountNav } from "@/features/accounts/components/account-nav";
import { requireCustomer } from "@/features/accounts/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const session = await requireCustomer();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-2">
          <ChapterLabel label="Your account" />
          <h1 className="font-display text-h1 text-ink">
            {session.user.name ?? session.user.email ?? session.user.phone ?? "Customer"}
          </h1>
        </div>
        <SignOutButton />
      </div>

      <div className="mt-6">
        <AccountNav />
      </div>

      <div className="mt-8">{children}</div>
    </div>
  );
}
