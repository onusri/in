import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getProductsByCategory } from "@/features/catalog/queries";
import { cn } from "@/lib/cn";

type SearchParams = {
  sort?: string | string[];
  price?: string | string[];
};

const priceOptions = [
  { label: "All prices", value: undefined },
  { label: "Under ₹25,000", value: "under-25k" },
  { label: "₹25,000–₹50,000", value: "25k-50k" },
  { label: "Above ₹50,000", value: "over-50k" },
];

const sortOptions = [
  { label: "Newest", value: undefined },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
];

function asString(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function priceRange(price: string | undefined): { minPaise?: number; maxPaise?: number } {
  if (price === "under-25k") return { maxPaise: 2_500_000 };
  if (price === "25k-50k") return { minPaise: 2_500_000, maxPaise: 5_000_000 };
  if (price === "over-50k") return { minPaise: 5_000_000 };
  return {};
}

function hrefFor(slug: string, next: { sort?: string; price?: string }): string {
  const params = new URLSearchParams();
  if (next.sort) params.set("sort", next.sort);
  if (next.price) params.set("price", next.price);
  const query = params.toString();
  return query ? `/shop/${slug}?${query}` : `/shop/${slug}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = await getProductsByCategory(category);
  if (!data) return { title: "Shop" };
  return {
    title: data.category.name,
    description: data.category.description ?? `Shop ${data.category.name} at Onusri.`,
    alternates: { canonical: `/shop/${data.category.slug}` },
    openGraph: {
      title: data.category.name,
      description: data.category.description ?? undefined,
      url: `/shop/${data.category.slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { category: slug } = await params;
  const query = await searchParams;
  const sort = asString(query.sort);
  const price = asString(query.price);
  const { minPaise, maxPaise } = priceRange(price);

  const data = await getProductsByCategory(slug, { sort, minPaise, maxPaise });
  if (!data) notFound();

  const { category, products } = data;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/collections" className="hover:text-accent">
          Shop
        </Link>
        <span className="px-2">/</span>
        <span className="text-ink">{category.name}</span>
      </nav>

      <div className="mt-5 max-w-2xl space-y-2">
        <h1 className="font-display text-3xl text-ink sm:text-4xl">{category.name}</h1>
        {category.description ? <p className="text-muted">{category.description}</p> : null}
        <p className="text-xs tracking-wide text-muted uppercase">{products.length} pieces</p>
      </div>

      <div className="mt-8 space-y-3 border-y border-border py-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs tracking-wide text-muted uppercase">Price</span>
          {priceOptions.map((option) => {
            const active = (option.value ?? undefined) === price;
            return (
              <Link
                key={option.label}
                href={hrefFor(category.slug, { sort, price: option.value })}
                className={cn(
                  "rounded-pill border px-3 py-1 text-xs",
                  active
                    ? "border-brand bg-brand text-bg"
                    : "border-border bg-surface text-ink hover:border-brand",
                )}
              >
                {option.label}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs tracking-wide text-muted uppercase">Sort</span>
          {sortOptions.map((option) => {
            const active = (option.value ?? undefined) === sort;
            return (
              <Link
                key={option.label}
                href={hrefFor(category.slug, { sort: option.value, price })}
                className={cn(
                  "rounded-pill border px-3 py-1 text-xs",
                  active
                    ? "border-brand bg-brand text-bg"
                    : "border-border bg-surface text-ink hover:border-brand",
                )}
              >
                {option.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <ProductGrid products={products} />
      </div>

      <div className="mt-12 flex justify-center">
        <Link href="/collections" className={buttonVariants({ variant: "ghost" })}>
          Browse collections
        </Link>
      </div>
    </div>
  );
}
