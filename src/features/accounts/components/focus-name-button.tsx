"use client";

import { buttonVariants } from "@/components/ui/button";

/**
 * Banner CTA for the Personal Information page (`D-149` refinement): focuses
 * the Full Name input instead of linking away, since the customer is already
 * where they need to be.
 */
export function FocusNameButton() {
  function focusName() {
    const field = document.getElementById("profile-full-name");
    if (!field) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    field.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    (field as HTMLInputElement).focus({ preventScroll: true });
  }

  return (
    <button type="button" onClick={focusName} className={buttonVariants({ variant: "primary", size: "sm" })}>
      Add your name
    </button>
  );
}
