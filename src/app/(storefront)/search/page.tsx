import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ChapterLabel } from "@/components/common/chapter-label";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ShopCatalogPage } from "@/features/catalog/components/shop/shop-catalog-page";
import type { ShopFilterQuery } from "@/features/catalog/lib/shop-filter";
import { normalizeSearchTerm } from "@/features/catalog/lib/search";
import { getCategoriesWithCounts, searchProducts } from "@/features/catalog/queries";

type SearchParams = ShopFilterQuery & {
  q?: string | string[];
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}): Promise<Metadata> {
  const { q } = await searchParams;
  const query = normalizeSearchTerm(typeof q === "string" ? q : "");

  return {
    title: query ? `Search: ${query}` : "Search",
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = normalizeSearchTerm(typeof params.q === "string" ? params.q : "");
  const [products, categories] = await Promise.all([
    searchProducts(query),
    getCategoriesWithCounts(),
  ]);
  const suggestions = categories
    .filter((category) => category._count.products > 0)
    .map((category) => ({
      label: category.name,
      href: `/shop/${category.slug}`,
    }));

  if (query.length < 2) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <ChapterLabel label="Search" />
            <h1 className="mt-2 font-display text-h2 text-ink">Search the house</h1>
          </div>
        </div>

        <EmptyState
          title="Search the collection"
          description="Use the search bar in the header to find Dhulbiri, Golpota, earcuffs, and more."
        />

        {!query ? (
          <div className="mt-8">
            <p className="text-xs tracking-widest text-muted uppercase">Popular</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <Link
                  key={suggestion.href}
                  href={suggestion.href}
                  className={buttonVariants({ variant: "secondary", size: "sm" })}
                >
                  {suggestion.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <ChapterLabel label="Search" />
            <h1 className="mt-2 font-display text-h2 text-ink">Results for “{query}”</h1>
          </div>
          <p className="text-xs tracking-wide text-muted uppercase">0 pieces</p>
        </div>

        <EmptyState
          icon={<SearchX className="size-5" aria-hidden="true" />}
          title={`No pieces found for “${query}”`}
          description="Try a different word in the search bar above, or explore a category below."
        >
          {suggestions.map((suggestion) => (
            <Link
              key={suggestion.href}
              href={suggestion.href}
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              {suggestion.label}
            </Link>
          ))}
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <ShopCatalogPage
        key={query}
        products={products}
        initialQuery={params}
        basePath="/search"
        preserveParams={{ q: query }}
        title={`Results for “${query}”`}
        label="Search"
        emptyTitle={`No pieces found for “${query}”`}
        emptyDescription="Try a different search, or clear the filters to see all matches."
      />
    </div>
  );
}
