"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { addToCart } from "@/features/cart/actions";
import { useCartDrawer } from "@/features/cart/components/cart-drawer";
import { cn } from "@/lib/cn";
import { formatInr } from "@/lib/money";

import type { ProductOptionGroup, ProductVariantData } from "../queries";
import {
  defaultVariantSelection,
  findVariantBySelection,
  isOptionValueAvailable,
  type VariantSelection,
} from "../lib/variant-combinations";

/**
 * PDP buy box (`D-127`): price (with compare-at, discount and GST note),
 * availability status, grouped variant selectors driven by the real option
 * data, and the full-width Add to bag action. Works for multi-group products
 * (Length / Finish / …), single-group products, and legacy variants without
 * option links. Unavailable combinations are disabled before they can be
 * picked; the action fails closed when nothing buyable is selected.
 */
export function VariantSelector({
  variants,
  options = [],
  sizeGuideLabel,
  isMadeToOrder = false,
  leadTimeDays = null,
}: {
  variants: ProductVariantData[];
  options?: ProductOptionGroup[];
  sizeGuideLabel?: string;
  isMadeToOrder?: boolean;
  leadTimeDays?: number | null;
}) {
  const router = useRouter();
  const { noteItemCount } = useCartDrawer();
  const { toast } = useToast();
  const [selection, setSelection] = useState<VariantSelection>(() =>
    defaultVariantSelection(options, variants),
  );
  const [fallbackId, setFallbackId] = useState(
    () => (variants.find((variant) => variant.inStock) ?? variants[0])?.id ?? "",
  );
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const buyBoxRef = useRef<HTMLDivElement>(null);
  const inlineButtonRef = useRef<HTMLDivElement>(null);
  const [buyBoxInView, setBuyBoxInView] = useState(false);
  const [inlineInView, setInlineInView] = useState(true);

  const fallbackVariant = variants.find((variant) => variant.id === fallbackId) ?? variants[0];
  const selected =
    options.length > 0 ? findVariantBySelection(variants, selection) : fallbackVariant;
  const selectedLabel =
    options.length > 0
      ? options
          .map((group) => {
            const value = group.values.find((entry) => entry.id === selection[group.id]);
            return value?.value;
          })
          .filter(Boolean)
          .join(" / ")
      : (selected?.label ?? "");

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

  if (variants.length === 0) {
    return <p className="text-sm text-danger">This piece is currently unavailable.</p>;
  }

  const buyable = selected?.inStock ?? false;
  const discount =
    selected?.compareAtPricePaise && selected.compareAtPricePaise > selected.pricePaise
      ? Math.round((1 - selected.pricePaise / selected.compareAtPricePaise) * 100)
      : 0;

  function choose(groupId: string, valueId: string) {
    setSelection((current) => ({ ...current, [groupId]: valueId }));
    setMessage(null);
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
              ? "This option just sold out."
              : "Could not add to bag. Please try again.",
          );
          return;
        }

        setMessage(null);
        noteItemCount(result.itemCount);
        toast({
          title: "Added to your bag",
          description: selectedLabel || undefined,
          action: { label: "View bag", onClick: () => router.push("/cart") },
        });
      } catch {
        setMessage("Could not add to bag. Please try again.");
      }
    });
  }

  const showStickyBar = buyBoxInView && !inlineInView;

  return (
    <div ref={buyBoxRef} className="space-y-4">
      {selected ? (
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-price text-ink tabular-nums">{formatInr(selected.pricePaise)}</span>
          {selected.compareAtPricePaise ? (
            <span className="text-sm text-muted tabular-nums line-through">
              {formatInr(selected.compareAtPricePaise)}
            </span>
          ) : null}
          {discount > 0 ? <Badge variant="sale">-{discount}%</Badge> : null}
          <span className="text-xs text-muted">incl. GST</span>
        </div>
      ) : null}

      <p className="flex items-center gap-2 text-sm" role="status">
        <span
          aria-hidden="true"
          className={cn(
            "size-2 shrink-0 rounded-full",
            isMadeToOrder ? "bg-warning" : buyable ? "bg-success" : "bg-danger",
          )}
        />
        {isMadeToOrder ? (
          <span>
            Made to order · ships in {leadTimeDays ?? 14} days
            {selected && !buyable ? " · currently sold out" : null}
          </span>
        ) : buyable ? (
          <span>In stock · ready to ship</span>
        ) : (
          <span className="text-danger">{selected ? "Sold out" : "This combination isn't available"}</span>
        )}
      </p>

      {options.length > 0 ? (
        <div className="space-y-3">
          {options.map((group, groupIndex) => (
            <div key={group.id} role="group" aria-label={group.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-ink">
                  {group.name}
                  {selection[group.id] ? (
                    <span className="ml-2 font-normal text-muted">
                      {group.values.find((entry) => entry.id === selection[group.id])?.value}
                    </span>
                  ) : null}
                </p>
                {groupIndex === 0 && sizeGuideLabel ? (
                  <a href="#size-guide" className="text-xs font-medium text-accent underline">
                    {sizeGuideLabel}
                  </a>
                ) : null}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.values.map((value) => {
                  const isSelected = selection[group.id] === value.id;
                  const available = isOptionValueAvailable(
                    variants,
                    selection,
                    group.id,
                    value.id,
                  );
                  return (
                    <button
                      key={value.id}
                      type="button"
                      onClick={() => choose(group.id, value.id)}
                      disabled={!available || isPending}
                      aria-pressed={isSelected}
                      className={cn(
                        "min-h-11 rounded-md border px-4 py-2 text-sm transition-colors",
                        isSelected
                          ? "border-brand bg-brand text-on-brand"
                          : "border-border bg-surface text-ink hover:border-brand",
                        !available && "cursor-not-allowed text-muted line-through opacity-60",
                      )}
                    >
                      {value.value}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-sm font-medium text-ink">
            Select variant
            {selectedLabel ? <span className="ml-2 font-normal text-muted">{selectedLabel}</span> : null}
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => {
                  setFallbackId(variant.id);
                  setMessage(null);
                }}
                disabled={!variant.inStock || isPending}
                aria-pressed={selected?.id === variant.id}
                className={cn(
                  "min-h-11 rounded-md border px-4 py-2 text-sm transition-colors",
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
      )}

      <div ref={inlineButtonRef}>
        <Button
          fullWidth
          disabled={!selected || !buyable}
          isLoading={isPending}
          onClick={handleAddToCart}
          variant="primary"
          className="h-12"
        >
          {!selected ? "Select options" : buyable ? "Add to bag" : "Sold out"}
        </Button>
      </div>

      {message ? (
        <p className="text-sm text-danger" role="status">
          {message}
        </p>
      ) : null}

      {selected && !buyable && !isMadeToOrder ? (
        <Badge variant="danger">This option is sold out</Badge>
      ) : null}

      {showStickyBar && selected ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 p-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-price text-ink tabular-nums">{formatInr(selected.pricePaise)}</p>
              <p className="truncate text-xs text-muted">
                {selectedLabel}
                {buyable ? "" : " · Sold out"}
              </p>
            </div>
            <Button
              className="min-w-36"
              disabled={!buyable}
              isLoading={isPending}
              onClick={handleAddToCart}
            >
              {buyable ? "Add to bag" : "Sold out"}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
