"use client";

import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

import type { CatalogFilterParams } from "../lib/filter-params";

type Facet = { name: string; slug: string };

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

const availabilityOptions = [
  { label: "All pieces", value: undefined },
  { label: "In stock", value: "in-stock" },
  { label: "Made to order", value: "made-to-order" },
];

type CatalogFiltersProps = {
  basePath: string;
  preserveParams?: Record<string, string>;
  sort?: string;
  price?: string;
  availability?: string;
  categories: Facet[];
  collections: Facet[];
  activeCategorySlug?: string;
  activeCollectionSlug?: string;
};

export function CatalogFilters({
  basePath,
  preserveParams,
  sort,
  price,
  availability,
  categories,
  collections,
  activeCategorySlug,
  activeCollectionSlug,
}: CatalogFiltersProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeCount = (sort ? 1 : 0) + (price ? 1 : 0) + (availability ? 1 : 0);

  function hrefFor(next: Partial<CatalogFilterParams>): string {
    const merged = { sort, price, availability, ...next };
    const params = new URLSearchParams(preserveParams);
    if (merged.sort) params.set("sort", merged.sort);
    if (merged.price) params.set("price", merged.price);
    if (merged.availability) params.set("availability", merged.availability);
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  }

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
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 self-start rounded-md border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
      >
        <SlidersHorizontal className="size-4 text-muted" aria-hidden="true" />
        Filters
        {activeCount > 0 ? (
          <Badge variant="neutral" className="px-2 py-0.5 text-[10px]">
            {activeCount}
          </Badge>
        ) : null}
        <ChevronDown className="size-4 text-muted" aria-hidden="true" />
      </button>

      <aside className="hidden lg:sticky lg:top-28 lg:block lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto lg:pr-2">
        <FilterContent
          basePath={basePath}
          preserveParams={preserveParams}
          sort={sort}
          price={price}
          availability={availability}
          categories={categories}
          collections={collections}
          activeCategorySlug={activeCategorySlug}
          activeCollectionSlug={activeCollectionSlug}
          hrefFor={hrefFor}
        />
      </aside>

      <dialog
        ref={dialogRef}
        aria-label="Filter and sort"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-0 mt-auto w-full max-w-none rounded-t-xl border-t border-border bg-surface p-0 text-ink shadow-lg backdrop:bg-brand/40 backdrop:backdrop-blur-sm"
      >
        <div className="mx-auto max-h-[85dvh] w-full max-w-md overflow-y-auto">
          <div className="flex items-center justify-end border-b border-border px-5 py-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close filters"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 py-4">
            <FilterContent
              basePath={basePath}
              preserveParams={preserveParams}
              sort={sort}
              price={price}
              availability={availability}
              categories={categories}
              collections={collections}
              activeCategorySlug={activeCategorySlug}
              activeCollectionSlug={activeCollectionSlug}
              hrefFor={hrefFor}
              onNavigate={() => dialogRef.current?.close()}
            />
          </div>
        </div>
      </dialog>
    </>
  );
}

function FilterContent({
  basePath,
  preserveParams,
  sort,
  price,
  availability,
  categories,
  collections,
  activeCategorySlug,
  activeCollectionSlug,
  hrefFor,
  onNavigate,
}: CatalogFiltersProps & {
  hrefFor: (next: Partial<CatalogFilterParams>) => string;
  onNavigate?: () => void;
}) {
  const activeCount = (sort ? 1 : 0) + (price ? 1 : 0) + (availability ? 1 : 0);
  const allJewelleryActive = basePath === "/shop" && !activeCategorySlug;
  const preserved = new URLSearchParams(preserveParams);
  const preservedQuery = preserved.toString();
  const clearHref = preservedQuery ? `${basePath}?${preservedQuery}` : basePath;

  return (
    <div>
      <div className="flex items-center justify-between gap-3 pb-1">
        <p className="text-xs tracking-[0.18em] text-ink uppercase">Filter</p>
        {activeCount > 0 ? (
          <Link
            href={clearHref}
            onClick={onNavigate}
            className="text-xs font-medium text-accent underline underline-offset-4"
          >
            Clear
          </Link>
        ) : null}
      </div>

      <FilterSection title="Sort">
        <FilterRadioGroup
          options={sortOptions}
          active={sort}
          hrefFor={(value) => hrefFor({ sort: value })}
          onNavigate={onNavigate}
        />
      </FilterSection>

      <FilterSection title="Price">
        <FilterRadioGroup
          options={priceOptions}
          active={price}
          hrefFor={(value) => hrefFor({ price: value })}
          onNavigate={onNavigate}
        />
      </FilterSection>

      <FilterSection title="Availability">
        <FilterRadioGroup
          options={availabilityOptions}
          active={availability}
          hrefFor={(value) => hrefFor({ availability: value })}
          onNavigate={onNavigate}
        />
      </FilterSection>

      <FilterSection title="Categories" defaultOpen={false}>
        <Link
          href="/shop"
          onClick={onNavigate}
          aria-current={allJewelleryActive ? "page" : undefined}
          className={cn(
            "flex min-h-11 items-center px-1 text-sm transition-colors",
            allJewelleryActive ? "font-medium text-ink" : "text-muted hover:text-ink",
          )}
        >
          All jewellery
        </Link>
        <FacetLinks
          items={categories}
          activeSlug={activeCategorySlug}
          hrefFor={(slug) => `/shop/${slug}`}
          onNavigate={onNavigate}
        />
      </FilterSection>

      <FilterSection title="Collections" defaultOpen={false}>
        <FacetLinks
          items={collections}
          activeSlug={activeCollectionSlug}
          hrefFor={(slug) => `/collections/${slug}`}
          onNavigate={onNavigate}
        />
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group border-t border-border py-3">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-xs tracking-[0.18em] text-muted uppercase marker:content-none">
        {title}
        <span aria-hidden="true" className="text-muted">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <div className="space-y-0.5 pb-1">{children}</div>
    </details>
  );
}

function FilterRadioGroup({
  options,
  active,
  hrefFor,
  onNavigate,
}: {
  options: { label: string; value?: string }[];
  active?: string;
  hrefFor: (value?: string) => string;
  onNavigate?: () => void;
}) {
  return (
    <div>
      {options.map((option) => {
        const isActive = (option.value ?? undefined) === active;

        return (
          <Link
            key={option.label}
            href={hrefFor(option.value)}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-2 rounded-sm px-1 text-sm transition-colors",
              isActive ? "font-medium text-ink" : "text-muted hover:text-ink",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", isActive ? "bg-accent" : "bg-border")}
            />
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}

function FacetLinks({
  items,
  activeSlug,
  hrefFor,
  onNavigate,
}: {
  items: Facet[];
  activeSlug?: string;
  hrefFor: (slug: string) => string;
  onNavigate?: () => void;
}) {
  return (
    <div>
      {items.map((item) => {
        const isActive = item.slug === activeSlug;

        return (
          <Link
            key={item.slug}
            href={hrefFor(item.slug)}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center px-1 text-sm transition-colors",
              isActive ? "font-medium text-ink" : "text-muted hover:text-ink",
            )}
          >
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}
