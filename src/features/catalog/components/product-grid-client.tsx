"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";

import type { ProductCardData } from "../queries";
import { ProductCard } from "./product-card";
import { ProductQuickView } from "./product-quick-view";

export function ProductGridClient({
  products,
  wishlistedIds,
  className,
}: {
  products: ProductCardData[];
  wishlistedIds: string[];
  className?: string;
}) {
  const [wishlisted, setWishlisted] = useState(() => new Set(wishlistedIds));
  const [quickView, setQuickView] = useState<{
    product: ProductCardData;
    trigger: HTMLElement;
  } | null>(null);

  function updateWishlist(productId: string, next: boolean) {
    setWishlisted((current) => {
      const copy = new Set(current);
      if (next) copy.add(productId);
      else copy.delete(productId);
      return copy;
    });
  }

  return (
    <>
      <div className={cn("grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4", className)}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wishlisted={wishlisted.has(product.id)}
            onWishlistChange={(next) => updateWishlist(product.id, next)}
            onQuickView={(trigger) => setQuickView({ product, trigger })}
          />
        ))}
      </div>

      {quickView ? (
        <ProductQuickView
          product={quickView.product}
          wishlisted={wishlisted.has(quickView.product.id)}
          onWishlistChange={(next) => updateWishlist(quickView.product.id, next)}
          returnFocusTo={quickView.trigger}
          onClose={() => setQuickView(null)}
        />
      ) : null}
    </>
  );
}
