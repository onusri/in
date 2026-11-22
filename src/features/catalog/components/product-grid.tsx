import { Gem } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";

import type { ProductCardData } from "../queries";
import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: ProductCardData[] }) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={<Gem className="size-5" aria-hidden="true" />}
        title="Nothing here yet"
        description="This collection is being prepared. Please check back soon."
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
