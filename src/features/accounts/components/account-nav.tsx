"use client";

import {
  Bell,
  ChevronRight,
  Heart,
  LifeBuoy,
  Lock,
  LogOut,
  MapPin,
  Package,
  RotateCcw,
  UserRound,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import { cn } from "@/lib/cn";

type NavEntry = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type NavGroup = {
  label: string;
  entries: NavEntry[];
};

const groups: NavGroup[] = [
  {
    label: "My account",
    entries: [
      { label: "Overview", href: "/account", icon: LayoutGrid },
      { label: "Personal Information", href: "/account/profile", icon: UserRound },
      { label: "Address Book", href: "/account/addresses", icon: MapPin },
    ],
  },
  {
    label: "Shopping",
    entries: [
      { label: "My Orders", href: "/account/orders", icon: Package },
      { label: "My Wishlist", href: "/account/wishlist", icon: Heart },
      { label: "Returns & Exchanges", href: "/account/returns", icon: RotateCcw },
    ],
  },
  {
    label: "Help",
    entries: [{ label: "Support", href: "/account/support", icon: LifeBuoy }],
  },
  {
    label: "Preferences",
    entries: [
      { label: "Notifications", href: "/account/notifications", icon: Bell },
      { label: "Login & Security", href: "/account/security", icon: Lock },
    ],
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/account") return pathname === "/account";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Account navigation (`D-145`): grouped rail on desktop (240px, icons,
 * active hairline, sign-out pinned at the bottom), clean vertical list on
 * mobile. New sections (support, returns, notifications, security) land here first.
 */
export function AccountNav() {
  const pathname = usePathname();

  return (
    <>
      <nav aria-label="Account sections" className="hidden lg:block">
        <div className="space-y-6">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="px-3 text-[10px] tracking-[0.18em] text-muted uppercase">
                {group.label}
              </p>
              <ul className="mt-2 space-y-1">
                {group.entries.map((entry) => {
                  const active = isActive(pathname, entry.href);
                  const Icon = entry.icon;
                  return (
                    <li key={entry.href}>
                      <Link
                        href={entry.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                          active
                            ? "bg-surface font-medium text-ink shadow-sm"
                            : "text-muted hover:bg-surface-hover hover:text-ink",
                        )}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden="true" />
                        {entry.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div>
            <p className="px-3 text-[10px] tracking-[0.18em] text-muted uppercase">Account</p>
            <button
              type="button"
              onClick={() => void signOut({ callbackUrl: "/" })}
              className="mt-2 flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <LogOut className="size-4 shrink-0" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <nav aria-label="Account sections" className="lg:hidden">
        <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
          {groups.map((group) => (
            <Fragment key={group.label}>
              <li aria-hidden="true" className="bg-bg px-4 py-2">
                <span className="text-[10px] tracking-[0.18em] text-muted uppercase">
                  {group.label}
                </span>
              </li>
              {group.entries.map((entry) => {
                const active = isActive(pathname, entry.href);
                const Icon = entry.icon;
                return (
                  <li key={entry.href}>
                    <Link
                      href={entry.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center justify-between gap-3 px-4 text-sm",
                        active ? "font-medium text-ink" : "text-muted",
                      )}
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="size-4 shrink-0" aria-hidden="true" />
                        {entry.label}
                      </span>
                      <ChevronRight className="size-4 shrink-0 text-border" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </Fragment>
          ))}
          <li>
            <button
              type="button"
              onClick={() => void signOut({ callbackUrl: "/" })}
              className="flex min-h-12 w-full items-center gap-3 px-4 text-sm text-muted"
            >
              <LogOut className="size-4 shrink-0" aria-hidden="true" />
              Sign out
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
