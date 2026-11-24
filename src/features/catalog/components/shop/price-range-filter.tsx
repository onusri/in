"use client";

import { useRef } from "react";

import { formatInr } from "@/lib/money";

import type { ShopPriceBounds } from "../../lib/shop-filter";

type PriceRangeFilterProps = {
  bounds: ShopPriceBounds;
  minPrice: number;
  maxPrice: number;
  onChange: (minPrice: number, maxPrice: number) => void;
  onCommit: (minPrice: number, maxPrice: number) => void;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function formatPriceInput(value: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
}

export function PriceRangeFilter({
  bounds,
  minPrice,
  maxPrice,
  onChange,
  onCommit,
}: PriceRangeFilterProps) {
  const minInputRef = useRef<HTMLInputElement>(null);
  const maxInputRef = useRef<HTMLInputElement>(null);
  const span = Math.max(bounds.maxPrice - bounds.minPrice, 1);
  const lowPercent = clamp(((minPrice - bounds.minPrice) / span) * 100, 0, 100);
  const highPercent = clamp(((maxPrice - bounds.minPrice) / span) * 100, 0, 100);
  const step = bounds.maxPrice - bounds.minPrice >= 100 ? 100 : 1;
  const inputKey = `${minPrice}-${maxPrice}`;

  function updateMin(value: number) {
    onChange(Math.min(value, maxPrice), maxPrice);
  }

  function updateMax(value: number) {
    onChange(minPrice, Math.max(value, minPrice));
  }

  function applyManualPrice() {
    const parsedMin = Number(minInputRef.current?.value.replace(/[^\d]/g, ""));
    const parsedMax = Number(maxInputRef.current?.value.replace(/[^\d]/g, ""));
    const nextMin = clamp(
      Number.isFinite(parsedMin) ? Math.trunc(parsedMin) : minPrice,
      bounds.minPrice,
      bounds.maxPrice,
    );
    const nextMax = clamp(
      Number.isFinite(parsedMax) ? Math.trunc(parsedMax) : maxPrice,
      bounds.minPrice,
      bounds.maxPrice,
    );
    const low = Math.min(nextMin, nextMax);
    const high = Math.max(nextMin, nextMax);

    if (minInputRef.current) minInputRef.current.value = formatPriceInput(low);
    if (maxInputRef.current) maxInputRef.current.value = formatPriceInput(high);
    onCommit(low, high);
  }

  return (
    <div className="space-y-3">
      <div className="relative mt-1 h-11">
        <div className="pointer-events-none absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-border" />
        <div
          className="pointer-events-none absolute top-1/2 h-0.5 -translate-y-1/2 bg-brand"
          style={{ left: `${lowPercent}%`, right: `${100 - highPercent}%` }}
        />
        <input
          type="range"
          min={bounds.minPrice}
          max={maxPrice}
          step={step}
          value={minPrice}
          onChange={(event) => updateMin(Number(event.target.value))}
          onPointerUp={() => onCommit(minPrice, maxPrice)}
          onKeyUp={() => onCommit(minPrice, maxPrice)}
          aria-label="Minimum price"
          aria-valuetext={formatInr(minPrice * 100)}
          className="shop-range absolute inset-0 h-11 w-full"
        />
        <input
          type="range"
          min={minPrice}
          max={bounds.maxPrice}
          step={step}
          value={maxPrice}
          onChange={(event) => updateMax(Number(event.target.value))}
          onPointerUp={() => onCommit(minPrice, maxPrice)}
          onKeyUp={() => onCommit(minPrice, maxPrice)}
          aria-label="Maximum price"
          aria-valuetext={formatInr(maxPrice * 100)}
          className="shop-range absolute inset-0 h-11 w-full"
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-muted tabular-nums">
        <span>{formatInr(bounds.minPrice * 100)}</span>
        <span>{formatInr(bounds.maxPrice * 100)}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1 text-[10px] tracking-[0.16em] text-muted uppercase">
          Min
          <span className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-xs text-muted"
            >
              ₹
            </span>
            <input
              key={`min-${inputKey}`}
              ref={minInputRef}
              type="text"
              inputMode="numeric"
              defaultValue={formatPriceInput(minPrice)}
              onBlur={applyManualPrice}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              aria-label="Minimum price in rupees"
              className="h-11 w-full rounded-sm border border-border bg-bg pr-2.5 pl-6 text-sm text-ink tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            />
          </span>
        </label>
        <label className="grid gap-1 text-[10px] tracking-[0.16em] text-muted uppercase">
          Max
          <span className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-xs text-muted"
            >
              ₹
            </span>
            <input
              key={`max-${inputKey}`}
              ref={maxInputRef}
              type="text"
              inputMode="numeric"
              defaultValue={formatPriceInput(maxPrice)}
              onBlur={applyManualPrice}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              aria-label="Maximum price in rupees"
              className="h-11 w-full rounded-sm border border-border bg-bg pr-2.5 pl-6 text-sm text-ink tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            />
          </span>
        </label>
      </div>
    </div>
  );
}
