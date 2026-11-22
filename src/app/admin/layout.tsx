import type { ReactNode } from "react";
import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { requireAdmin } from "@/features/admin/auth";

const navigation = [
  { label: "Dashboard", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Orders", href: "/admin/orders" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireAdmin();

  return (
    <div className="min-h-dvh bg-bg">
      <header className="border-b border-border bg-brand text-bg print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/admin" className="font-display text-lg tracking-[0.2em]">
            ONUSRI ADMIN
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-bg/70">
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
        <aside className="w-full shrink-0 print:hidden lg:w-48">
          <nav className="flex gap-2 lg:flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-brass-soft/30"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
