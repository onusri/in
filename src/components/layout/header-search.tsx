"use client";

import { ArrowLeft, Search, X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type HeaderSearchContextValue = {
  open: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

const HeaderSearchContext = createContext<HeaderSearchContextValue | null>(null);

function useHeaderSearch() {
  const context = useContext(HeaderSearchContext);
  if (!context) {
    throw new Error("Header search components must be used inside HeaderSearchProvider");
  }
  return context;
}

export function HeaderSearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const openSearch = () => {
    setInitialQuery(new URLSearchParams(window.location.search).get("q") ?? "");
    setOpen(true);
  };

  const closeSearch = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (wasOpenRef.current && !open) triggerRef.current?.focus();
    wasOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <HeaderSearchContext.Provider value={{ open, openSearch, closeSearch, triggerRef }}>
      <div ref={containerRef} className="relative">
        <div
          className={open ? "invisible" : undefined}
          inert={open ? true : undefined}
          aria-hidden={open ? true : undefined}
        >
          {children}
        </div>

        {open ? (
          <div className="absolute inset-0 z-20 flex items-center bg-bg">
            <HeaderSearchForm initialQuery={initialQuery} onClose={closeSearch} />
          </div>
        ) : null}
      </div>
    </HeaderSearchContext.Provider>
  );
}

function HeaderSearchForm({
  initialQuery,
  onClose,
}: {
  initialQuery: string;
  onClose: () => void;
}) {
  const [value, setValue] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  function clear() {
    setValue("");
    inputRef.current?.focus();
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl items-center gap-2 px-4 sm:px-6 lg:px-8">
      <form
        id="header-search-form"
        action="/search"
        method="get"
        role="search"
        className="flex h-11 min-w-0 flex-1 items-center overflow-hidden rounded-md bg-surface ring-1 ring-border ring-inset focus-within:ring-2 focus-within:ring-focus"
      >
        <Button
          type="submit"
          variant="ghost"
          aria-label="Search"
          title="Search"
          className="h-full w-11 shrink-0 rounded-none px-0 text-muted hover:text-ink"
        >
          <Search className="size-4" aria-hidden="true" />
        </Button>

        <Input
          ref={inputRef}
          name="q"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search Kesaxun, Golpota, Mekhela Sador..."
          aria-label="Search products"
          autoComplete="off"
          enterKeyHint="search"
          autoFocus
          className="h-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-1 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
        />

        {value ? (
          <Button
            type="button"
            variant="ghost"
            aria-label="Clear search"
            title="Clear search"
            onClick={clear}
            className="h-full w-11 shrink-0 rounded-none px-0 text-muted hover:text-ink"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        ) : null}
      </form>

      <Button
        type="button"
        variant="ghost"
        aria-label="Close search"
        title="Close search"
        onClick={onClose}
        className="h-11 w-11 shrink-0 px-0 text-ink hover:bg-surface-hover"
      >
        <ArrowLeft className="size-5" aria-hidden="true" />
      </Button>
    </div>
  );
}

export function HeaderSearchTrigger() {
  const { open, openSearch, triggerRef } = useHeaderSearch();

  return (
    <button
      ref={triggerRef}
      type="button"
      aria-label="Search"
      aria-expanded={open}
      aria-controls="header-search-form"
      onClick={openSearch}
      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-hover"
    >
      <Search className="size-6" aria-hidden="true" />
    </button>
  );
}
