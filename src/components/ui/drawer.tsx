"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Generic right-side drawer (`D-151`): a native `<dialog>` sheet — full-screen
 * on mobile, 28rem rail on `sm+` — with header, independently scrollable body,
 * and an optional sticky footer. Backdrop click and Escape both route through
 * `onRequestClose` so callers can guard unsaved changes; the dialog itself
 * provides focus trap, scroll lock handling, and focus return.
 */
export function Drawer({
  open,
  onRequestClose,
  eyebrow,
  title,
  children,
  footer,
}: {
  open: boolean;
  onRequestClose: () => void;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Portals need `document`: skip server rendering (same guard as the cart
  // drawer — useSyncExternalStore avoids prerender crashes and hydration
  // mismatches without forbidden setState-in-effect).
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      dialog.showModal();
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (!open && dialog.open) dialog.close();
  }, [open ]);

  if (!mounted) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={onRequestClose}
      onCancel={(event) => {
        // Route Escape through the same guard as backdrop/close clicks.
        event.preventDefault();
        onRequestClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onRequestClose();
      }}
      aria-label={title}
      className="m-0 ml-auto h-dvh max-h-none w-full border-0 bg-bg p-0 text-ink sm:max-w-md motion-safe:open:animate-drawer-in"
    >
      <div className="flex h-dvh flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0 flex-1">
            {eyebrow ? (
              <p className="text-[10px] tracking-[0.18em] text-muted uppercase">{eyebrow}</p>
            ) : null}
            <h2 className="mt-1 font-display text-h3 text-ink">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onRequestClose}
            aria-label="Close dialog"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{children}</div>

        {footer ? (
          <footer className="border-t border-border bg-bg px-5 py-4">{footer}</footer>
        ) : null}
      </div>
    </dialog>,
    document.body,
  );
}
