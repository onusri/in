"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import { toggleWishlist } from "../wishlist-actions";

export function WishlistButton({
  productId,
  initialWishlisted,
  fullWidth = true,
}: {
  productId: string;
  initialWishlisted: boolean;
  fullWidth?: boolean;
}) {
  const router = useRouter();
  const [wishlisted, setWishlisted] = useState(initialWishlisted);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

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

        setWishlisted(result.wishlisted);
        router.refresh();
      } catch {
        setError("Could not update your wishlist.");
      }
    });
  }

  return (
    <div className="space-y-1">
      <Button
        type="button"
        variant="secondary"
        fullWidth={fullWidth}
        isLoading={isPending}
        onClick={toggle}
      >
        <Heart className={wishlisted ? "size-4 fill-accent text-accent" : "size-4"} />
        {wishlisted ? "Saved to wishlist" : "Save to wishlist"}
      </Button>
      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
