import { Heart, Search, ShoppingBag, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { getWishlistCount } from "@/features/accounts/queries";
import { getCartCount } from "@/features/cart/queries";
import { auth } from "@/lib/auth";

import { MobileMenu } from "./mobile-menu";

const jewellery = [
  { label: "Necklaces", href: "/shop/necklaces" },
  { label: "Earrings", href: "/shop/earrings" },
  { label: "Bangles & Bracelets", href: "/shop/bangles-bracelets" },
  { label: "Rings", href: "/shop/rings" },
];

const outfits = [
  { label: "Sarees", href: "/shop/sarees" },
  { label: "Lehengas", href: "/shop/lehengas" },
  { label: "Kurta Sets", href: "/shop/kurta-sets" },
  { label: "Dupattas", href: "/shop/dupattas" },
];

const utilityLinks = [
  { label: "Collections", href: "/collections" },
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export async function SiteHeader() {
  const session = await auth();
  const cartCount = await getCartCount();
  const wishlistCount = session?.user?.id ? await getWishlistCount(session.user.id) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur">
      <div className="bg-brand px-4 py-2 text-center text-[11px] tracking-wide text-bg">
        Complimentary shipping above ₹1,999 · COD available
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="Onusri home">
          <Image
            src="/brand/onusri-wordmark-olive.svg"
            alt="Onusri"
            width={1231}
            height={237}
            className="h-7 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 text-sm lg:flex" aria-label="Main">
          <details className="group relative">
            <summary className="cursor-pointer list-none font-medium text-ink marker:content-none">
              Shop
            </summary>
            <div className="absolute top-full left-0 z-50 mt-3 w-72 rounded-lg border border-border bg-surface p-5 shadow-md">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="text-xs tracking-widest text-muted uppercase">Jewellery</p>
                  <div className="mt-2 grid gap-2">
                    {jewellery.map((item) => (
                      <Link key={item.href} href={item.href} className="hover:text-accent">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-muted uppercase">Outfits</p>
                  <div className="mt-2 grid gap-2">
                    {outfits.map((item) => (
                      <Link key={item.href} href={item.href} className="hover:text-accent">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </details>

          {utilityLinks.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/search"
            aria-label="Search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-brass-soft/30"
          >
            <Search className="size-5" />
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-brass-soft/30"
          >
            <User className="size-5" />
          </Link>
          <Link
            href="/account/wishlist"
            aria-label={`Wishlist (${wishlistCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-brass-soft/30"
          >
            <Heart className="size-5" />
            {wishlistCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-bg">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            ) : null}
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart (${cartCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-brass-soft/30"
          >
            <ShoppingBag className="size-5" />
            {cartCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : null}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
