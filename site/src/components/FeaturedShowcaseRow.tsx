"use client";

import { ChevronLeft, ChevronRight, Sparkles, Wrench } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { HoverTriggerKind } from "@/components/cards/types";
import { ModCard } from "@/components/ModCard";
import { FEATURED_PILLAR_LIST, type ModCardMeta } from "@/lib/modMeta";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  mods: EnrichedMod[];
  cardMetaMap: Map<string, ModCardMeta>;
  selectedFile?: string;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null, kind?: HoverTriggerKind) => void;
  onHoverEnd?: () => void;
};

/**
 * Curated horizontal showcase strip at the top of `/mods` displaying the 8 keystone mods:
 * Lead = "Core Pillars", Leylines = "Major Arcana". Keeps the main grid strictly uniform
 * and hides the native scrollbar behind mode-styled snap arrows.
 */
export function FeaturedShowcaseRow({
  mode,
  mods,
  cardMetaMap,
  selectedFile,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const isLead = mode === "lead";

  const featuredMods = useMemo(() => {
    const byFile = new Map(mods.map((m) => [m.file, m]));
    return FEATURED_PILLAR_LIST.map((f) => byFile.get(f)).filter(
      (m): m is EnrichedMod => Boolean(m),
    );
  }, [mods]);

  const syncScrollButtons = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncScrollButtons();
    window.addEventListener("resize", syncScrollButtons, { passive: true });
    return () => window.removeEventListener("resize", syncScrollButtons);
  }, [syncScrollButtons, featuredMods.length]);

  if (featuredMods.length === 0) return null;

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="featured-rail-heading"
      className={cn(
        "relative border border-rule bg-surface/65 p-4",
        isLead ? "rounded-[3px]" : "rounded-2xl",
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {isLead ? (
            <Wrench className="h-4 w-4 text-accent-text" aria-hidden="true" />
          ) : (
            <Sparkles className="h-4 w-4 text-accent-text" aria-hidden="true" />
          )}
          <h2 id="featured-rail-heading" className="mode-display text-xl text-foreground sm:text-2xl">
            {isLead ? "Core Pillars" : "Major Arcana"}
          </h2>
          <span className="font-mono text-xs text-muted">
            · {featuredMods.length} keystones featured above main grid
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!canScrollLeft}
            aria-label="Scroll featured modules left"
            onClick={() => scrollRail(-1)}
            className={cn(
              "mode-control inline-flex h-8 w-8 cursor-pointer items-center justify-center border transition-colors disabled:cursor-default disabled:opacity-35",
              isLead
                ? "border-accent-border/70 bg-background text-accent-text hover:bg-accent hover:text-accent-contrast"
                : "rounded-full border-accent-border/70 bg-surface-alt text-accent-text hover:bg-accent hover:text-accent-contrast",
            )}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={!canScrollRight}
            aria-label="Scroll featured modules right"
            onClick={() => scrollRail(1)}
            className={cn(
              "mode-control inline-flex h-8 w-8 cursor-pointer items-center justify-center border transition-colors disabled:cursor-default disabled:opacity-35",
              isLead
                ? "border-accent-border/70 bg-background text-accent-text hover:bg-accent hover:text-accent-contrast"
                : "rounded-full border-accent-border/70 bg-surface-alt text-accent-text hover:bg-accent hover:text-accent-contrast",
            )}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative">
        {canScrollLeft ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-surface/90 to-transparent"
          />
        ) : null}
        {canScrollRight ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-surface/90 to-transparent"
          />
        ) : null}

        <div
          ref={railRef}
          onScroll={syncScrollButtons}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {featuredMods.map((mod) => (
            <div
              key={mod.file}
              className="w-[258px] shrink-0 snap-start sm:w-[272px]"
            >
              <ModCard
                mod={mod}
                meta={cardMetaMap.get(mod.file)}
                modeOverride={mode}
                selected={selectedFile === mod.file}
                onOpen={onOpen}
                onTagClick={onTagClick}
                onHoverStart={onHoverStart}
                onHoverEnd={onHoverEnd}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
