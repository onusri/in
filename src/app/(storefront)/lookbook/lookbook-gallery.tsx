"use client";

import Image from "next/image";
import { useState } from "react";

import { ProductLightbox } from "@/features/catalog/components/product-lightbox";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

export type LookbookFigure = {
  src: string;
  alt: string;
  caption: string;
  ratio: "portrait" | "wide";
  sizes: string;
};

const ratios = {
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/10]",
} as const;

/**
 * Editorial lookbook spreads (`D-130`): alternating wide and portrait figures
 * with serif pull-captions in a single Quiet Gallery flow. Clicking any figure
 * opens the shared full-screen lightbox; the cover lives in the server page
 * for fastest LCP and is not part of the viewer set.
 */
export function LookbookGallery({ figures }: { figures: LookbookFigure[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [opener, setOpener] = useState<HTMLElement | null>(null);

  function open(index: number, trigger: HTMLElement) {
    setOpener(trigger);
    setLightbox(index);
  }

  return (
    <>
      <div className="mt-12 space-y-12 sm:space-y-16">
        <div className="space-y-4">
          <p className="text-xs tracking-[0.22em] text-muted uppercase">Up close</p>
          <figure className="space-y-3">
          <button
            type="button"
            onClick={(event) => open(0, event.currentTarget)}
            aria-haspopup="dialog"
            aria-label={`Open image viewer: ${figures[0]?.alt ?? "lookbook image 1"}`}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-brass-soft/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <span className={`relative block ${ratios.wide}`}>
              <Image
                src={figures[0]?.src ?? ""}
                alt={figures[0]?.alt ?? ""}
                fill
                sizes="(min-width: 1280px) 1152px, 100vw"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
              />
            </span>
          </button>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-display text-h3 text-ink">{figures[0]?.caption}</span>
          </figcaption>
        </figure>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.22em] text-muted uppercase">Details</p>
            <p className="font-display text-h3 text-ink">
              The details that carry a piece — kundan, pearl drops, polki, and a single
              well-made bangle.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
          {figures.slice(1, 4).map((figure, offset) => {
            const index = offset + 1;
            return (
              <figure key={figure.src} className="space-y-3">
                <button
                  type="button"
                  onClick={(event) => open(index, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`Open image viewer: ${figure.alt}`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-brass-soft/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span className={`relative block ${ratios.portrait}`}>
                    <Image
                      src={figure.src}
                      alt={figure.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      placeholder="blur"
                      blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                  </span>
                </button>
                <figcaption className="text-sm text-muted">{figure.caption}</figcaption>
              </figure>
            );
          })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
          <figure className="space-y-3">
            <button
              type="button"
              onClick={(event) => open(4, event.currentTarget)}
              aria-haspopup="dialog"
              aria-label={`Open image viewer: ${figures[4]?.alt ?? "lookbook image 5"}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-brass-soft/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <span className={`relative block ${ratios.portrait}`}>
                <Image
                  src={figures[4]?.src ?? ""}
                  alt={figures[4]?.alt ?? ""}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                />
              </span>
            </button>
            <figcaption className="text-sm text-muted">{figures[4]?.caption}</figcaption>
          </figure>
          <div className="space-y-4">
            <p className="text-xs tracking-[0.22em] text-muted uppercase">Worn beyond the wedding</p>
            <p className="font-display text-h2 text-ink">
              Festive, evening, everyday — the same pieces, worn quieter.
            </p>
            <p className="text-sm text-muted">
              Henna fades; gold does not. The bridal edit is made for the wedding and kept for
              everything after it.
            </p>
            <figure className="space-y-3 pt-2">
              <button
                type="button"
                onClick={(event) => open(5, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`Open image viewer: ${figures[5]?.alt ?? "lookbook image 6"}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-brass-soft/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span className={`relative block ${ratios.wide}`}>
                  <Image
                    src={figures[5]?.src ?? ""}
                    alt={figures[5]?.alt ?? ""}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                  />
                </span>
              </button>
              <figcaption className="text-sm text-muted">{figures[5]?.caption}</figcaption>
            </figure>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-xs tracking-[0.22em] text-muted uppercase">Quiet pieces</p>
          <div className="grid gap-4 sm:grid-cols-2">
          {figures.slice(6, 8).map((figure, offset) => {
            const index = offset + 6;
            return (
              <figure key={figure.src} className="space-y-3">
                <button
                  type="button"
                  onClick={(event) => open(index, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`Open image viewer: ${figure.alt}`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-brass-soft/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span className={`relative block ${ratios.portrait}`}>
                    <Image
                      src={figure.src}
                      alt={figure.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                  </span>
                </button>
                <figcaption className="text-sm text-muted">{figure.caption}</figcaption>
              </figure>
            );
          })}
          </div>
        </div>
      </div>

      {lightbox !== null ? (
        <ProductLightbox
          images={figures.map((figure) => ({ url: figure.src, alt: figure.alt }))}
          title="The Onusri lookbook"
          index={lightbox}
          returnFocusTo={opener}
          onIndexChange={setLightbox}
          onClose={() => setLightbox(null)}
        />
      ) : null}
    </>
  );
}
