import { Gem } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";

import type { ProductCardData } from "../queries";
import { ProductGridClient } from "./product-grid-client";

export function ProductGrid({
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

  return <ProductGridClient products={products} className={className} />;
}
