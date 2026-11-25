import type { Metadata } from "next";
import type { ReactNode } from "react";
import { User } from "lucide-react";

import { AccountNav } from "@/features/accounts/components/account-nav";
import { requireCustomer } from "@/features/accounts/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

function CustomerInitials({ name }: { name: string | null | undefined }) {
  if (!name?.trim()) {
    return <User className="size-5" aria-hidden="true" />;
  }
  const parts = name.trim().split(/\s+/);
  const initials =
    parts.length > 1
      ? `${parts[0]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`
      : name.trim().slice(0, 2);
  return <span aria-hidden="true">{initials.toUpperCase()}</span>;
}

/**
 * Customer account shell (`D-145`): quiet two-column room — 240px rail with
 * identity + grouped navigation on desktop, stacked identity + vertical list
 * on mobile. All customer routes stay behind `requireCustomer`.
 */
export default async function AccountLayout({ children }: { children: ReactNode }) {
  const session = await requireCustomer();
  const displayName = session.user.name?.trim() ? session.user.name : "My account";
  const contactLine = session.user.email ?? session.user.phone ?? "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-base font-medium text-on-brand">
              <CustomerInitials name={session.user.name} />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-h3 text-ink">{displayName}</p>
              {contactLine && contactLine !== displayName ? (
                <p className="truncate text-xs text-muted">{contactLine}</p>
              ) : null}
            </div>
          </div>
          <div className="mt-6">
            <AccountNav />
          </div>
        </aside>

        <div className="mt-8 min-w-0 lg:mt-0">{children}</div>
      </div>
    </div>
  );
}
