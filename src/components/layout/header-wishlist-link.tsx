"use client";

import { Heart } from "lucide-react";
import Link from "next/link";

import { useCustomer } from "@/features/accounts/components/customer-provider";

export function HeaderWishlistLink() {
  const { wishlistIds } = useCustomer();
  const count = wishlistIds.size;

  return (
    <Link
      href="/account/wishlist"
      aria-label={`Wishlist (${count} items)`}
      className="relative hidden h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover sm:inline-flex"
    >
      <Heart className="size-6" aria-hidden="true" />
      {count > 0 ? (
        <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-on-brand">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
