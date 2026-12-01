"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

const navigation: { label: string; href: string; ownerOnly?: boolean }[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Products", href: "/admin/products" },
  { label: "Collections", href: "/admin/collections" },
  { label: "Categories", href: "/admin/categories" },
  { label: "Size guides", href: "/admin/size-guides" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Support", href: "/admin/support" },
  { label: "Newsletter", href: "/admin/newsletter" },
  { label: "Staff", href: "/admin/staff", ownerOnly: true },
  { label: "Settings", href: "/admin/settings" },
];

export function AdminNav({ role }: { role?: string | null }) {
  const pathname = usePathname();
  const visibleItems = navigation.filter((item) => !item.ownerOnly || role === "OWNER");

  return (
    <nav className="flex gap-2 lg:flex-col" aria-label="Admin">
      {visibleItems.map((item) => {
        const active =
          item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active ? "bg-brass-soft/30 text-ink" : "text-ink hover:bg-brass-soft/30",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
