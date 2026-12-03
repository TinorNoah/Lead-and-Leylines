"use client";

import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  buildCarouselItems,
  CategoryCarouselFallback,
} from "@/components/CategoryCarouselFallback";
import { getCategoryTheme } from "@/lib/categoryThemes";
import {
  useMediaQuery,
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
} from "@/lib/preferences";
import type { CategorySummary } from "@/lib/types";

const CategoryCarousel3D = dynamic(
  () => import("@/components/CategoryCarousel3D").then((m) => m.CategoryCarousel3D),
  { ssr: false },
);

type Props = {
  categories: CategorySummary[];
  categoryCounts: Map<string, number>;
  totalModCount: number;
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
};

export function CategoryCarousel({
  categories,
  categoryCounts,
  totalModCount,
  selectedCategory,
  onSelectCategory,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [idleReady, setIdleReady] = useState(false);

  const [mode] = useModePreference();
  const [siteTheme] = useThemePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const isDesktop = useMediaQuery("(min-width: 768px)", false);

  const items = useMemo(
    () => buildCarouselItems(categories, categoryCounts, totalModCount),
    [categories, categoryCounts, totalModCount],
  );

  const currentIndex = useMemo(() => {
    const idx = items.findIndex((i) => i.slug === selectedCategory);
    return idx >= 0 ? idx : 0;
  }, [items, selectedCategory]);

  const activeTheme = useMemo(
    () => getCategoryTheme(selectedCategory, mode),
    [selectedCategory, mode],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isDesktop || reducedMotion) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setIdleReady(true), { timeout: 900 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setIdleReady(true), 450);
    return () => window.clearTimeout(timer);
  }, [isDesktop, reducedMotion]);

  const show3D = isDesktop && !reducedMotion && idleReady;

  const stepCategory = (delta: number) => {
    const nextIdx = (currentIndex + delta + items.length) % items.length;
    onSelectCategory(items[nextIdx]!.slug);
  };

  return (
    <section
      ref={containerRef}
      aria-label="Category realm selector"
      className="mt-4 overflow-hidden rounded-sm border border-rule bg-surface/85"
    >
      <div className="flex items-center justify-between border-b border-rule px-3.5 py-2 text-xs">
        <div className="flex items-center gap-2 font-mono">
          <Sparkles className="h-3.5 w-3.5" style={{ color: activeTheme.accent }} />
          <span className="font-medium text-foreground">Realm Carousel</span>
          <span className="hidden text-muted sm:inline">·</span>
          <span
            className="hidden rounded-sm border px-1.5 py-0.5 text-[10px] sm:inline"
            style={{
              borderColor: `${activeTheme.accent}66`,
              color: activeTheme.accent,
            }}
          >
            {activeTheme.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="mr-1 font-mono text-[11px] text-muted">
            {items[currentIndex]?.title}
          </span>
          <button
            type="button"
            aria-label="Previous category"
            onClick={() => stepCategory(-1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-rule bg-background text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next category"
            onClick={() => stepCategory(1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-rule bg-background text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative">
        {show3D ? (
          <CategoryCarousel3D
            items={items}
            selectedCategory={selectedCategory}
            mode={mode}
            siteTheme={siteTheme}
            active={inView}
            onSelect={onSelectCategory}
          />
        ) : (
          <CategoryCarouselFallback
            items={items}
            selectedCategory={selectedCategory}
            mode={mode}
            onSelect={onSelectCategory}
          />
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-surface/90 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-surface/90 to-transparent"
        />
      </div>
    </section>
  );
}
