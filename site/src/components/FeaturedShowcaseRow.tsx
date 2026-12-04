"use client";

import { ChevronLeft, ChevronRight, Sparkles, Wrench } from "lucide-react";
import { useMemo, useRef } from "react";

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
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

/**
 * Curated horizontal showcase strip at the top of `/mods` displaying the 8 keystone mods:
 * Lead = "Core Pillars", Leylines = "Major Arcana". Keeps the main 623-mod grid strictly uniform.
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
  const isLead = mode === "lead";

  const featuredMods = useMemo(() => {
    const byFile = new Map(mods.map((m) => [m.file, m]));
    return FEATURED_PILLAR_LIST.map((f) => byFile.get(f)).filter(
      (m): m is EnrichedMod => Boolean(m),
    );
  }, [mods]);

  if (featuredMods.length === 0) return null;

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="featured-rail-heading"
      className={cn(
        "border border-rule bg-surface/65 p-4",
        isLead ? "rounded-[3px]" : "rounded-2xl",
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {isLead ? (
            <Wrench className="h-4 w-4 text-accent-text" aria-hidden="true" />
          ) : (
            <Sparkles className="h-4 w-4 text-accent-text" aria-hidden="true" />
          )}
          <h2 id="featured-rail-heading" className="mode-display text-xl text-foreground sm:text-2xl">
            {isLead ? "Core Pillars" : "Major Arcana"}
          </h2>
          <span className="font-mono text-xs text-muted">· {featuredMods.length} keystones</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Scroll featured modules left"
            onClick={() => scrollRail(-1)}
            className="mode-control inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-rule bg-background text-foreground transition-colors hover:border-accent-border"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll featured modules right"
            onClick={() => scrollRail(1)}
            className="mode-control inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-rule bg-background text-foreground transition-colors hover:border-accent-border"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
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
    </section>
  );
}
