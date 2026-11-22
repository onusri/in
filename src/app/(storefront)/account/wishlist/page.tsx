import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { WishlistButton } from "@/features/accounts/components/wishlist-button";
import { requireCustomer } from "@/features/accounts/auth";
import { getWishlistProducts } from "@/features/accounts/queries";
import { ProductCard } from "@/features/catalog/components/product-card";

export const metadata = { title: "Wishlist" };

export default async function AccountWishlistPage() {
  const session = await requireCustomer();
  const products = await getWishlistProducts(session.user.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Saved</p>
        <h2 className="font-display text-2xl text-ink">Wishlist</h2>
        <p className="text-sm text-muted">{products.length} saved piece(s)</p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <p className="font-display text-xl text-ink">Nothing saved yet</p>
          <p className="mt-2 text-sm text-muted">
            Tap “Save to wishlist” on a product to keep it here.
          </p>
          <Link
            href="/collections"
            className={buttonVariants({ variant: "primary", size: "sm" }) + " mt-4"}
          >
            Explore collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="space-y-3">
              <ProductCard product={product} />
              <WishlistButton productId={product.id} initialWishlisted />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
