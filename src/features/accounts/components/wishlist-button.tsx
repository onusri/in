"use client";

import { Heart, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

import { toggleWishlist } from "../wishlist-actions";

export function WishlistButton({
  productId,
  initialWishlisted = false,
  wishlisted: controlledWishlisted,
  onWishlistChange,
  fullWidth = true,
  iconOnly = false,
  className,
  announce = true,
}: {
  productId: string;
  initialWishlisted?: boolean;
  wishlisted?: boolean;
  onWishlistChange?: (wishlisted: boolean) => void;
  fullWidth?: boolean;
  iconOnly?: boolean;
  className?: string;
  /** Announce saves/removals via toast. Disable inside dialogs, where a toast would hide behind the modal. */
  announce?: boolean;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [localWishlisted, setLocalWishlisted] = useState(initialWishlisted);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const wishlisted = controlledWishlisted ?? localWishlisted;

  function toggle() {
    setError(null);

    startTransition(async () => {
      try {
        const result = await toggleWishlist({ productId });

        if (!result.ok) {
          if (result.error === "UNAUTHENTICATED") {
            router.push("/login");
            return;
          }
          setError("Could not update your wishlist.");
          return;
        }

        if (onWishlistChange) {
          onWishlistChange(result.wishlisted);
        } else {
          setLocalWishlisted(result.wishlisted);
        }
        if (announce) {
          if (result.wishlisted) {
            toast({
              title: "Saved to wishlist",
              description: "Find it anytime under My account.",
              action: { label: "View wishlist", onClick: () => router.push("/account/wishlist") },
            });
          } else {
            toast({ title: "Removed from wishlist" });
          }
        }
        router.refresh();
      } catch {
        setError("Could not update your wishlist.");
      }
    });
  }

  if (iconOnly) {
    const label = wishlisted ? "Remove from wishlist" : "Save to wishlist";

    return (
      <>
        <button
          type="button"
          aria-label={label}
          aria-pressed={wishlisted}
          aria-busy={isPending || undefined}
          title={label}
          disabled={isPending}
          onClick={toggle}
          className="group inline-flex size-11 items-center justify-center rounded-full text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-60"
        >
          <span className="flex size-9 items-center justify-center rounded-full border border-border/80 bg-surface/95 shadow-sm backdrop-blur transition-[background-color,transform] duration-150 group-hover:bg-surface-hover group-active:scale-95">
            {isPending ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Heart
                className={wishlisted ? "size-4 fill-accent text-accent" : "size-4"}
                aria-hidden="true"
              />
            )}
          </span>
        </button>
        {error ? (
          <p className="sr-only" role="alert">
            {error}
          </p>
        ) : null}
      </>
    );
  }

  return (
    <div className="space-y-1">
      <Button
        type="button"
        variant="secondary"
        fullWidth={fullWidth}
        isLoading={isPending}
        onClick={toggle}
        className={className}
      >
        <Heart className={wishlisted ? "size-4 fill-accent text-accent" : "size-4"} />
        {wishlisted ? "Saved to wishlist" : "Save to wishlist"}
      </Button>
      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
