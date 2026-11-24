"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/cn";

import {
  SHOP_AVAILABILITY_OPTIONS,
  SHOP_SORT_OPTIONS,
  type ShopAvailability,
  type ShopFacetCounts,
  type ShopFacetOption,
  type ShopFilterGroup,
  type ShopFilterOptions,
  type ShopFilterState,
  type ShopSort,
} from "../../lib/shop-filter";
import { PriceRangeFilter } from "./price-range-filter";

type ShopFilterSidebarProps = {
  filters: ShopFilterState;
  options: ShopFilterOptions;
  counts: ShopFacetCounts;
  activeCount: number;
  onSortChange: (sort: ShopSort) => void;
  onToggle: (group: ShopFilterGroup, value: string) => void;
  onPriceChange: (minPrice: number, maxPrice: number) => void;
  onPriceCommit: (minPrice: number, maxPrice: number) => void;
  onClearAll: () => void;
  hiddenGroups?: ShopFilterGroup[];
  showHeader?: boolean;
  idPrefix?: string;
};

export function ShopFilterSidebar({
  filters,
  options,
  counts,
  activeCount,
  onSortChange,
  onToggle,
  onPriceChange,
  onPriceCommit,
  onClearAll,
  hiddenGroups = [],
  showHeader = true,
  idPrefix = "shop",
}: ShopFilterSidebarProps) {
  const priceActive =
    filters.minPrice > options.bounds.minPrice || filters.maxPrice < options.bounds.maxPrice;
  const hidden = new Set(hiddenGroups);

  return (
    <div className="min-w-0">
      {showHeader ? (
        <div className="pb-3">
          <p className="text-[11px] font-medium tracking-[0.22em] text-ink uppercase">
            Refine your selection
          </p>
          {activeCount > 0 ? (
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="text-[11px] text-muted">{activeCount} active</p>
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex min-h-11 items-center px-1 text-[11px] font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                Clear all
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <FilterAccordion title="Sort" defaultOpen>
        <div>
          {SHOP_SORT_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-sm px-1 text-sm text-muted transition-colors hover:text-ink"
            >
              <input
                type="radio"
                name={`shop-sort-${idPrefix}`}
                value={option.value}
                checked={filters.sort === option.value}
                onChange={() => onSortChange(option.value)}
                className="size-4 shrink-0 accent-brand"
              />
              <span className={cn(filters.sort === option.value && "font-medium text-ink")}>
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Price" defaultOpen selectedCount={priceActive ? 1 : 0}>
        <PriceRangeFilter
          bounds={options.bounds}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onChange={onPriceChange}
          onCommit={onPriceCommit}
        />
      </FilterAccordion>

      <FilterAccordion title="Availability" defaultOpen selectedCount={filters.availability.length}>
        <div>
          {SHOP_AVAILABILITY_OPTIONS.map((option) => (
            <CheckboxRow
              key={option.value}
              label={option.label}
              count={counts.availability[option.value as ShopAvailability]}
              checked={filters.availability.includes(option.value)}
              onChange={() => onToggle("availability", option.value)}
            />
          ))}
        </div>
      </FilterAccordion>

      {!hidden.has("categories") ? (
        <FilterAccordion title="Categories" defaultOpen selectedCount={filters.categories.length}>
          <CheckboxOptions
            options={options.categories}
            counts={counts.categories}
            selected={filters.categories}
            onToggle={(value) => onToggle("categories", value)}
            initialVisible={4}
          />
        </FilterAccordion>
      ) : null}

      {!hidden.has("collections") ? (
        <FilterAccordion title="Collections" selectedCount={filters.collections.length}>
          <CheckboxOptions
            options={options.collections}
            counts={counts.collections}
            selected={filters.collections}
            onToggle={(value) => onToggle("collections", value)}
            initialVisible={4}
          />
        </FilterAccordion>
      ) : null}

      {options.occasions.length > 0 ? (
        <FilterAccordion title="Occasion" selectedCount={filters.occasions.length}>
          <CheckboxOptions
            options={options.occasions}
            counts={counts.occasions}
            selected={filters.occasions}
            onToggle={(value) => onToggle("occasions", value)}
            initialVisible={4}
          />
        </FilterAccordion>
      ) : null}
    </div>
  );
}

function FilterAccordion({
  title,
  defaultOpen = false,
  selectedCount = 0,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  selectedCount?: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <details
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className="group border-t border-border/70 py-1"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-[11px] font-medium tracking-[0.18em] text-ink uppercase marker:content-none">
        <span className="flex items-center gap-2">
          {title}
          {selectedCount > 0 ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-surface-hover px-1.5 text-[10px] font-medium tracking-normal text-muted tabular-nums">
              {selectedCount}
              <span className="sr-only"> selected</span>
            </span>
          ) : null}
        </span>
        <ChevronDown
          className="size-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="pb-3">{children}</div>
    </details>
  );
}

function CheckboxOptions({
  options,
  counts,
  selected,
  onToggle,
  initialVisible = 4,
}: {
  options: ShopFacetOption[];
  counts: Record<string, number>;
  selected: string[];
  onToggle: (value: string) => void;
  initialVisible?: number;
}) {
  const [showAll, setShowAll] = useState(false);
  const selectedSet = new Set(selected);
  const visible = showAll
    ? options
    : [
        ...options.slice(0, initialVisible),
        ...options.slice(initialVisible).filter((option) => selectedSet.has(option.value)),
      ];
  const hiddenCount = options.length - initialVisible;

  return (
    <div>
      {visible.map((option) => (
        <CheckboxRow
          key={option.value}
          label={option.label}
          count={counts[option.value] ?? 0}
          checked={selected.includes(option.value)}
          onChange={() => onToggle(option.value)}
        />
      ))}
      {hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className="inline-flex min-h-11 items-center px-1 text-xs font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
        >
          {showAll ? "Show less" : `Show more (${hiddenCount})`}
        </button>
      ) : null}
    </div>
  );
}

function CheckboxRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-sm px-1 text-sm text-muted transition-colors hover:text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 shrink-0 accent-brand"
      />
      <span className={cn("flex-1", checked && "font-medium text-ink")}>{label}</span>
      <span className="text-[11px] text-muted tabular-nums">{count}</span>
    </label>
  );
}
