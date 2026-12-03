"use client";

import { useEffect, useRef } from "react";

import { getCategoryTheme } from "@/lib/categoryThemes";
import type { DualityMode } from "@/lib/preferences";
import type { CategorySummary } from "@/lib/types";
import { cn } from "@/lib/utils";

export type CarouselItem = {
  slug: string;
  title: string;
  count: number;
};

type Props = {
  items: CarouselItem[];
  selectedCategory: string;
  mode: DualityMode;
  onSelect: (slug: string) => void;
};

export function CategoryCarouselFallback({
  items,
  selectedCategory,
  mode,
  onSelect,
}: Props) {
  const stripRef = useRef<HTMLDivElement>(null);
  const didMountRef = useRef(false);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const container = stripRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [selectedCategory]);

  return (
    <div
      ref={stripRef}
      role="listbox"
      aria-label="Category carousel"
      className="flex h-[132px] w-full items-center gap-3 overflow-x-auto px-4 py-2 snap-x snap-mandatory [scrollbar-width:thin] md:h-[210px]"
    >
      {items.map((item) => {
        const active = item.slug === selectedCategory;
        const theme = getCategoryTheme(item.slug, mode);
        return (
          <button
            key={item.slug || "__all"}
            type="button"
            role="option"
            aria-selected={active}
            data-active={active}
            onClick={() => onSelect(item.slug)}
            style={{
              borderTopColor: active ? theme.accent : undefined,
            }}
            className={cn(
              "inv-slot-card flex h-[104px] w-[160px] shrink-0 snap-center flex-col justify-between rounded-sm border border-t-[3px] p-3 text-left transition-all md:h-[156px] md:w-[228px] md:p-4",
              active
                ? "border-accent-border bg-accent-soft/60 shadow-sm"
                : "border-rule bg-surface hover:border-rule-strong hover:bg-surface-alt/60",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: theme.accent }}
                aria-hidden
              />
              <span className="font-mono text-[11px] tabular-nums text-muted">
                {item.count}
              </span>
            </div>
            <div>
              <div className="line-clamp-2 font-display text-[15px] font-medium leading-tight text-foreground">
                {item.title}
              </div>
              <div className="mt-1 truncate font-mono text-[10px] text-muted">
                {theme.label}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function buildCarouselItems(
  categories: CategorySummary[],
  categoryCounts: Map<string, number>,
  totalModCount: number,
): CarouselItem[] {
  const allCount = [...categoryCounts.values()].reduce((s, n) => s + n, 0) || totalModCount;
  return [
    { slug: "", title: "All Categories", count: allCount },
    ...categories.map((c) => ({
      slug: c.slug,
      title: c.title,
      count: categoryCounts.get(c.slug) ?? 0,
    })),
  ];
}
