"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";

export function RotatingPhrase({
  phrases,
  intervalMs = 3000,
  className,
}: {
  phrases: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (phrases.length < 2) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % phrases.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [phrases.length, intervalMs]);

  return (
    <span className={cn("relative inline-grid align-baseline", className)} aria-hidden="true">
      {phrases.map((phrase, index) => (
        <span
          key={phrase}
          className={cn(
            "col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-200",
            index === active ? "opacity-100" : "opacity-0",
          )}
        >
          {phrase}
        </span>
      ))}
    </span>
  );
}
