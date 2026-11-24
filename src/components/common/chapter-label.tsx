import { cn } from "@/lib/cn";

export function ChapterLabel({
  index,
  label,
  tone = "light",
}: {
  index?: string;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex w-full items-center gap-2">
      {index ? (
        <span
          className={cn(
            "shrink-0 text-[10px] tracking-[0.18em] uppercase tabular-nums",
            tone === "dark" ? "text-brass-soft" : "text-muted",
          )}
        >
          {index}
        </span>
      ) : null}
      <p
        className={cn(
          "shrink-0 text-xs tracking-[0.22em] uppercase",
          tone === "dark" ? "text-brass-soft" : "text-muted",
        )}
      >
        {label}
      </p>
      <span
        aria-hidden="true"
        className={cn(
          "h-px min-w-8 flex-1",
          tone === "dark" ? "bg-brass-soft/60" : "bg-brass-soft",
        )}
      />
    </div>
  );
}
