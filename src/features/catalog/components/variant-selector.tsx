"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/features/cart/actions";
import { cn } from "@/lib/cn";
import { formatInr } from "@/lib/money";

import type { ProductVariantData } from "../queries";

export function VariantSelector({
  variants,
  sizeGuideLabel,
}: {
  variants: ProductVariantData[];
  sizeGuideLabel?: string;
}) {
  const router = useRouter();
  const firstAvailable = variants.find((variant) => variant.inStock) ?? variants[0];
  const [selectedId, setSelectedId] = useState(firstAvailable?.id ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const buyBoxRef = useRef<HTMLDivElement>(null);
  const inlineButtonRef = useRef<HTMLDivElement>(null);
  const [buyBoxInView, setBuyBoxInView] = useState(false);
  const [inlineInView, setInlineInView] = useState(true);

  const selected = variants.find((variant) => variant.id === selectedId) ?? firstAvailable;

  useEffect(() => {
    const buyBox = buyBoxRef.current;
    const inline = inlineButtonRef.current;
    if (!buyBox || !inline) return;

    const buyBoxObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) setBuyBoxInView(entry.isIntersecting);
    });
    const inlineObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) setInlineInView(entry.isIntersecting);
    });

    buyBoxObserver.observe(buyBox);
    inlineObserver.observe(inline);

    return () => {
      buyBoxObserver.disconnect();
      inlineObserver.disconnect();
    };
  }, []);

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

  const showStickyBar = buyBoxInView && !inlineInView;

  return (
    <div ref={buyBoxRef} className="space-y-4">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="text-price text-ink tabular-nums">{formatInr(selected.pricePaise)}</span>
        {selected.compareAtPricePaise ? (
          <span className="text-sm text-muted tabular-nums line-through">
            {formatInr(selected.compareAtPricePaise)}
          </span>
        ) : null}
        <span className="text-xs text-muted">incl. GST</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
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
              "min-h-11 rounded-md border px-3 py-2 text-sm transition-colors",
              selected.id === variant.id
                ? "border-brand bg-brand text-on-brand"
                : "border-border bg-surface text-ink hover:border-brand",
              !variant.inStock && "cursor-not-allowed text-muted line-through opacity-60",
            )}
          >
            {variant.label}
          </button>
        ))}
        {sizeGuideLabel ? (
          <a href="#size-guide" className="ml-1 text-xs font-medium text-accent underline">
            {sizeGuideLabel}
          </a>
        ) : null}
      </div>

      <div ref={inlineButtonRef}>
        <Button
          fullWidth
          disabled={!selected.inStock}
          isLoading={isPending}
          onClick={handleAddToCart}
          variant="primary"
          className="h-12"
        >
          {selected.inStock ? "Add to cart" : "Sold out"}
        </Button>
      </div>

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

      {showStickyBar ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 p-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-price text-ink tabular-nums">{formatInr(selected.pricePaise)}</p>
              <p className="truncate text-xs text-muted">
                {selected.label}
                {selected.inStock ? "" : " · Sold out"}
              </p>
            </div>
            <Button
              className="min-w-36"
              disabled={!selected.inStock}
              isLoading={isPending}
              onClick={handleAddToCart}
            >
              {selected.inStock ? "Add to cart" : "Sold out"}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
