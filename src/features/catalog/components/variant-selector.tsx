"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/features/cart/actions";
import { cn } from "@/lib/cn";
import { formatInr } from "@/lib/money";

import type { ProductVariantData } from "../queries";

export function VariantSelector({ variants }: { variants: ProductVariantData[] }) {
  const router = useRouter();
  const firstAvailable = variants.find((variant) => variant.inStock) ?? variants[0];
  const [selectedId, setSelectedId] = useState(firstAvailable?.id ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selected = variants.find((variant) => variant.id === selectedId) ?? firstAvailable;

  if (!selected) {
    return <p className="text-sm text-danger">This piece is currently unavailable.</p>;
  }

  function handleAddToCart() {
    if (!selected) return;
    setMessage(null);

    startTransition(async () => {
      try {
        const result = await addToCart({ variantId: selected.id, quantity: 1 });

        if (!result.ok) {
          setMessage(
            result.error === "OUT_OF_STOCK"
              ? "This size just sold out."
              : "Could not add to cart. Please try again.",
          );
          return;
        }

        setMessage("Added to your cart.");
        router.refresh();
      } catch {
        setMessage("Could not add to cart. Please try again.");
      }
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="text-2xl font-semibold text-ink">{formatInr(selected.pricePaise)}</span>
        {selected.compareAtPricePaise ? (
          <span className="text-sm text-muted line-through">
            {formatInr(selected.compareAtPricePaise)}
          </span>
        ) : null}
        <span className="text-xs text-muted">incl. GST</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            type="button"
            onClick={() => {
              setSelectedId(variant.id);
              setMessage(null);
            }}
            disabled={!variant.inStock || isPending}
            aria-pressed={selected.id === variant.id}
            className={cn(
              "rounded-md border px-3 py-2 text-sm transition-colors",
              selected.id === variant.id
                ? "border-brand bg-brand text-bg"
                : "border-border bg-surface text-ink hover:border-brand",
              !variant.inStock && "cursor-not-allowed text-muted line-through opacity-60",
            )}
          >
            {variant.label}
          </button>
        ))}
      </div>

      <Button
        fullWidth
        disabled={!selected.inStock}
        isLoading={isPending}
        onClick={handleAddToCart}
        variant="primary"
      >
        {selected.inStock ? "Add to cart" : "Sold out"}
      </Button>

      {message ? (
        <p className="text-sm text-muted" role="status">
          {message}{" "}
          {message === "Added to your cart." ? (
            <Link href="/cart" className="font-medium text-accent underline">
              View cart
            </Link>
          ) : null}
        </p>
      ) : null}

      {!selected.inStock ? <Badge variant="danger">This size is sold out</Badge> : null}
    </div>
  );
}
