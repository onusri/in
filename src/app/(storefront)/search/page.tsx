import type { Metadata } from "next";
import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  { label: "Necklaces", href: "/shop/necklaces" },
  { label: "Earrings", href: "/shop/earrings" },
  { label: "Bangles", href: "/shop/bangles-bracelets" },
  { label: "Lehengas", href: "/shop/lehengas" },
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
        <h1 className="font-display text-3xl text-ink sm:text-4xl">
          {query ? `Results for “${query}”` : "Search Onusri"}
        </h1>

        <form action="/search" method="get" className="flex gap-2">
          <Input
            name="q"
            defaultValue={query}
            placeholder="Search jewellery, outfits, occasions"
            aria-label="Search products"
          />
          <Button type="submit" variant="primary">
            Search
          </Button>
        </form>

        {query ? (
          <p className="text-sm text-muted">{products.length} piece(s) found</p>
        ) : null}
      </div>

      <div className="mt-8">
        {query.length >= 2 ? (
          products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="rounded-lg border border-border bg-surface p-8 text-center">
              <p className="font-display text-xl text-ink">
                No pieces found for “{query}”
              </p>
              <p className="mt-2 text-sm text-muted">
                Try a different word, or explore a category below.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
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
          )
        ) : (
          <div className="rounded-lg border border-dashed border-border bg-surface p-8 text-center text-sm text-muted">
            Enter at least 2 characters to search.
          </div>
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
