type CatalogTitleBarProps = {
  title: string;
  count: string;
  headingAs?: "h1" | "h2";
};

/**
 * Compact single-line editorial title strip for every product listing
 * (`D-125`, quiet revision `D-126`). It sits directly below the breadcrumb and
 * above the filter sidebar / product grid: the listing title on the left in
 * the brand serif (sentence case, per the design language — never all-caps),
 * and the live piece count on the right in smaller muted type.
 *
 * Quiet Gallery grammar, tokens only: transparent on the bone page, `ink`
 * title, `muted` count, one `brass-soft` hairline. `min-h-16` (64px, spacing
 * scale) with `rounded-none` and no shadow, so the products — not the chrome —
 * carry the page. The title truncates so the bar stays single-line on mobile.
 */
export function CatalogTitleBar({ title, count, headingAs = "h1" }: CatalogTitleBarProps) {
  const Heading = headingAs;

  return (
    <div className="mt-4 flex min-h-16 items-center justify-between gap-4 border-b border-brass-soft pb-4">
      <Heading className="min-w-0 truncate font-display text-h3 text-ink">{title}</Heading>
      <p
        aria-live="polite"
        className="shrink-0 text-xs tracking-widest text-muted uppercase tabular-nums"
      >
        {count}
      </p>
    </div>
  );
}
