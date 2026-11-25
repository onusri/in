import { BadgeCheck, ChevronDown, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ChapterLabel } from "@/components/common/chapter-label";
import { ProductGallery } from "@/features/catalog/components/product-gallery";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { VariantSelector } from "@/features/catalog/components/variant-selector";
import { getProductBySlug } from "@/features/catalog/queries";
import { WishlistButton } from "@/features/accounts/components/wishlist-button";
import { isWishlisted } from "@/features/accounts/queries";
import { auth } from "@/lib/auth";
import { brand } from "@/lib/brand";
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
  const wishlisted = session?.user?.id ? await isWishlisted(session.user.id, product.id) : false;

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
    <div className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: product.category.name, href: `/shop/${product.category.slug}` },
          { label: product.title },
        ]}
      />

      <div className="mt-4 grid gap-8 lg:grid-cols-[52fr_48fr] lg:gap-10">
        <ProductGallery images={product.images} title={product.title} />

        <div className="min-w-0 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-brass-soft" />
              <Link
                href={`/shop/${product.category.slug}`}
                className="text-xs tracking-widest text-muted uppercase hover:text-accent"
              >
                {product.category.name}
              </Link>
            </div>
            <h1 className="font-medium text-h3 text-ink">{product.title}</h1>
            {product.shortDescription ? (
              <p className="text-sm text-muted">{product.shortDescription}</p>
            ) : null}
          </div>

          <VariantSelector
            variants={product.variants}
            options={product.options}
            sizeGuideLabel={guide && guideRows.length > 0 ? "Size guide" : undefined}
            isMadeToOrder={product.isMadeToOrder}
            leadTimeDays={product.leadTimeDays}
          />
          <WishlistButton
            productId={product.id}
            initialWishlisted={wishlisted}
            className="h-12"
          />

          <div className="grid gap-3 border-y border-border py-4 text-sm text-muted sm:grid-cols-2">
            <TrustItem icon={<Truck className="size-4" />} text="Delivery across India" />
            <TrustItem icon={<BadgeCheck className="size-4" />} text="Designed in Duliajan" />
            <TrustItem icon={<ShieldCheck className="size-4" />} text="Secure online payment" />
            <TrustItem icon={<RotateCcw className="size-4" />} text="7-day returns & size exchange" />
          </div>

          <p className="text-xs text-muted">
            Need help choosing?{" "}
            <a
              href={brand.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className="text-accent underline"
            >
              WhatsApp us
            </a>{" "}
            or call {brand.phones[0].label}.
          </p>

          {product.material || product.occasion ? (
            <dl className="divide-y divide-border/70 border-y border-border text-sm">
              {product.material ? (
                <div className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="shrink-0 text-muted">Material</dt>
                  <dd className="text-right text-ink">{product.material}</dd>
                </div>
              ) : null}
              {product.occasion ? (
                <div className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="shrink-0 text-muted">Occasion</dt>
                  <dd className="text-right text-ink">{product.occasion}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}

          <div className="divide-y divide-border border-y border-border">
            {product.description ? (
              <Accordion title="Details" defaultOpen>
                <p>{product.description}</p>
              </Accordion>
            ) : null}

            <Accordion title="Care">
              <p>
                Store in the pouch provided, away from moisture and perfume. Wipe gently with a soft
                cloth after wearing. Remove before bathing or sleeping.
              </p>
            </Accordion>

            <Accordion title="Shipping & returns">
              <p>
                Delivery across India. Ready-to-ship pieces dispatch within 3-5 business days; made-to-order pieces ship after the lead time shown above. 7-day returns and size exchange for ready-to-ship pieces; custom and bespoke pieces are non-returnable.
              </p>
            </Accordion>

            {guide && guideRows.length > 0 ? (
              <Accordion id="size-guide" title={guide.name}>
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
        <section className="mt-12">
          <ChapterLabel label="Related" />
          <h2 className="mt-3 font-display text-h2 text-ink">You may also like</h2>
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
  id,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  id?: string;
}) {
  return (
    <details id={id} className="group scroll-mt-28 py-4" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          className="size-4 shrink-0 text-muted transition-transform motion-safe:duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="mt-3 space-y-2 text-sm text-muted">{children}</div>
    </details>
  );
}
