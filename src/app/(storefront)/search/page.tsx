import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { normalizeSearchTerm } from "@/features/catalog/lib/search";
import { searchProducts } from "@/features/catalog/queries";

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

const suggestions = [
  { label: "Kesaxun", href: "/collections/kesaxun" },
  { label: "Necklaces", href: "/shop/necklaces" },
  { label: "Mekhela Sador", href: "/shop/mekhela-sador" },
  { label: "Bridal Sets", href: "/shop/bridal-sets" },
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = normalizeSearchTerm(typeof q === "string" ? q : "");
  const products = await searchProducts(query);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Search</p>
        <h1 className="font-display text-h1 text-ink">
          {query ? `Results for "${query}"` : "Search the house"}
        </h1>

        {query ? <p className="text-sm text-muted">{products.length} piece(s) found</p> : null}
      </div>

      <div className="mt-8">
        {query.length >= 2 ? (
          products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <EmptyState
              icon={<SearchX className="size-5" aria-hidden="true" />}
              title={`No pieces found for “${query}”`}
              description="Try a different word in the search bar above, or explore a collection below."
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
            description="Use the search bar in the header to find Kesaxun, Golpota, Mekhela Sador, and more."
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
