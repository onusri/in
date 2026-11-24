import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { requireCustomer } from "@/features/accounts/auth";
import { getWishlistProducts } from "@/features/accounts/queries";
import { ShopCatalog } from "@/features/catalog/components/shop/shop-catalog";
import type { ShopFilterQuery } from "@/features/catalog/lib/shop-filter";

export const metadata = { title: "Wishlist" };

export default async function AccountWishlistPage({
  searchParams,
}: {
  searchParams: Promise<ShopFilterQuery>;
}) {
  const session = await requireCustomer();
  const query = await searchParams;
  const products = await getWishlistProducts(session.user.id);

  if (products.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <ChapterLabel label="Saved" />
          <h2 className="font-display text-2xl text-ink">Wishlist</h2>
          <p className="text-sm text-muted">0 saved pieces</p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <p className="font-display text-xl text-ink">Nothing saved yet</p>
          <p className="mt-2 text-sm text-muted">Tap the heart to save pieces you love.</p>
          <Link
            href="/collections"
            className={buttonVariants({ variant: "primary", size: "sm" }) + " mt-4"}
          >
            Explore collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ShopCatalog
      products={products}
      wishlistedIds={products.map((product) => product.id)}
      initialQuery={query}
      basePath="/account/wishlist"
      title="Wishlist"
      label="Saved"
      headingAs="h2"
    />
  );
}
