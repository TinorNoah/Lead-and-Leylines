"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useMemo, useRef, useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { ModCard, type CardDensity } from "@/components/ModCard";
import type { CategorySummary, EnrichedMod } from "@/lib/types";

export type GroupedSection = {
  category: CategorySummary;
  groups: Array<{
    name: string;
    mods: EnrichedMod[];
  }>;
};

export type DensityScrollAnchor = {
  file: string;
  topOffset: number;
};

type Props = {
  view: "cards" | "grouped";
  density: CardDensity;
  mods: EnrichedMod[];
  grouped: GroupedSection[];
  selectedFile?: string;
  tiltEnabled: boolean;
  validCategorySlugs: Set<string>;
  scrollAnchorRef?: React.MutableRefObject<DensityScrollAnchor | null>;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick: (tag: string) => void;
  onSelectCategory: (slug: string) => void;
  onHoverStart: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd: () => void;
};

type VirtualRowItem =
  | { kind: "category-header"; key: string; category: CategorySummary }
  | { kind: "group-header"; key: string; name: string; count: number }
  | { kind: "card-row"; key: string; items: EnrichedMod[] };

const CARD_ROW_ESTIMATE_COMFORTABLE = 224;
const CARD_ROW_ESTIMATE_COMPACT = 136;

function getColsForWidth(width: number): number {
  if (width >= 1280) return 3;
  if (width >= 640) return 2;
  return 1;
}

function renderCategoryIntro(
  intro: string,
  validSlugs: Set<string>,
  onSelectCategory: (slug: string) => void,
) {
  const parts = intro.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!match) return <span key={index}>{part}</span>;
    const label = match[1]!;
    const targetSlug = match[2]!.replace(/\.md$/i, "");
    if (!validSlugs.has(targetSlug)) {
      return <span key={index}>{label}</span>;
    }
    return (
      <button
        key={index}
        type="button"
        onClick={() => onSelectCategory(targetSlug)}
        className="text-antwerp underline decoration-antwerp/40 underline-offset-2 hover:decoration-antwerp"
      >
        {label}
      </button>
    );
  });
}

export function VirtualizedModGrid({
  view,
  density,
  mods,
  grouped,
  selectedFile,
  tiltEnabled,
  validCategorySlugs,
  scrollAnchorRef,
  onOpen,
  onTagClick,
  onSelectCategory,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState<number>(3);
  const [scrollMargin, setScrollMargin] = useState<number>(0);

  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const updateMetrics = () => {
      setCols(getColsForWidth(window.innerWidth));
      setScrollMargin(el.offsetTop);
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => {
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  const rows: VirtualRowItem[] = useMemo(() => {
    if (view === "cards") {
      const out: VirtualRowItem[] = [];
      for (let i = 0; i < mods.length; i += cols) {
        const slice = mods.slice(i, i + cols);
        out.push({
          kind: "card-row",
          key: `cards-${slice[0]?.file ?? i}-${cols}`,
          items: slice,
        });
      }
      return out;
    }

    const out: VirtualRowItem[] = [];
    for (const section of grouped) {
      out.push({
        kind: "category-header",
        key: `cat-${section.category.slug}`,
        category: section.category,
      });
      for (const group of section.groups) {
        out.push({
          kind: "group-header",
          key: `grp-${section.category.slug}-${group.name}`,
          name: group.name,
          count: group.mods.length,
        });
        for (let i = 0; i < group.mods.length; i += cols) {
          const slice = group.mods.slice(i, i + cols);
          out.push({
            kind: "card-row",
            key: `grp-row-${section.category.slug}-${group.name}-${slice[0]?.file ?? i}-${cols}`,
            items: slice,
          });
        }
      }
    }
    return out;
  }, [view, mods, grouped, cols]);

  const cardRowEstimate =
    density === "compact" ? CARD_ROW_ESTIMATE_COMPACT : CARD_ROW_ESTIMATE_COMFORTABLE;

  const virtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: (index) => {
      const item = rows[index];
      if (!item) return cardRowEstimate;
      if (item.kind === "category-header") return 88;
      if (item.kind === "group-header") return 42;
      return cardRowEstimate;
    },
    overscan: 4,
    scrollMargin,
  });

  // Preserve the user's visible scroll anchor when switching Comfortable <-> Compact.
  useLayoutEffect(() => {
    virtualizer.measure();

    const anchor = scrollAnchorRef?.current;
    if (!anchor) return;
    scrollAnchorRef.current = null;

    const targetRowIdx = rows.findIndex(
      (r) => r.kind === "card-row" && r.items.some((m) => m.file === anchor.file),
    );
    if (targetRowIdx < 0) return;

    virtualizer.scrollToIndex(targetRowIdx, { align: "start" });

    const raf = requestAnimationFrame(() => {
      const targetEl = Array.from(
        document.querySelectorAll<HTMLElement>("[data-mod-file]"),
      ).find((el) => el.dataset.modFile === anchor.file);
      if (targetEl) {
        const delta = targetEl.getBoundingClientRect().top - anchor.topOffset;
        if (Math.abs(delta) > 1) {
          window.scrollBy({ top: delta, behavior: "instant" });
        }
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [density, rows, scrollAnchorRef, virtualizer]);

  const virtualItems = virtualizer.getVirtualItems();

  return (
    <div ref={listRef} className="relative min-h-[75vh] w-full">
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
      >
        {virtualItems.map((virtualRow) => {
          const row = rows[virtualRow.index];
          if (!row) return null;

          return (
            <div
              key={row.key}
              data-index={virtualRow.index}
              ref={virtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start - virtualizer.options.scrollMargin}px)`,
              }}
            >
              {row.kind === "category-header" ? (
                <div className="border-b border-rule pb-2.5 pt-6 first:pt-1">
                  <h2 className="font-display text-[22px] font-medium text-foreground">
                    <EnchantedText text={row.category.title} triggerOnMount duration={480} />
                  </h2>
                  <p className="mt-1 text-[15px] text-muted">
                    {renderCategoryIntro(row.category.intro, validCategorySlugs, onSelectCategory)}
                  </p>
                </div>
              ) : row.kind === "group-header" ? (
                <div className="flex items-baseline justify-between pb-2 pt-4">
                  <h3 className="text-sm font-semibold text-foreground">{row.name}</h3>
                  <span className="font-mono text-xs text-muted">{row.count}</span>
                </div>
              ) : (
                <div className="grid grid-cols-[minmax(0,1fr)] gap-3 pb-3 sm:grid-cols-2 xl:grid-cols-3">
                  {row.items.map((mod) => (
                    <ModCard
                      key={mod.file}
                      mod={mod}
                      density={density}
                      selected={selectedFile === mod.file}
                      tiltEnabled={tiltEnabled}
                      onOpen={onOpen}
                      onTagClick={onTagClick}
                      onHoverStart={onHoverStart}
                      onHoverEnd={onHoverEnd}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
