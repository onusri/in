import { BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { ProductGallery } from "@/features/catalog/components/product-gallery";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { VariantSelector } from "@/features/catalog/components/variant-selector";
import { getProductBySlug } from "@/features/catalog/queries";
import { WishlistButton } from "@/features/accounts/components/wishlist-button";
import { isWishlisted } from "@/features/accounts/queries";
import { auth } from "@/lib/auth";
import { getSiteUrl } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };

  return {
    title: product.title,
    description: product.shortDescription ?? undefined,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.title,
      description: product.shortDescription ?? undefined,
      url: `/product/${product.slug}`,
      images: product.images[0] ? [product.images[0].url] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const session = await auth();
  const wishlisted = session?.user?.id
    ? await isWishlisted(session.user.id, product.id)
    : false;

  const guide = product.category.sizeGuides[0];
  const guideRows = Array.isArray(guide?.rows)
    ? (guide.rows as Array<Record<string, unknown>>)
    : [];
  const guideColumns = guideRows[0] ? Object.keys(guideRows[0]) : [];
  const prices = product.variants.map((variant) => variant.pricePaise);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description ?? product.shortDescription ?? undefined,
    image: product.images.map((image) => new URL(image.url, siteUrl).toString()),
    brand: { "@type": "Brand", name: "Onusri" },
    category: product.category.name,
    sku: product.slug,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: minPrice / 100,
      highPrice: maxPrice / 100,
      availability: product.variants.some((variant) => variant.inStock)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href={`/shop/${product.category.slug}`} className="hover:text-accent">
          {product.category.name}
        </Link>
        <span className="px-2">/</span>
        <span className="text-ink">{product.title}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <ProductGallery images={product.images} title={product.title} />

        <div className="space-y-6">
          <div className="space-y-3">
            <Link
              href={`/shop/${product.category.slug}`}
              className="text-xs tracking-widest text-muted uppercase hover:text-accent"
            >
              {product.category.name}
            </Link>
            <h1 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              {product.title}
            </h1>
            {product.shortDescription ? (
              <p className="text-muted">{product.shortDescription}</p>
            ) : null}
            {product.isMadeToOrder ? (
              <Badge variant="neutral">
                Made to order · {product.leadTimeDays ?? 14} days
              </Badge>
            ) : null}
          </div>

          <div className="space-y-3">
            <VariantSelector variants={product.variants} />
            <WishlistButton productId={product.id} initialWishlisted={wishlisted} />
          </div>

          <div className="grid gap-3 border-y border-border py-5 text-sm text-muted sm:grid-cols-2">
            <TrustItem icon={<Truck className="size-4" />} text="Ships pan-India" />
            <TrustItem icon={<ShieldCheck className="size-4" />} text="Secure Razorpay checkout" />
            <TrustItem icon={<BadgeCheck className="size-4" />} text="GST invoice included" />
            <TrustItem icon={<RotateCcw className="size-4" />} text="7-day returns & size exchange" />
          </div>

          <div>
            <Accordion title="Details" defaultOpen>
              {product.description ? <p>{product.description}</p> : null}
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                {product.material ? (
                  <>
                    <dt className="text-muted">Material</dt>
                    <dd>{product.material}</dd>
                  </>
                ) : null}
                {product.occasion ? (
                  <>
                    <dt className="text-muted">Occasion</dt>
                    <dd>{product.occasion}</dd>
                  </>
                ) : null}
                {product.isMadeToOrder ? (
                  <>
                    <dt className="text-muted">Lead time</dt>
                    <dd>{product.leadTimeDays ?? 14} days</dd>
                  </>
                ) : null}
              </dl>
            </Accordion>

            <Accordion title="Care">
              <p>
                Store in the pouch provided, away from moisture and perfume. Wipe gently with a soft
                cloth after wearing.
              </p>
            </Accordion>

            <Accordion title="Shipping & returns">
              <p>
                Ready pieces dispatch within 2–3 business days. Made-to-order pieces ship after the
                stated lead time. 7-day returns and size exchange; bespoke pieces are non-returnable.
              </p>
            </Accordion>

            {guide && guideRows.length > 0 ? (
              <Accordion title={guide.name}>
                <p className="text-xs text-muted">Measurements in {guide.unit}.</p>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        {guideColumns.map((column) => (
                          <th key={column} className="py-2 pr-4 font-medium capitalize">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guideRows.map((row, index) => (
                        <tr key={index} className="border-b border-border/60">
                          {guideColumns.map((column) => (
                            <td key={column} className="py-2 pr-4">
                              {String(row[column] ?? "")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {guide.notes ? <p className="mt-2 text-xs text-muted">{guide.notes}</p> : null}
              </Accordion>
            ) : null}
          </div>
        </div>
      </div>

      {product.related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-3xl text-ink">You may also like</h2>
          <div className="mt-6">
            <ProductGrid products={product.related} />
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}

function TrustItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-accent">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="group border-t border-border py-4" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink marker:content-none">
        {title}
        <span className="text-muted transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="mt-3 space-y-2 text-sm text-muted">{children}</div>
    </details>
  );
}
