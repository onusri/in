"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import { fetchWishlistState } from "../wishlist-actions";

type CustomerContextValue = {
  signedIn: boolean;
  wishlistIds: Set<string>;
  setWishlisted: (productId: string, next: boolean) => void;
};

const CustomerContext = createContext<CustomerContextValue | null>(null);

const SIGNED_IN_HINT_KEY = "onusri.signedIn";

function readSignedInHint(): boolean {
  try {
    return window.sessionStorage.getItem(SIGNED_IN_HINT_KEY) === "1";
  } catch {
    return false;
  }
}

function writeSignedInHint(signedIn: boolean): void {
  try {
    window.sessionStorage.setItem(SIGNED_IN_HINT_KEY, signedIn ? "1" : "0");
  } catch {
    // Storage unavailable (private mode/quota): the fetch result still applies.
  }
}

const subscribe = () => () => {};

/**
 * Personalisation state for the cached public shell (D-164). Session presence
 * and wishlist ids are fetched once on mount instead of during SSR, so home,
 * catalogue and PDP stay ISR-cacheable. A sessionStorage hint (boolean only,
 * no PII) keeps the utility bar stable for returning signed-in visitors while
 * the fetch is in flight; the server result is always authoritative.
 */
export function CustomerProvider({ children }: { children: React.ReactNode }) {
  const signedInHint = useSyncExternalStore(subscribe, readSignedInHint, () => false);
  const [resolved, setResolved] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const state = await fetchWishlistState();
        if (cancelled) return;
        setSignedIn(state.signedIn);
        setWishlistIds(new Set(state.productIds));
        setResolved(true);
        writeSignedInHint(state.signedIn);
      } catch {
        // Keep the hint while personalisation is unreachable; commerce actions
        // still fail closed server-side.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const setWishlisted = useCallback((productId: string, next: boolean) => {
    setWishlistIds((current) => {
      const copy = new Set(current);
      if (next) copy.add(productId);
      else copy.delete(productId);
      return copy;
    });
  }, []);

  return (
    <CustomerContext.Provider
      value={{ signedIn: resolved ? signedIn : signedInHint, wishlistIds, setWishlisted }}
    >
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer(): CustomerContextValue {
  const context = useContext(CustomerContext);
  if (!context) throw new Error("useCustomer must be used inside CustomerProvider");
  return context;
}
