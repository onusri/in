"use client";

import { Check, Eye, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/features/accounts/components/wishlist-button";
import { addToCart } from "@/features/cart/actions";
import { useCartDrawer } from "@/features/cart/components/cart-drawer";
import { formatInr } from "@/lib/money";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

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
  const { noteItemCount } = useCartDrawer();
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
              : "Could not add to bag. Please try again.",
          );
          return;
        }

        setAdded(true);
        noteItemCount(result.itemCount);
      } catch {
        setError("Could not add to bag. Please try again.");
      }
    });
  }

  const addLabel = added
    ? "Added"
    : quickAdd.mode === "unavailable"
      ? "Sold out"
      : quickAdd.mode === "choose"
        ? "Choose options"
        : "Add to bag";

  const discountPercent =
    product.compareAtPricePaise && product.compareAtPricePaise > product.pricePaise
      ? Math.round((1 - product.pricePaise / product.compareAtPricePaise) * 100)
      : 0;

  const cardBadgeClass = "px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase";

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-brass-soft/20 ring-1 ring-border/60 motion-safe:transition-shadow group-hover:shadow-md">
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
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_PLACEHOLDER}
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5">
          {product.isMadeToOrder ? (
            <Badge variant="made" className={cardBadgeClass}>
              Made to order
            </Badge>
          ) : null}
          {!product.inStock ? (
            <Badge variant="danger" className={cardBadgeClass}>
              Sold out
            </Badge>
          ) : product.compareAtPricePaise ? (
            <Badge variant="sale" className={cardBadgeClass}>
              Sale
            </Badge>
          ) : product.isNew ? (
            <Badge variant="new" className={cardBadgeClass}>
              New
            </Badge>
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

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-[10px] tracking-[0.18em] text-muted uppercase">{product.categoryName}</p>
        <h3 className="mt-1 truncate text-base font-medium leading-5 text-ink">
          <Link
            href={`/product/${product.slug}`}
            title={product.title}
            className="transition-colors hover:text-accent"
          >
            {product.title}
          </Link>
        </h3>

        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-price text-ink tabular-nums">{formatInr(product.pricePaise)}</span>
          {product.compareAtPricePaise ? (
            <span className="text-xs text-muted/80 tabular-nums line-through">
              {formatInr(product.compareAtPricePaise)}
            </span>
          ) : null}
          {discountPercent > 0 ? (
            <Badge
              variant="sale"
              className="px-1.5 py-0 text-[10px] font-medium tracking-normal tabular-nums normal-case"
            >
              -{discountPercent}%
            </Badge>
          ) : null}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-2.5">
          <Button
            type="button"
            variant="brand"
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
            className="h-11 flex-1 gap-1.5 rounded-md px-2 text-xs sm:text-sm"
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
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink transition-[background-color,transform] duration-150 hover:bg-surface-hover active:scale-95 active:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <Eye className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" role="status">
          {added ? "Added to your bag." : (error ?? "")}
        </p>
        {error ? <p className="mt-1 text-xs text-danger">{error}</p> : null}
      </div>
    </article>
  );
}
