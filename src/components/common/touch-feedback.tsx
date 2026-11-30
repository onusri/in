"use client";

import { useEffect } from "react";

export function TouchFeedback() {
  useEffect(() => {
    const enableIosActiveState = () => undefined;
    document.addEventListener("touchstart", enableIosActiveState, { passive: true });
    return () => document.removeEventListener("touchstart", enableIosActiveState);
  }, []);

  return null;
}
