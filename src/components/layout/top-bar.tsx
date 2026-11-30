"use client";

import Link from "next/link";

import { useCustomer } from "@/features/accounts/components/customer-provider";
import { cn } from "@/lib/cn";

const secondaryLinks = [
  { label: "Home", href: "/", className: "inline-flex" },
  { label: "Our Story", href: "/about", className: "hidden sm:inline-flex" },
  { label: "Journal", href: "/blog", className: "hidden sm:inline-flex" },
];

const linkClassName =
  "h-full items-center whitespace-nowrap px-2 text-on-brand/80 hover:bg-brand-hover hover:text-on-brand active:bg-brand-hover";

export function TopBar({ announcement }: { announcement?: string }) {
  const { signedIn } = useCustomer();

  return (
    <div className="bg-brand text-on-brand">
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-3 px-4 text-[11px] tracking-wide sm:px-6 lg:px-8">
        <nav aria-label="Secondary" className="flex h-full items-stretch gap-0">
          {secondaryLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn(linkClassName, link.className)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="hidden max-w-md text-center text-on-brand/70 md:block">
          {announcement || "Designed in Duliajan, Assam. Delivery across India."}
        </p>

        <nav aria-label="Account and support" className="flex h-full items-stretch gap-0">
          {signedIn ? (
            <Link href="/account" className={cn("inline-flex", linkClassName)}>
              My account
            </Link>
          ) : (
            <>
              <Link href="/login" className={cn("inline-flex", linkClassName)}>
                Login
              </Link>
              <Link href="/register" className={cn("hidden sm:inline-flex", linkClassName)}>
                Register
              </Link>
            </>
          )}
          <Link href="/support" className={cn("hidden sm:inline-flex", linkClassName)}>
            Support
          </Link>
          <Link href="/contact" className={cn("inline-flex", linkClassName)}>
            Contact
          </Link>
        </nav>
      </div>
    </div>
  );
}
