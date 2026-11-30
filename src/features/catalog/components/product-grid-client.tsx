"use client";

import { useState } from "react";

import { useCustomer } from "@/features/accounts/components/customer-provider";
import { cn } from "@/lib/cn";

import type { ProductCardData } from "../queries";
import { ProductCard } from "./product-card";
import { ProductQuickView } from "./product-quick-view";

export function ProductGridClient({
  products,
  className,
}: {
  products: ProductCardData[];
  className?: string;
}) {
  const { wishlistIds, setWishlisted } = useCustomer();
  const [quickView, setQuickView] = useState<{
    product: ProductCardData;
    trigger: HTMLElement;
  } | null>(null);

  return (
    <>
      <div className={cn("grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4", className)}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wishlisted={wishlistIds.has(product.id)}
            onWishlistChange={(next) => setWishlisted(product.id, next)}
            onQuickView={(trigger) => setQuickView({ product, trigger })}
          />
        ))}
      </div>

      {quickView ? (
        <ProductQuickView
          product={quickView.product}
          wishlisted={wishlistIds.has(quickView.product.id)}
          onWishlistChange={(next) => setWishlisted(quickView.product.id, next)}
          returnFocusTo={quickView.trigger}
          onClose={() => setQuickView(null)}
        />
      ) : null}
    </>
  );
}
