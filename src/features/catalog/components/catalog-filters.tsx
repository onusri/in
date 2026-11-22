"use client";

import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

const priceOptions = [
  { label: "All prices", value: undefined },
  { label: "Under ₹10,000", value: "under-10k" },
  { label: "₹10,000-₹25,000", value: "10k-25k" },
  { label: "₹25,000-₹50,000", value: "25k-50k" },
  { label: "Above ₹50,000", value: "over-50k" },
];

const sortOptions = [
  { label: "Newest", value: undefined },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
];

function hrefFor(slug: string, next: { sort?: string; price?: string }): string {
  const params = new URLSearchParams();
  if (next.sort) params.set("sort", next.sort);
  if (next.price) params.set("price", next.price);
  const query = params.toString();
  return query ? `/shop/${slug}?${query}` : `/shop/${slug}`;
}

export function CatalogFilters({
  categorySlug,
  sort,
  price,
}: {
  categorySlug: string;
  sort?: string;
  price?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeCount = (sort ? 1 : 0) + (price ? 1 : 0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    function onClose() {
      document.body.style.overflow = previousOverflow;
    }

    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("close", onClose);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function openDialog() {
    document.body.style.overflow = "hidden";
    dialogRef.current?.showModal();
  }

  return (
    <div className="mt-8 border-y border-border py-4">
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        className="flex w-full cursor-pointer items-center justify-between gap-3 text-sm font-medium text-ink lg:hidden"
      >
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-muted" aria-hidden="true" />
          Filter & sort
          {activeCount > 0 ? <Badge variant="neutral">{activeCount} active</Badge> : null}
        </span>
        <ChevronDown className="size-4 text-muted" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Filter and sort"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-0 mt-auto w-full max-w-none rounded-t-xl border-t border-border bg-surface p-0 text-ink shadow-lg backdrop:bg-brand/40 backdrop:backdrop-blur-sm"
      >
        <div className="mx-auto max-h-[85dvh] w-full max-w-2xl overflow-y-auto">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <p className="font-display text-xl text-ink">Filter & sort</p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close filters"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-brass-soft/30"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-5 px-5 py-5">
            <FilterGroup
              label="Price"
              options={priceOptions}
              active={price}
              hrefFor={(value) => hrefFor(categorySlug, { sort, price: value })}
              onNavigate={() => dialogRef.current?.close()}
            />
            <FilterGroup
              label="Sort"
              options={sortOptions}
              active={sort}
              hrefFor={(value) => hrefFor(categorySlug, { sort: value, price })}
              onNavigate={() => dialogRef.current?.close()}
            />

            {activeCount > 0 ? (
              <Link
                href={`/shop/${categorySlug}`}
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline"
              >
                Clear all filters
              </Link>
            ) : null}
          </div>
        </div>
      </dialog>

      <div className="hidden space-y-3 lg:block">
        <FilterGroup
          label="Price"
          options={priceOptions}
          active={price}
          hrefFor={(value) => hrefFor(categorySlug, { sort, price: value })}
        />
        <FilterGroup
          label="Sort"
          options={sortOptions}
          active={sort}
          hrefFor={(value) => hrefFor(categorySlug, { sort: value, price })}
        />
        {activeCount > 0 ? (
          <Link
            href={`/shop/${categorySlug}`}
            className="text-xs font-medium text-accent underline"
          >
            Clear all filters
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  options,
  active,
  hrefFor,
  onNavigate,
}: {
  label: string;
  options: { label: string; value?: string }[];
  active?: string;
  hrefFor: (value?: string) => string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-full text-xs tracking-wide text-muted uppercase lg:mr-2 lg:w-auto">
        {label}
      </span>
      {options.map((option) => {
        const isActive = (option.value ?? undefined) === active;
        return (
          <Link
            key={option.label}
            href={hrefFor(option.value)}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex min-h-10 items-center rounded-pill border px-3 text-xs transition-colors",
              isActive
                ? "border-brand bg-brand text-on-brand"
                : "border-border bg-surface text-ink hover:border-brand",
            )}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}
