"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const jewellery = [
  { label: "Necklaces & Golpota", href: "/shop/necklaces" },
  { label: "Earrings & Earcuffs", href: "/shop/earrings" },
  { label: "Bridal Sets", href: "/shop/bridal-sets" },
  { label: "Bangles & Bracelets", href: "/shop/bangles-bracelets" },
  { label: "Rings", href: "/shop/rings" },
];

const outfits = [
  { label: "Mekhela Sador", href: "/shop/mekhela-sador" },
  { label: "Bridal Outfits", href: "/shop/bridal-outfits" },
];

const collections = [
  { label: "Festive jewellery", href: "/collections/festive" },
  { label: "New arrivals", href: "/collections/new-arrivals" },
  { label: "Mekhela Sador", href: "/shop/mekhela-sador" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "All collections", href: "/collections" },
];

const links = [
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Journal", href: "/blog" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Account", href: "/account" },
  { label: "Wishlist", href: "/account/wishlist" },
];

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls={open ? "mobile-menu-panel" : undefined}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover"
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>

      {open
        ? createPortal(
            <div
              id="mobile-menu-panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-0 z-50 flex flex-col bg-bg"
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <p className="font-display text-lg tracking-[0.18em] text-ink">ONUSRI</p>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close menu"
                  onClick={close}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover"
                >
                  <X className="size-6" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                <div className="space-y-7">
                  <MenuGroup title="Jewellery" links={jewellery} onNavigate={close} />
                  <MenuGroup title="Outfits" links={outfits} onNavigate={close} />
                  <MenuGroup title="Collections" links={collections} onNavigate={close} />

                  <div className="grid gap-1 border-t border-border pt-6 text-sm">
                    {links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        className="inline-flex min-h-11 items-center rounded-md text-ink hover:text-accent"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function MenuGroup({
  title,
  links,
  onNavigate,
}: {
  title: string;
  links: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="text-xs tracking-widest text-muted uppercase">{title}</p>
      <div className="mt-2 grid grid-cols-2 gap-1 text-sm">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="inline-flex min-h-11 items-center rounded-md text-ink hover:text-accent"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
