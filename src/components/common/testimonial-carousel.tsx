"use client";

import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

export type Testimonial = {
  src: string;
  alt: string;
  quote: string;
  name: string;
  detail: string;
  rating: number;
};

/**
 * Customer testimonial slideshow (`D-134`): native snap track showing three
 * cards at `lg`, two at `sm`, one with a next-card preview on mobile — the same
 * interaction idiom as the home lookbook carousel (arrow paging, thin progress
 * bar, `01 / 03` counter, no autoplay, reduced-motion respected). Cards carry a
 * photo avatar, star rating, quote, and name so the proof reads as people.
 */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    function update() {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      setPage(max > 0 ? Math.round(el.scrollLeft / el.clientWidth) : 0);
      setPageCount(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
    }

    const track = trackRef.current;
    if (!track) return;

    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function go(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  }

  const controlClassName =
    "inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

  return (
    <div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 motion-safe:scroll-smooth"
      >
        {items.map((item) => (
          <figure
            key={item.name}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-lg border border-border bg-surface p-6 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]"
          >
            <div className="flex items-center gap-1" aria-label={`Rated ${item.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, star) => (
                <Star
                  key={star}
                  aria-hidden="true"
                  className={cn(
                    "size-4",
                    star < item.rating ? "fill-brass text-brass" : "text-border",
                  )}
                />
              ))}
            </div>
            <Quote aria-hidden="true" className="mt-4 size-5 text-brass-soft" />
            <blockquote className="mt-2 flex-1 text-base leading-relaxed text-ink">
              {item.quote}
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-brass-soft/20">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="96px"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink">{item.name}</span>
                <span className="mt-0.5 block text-xs text-muted">{item.detail}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={page === 0}
          aria-label="Previous testimonials"
          className={controlClassName}
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={page >= pageCount - 1}
          aria-label="Next testimonials"
          className={controlClassName}
        >
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
        <div
          aria-hidden="true"
          className="h-0.5 flex-1 overflow-hidden rounded-full bg-border"
        >
          <div
            className="h-full rounded-full bg-brand transition-[width] motion-safe:duration-200"
            style={{ width: `${((page + 1) / pageCount) * 100}%` }}
          />
        </div>
        <p aria-live="polite" className="text-xs text-muted tabular-nums">
          {String(page + 1).padStart(2, "0")} / {String(pageCount).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
