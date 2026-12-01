import type { ReactNode } from "react";
import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { SkipLink } from "@/components/common/skip-link";
import { requireAdmin } from "@/features/admin/auth";

import { AdminNav } from "./admin-nav";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireAdmin();

  return (
    <div className="min-h-dvh bg-bg">
      <SkipLink />
      <header className="border-b border-border bg-brand text-on-brand print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/admin" className="font-display text-lg tracking-[0.2em]">
            ONUSRI ADMIN
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-on-brand/70">
              {session.user.email} · {session.user.role}
            </span>
            <Link href="/" className="underline">
              Storefront
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-48 print:hidden">
          <AdminNav role={session.user.role} />
        </aside>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
          {children}
        </main>
      </div>
    </div>
  );
}
