import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ShopCatalogPage } from "@/features/catalog/components/shop/shop-catalog-page";
import { CatalogTitleBar } from "@/features/catalog/components/shop/catalog-title-bar";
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
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
        <CatalogTitleBar title="Search the house" count="0 pieces" />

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
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
        <CatalogTitleBar title={`Results for “${query}”`} count="0 pieces" />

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
        emptyTitle={`No pieces found for “${query}”`}
        emptyDescription="Try a different search, or clear the filters to see all matches."
      />
    </div>
  );
}
