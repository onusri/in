import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ChapterLabel } from "@/components/common/chapter-label";
import { buttonVariants } from "@/components/ui/button";
import { CatalogFilters } from "@/features/catalog/components/catalog-filters";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getProductsByCategory } from "@/features/catalog/queries";

type SearchParams = {
  sort?: string | string[];
  price?: string | string[];
};

function asString(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function priceRange(price: string | undefined): { minPaise?: number; maxPaise?: number } {
  if (price === "under-10k") return { maxPaise: 1_000_000 };
  if (price === "10k-25k") return { minPaise: 1_000_000, maxPaise: 2_500_000 };
  if (price === "25k-50k") return { minPaise: 2_500_000, maxPaise: 5_000_000 };
  if (price === "over-50k") return { minPaise: 5_000_000 };
  return {};
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = await getProductsByCategory(category);
  if (!data || data.category._count.products === 0) notFound();
  const title = data.category.seoTitle || data.category.name;
  const description =
    data.category.seoDescription ||
    data.category.description ||
    `Shop ${data.category.name} at Onusri.`;
  return {
    title,
    description,
    alternates: { canonical: `/shop/${data.category.slug}` },
    openGraph: {
      title,
      description,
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
  if (!data || data.category._count.products === 0) notFound();

  const { category, products } = data;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/collections" },
          { label: category.name },
        ]}
      />

      <div className="mt-5 max-w-2xl space-y-3">
        <ChapterLabel label="Shop" />
        <h1 className="font-display text-h1 text-ink">{category.name}</h1>
        {category.description ? <p className="text-muted">{category.description}</p> : null}
        <p className="text-xs tracking-wide text-muted uppercase">{products.length} pieces</p>
      </div>

      <CatalogFilters categorySlug={category.slug} sort={sort} price={price} />

      <div className="mt-6">
        <ProductGrid products={products} />
      </div>

      <div className="mt-8 flex justify-center">
        <Link href="/collections" className={buttonVariants({ variant: "ghost" })}>
          Browse collections
        </Link>
      </div>
    </div>
  );
}
