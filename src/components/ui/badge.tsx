import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center rounded-pill px-2.5 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-brass-soft/40 text-ink",
        success: "bg-success/10 text-success",
        warning: "bg-warning/10 text-warning",
        danger: "bg-danger/10 text-danger",
        highlight: "bg-highlight text-on-accent",
        sale: "bg-accent/10 text-accent",
        new: "bg-brand/10 text-brand",
        made: "border border-brass-soft/70 bg-surface/90 text-ink backdrop-blur",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
