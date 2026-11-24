"use client";

import { X } from "lucide-react";

import type { ActiveShopFilterChip, ShopFilterGroup } from "../../lib/shop-filter";

export function ActiveFilterChips({
  chips,
  onRemove,
  onClearAll,
}: {
  chips: ActiveShopFilterChip[];
  onRemove: (group: ShopFilterGroup | "price", value?: string) => void;
  onClearAll: () => void;
}) {
  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border/70 pb-4">
      <p className="mr-1 text-[10px] tracking-[0.18em] text-muted uppercase">Filtered by</p>
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={() => onRemove(chip.group, chip.value)}
          aria-label={`Remove ${chip.label} filter`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-xs text-ink transition-colors hover:border-brand/40 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:min-h-9"
        >
          {chip.label}
          <X className="size-3.5 text-muted" aria-hidden="true" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="inline-flex min-h-11 items-center px-1 text-xs font-medium text-accent underline underline-offset-4 hover:text-accent-hover sm:min-h-9"
      >
        Clear all
      </button>
    </div>
  );
}
