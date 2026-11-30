"use client";

import { BadgeCheck, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

import { ChapterLabel } from "@/components/common/chapter-label";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { IMAGE_BLUR_PLACEHOLDER } from "@/lib/image-placeholder";
import { formatInr } from "@/lib/money";

import { fetchCart, removeCartItem, updateCartItem } from "../actions";
import type { CartData, CartLineData } from "../queries";

type CartDrawerStatus = "idle" | "loading" | "ready" | "error";

type CartDrawerContextValue = {
  open: boolean;
  cart: CartData | null;
  status: CartDrawerStatus;
  count: number;
  /** Live complimentary-shipping threshold in paise (DB override or code default). */
  freeShippingThresholdPaise: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  refreshCart: (options?: { silent?: boolean }) => Promise<void>;
  updateLine: (itemId: string, quantity: number) => Promise<{ ok: boolean; error?: string }>;
  removeLine: (itemId: string) => Promise<{ ok: boolean; error?: string }>;
  noteItemCount: (itemCount: number) => void;
};

type CartOptimisticAction =
  | { type: "setQty"; itemId: string; quantity: number }
  | { type: "remove"; itemId: string };

function applyCartAction(current: CartData | null, action: CartOptimisticAction): CartData | null {
  if (!current) return current;
  const lines =
    action.type === "remove"
      ? current.lines.filter((line) => line.id !== action.itemId)
      : current.lines.map((line) =>
          line.id === action.itemId
            ? { ...line, quantity: action.quantity, lineTotalPaise: line.unitPricePaise * action.quantity }
            : line,
        );
  return {
    ...current,
    lines,
    itemCount: lines.reduce((total, line) => total + line.quantity, 0),
    subtotalPaise: lines.reduce((total, line) => total + line.lineTotalPaise, 0),
  };
}

const CartDrawerContext = createContext<CartDrawerContextValue | null>(null);

/**
 * Drawer state lives in one provider (state is lifted so the header trigger,
 * the dialog shell, the rows, and every add-to-bag flow share it). The last
 * fetched bag is cached, so reopening is instant with a silent background
 * refresh. Steppers apply `useOptimistic` updates first and converge on the
 * server truth afterwards — taps feel instant with zero full-page refreshes.
 * The header count is driven from here too, so cart ops never re-render the
 * whole page via `router.refresh()`. The bag loads once on mount (D-164) so
 * the public shell stays ISR-cacheable; guests resolve without a DB query.
 */
export function CartDrawerProvider({
  children,
  freeShippingThresholdPaise,
}: {
  children: React.ReactNode;
  freeShippingThresholdPaise: number;
}) {
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState<CartData | null>(null);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState<CartDrawerStatus>("idle");
  const [optimisticCart, dispatchOptimistic] = useOptimistic(cart, applyCartAction);
  const hasCartRef = useRef(false);

  const refreshCart = useCallback(async (options?: { silent?: boolean }) => {
    const silent = options?.silent ?? false;
    if (!silent && !hasCartRef.current) setStatus("loading");
    try {
      const data = await fetchCart();
      hasCartRef.current = true;
      setCart(data);
      setCount(data.itemCount);
      setStatus("ready");
    } catch {
      if (!silent) setStatus("error");
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const data = await fetchCart();
        if (cancelled) return;
        hasCartRef.current = true;
        setCart(data);
        setCount(data.itemCount);
        setStatus("ready");
      } catch {
        // Count stays 0; opening the drawer retries with visible loading/error.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const openDrawer = useCallback(() => {
    setOpen(true);
    void refreshCart({ silent: hasCartRef.current });
  }, [refreshCart]);

  const closeDrawer = useCallback(() => {
    setOpen(false);
  }, []);

  const noteItemCount = useCallback((itemCount: number) => {
    setCount(itemCount);
  }, []);

  const updateLine = useCallback(
    async (itemId: string, quantity: number) => {
      startTransition(() => {
        dispatchOptimistic({ type: "setQty", itemId, quantity });
      });
      try {
        const result = await updateCartItem({ itemId, quantity });
        if (!result.ok) {
          await refreshCart({ silent: true });
          return { ok: false as const, error: "Could not update the quantity." };
        }
        await refreshCart({ silent: true });
        return { ok: true as const };
      } catch {
        await refreshCart({ silent: true });
        return { ok: false as const, error: "Could not update the quantity." };
      }
    },
    [dispatchOptimistic, refreshCart],
  );

  const removeLine = useCallback(
    async (itemId: string) => {
      startTransition(() => {
        dispatchOptimistic({ type: "remove", itemId });
      });
      try {
        const result = await removeCartItem({ itemId });
        if (!result.ok) {
          await refreshCart({ silent: true });
          return { ok: false as const, error: "Could not remove this item." };
        }
        await refreshCart({ silent: true });
        return { ok: true as const };
      } catch {
        await refreshCart({ silent: true });
        return { ok: false as const, error: "Could not remove this item." };
      }
    },
    [dispatchOptimistic, refreshCart],
  );

  return (
    <CartDrawerContext.Provider
      value={{
        open,
        cart: optimisticCart,
        status,
        count,
        freeShippingThresholdPaise,
        openDrawer,
        closeDrawer,
        refreshCart,
        updateLine,
        removeLine,
        noteItemCount,
      }}
    >
      {children}
    </CartDrawerContext.Provider>
  );
}

export function useCartDrawer() {
  const context = useContext(CartDrawerContext);
  if (!context) throw new Error("useCartDrawer must be used inside CartDrawerProvider");
  return context;
}

/**
 * Header bag trigger: same 44px icon cell and count badge as the old link,
 * opening the drawer instead of navigating away.
 */
export function CartDrawerTrigger() {
  const { count, openDrawer } = useCartDrawer();

  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-label={`Bag (${count} items)`}
      aria-haspopup="dialog"
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <ShoppingBag className="size-6" aria-hidden="true" />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-on-accent tabular-nums"
        >
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </button>
  );
}

/** Compact drawer line row: same actions as the bag page, sized for the sheet. */
function CartDrawerLine({ line }: { line: CartLineData }) {
  const { updateLine, removeLine } = useCartDrawer();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const maxQuantity = Math.max(Math.min(line.availableQuantity, 10), 1);
  const soldOut = line.availableQuantity <= 0;
  const lowStock = !soldOut && line.availableQuantity <= 3;
  const compareAtTotal =
    line.compareAtPricePaise && line.compareAtPricePaise > line.unitPricePaise
      ? line.compareAtPricePaise * line.quantity
      : null;

  async function mutate(
    work: () => Promise<{ ok: boolean; error?: string }>,
    fallback: string,
  ) {
    if (isPending) return;
    setError(null);
    setIsPending(true);
    try {
      const result = await work();
      if (!result.ok) setError(result.error ?? fallback);
    } catch {
      setError(fallback);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="flex gap-3 border-b border-border py-4">
      <Link
        href={`/product/${line.productSlug}`}
        aria-label={line.title}
        className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-md bg-brass-soft/20"
      >
        <Image
          src={line.imageUrl}
          alt=""
          fill
          sizes="80px"
          loading="lazy"
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_PLACEHOLDER}
          className="object-cover"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/product/${line.productSlug}`}
              className="block truncate text-sm font-medium text-ink hover:text-accent"
            >
              {line.title}
            </Link>
            <p className="mt-0.5 truncate text-xs text-muted">{line.variantLabel}</p>
          </div>
          <p className="shrink-0 text-right tabular-nums">
            <span className="block text-sm font-medium text-ink">
              {formatInr(line.lineTotalPaise)}
            </span>
            {compareAtTotal ? (
              <span className="block text-xs text-muted line-through">{formatInr(compareAtTotal)}</span>
            ) : null}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center rounded-md border border-border">
            <button
              type="button"
              aria-label={`Decrease quantity of ${line.title}`}
              onClick={() => void mutate(() => updateLine(line.id, line.quantity - 1), "Could not update the quantity.")}
              disabled={isPending || soldOut || line.quantity <= 1}
              className="inline-flex h-11 w-11 items-center justify-center text-ink disabled:opacity-40"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center text-sm tabular-nums" aria-live="polite">
              {line.quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity of ${line.title}`}
              onClick={() => void mutate(() => updateLine(line.id, line.quantity + 1), "Could not update the quantity.")}
              disabled={isPending || soldOut || line.quantity >= maxQuantity}
              className="inline-flex h-11 w-11 items-center justify-center text-ink disabled:opacity-40"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => void mutate(() => removeLine(line.id), "Could not remove this item.")}
            disabled={isPending}
            aria-label={`Remove ${line.title} from bag`}
            className="inline-flex size-11 items-center justify-center rounded-md text-muted hover:text-danger disabled:opacity-50"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>

        {soldOut ? (
          <p className="mt-1 text-xs font-medium text-danger">Sold out — only the saved quantity can stay</p>
        ) : lowStock ? (
          <p className="mt-1 text-xs text-muted">Only {line.availableQuantity} left</p>
        ) : null}
        {error ? <p className="mt-1 text-xs text-danger">{error}</p> : null}
      </div>
    </div>
  );
}

/** Complimentary-shipping progress driven by the live commerce setting (`D-153`). */
function FreeShippingMeter({
  subtotalPaise,
  thresholdPaise,
}: {
  subtotalPaise: number;
  thresholdPaise: number;
}) {
  if (!thresholdPaise || thresholdPaise <= 0) return null;

  const remaining = thresholdPaise - subtotalPaise;
  if (remaining <= 0) {
    return (
      <p className="flex items-center gap-1.5 text-sm font-medium text-success">
        <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
        Complimentary shipping unlocked
      </p>
    );
  }

  const progress = Math.min(100, Math.round((subtotalPaise / thresholdPaise) * 100));

  return (
    <div>
      <p className="text-sm text-muted" aria-live="polite">
        Add <span className="font-medium text-ink tabular-nums">{formatInr(remaining)}</span>{" "}
        more for complimentary shipping
      </p>
      <div
        className="mt-2 h-1 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progress to complimentary shipping"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] motion-safe:duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

/**
 * Bag quick view (`D-137`/`D-139`/`D-153`): a native `<dialog>` sheet — full-screen
 * on mobile, a ~480px rail on `sm+` — with the full line list, optimistic steppers,
 * remove, live subtotal, complimentary-shipping progress, and View bag / Checkout
 * actions. Opens from the header trigger; the last fetched bag is cached so
 * reopening is instant.
 */
export function CartDrawer() {
  const { open, cart, status, closeDrawer, refreshCart, freeShippingThresholdPaise } = useCartDrawer();
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Portals need `document`: skip server rendering entirely (also keeps the
  // dialog out of the initial HTML until it can be interactive). External store
  // with a false server snapshot avoids both the prerender crash and hydration
  // mismatches.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const pathname = usePathname();
  const initialPathname = useRef(pathname);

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

  useEffect(() => {
    if (pathname !== initialPathname.current) {
      initialPathname.current = pathname;
      closeDrawer();
    }
  }, [pathname, closeDrawer]);

  const itemCount = cart?.itemCount ?? 0;

  // Portals need `document`: skip server rendering entirely (also keeps the
  // dialog out of the initial HTML until it can be interactive).
  if (!mounted) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={closeDrawer}
      onClick={(event) => {
        if (event.target === dialogRef.current) closeDrawer();
      }}
      aria-label={`Your bag, ${itemCount} ${itemCount === 1 ? "piece" : "pieces"}`}
      className="m-0 ml-auto h-dvh max-h-none w-full border-0 bg-bg p-0 text-ink motion-safe:open:animate-drawer-in sm:max-w-[480px]"
    >
      <div className="flex h-dvh flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0 flex-1">
            <ChapterLabel label="Your bag" />
            <p aria-live="polite" className="mt-1 text-sm text-muted tabular-nums">
              {itemCount} {itemCount === 1 ? "piece" : "pieces"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-ink hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5" aria-busy={status === "loading"}>
          {status === "loading" || (status === "idle" && open) ? (
            <div className="space-y-2 py-2" aria-hidden="true">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex gap-3 border-b border-border py-4">
                  <Skeleton className="aspect-[4/5] w-16 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-3 w-1/3" />
                    <Skeleton className="h-9 w-28" />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {status === "error" ? (
            <div className="space-y-3 py-8 text-center">
              <p className="text-sm text-danger">Could not load your bag.</p>
              <Button type="button" variant="secondary" size="sm" onClick={() => void refreshCart()}>
                Try again
              </Button>
            </div>
          ) : null}

          {status === "ready" && (!cart || cart.lines.length === 0) ? (
            <div className="space-y-3 py-10 text-center">
              <ShoppingBag className="mx-auto size-8 text-muted" aria-hidden="true" strokeWidth={1.5} />
              <p className="font-display text-h3 text-ink">Your bag is waiting</p>
              <p className="mx-auto max-w-xs text-sm text-muted">
                Saved pieces live here for 30 days. When something catches your eye,
                it will be waiting right here.
              </p>
              <div>
                <Link
                  href="/collections"
                  onClick={closeDrawer}
                  className={buttonVariants({ variant: "primary", fullWidth: true })}
                >
                  Explore collections
                </Link>
              </div>
            </div>
          ) : null}

          {status === "ready" && cart && cart.lines.length > 0 ? (
            <div>
              {cart.lines.map((line) => (
                <CartDrawerLine key={line.id} line={line} />
              ))}
            </div>
          ) : null}
        </div>

        {status === "ready" && cart && cart.lines.length > 0 ? (
          <footer className="border-t border-border bg-bg px-5 py-4">
            <FreeShippingMeter
              subtotalPaise={cart.subtotalPaise}
              thresholdPaise={freeShippingThresholdPaise}
            />
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <p className="text-sm text-muted">
                Subtotal <span className="text-xs">(incl. GST)</span>
              </p>
              <p className="text-price text-ink tabular-nums">{formatInr(cart.subtotalPaise)}</p>
            </div>
            <div className="mt-3 space-y-2">
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className={buttonVariants({ variant: "brand", fullWidth: true, size: "lg" })}
              >
                Proceed to checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className={buttonVariants({ variant: "secondary", fullWidth: true })}
              >
                View bag
              </Link>
            </div>
          </footer>
        ) : null}
      </div>
    </dialog>,
    document.body,
  );
}
