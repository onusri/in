import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { normalizeSearchTerm } from "@/features/catalog/lib/search";
import { getCategoriesWithCounts, searchProducts } from "@/features/catalog/queries";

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
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = normalizeSearchTerm(typeof q === "string" ? q : "");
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-4">
        <ChapterLabel label="Search" />
        <h1 className="font-display text-h1 text-ink">
          {query ? `Results for "${query}"` : "Search the house"}
        </h1>

        {query ? <p className="text-sm text-muted">{products.length} piece(s) found</p> : null}
      </div>

      <div className="mt-6">
        {query.length >= 2 ? (
          products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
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
          )
        ) : (
          <EmptyState
            title="Search the collection"
            description="Use the search bar in the header to find Dhulbiri, Golpota, earcuffs, and more."
          />
        )}
      </div>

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
