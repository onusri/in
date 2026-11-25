"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { formatInr } from "@/lib/money";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

import { removeCartItem, updateCartItem } from "../actions";
import type { CartLineData } from "../queries";

export function CartLine({ line }: { line: CartLineData }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const maxQuantity = Math.max(Math.min(line.availableQuantity, 10), 1);

  function setQuantity(quantity: number) {
    if (quantity < 1 || quantity > maxQuantity) return;
    setError(null);

    startTransition(async () => {
      try {
        const result = await updateCartItem({ itemId: line.id, quantity });
        if (!result.ok) {
          setError("Could not update the quantity.");
          return;
        }
        router.refresh();
      } catch {
        setError("Could not update the quantity.");
      }
    });
  }

  function remove() {
    setError(null);

    startTransition(async () => {
      try {
        const result = await removeCartItem({ itemId: line.id });
        if (!result.ok) {
          setError("Could not remove this item.");
          return;
        }
        router.refresh();
      } catch {
        setError("Could not remove this item.");
      }
    });
  }

  return (
    <div className="flex gap-4 border-b border-border py-5">
      <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-md bg-brass-soft/20">
        <Image src={line.imageUrl} alt={line.imageAlt} fill sizes="96px" placeholder="blur" blurDataURL={IMAGE_BLUR_PLACEHOLDER} className="object-cover" />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex justify-between gap-3">
          <div>
            <Link
              href={`/product/${line.productSlug}`}
              className="text-lg font-medium text-ink hover:text-accent"
            >
              {line.title}
            </Link>
            <p className="text-sm text-muted">{line.variantLabel}</p>
            {line.isMadeToOrder ? <p className="text-xs text-muted">Made to order</p> : null}
          </div>
          <p className="text-sm font-medium text-ink tabular-nums">
            {formatInr(line.lineTotalPaise)}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center rounded-md border border-border">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity(line.quantity - 1)}
              disabled={isPending || line.quantity <= 1}
              className="inline-flex h-11 w-11 items-center justify-center text-ink disabled:opacity-40"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center text-sm tabular-nums" aria-live="polite">
              {line.quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity(line.quantity + 1)}
              disabled={isPending || line.quantity >= maxQuantity}
              className="inline-flex h-11 w-11 items-center justify-center text-ink disabled:opacity-40"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={remove}
            disabled={isPending}
            className="inline-flex min-h-11 items-center gap-1 text-sm text-muted hover:text-danger disabled:opacity-50"
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Remove
          </button>
        </div>

        {error ? <p className="text-sm text-danger">{error}</p> : null}
        {line.availableQuantity <= 3 ? (
          <p className="text-xs text-muted">Only {line.availableQuantity} left</p>
        ) : null}
      </div>
    </div>
  );
}
