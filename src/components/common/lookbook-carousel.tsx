"use client";

import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/cn";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";

export type LookbookImage = {
  src: string;
  alt: string;
  caption: string;
};

const controlClassName =
  "inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const lightboxControlClassName =
  "inline-flex size-11 items-center justify-center rounded-full border border-on-brand/20 bg-on-brand/10 text-on-brand backdrop-blur transition-colors hover:bg-on-brand/20 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-soft";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function visibleCountForViewport() {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 640px)").matches) return 2;
  return 1;
}

export function LookbookCarousel({ images }: { images: LookbookImage[] }) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [page, setPage] = useState(0);
  const [lightbox, setLightbox] = useState<{ index: number; trigger: HTMLElement } | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pageCount = Math.max(1, Math.ceil(images.length / visibleCount));

  useEffect(() => {
    function update() {
      const nextVisible = visibleCountForViewport();
      setVisibleCount(nextVisible);
      setPage(0);
      trackRef.current?.scrollTo({ left: 0 });
    }

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [images.length]);

  function scrollToPage(nextPage: number) {
    const clamped = Math.max(0, Math.min(nextPage, pageCount - 1));
    const track = trackRef.current;
    const target = track?.children[clamped * visibleCount] as HTMLElement | undefined;

    if (!track || !target) return;

    track.scrollTo({
      left: target.offsetLeft,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    setPage(clamped);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;

    const children = Array.from(track.children) as HTMLElement[];
    let nearest = 0;
    let best = Number.POSITIVE_INFINITY;

    children.forEach((child, index) => {
      const distance = Math.abs(child.offsetLeft - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });

    setPage(Math.min(Math.floor(nearest / visibleCount), pageCount - 1));
  }

  function changeLightboxIndex(index: number) {
    setLightbox((current) => (current ? { ...current, index } : current));
  }

  return (
    <>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label="Onusri lookbook"
        className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <figure
            key={image.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${images.length}`}
            className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-1.5rem)/3)]"
          >
            <button
              type="button"
              onClick={(event) => setLightbox({ index, trigger: event.currentTarget })}
              aria-label={`Open “${image.caption}” in full screen`}
              className="group block w-full overflow-hidden rounded-lg bg-brass-soft/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 48vw, 86vw"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_PLACEHOLDER}
                  className="object-cover object-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                />
              </div>
            </button>
            <figcaption className="mt-3 text-[10px] tracking-[0.16em] text-muted uppercase">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToPage(page - 1)}
            disabled={page === 0}
            aria-label="Previous lookbook images"
            className={controlClassName}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToPage(page + 1)}
            disabled={page === pageCount - 1}
            aria-label="Next lookbook images"
            className={controlClassName}
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="h-px flex-1 bg-border" aria-hidden="true">
            <div
              className="h-px bg-brand motion-safe:transition-[width] motion-safe:duration-300"
              style={{ width: `${((page + 1) / pageCount) * 100}%` }}
            />
          </div>
          <p
            aria-live="polite"
            className="shrink-0 text-[10px] tracking-[0.18em] text-muted uppercase tabular-nums"
          >
            {pad(page + 1)} / {pad(pageCount)}
          </p>
        </div>
      </div>

      {lightbox ? (
        <LookbookLightbox
          images={images}
          index={lightbox.index}
          returnFocusTo={lightbox.trigger}
          onIndexChange={changeLightboxIndex}
          onClose={() => setLightbox(null)}
        />
      ) : null}
    </>
  );
}

function LookbookLightbox({
  images,
  index,
  returnFocusTo,
  onIndexChange,
  onClose,
}: {
  images: LookbookImage[];
  index: number;
  returnFocusTo: HTMLElement | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const captionId = useId();
  const image = images[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (!dialog.open && returnFocusTo?.isConnected) returnFocusTo.focus();
    };
  }, [returnFocusTo]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange(Math.max(0, index - 1));
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange(Math.min(images.length - 1, index + 1));
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [images.length, index, onIndexChange]);

  if (!image) return null;

  function requestClose() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
      return;
    }
    onClose();
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={captionId}
      className="lookbook-lightbox m-0 h-dvh max-h-none w-full max-w-none border-0 bg-brand p-0 text-on-brand"
    >
      <div className="flex h-dvh flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p id={captionId} className="text-[10px] tracking-[0.2em] text-brass-soft uppercase">
            {image.caption}
          </p>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close lookbook"
            className={cn(lightboxControlClassName, "border-0 bg-transparent")}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-6">
          <button
            type="button"
            onClick={() => onIndexChange(index - 1)}
            disabled={index === 0}
            aria-label="Previous lookbook image"
            className={cn(lightboxControlClassName, "absolute top-1/2 left-3 z-10 -translate-y-1/2")}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <div className="relative h-full w-full max-w-5xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_PLACEHOLDER}
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={() => onIndexChange(index + 1)}
            disabled={index === images.length - 1}
            aria-label="Next lookbook image"
            className={cn(lightboxControlClassName, "absolute top-1/2 right-3 z-10 -translate-y-1/2")}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p className="pb-4 text-center text-xs text-on-brand/70 tabular-nums" aria-live="polite">
          {pad(index + 1)} / {pad(images.length)}
        </p>
      </div>
    </dialog>,
    document.body,
  );
}
