import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { requireCustomer } from "@/features/accounts/auth";
import { getWishlistProducts } from "@/features/accounts/queries";
import { ProductGrid } from "@/features/catalog/components/product-grid";

export const metadata = { title: "Wishlist" };

export default async function AccountWishlistPage() {
  const session = await requireCustomer();
  const products = await getWishlistProducts(session.user.id);

  return (
    <div className="space-y-6">
      <div>
        <ChapterLabel label="Saved" />
        <h2 className="font-display text-2xl text-ink">Wishlist</h2>
        <p className="text-sm text-muted">{products.length} saved piece(s)</p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <p className="font-display text-xl text-ink">Nothing saved yet</p>
          <p className="mt-2 text-sm text-muted">
            Tap the heart to save pieces you love.
          </p>
          <Link
            href="/collections"
            className={buttonVariants({ variant: "primary", size: "sm" }) + " mt-4"}
          >
            Explore collections
          </Link>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
