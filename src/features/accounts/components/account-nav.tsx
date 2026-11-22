"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

const tabs = [
  { label: "Overview", href: "/account" },
  { label: "Orders", href: "/account/orders" },
  { label: "Wishlist", href: "/account/wishlist" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Profile", href: "/account/profile" },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav className="-mb-px flex flex-wrap gap-1 border-b border-border">
      {tabs.map((tab) => {
        const active =
          tab.href === "/account" ? pathname === "/account" : pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "rounded-t-md px-4 py-2 text-sm font-medium",
              active
                ? "border-b-2 border-brand text-ink"
                : "text-muted hover:text-ink",
            )}
            aria-current={active ? "page" : undefined}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
