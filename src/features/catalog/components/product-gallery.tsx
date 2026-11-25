"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/cn";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

import { ProductLightbox } from "./product-lightbox";

/**
 * PDP image gallery (`D-127`): one large primary image with compact thumbnails,
 * sticky on desktop so it stays aligned with the purchase panel. The main
 * image uses `object-contain` on a white mat (no distortion, consistent
 * background); on `lg` its height is capped to the viewport
 * (`clamp(26rem, 100dvh - 17rem, 42rem)`) so thumbnails stay in view without
 * shrinking the photography. Click opens the full-screen lightbox.
 */
export function ProductGallery({
  images,
  title,
}: {
  images: { url: string; alt: string }[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [opener, setOpener] = useState<HTMLElement | null>(null);
  const image = images[active] ?? images[0];

  if (!image) {
    return (
      <div className="space-y-2 lg:sticky lg:top-28 lg:self-start">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface">
          <Image
            src="/images/placeholder.svg"
            alt={`${title} image coming soon`}
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-contain"
          />
        </div>
        <p className="text-xs text-muted">Screen colours may vary slightly.</p>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-3 lg:sticky lg:top-28 lg:self-start">
      <button
        type="button"
        onClick={(event) => {
          setOpener(event.currentTarget);
          setLightbox(true);
        }}
        aria-haspopup="dialog"
        aria-label={`Open image viewer: ${image.alt}`}
        className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-lg bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:aspect-auto lg:h-[clamp(26rem,calc(100dvh-17rem),42rem)]"
      >
          <Image
            src={image.url}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_PLACEHOLDER}
            className="object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-xs text-muted opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          Click to expand
        </span>
      </button>

      {images.length > 1 ? (
        <div
          role="group"
          aria-label="Product images"
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {images.map((thumb, index) => (
            <button
              key={`${thumb.url}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1} of ${images.length}`}
              aria-current={active === index}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-md border bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:h-20 sm:w-20",
                active === index
                  ? "border-brand ring-1 ring-brand"
                  : "border-border hover:border-brand",
              )}
            >
              <Image
                src={thumb.url}
                alt=""
                fill
                loading="lazy"
                sizes="160px"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      <p className="text-xs text-muted">Screen colours may vary slightly.</p>

      {lightbox ? (
        <ProductLightbox
          images={images}
          title={title}
          index={active}
          returnFocusTo={opener}
          onIndexChange={setActive}
          onClose={() => setLightbox(false)}
        />
      ) : null}
    </div>
  );
}
