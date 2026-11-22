"use client";

import { Check, Eye, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/features/accounts/components/wishlist-button";
import { addToCart } from "@/features/cart/actions";
import { cn } from "@/lib/cn";
import { formatInr } from "@/lib/money";

import { getQuickAddState } from "../lib/quick-add";
import type { ProductCardData } from "../queries";

export function ProductCard({
  product,
  wishlisted,
  onWishlistChange,
  onQuickView,
}: {
  product: ProductCardData;
  wishlisted: boolean;
  onWishlistChange: (wishlisted: boolean) => void;
  onQuickView: (trigger: HTMLElement) => void;
}) {
  const router = useRouter();
  const quickAdd = getQuickAddState(product.variants);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2500);
    return () => window.clearTimeout(timer);
  }, [added]);

  function handleAdd() {
    if (quickAdd.mode !== "direct") return;
    setError(null);

    startTransition(async () => {
      try {
        const result = await addToCart({ variantId: quickAdd.variant.id, quantity: 1 });

        if (!result.ok) {
          setError(
            result.error === "OUT_OF_STOCK"
              ? "This piece just sold out."
              : "Could not add to cart. Please try again.",
          );
          return;
        }

        setAdded(true);
        router.refresh();
      } catch {
        setError("Could not add to cart. Please try again.");
      }
    });
  }

  const addLabel = added
    ? "Added"
    : quickAdd.mode === "unavailable"
      ? "Sold out"
      : quickAdd.mode === "choose"
        ? "Choose options"
        : "Add to cart";

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-brass-soft/20 ring-1 ring-border/60 motion-safe:transition-shadow group-hover:shadow-md">
        <Link
          href={`/product/${product.slug}`}
          aria-label={product.title}
          className="absolute inset-0"
        >
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-col items-start gap-2">
          {product.isMadeToOrder ? <Badge variant="neutral">Made to order</Badge> : null}
          {!product.inStock ? (
            <Badge variant="danger">Sold out</Badge>
          ) : product.compareAtPricePaise ? (
            <Badge variant="highlight">Sale</Badge>
          ) : null}
        </div>

        <div className="absolute top-3 right-3 z-20">
          <WishlistButton
            productId={product.id}
            wishlisted={wishlisted}
            onWishlistChange={onWishlistChange}
            iconOnly
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <p className="text-xs tracking-wide text-muted uppercase">{product.categoryName}</p>
        <h3 className="mt-1 line-clamp-2 text-h3 font-medium leading-snug text-ink">
          <Link href={`/product/${product.slug}`} className="transition-colors hover:text-accent">
            {product.title}
          </Link>
        </h3>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-price text-ink tabular-nums">{formatInr(product.pricePaise)}</span>
          {product.compareAtPricePaise ? (
            <span className="text-sm text-muted tabular-nums line-through">
              {formatInr(product.compareAtPricePaise)}
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-3">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={quickAdd.mode === "unavailable" || isPending}
            isLoading={isPending}
            aria-haspopup={quickAdd.mode === "choose" ? "dialog" : undefined}
            onClick={(event) => {
              if (quickAdd.mode === "choose") {
                onQuickView(event.currentTarget);
                return;
              }
              handleAdd();
            }}
            className={cn(
              "h-11 flex-1 gap-1.5 px-2 text-xs sm:text-sm",
              added && "border-success/40 text-success",
            )}
          >
            {added ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <ShoppingBag className="hidden size-4 sm:inline" aria-hidden="true" />
            )}
            {addLabel}
          </Button>

          <button
            type="button"
            onClick={(event) => onQuickView(event.currentTarget)}
            aria-label={`Quick view: ${product.title}`}
            aria-haspopup="dialog"
            title="Quick view"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <Eye className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" role="status">
          {added ? "Added to cart." : (error ?? "")}
        </p>
        {error ? <p className="mt-1 text-xs text-danger">{error}</p> : null}
      </div>
    </article>
  );
}
