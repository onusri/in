"use client";

import { ChevronDown, Gem, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { ChapterLabel } from "@/components/common/chapter-label";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductGridClient } from "@/features/catalog/components/product-grid-client";
import type { ShopProduct } from "@/features/catalog/queries";
import {
  buildShopFilterOptions,
  buildShopFilterQuery,
  filterShopProducts,
  getActiveShopFilterChips,
  getActiveShopFilterCount,
  getShopFacetCounts,
  parseShopFilterQuery,
  sortShopProducts,
  toggleShopFilterValue,
  type ShopAvailability,
  type ShopFilterGroup,
  type ShopFilterQuery,
  type ShopFilterState,
  type ShopSort,
} from "@/features/catalog/lib/shop-filter";

import { ActiveFilterChips } from "./active-filter-chips";
import { ShopFilterSidebar } from "./shop-filter-sidebar";

export type ShopCatalogProps = {
  products: ShopProduct[];
  wishlistedIds: string[];
  initialQuery: ShopFilterQuery;
  basePath?: string;
  preserveParams?: Record<string, string | undefined>;
  title?: string;
  label?: string;
  headingAs?: "h1" | "h2";
  hiddenGroups?: ShopFilterGroup[];
  emptyTitle?: string;
  emptyDescription?: string;
};

export function ShopCatalog({
  products,
  wishlistedIds,
  initialQuery,
  basePath = "/shop",
  preserveParams = {},
  title = "All jewellery",
  label = "Shop",
  headingAs = "h1",
  hiddenGroups = [],
  emptyTitle,
  emptyDescription,
}: ShopCatalogProps) {
  const options = useMemo(() => buildShopFilterOptions(products), [products]);
  const [filters, setFilters] = useState<ShopFilterState>(() =>
    parseShopFilterQuery(initialQuery, products),
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  const counts = useMemo(
    () => getShopFacetCounts(products, filters, options),
    [products, filters, options],
  );
  const visibleProducts = useMemo(
    () => sortShopProducts(filterShopProducts(products, filters), filters.sort),
    [products, filters],
  );
  const activeCount = getActiveShopFilterCount(filters, options.bounds);
  const chips = getActiveShopFilterChips(filters, options);

  useEffect(() => {
    function onPopState() {
      const query = Object.fromEntries(new URLSearchParams(window.location.search));
      setFilters(parseShopFilterQuery(query, products));
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [products]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;

    if (drawerOpen && !dialog.open) {
      document.body.style.overflow = "hidden";
      dialog.showModal();
    }
    if (!drawerOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  function syncUrl(next: ShopFilterState, mode: "push" | "replace" = "push") {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(preserveParams)) {
      if (value) params.set(key, value);
    }
    const filterParams = new URLSearchParams(buildShopFilterQuery(next, options.bounds));
    filterParams.forEach((value, key) => params.set(key, value));
    const query = params.toString();
    const nextUrl = `${basePath}${query ? `?${query}` : ""}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (nextUrl === currentUrl) return;
    window.history[mode === "push" ? "pushState" : "replaceState"](null, "", nextUrl);
  }

  function applyFilters(next: ShopFilterState) {
    setFilters(next);
    syncUrl(next);
  }

  function toggleFilter(group: ShopFilterGroup, value: string) {
    const next = { ...filters };
    if (group === "categories") {
      next.categories = toggleShopFilterValue(next.categories, value);
    } else if (group === "collections") {
      next.collections = toggleShopFilterValue(next.collections, value);
    } else if (group === "availability") {
      next.availability = toggleShopFilterValue(next.availability, value as ShopAvailability);
    } else {
      next.occasions = toggleShopFilterValue(next.occasions, value);
    }
    applyFilters(next);
  }

  function clearAll() {
    applyFilters({
      ...filters,
      categories: [],
      collections: [],
      availability: [],
      occasions: [],
      minPrice: options.bounds.minPrice,
      maxPrice: options.bounds.maxPrice,
    });
  }

  function removeFilter(group: ShopFilterGroup | "price", value?: string) {
    if (group === "price") {
      applyFilters({
        ...filters,
        minPrice: options.bounds.minPrice,
        maxPrice: options.bounds.maxPrice,
      });
      return;
    }
    if (value) toggleFilter(group, value);
  }

  function changePrice(minPrice: number, maxPrice: number) {
    setFilters((current) => ({ ...current, minPrice, maxPrice }));
  }

  function commitPrice(minPrice: number, maxPrice: number) {
    applyFilters({ ...filters, minPrice, maxPrice });
  }

  function modifyFilters() {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      sidebarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      sidebarRef.current?.focus({ preventScroll: true });
      return;
    }
    setDrawerOpen(true);
  }

  const pieceCountLabel = (count: number) => `${count} ${count === 1 ? "piece" : "pieces"}`;
  const Heading = headingAs;

  return (
    <>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <ChapterLabel label={label} />
          <Heading className="mt-2 font-display text-h2 text-ink">{title}</Heading>
        </div>
        <p aria-live="polite" className="text-xs tracking-wide text-muted uppercase tabular-nums">
          {pieceCountLabel(visibleProducts.length)}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-10">
        <aside
          ref={sidebarRef}
          tabIndex={-1}
          className="hidden outline-none lg:sticky lg:top-28 lg:block lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto lg:pr-2"
        >
          <ShopFilterSidebar
            filters={filters}
            options={options}
            counts={counts}
            activeCount={activeCount}
            onSortChange={(sort: ShopSort) => applyFilters({ ...filters, sort })}
            onToggle={toggleFilter}
            onPriceChange={changePrice}
            onPriceCommit={commitPrice}
            onClearAll={clearAll}
            hiddenGroups={hiddenGroups}
            idPrefix="desktop"
          />
        </aside>

        <div className="min-w-0">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            aria-controls="shop-filter-dialog"
            className="mb-4 flex min-h-11 w-full items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-muted" aria-hidden="true" />
              Filters
              {activeCount > 0 ? (
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-medium text-on-brand tabular-nums">
                  {activeCount}
                </span>
              ) : null}
            </span>
            <ChevronDown className="size-4 text-muted" aria-hidden="true" />
          </button>

          <ActiveFilterChips chips={chips} onRemove={removeFilter} onClearAll={clearAll} />

          <div className={chips.length > 0 ? "mt-6" : undefined}>
            {visibleProducts.length > 0 ? (
              <ProductGridClient products={visibleProducts} wishlistedIds={wishlistedIds} />
            ) : (
              <EmptyState
                icon={<Gem className="size-5" aria-hidden="true" />}
                title={
                  activeCount > 0
                    ? "No pieces match these filters"
                    : (emptyTitle ?? "Nothing here yet")
                }
                description={
                  activeCount > 0
                    ? "Adjust your selection or clear the filters to see more pieces."
                    : (emptyDescription ??
                      "The collection is being prepared. Please check back soon.")
                }
              >
                {activeCount > 0 ? (
                  <Button type="button" onClick={clearAll} variant="secondary" size="sm">
                    Clear all filters
                  </Button>
                ) : null}
                <Button type="button" onClick={modifyFilters} variant="ghost" size="sm">
                  Modify filters
                </Button>
              </EmptyState>
            )}
          </div>
        </div>
      </div>

      <dialog
        id="shop-filter-dialog"
        ref={dialogRef}
        aria-label="Filter products"
        onClose={() => setDrawerOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-sm border-0 bg-bg p-0 text-ink shadow-lg backdrop:bg-brand/40 backdrop:backdrop-blur-sm lg:hidden"
      >
        <div className="flex h-dvh flex-col">
          <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-ink uppercase">
                Refine your selection
              </p>
              {activeCount > 0 ? (
                <p className="mt-1 text-[11px] text-muted">{activeCount} active</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close filters"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink hover:bg-surface-hover"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-2">
            <ShopFilterSidebar
              filters={filters}
              options={options}
              counts={counts}
              activeCount={activeCount}
              onSortChange={(sort: ShopSort) => applyFilters({ ...filters, sort })}
              onToggle={toggleFilter}
              onPriceChange={changePrice}
              onPriceCommit={commitPrice}
              onClearAll={clearAll}
              showHeader={false}
              hiddenGroups={hiddenGroups}
              idPrefix="drawer"
            />
          </div>

          <footer className="border-t border-border bg-bg px-5 py-4">
            <div className="flex items-center justify-between gap-3 text-xs">
              <p aria-live="polite" className="text-muted tabular-nums">
                {pieceCountLabel(visibleProducts.length)}
              </p>
              {activeCount > 0 ? (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex min-h-11 items-center text-xs font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Clear all
                </button>
              ) : null}
            </div>
            <Button
              type="button"
              variant="brand"
              fullWidth
              className="mt-3"
              onClick={() => dialogRef.current?.close()}
            >
              Apply filters
            </Button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
