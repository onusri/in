"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type LightboxImage = { url: string; alt: string };

const SWIPE_THRESHOLD_PX = 48;
const TAP_MAX_DISTANCE_PX = 12;

/**
 * Full-screen product image viewer (`D-127`, magnifier revision `D-128`). One
 * shared native `<dialog>` portalled to `document.body` (same pattern as quick
 * view): previous/next paging, Escape to close, focus return, and a smart
 * magnifier — hover zooms (≈1.8x) with the zoom centre following the cursor,
 * so panning happens by moving the mouse. No scrollbars ever (the stage is
 * always `overflow-hidden`; panning is transform-origin only, never scroll).
 * No click-to-zoom. On touch: one-finger drag pans while zoomed, swipe
 * navigates while unzoomed, and a tap toggles the magnifier.
 */
export function ProductLightbox({
  images,
  title,
  index,
  returnFocusTo,
  onIndexChange,
  onClose,
}: {
  images: LightboxImage[];
  title: string;
  index: number;
  returnFocusTo: HTMLElement | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [magnified, setMagnified] = useState(false);
  const total = images.length;
  const image = images[index] ?? images[0];

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return;
      setMagnified(false);
      onIndexChange((next + total) % total);
    },
    [onIndexChange, total],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (returnFocusTo?.isConnected) returnFocusTo.focus();
    };
  }, [returnFocusTo]);

  function requestClose() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
      return;
    }
    onClose();
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  }

  /** Point the magnifier at a client position inside the stage (no re-render). */
  function pointMagnifier(clientX: number, clientY: number) {
    const img = imgRef.current;
    const stage = img?.parentElement;
    if (!img || !stage) return;
    const rect = stage.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    img.style.transformOrigin = `${x.toFixed(2)}% ${y.toFixed(2)}%`;
  }

  if (!image) return null;

  const chromeButton =
    "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-on-brand/25 bg-brand/60 text-on-brand backdrop-blur transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-soft";

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
      aria-label={`Image viewer: ${title}`}
      className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-0 text-on-brand backdrop:bg-brand/95 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-dvh flex-col">
        <header className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6">
          <p aria-live="polite" className="text-xs tracking-widest uppercase tabular-nums">
            {index + 1} / {total}
          </p>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close image viewer"
            className={chromeButton}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div
          className="relative min-h-0 flex-1 cursor-zoom-in overflow-hidden"
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            pointMagnifier(event.clientX, event.clientY);
            setMagnified(true);
          }}
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse" || !magnified) return;
            pointMagnifier(event.clientX, event.clientY);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "mouse") return;
            setMagnified(false);
          }}
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchMove={(event) => {
            if (!magnified) return;
            const touch = event.touches[0];
            if (touch) pointMagnifier(touch.clientX, touch.clientY);
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;
            const end = event.changedTouches[0];
            const dx = (end?.clientX ?? start.x) - start.x;
            const dy = (end?.clientY ?? start.y) - start.y;
            if (Math.hypot(dx, dy) < TAP_MAX_DISTANCE_PX) {
              if (end && !magnified) pointMagnifier(end.clientX, end.clientY);
              setMagnified((current) => !current);
              return;
            }
            if (magnified) return;
            if (dx > SWIPE_THRESHOLD_PX) goTo(index - 1);
            else if (dx < -SWIPE_THRESHOLD_PX) goTo(index + 1);
          }}
        >
          <Image
            ref={imgRef}
            key={image.url}
            src={image.url}
            alt={image.alt}
            fill
            sizes="100vw"
            className={
              magnified
                ? "scale-[1.8] object-contain motion-safe:transition-transform motion-safe:duration-200"
                : "object-contain motion-safe:transition-transform motion-safe:duration-200"
            }
          />
        </div>

        <footer className="flex items-center justify-between gap-4 px-4 pb-6 sm:px-6">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goTo(index - 1);
            }}
            aria-label="Previous image"
            className={chromeButton}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <p className="min-w-0 truncate text-center text-sm text-on-brand/80">{image.alt}</p>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goTo(index + 1);
            }}
            aria-label="Next image"
            className={chromeButton}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </footer>
      </div>
    </dialog>,
    document.body,
  );
}
