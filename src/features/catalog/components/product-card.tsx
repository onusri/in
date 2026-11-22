import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { formatInr } from "@/lib/money";

import type { ProductCardData } from "../queries";

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-brass-soft/20">
        <Image
          src={product.imageUrl}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
        {product.isMadeToOrder ? (
          <Badge className="absolute top-3 left-3" variant="neutral">
            Made to order
          </Badge>
        ) : null}
        {!product.inStock ? (
          <Badge className="absolute top-3 right-3" variant="danger">
            Sold out
          </Badge>
        ) : product.compareAtPricePaise ? (
          <Badge className="absolute top-3 right-3" variant="highlight">
            Sale
          </Badge>
        ) : null}
      </div>

      <div className="space-y-1 pt-3">
        <p className="text-xs tracking-wide text-muted uppercase">{product.categoryName}</p>
        <h3 className="font-display text-h3 leading-snug text-ink">{product.title}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-price text-ink tabular-nums">{formatInr(product.pricePaise)}</span>
          {product.compareAtPricePaise ? (
            <span className="text-sm text-muted tabular-nums line-through">
              {formatInr(product.compareAtPricePaise)}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
