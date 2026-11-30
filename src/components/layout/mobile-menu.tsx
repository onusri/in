"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/cn";
import type { NavLink } from "@/features/catalog/lib/nav";

const exploreLinks = [
  { label: "Custom Design", href: "/custom-design" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Journal", href: "/blog" },
  { label: "Our Story", href: "/about" },
];

const supportLinks = [
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

const accountLinks = [
  { label: "Account", href: "/account" },
  { label: "Wishlist", href: "/account/wishlist" },
];

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const linkClasses =
  "inline-flex min-h-11 items-center rounded-md px-2 text-sm leading-snug break-words transition-colors hover:bg-surface-hover active:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export function MobileMenu({
  categories,
  collections,
}: {
  categories: NavLink[];
  collections: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const collectionLinks = [...collections, { label: "All collections", href: "/collections" }];
  const jewelleryLinks = [{ label: "Shop all jewellery", href: "/shop" }, ...categories];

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
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-hover active:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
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
              className="fixed inset-0 z-50 flex flex-col bg-bg motion-safe:animate-drawer-in"
            >
              <div className="border-b border-border pt-[env(safe-area-inset-top)]">
                <div className="flex h-16 items-center justify-between px-5">
                  <p className="font-display text-xl tracking-[0.18em] text-ink">ONUSRI</p>
                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close menu"
                    onClick={close}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-hover active:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    <X className="size-6" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
                <nav aria-label="Mobile" className="space-y-7 px-5 py-6">
                  {jewelleryLinks.length > 0 ? (
                    <MenuGroup title="Jewellery" links={jewelleryLinks} onNavigate={close} />
                  ) : null}
                  <MenuGroup title="Collections" links={collectionLinks} onNavigate={close} />

                  <div className="space-y-6 border-t border-border pt-6">
                    <MenuGroup
                      title="Explore"
                      links={exploreLinks}
                      layout="single"
                      onNavigate={close}
                    />
                    <MenuGroup
                      title="Support"
                      links={supportLinks}
                      layout="single"
                      onNavigate={close}
                    />
                    <MenuGroup
                      title="Account"
                      links={accountLinks}
                      layout="single"
                      onNavigate={close}
                    />
                  </div>
                </nav>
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
  layout = "double",
  onNavigate,
}: {
  title: string;
  links: { label: string; href: string }[];
  layout?: "double" | "single";
  onNavigate: () => void;
}) {
  return (
    <section aria-label={title}>
      <p className="text-xs font-medium tracking-widest text-muted uppercase">{title}</p>
      <div
        className={cn(
          "mt-1",
          layout === "double" ? "grid grid-cols-2 gap-x-4" : "grid gap-0.5",
        )}
      >
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(linkClasses, "-mx-2")}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
