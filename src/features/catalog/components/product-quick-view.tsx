"use client";

import { ArrowRight, Check, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/features/accounts/components/wishlist-button";
import { addToCart } from "@/features/cart/actions";
import { useCartDrawer } from "@/features/cart/components/cart-drawer";
import { cn } from "@/lib/cn";
import { formatInr } from "@/lib/money";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

import type { ProductCardData } from "../queries";

export function ProductQuickView({
  product,
  wishlisted,
  onWishlistChange,
  returnFocusTo,
  onClose,
}: {
  product: ProductCardData;
  wishlisted: boolean;
  onWishlistChange: (wishlisted: boolean) => void;
  returnFocusTo: HTMLElement | null;
  onClose: () => void;
}) {
  const { noteItemCount } = useCartDrawer();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstAvailable =
    product.variants.find((variant) => variant.inStock) ?? product.variants[0];
  const [selectedId, setSelectedId] = useState(firstAvailable?.id ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const selected = product.variants.find((variant) => variant.id === selectedId) ?? firstAvailable;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (!dialog.open && returnFocusTo?.isConnected) returnFocusTo.focus();
    };
  }, [returnFocusTo]);

  function requestClose() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
      return;
    }
    onClose();
  }

  function handleAdd() {
    if (!selected) return;
    setMessage(null);

    startTransition(async () => {
      try {
        const result = await addToCart({ variantId: selected.id, quantity: 1 });

        if (!result.ok) {
          setMessage(
            result.error === "OUT_OF_STOCK"
              ? "This option just sold out."
              : "Could not add to bag. Please try again.",
          );
          return;
        }

        setMessage("Added to bag.");
        noteItemCount(result.itemCount);
      } catch {
        setMessage("Could not add to bag. Please try again.");
      }
    });
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
      aria-labelledby="quick-view-title"
      aria-describedby={product.shortDescription ? "quick-view-description" : undefined}
      className="product-quick-view m-0 h-dvh max-h-none w-full max-w-none border-0 bg-bg p-0 text-ink sm:m-auto sm:h-fit sm:max-h-[90dvh] sm:w-4/5 sm:max-w-3xl sm:rounded-lg sm:shadow-lg"
    >
      <button
        type="button"
        onClick={requestClose}
        aria-label="Close quick view"
        className="absolute top-3 right-3 z-20 inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface/90 text-ink shadow-sm backdrop-blur transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <X className="size-5" aria-hidden="true" />
      </button>

      <div className="relative grid max-h-dvh grid-rows-[auto_1fr] overflow-y-auto overscroll-contain sm:max-h-[90dvh] sm:grid-cols-[0.9fr_1fr] sm:grid-rows-1">
        <div className="relative aspect-[4/5] bg-brass-soft/20 sm:aspect-auto sm:h-full">
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 640px) 45vw, 100vw"
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_PLACEHOLDER}
            className="object-cover"
          />
          <div className="absolute top-3 left-3 flex flex-col items-start gap-2">
            {product.isMadeToOrder ? <Badge variant="neutral">Made to order</Badge> : null}
            {!product.inStock ? (
              <Badge variant="danger">Sold out</Badge>
            ) : product.compareAtPricePaise ? (
              <Badge variant="highlight">Sale</Badge>
            ) : null}
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-7 sm:pr-16">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.22em] text-muted uppercase">
              {product.categoryName}
            </p>
            <h2 id="quick-view-title" className="text-h3 font-medium leading-snug text-ink">
              {product.title}
            </h2>

            {selected ? (
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-price text-ink tabular-nums">
                  {formatInr(selected.pricePaise)}
                </span>
                {selected.compareAtPricePaise ? (
                  <span className="text-sm text-muted tabular-nums line-through">
                    {formatInr(selected.compareAtPricePaise)}
                  </span>
                ) : null}
                <span className="text-xs text-muted">incl. GST</span>
              </div>
            ) : null}

            {product.shortDescription ? (
              <p id="quick-view-description" className="text-sm text-muted">
                {product.shortDescription}
              </p>
            ) : null}
          </div>

          {product.variants.length > 1 ? (
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wide text-muted uppercase">
                Choose an option
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(variant.id);
                      setMessage(null);
                    }}
                    disabled={!variant.inStock || isPending}
                    aria-pressed={selected?.id === variant.id}
                    className={cn(
                      "min-h-11 rounded-md border px-3 py-2 text-sm transition-colors",
                      selected?.id === variant.id
                        ? "border-brand bg-brand text-on-brand"
                        : "border-border bg-surface text-ink hover:border-brand",
                      !variant.inStock && "cursor-not-allowed text-muted line-through opacity-60",
                    )}
                  >
                    {variant.label}
                  </button>
                ))}
              </div>
            </div>
          ) : selected ? (
            <p className="text-xs text-muted">{selected.label}</p>
          ) : null}

          <div className="space-y-3 border-t border-brass-soft/60 pt-4">
            <Button
              fullWidth
              disabled={!selected?.inStock || isPending}
              isLoading={isPending}
              onClick={handleAdd}
              className="h-12"
            >
              {selected?.inStock ? "Add to bag" : "Sold out"}
            </Button>

            <WishlistButton
              productId={product.id}
              wishlisted={wishlisted}
              onWishlistChange={onWishlistChange}
              announce={false}
            />

            {message ? (
              <p
                role="status"
                className={`text-sm ${message === "Added to bag." ? "text-muted" : "text-danger"}`}
              >
                {message === "Added to bag." ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-success" aria-hidden="true" />
                    Added to bag.
                    <Link
                      href="/cart"
                      onClick={requestClose}
                      className="font-medium text-accent underline"
                    >
                      View bag
                    </Link>
                  </span>
                ) : (
                  message
                )}
              </p>
            ) : null}

            <Link
              href={`/product/${product.slug}`}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              View full details
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
