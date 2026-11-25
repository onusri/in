import { Gem } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { getWishlistProductIds } from "@/features/accounts/queries";
import { auth } from "@/lib/auth";

import type { ProductCardData } from "../queries";
import { ProductGridClient } from "./product-grid-client";

export async function ProductGrid({
  products,
  className,
}: {
  products: ProductCardData[];
  className?: string;
}) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={<Gem className="size-5" aria-hidden="true" />}
        title="Nothing here yet"
        description="This collection is being prepared. Please check back soon."
      />
    );
  }

  const session = await auth();
  const wishlisted = session?.user?.id
    ? await getWishlistProductIds(
        session.user.id,
        products.map((product) => product.id),
      )
    : new Set<string>();

  return <ProductGridClient products={products} wishlistedIds={Array.from(wishlisted)} className={className} />;
}
