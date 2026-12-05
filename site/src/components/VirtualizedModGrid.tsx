"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import type { HoverTriggerKind } from "@/components/cards/types";
import { EnchantedText } from "@/components/EnchantedText";
import { ModCard, type CardDensity } from "@/components/ModCard";
import { loadAnime } from "@/lib/anime";
import { buildModCardMetaMap, type ModCardMeta } from "@/lib/modMeta";
import { useModePreference, useReducedMotionPreference, type DualityMode } from "@/lib/preferences";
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
  cardMetaMap?: Map<string, ModCardMeta>;
  modeOverride?: DualityMode;
  selectedFile?: string;
  tiltEnabled?: boolean;
  validCategorySlugs: Set<string>;
  scrollAnchorRef?: React.MutableRefObject<DensityScrollAnchor | null>;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick: (tag: string) => void;
  onSelectCategory: (slug: string) => void;
  onHoverStart: (mod: EnrichedMod, el: HTMLElement | null, kind?: HoverTriggerKind) => void;
  onHoverEnd: () => void;
};

type VirtualRowItem =
  | { kind: "category-header"; key: string; category: CategorySummary }
  | { kind: "group-header"; key: string; name: string; count: number }
  | { kind: "card-row"; key: string; items: EnrichedMod[] };

function packUniformRows(
  mods: EnrichedMod[],
  cols: number,
  density: CardDensity,
  keyPrefix: string,
): VirtualRowItem[] {
  const out: VirtualRowItem[] = [];
  for (let i = 0; i < mods.length; i += cols) {
    const slice = mods.slice(i, i + cols);
    out.push({
      kind: "card-row",
      key: `${keyPrefix}-${slice[0]?.file ?? i}-${cols}-${density}`,
      items: slice,
    });
  }
  return out;
}

function getColsForWidth(width: number): number {
  if (width >= 1440) return 4;
  if (width >= 900) return 3;
  if (width >= 600) return 2;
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
  cardMetaMap,
  modeOverride,
  selectedFile,
  validCategorySlugs,
  scrollAnchorRef,
  onOpen,
  onTagClick,
  onSelectCategory,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const prevFilterSigRef = useRef<string | null>(null);
  const [cols, setCols] = useState<number>(3);
  const [scrollMargin, setScrollMargin] = useState<number>(0);
  const [siteMode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const activeMode = modeOverride ?? siteMode;

  const fallbackMetaMap = useMemo(
    () => (cardMetaMap ? null : buildModCardMetaMap(mods)),
    [cardMetaMap, mods],
  );
  const resolvedMetaMap = cardMetaMap ?? fallbackMetaMap!;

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
      return packUniformRows(mods, cols, density, "cards");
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
        out.push(
          ...packUniformRows(
            group.mods,
            cols,
            density,
            `grp-row-${section.category.slug}-${group.name}`,
          ),
        );
      }
    }
    return out;
  }, [view, mods, grouped, cols, density]);

  const cardRowEstimate =
    density === "compact"
      ? activeMode === "leyline"
        ? 124
        : 186
      : activeMode === "leyline"
        ? 382
        : 224;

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

  const filterSig = `${view}:${density}:${mods.length}:${mods[0]?.file ?? ""}:${mods[mods.length - 1]?.file ?? ""}`;

  useEffect(() => {
    const prevSig = prevFilterSigRef.current;
    prevFilterSigRef.current = filterSig;
    if (prevSig === null || prevSig === filterSig || reducedMotion || mods.length === 0) return;
    const container = listRef.current;
    if (!container) return;
    const targets = Array.from(container.querySelectorAll<HTMLElement>("[data-mod-file]")).slice(0, 12);
    if (targets.length === 0) return;

    let cancelled = false;
    let activeAnim: { pause: () => void } | null = null;
    void loadAnime().then(({ animate, stagger }) => {
      if (cancelled || !container.isConnected) return;
      activeAnim = animate(targets, {
        opacity: [0.55, 1],
        translateY: [10, 0],
        duration: 210,
        delay: stagger(12, { from: "center" }),
        ease: "outQuad",
      });
    });
    return () => {
      cancelled = true;
      activeAnim?.pause();
    };
  }, [filterSig, mods.length, reducedMotion]);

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
                <div className="grid grid-cols-1 gap-4 pb-4 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3 min-[1440px]:grid-cols-4">
                  {row.items.map((mod) => (
                    <ModCard
                      key={mod.file}
                      mod={mod}
                      meta={resolvedMetaMap.get(mod.file)}
                      modeOverride={modeOverride}
                      density={density}
                      selected={selectedFile === mod.file}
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
