import { Heart, ShoppingBag, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { getWishlistCount } from "@/features/accounts/queries";
import { getCartCount } from "@/features/cart/queries";
import type { NavLink } from "@/features/catalog/lib/nav";
import { isAnnouncementLive } from "@/lib/announcement";
import { auth } from "@/lib/auth";
import { getSetting } from "@/lib/settings";

import { HeaderSearchProvider, HeaderSearchTrigger } from "./header-search";
import { MobileMenu } from "./mobile-menu";
import { ShopMenu } from "./shop-menu";
import { TopBar } from "./top-bar";

const utilityLinks = [
  { label: "Collections", href: "/collections" },
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
];

export async function SiteHeader({
  categories,
  collections,
}: {
  categories: NavLink[];
  collections: NavLink[];
}) {
  const session = await auth();
  const [cartCount, announcement, announcementEndsAt] = await Promise.all([
    getCartCount(),
    getSetting("system.announcement"),
    getSetting("system.announcementEndsAt"),
  ]);
  const liveAnnouncement = isAnnouncementLive(announcement, announcementEndsAt) ? announcement : "";
  const wishlistCount = session?.user?.id ? await getWishlistCount(session.user.id) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur">
      <TopBar signedIn={Boolean(session?.user?.id)} announcement={liveAnnouncement} />

      <HeaderSearchProvider>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <Link
            href="/"
            aria-label="Onusri — Axomiya gohona, home"
            className="shrink-0 justify-self-start"
          >
            <span className="flex w-fit flex-col items-center">
              <Image
                src="/brand/onusri-wordmark-olive.svg"
                alt="Onusri"
                width={1231}
                height={237}
                className="h-6 w-auto sm:h-7"
                priority
              />
              <span className="mt-1 w-full text-center text-[10px] leading-none font-medium tracking-[0.18em] text-muted uppercase sm:tracking-[0.3em]">
                Axomiya gohona
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-5 text-base font-medium lg:flex"
            aria-label="Main"
          >
            <ShopMenu categories={categories} collections={collections} />

            {utilityLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-11 items-center hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1 lg:justify-self-end">
            <HeaderSearchTrigger />
            <Link
              href="/account"
              aria-label="Account"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover"
            >
              <User className="size-6" aria-hidden="true" />
            </Link>
            <Link
              href="/account/wishlist"
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="relative hidden h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover sm:inline-flex"
            >
              <Heart className="size-6" aria-hidden="true" />
              {wishlistCount > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-on-brand">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              ) : null}
            </Link>
            <Link
              href="/cart"
              aria-label={`Cart (${cartCount} items)`}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover"
            >
              <ShoppingBag className="size-6" aria-hidden="true" />
              {cartCount > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-on-accent">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              ) : null}
            </Link>
            <MobileMenu categories={categories} collections={collections} />
          </div>
        </div>
      </HeaderSearchProvider>
    </header>
  );
}
