"use client";

import { useEffect, useState } from "react";

import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

export type ProgressSectionItem = {
  id: string;
  code: string;
  leadLabel: string;
  leylineLabel: string;
};

export const HOME_PROGRESS_SECTIONS: readonly ProgressSectionItem[] = [
  { id: "hero", code: "00", leadLabel: "Overview Spec", leylineLabel: "Prologue" },
  { id: "two-paths", code: "01", leadLabel: "Dual Doctrines", leylineLabel: "Two Roads" },
  { id: "pillars", code: "02", leadLabel: "Six Systems", leylineLabel: "Six Crafts" },
  { id: "progression", code: "03", leadLabel: "Tiers 0–9", leylineLabel: "Three Acts" },
  { id: "doctrine-quiz", code: "04", leadLabel: "Switchboard", leylineLabel: "Tarot Draw" },
  { id: "realm-map", code: "05", leadLabel: "Sector Radar", leylineLabel: "Star Chart" },
  { id: "keeper-bestiary", code: "06", leadLabel: "Keepers", leylineLabel: "Ten Seals" },
  { id: "getting-started", code: "07", leadLabel: "Launcher Spec", leylineLabel: "Summoning" },
  { id: "whats-new", code: "08", leadLabel: "Release Log", leylineLabel: "Annals" },
  { id: "explore-mods", code: "09", leadLabel: "Module Graph", leylineLabel: "Constellations" },
  { id: "faq-credits", code: "10", leadLabel: "Field FAQ", leylineLabel: "Wayfarer Notes" },
  { id: "closing-scene", code: "11", leadLabel: "Launch", leylineLabel: "Step Through" },
];

/**
 * Fixed right-side section progress rail with IntersectionObserver scroll-spy.
 * Hidden below 1024px (`hidden lg:flex`).
 */
export function SectionProgressRail({ mode }: { mode: DualityMode }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const isLead = mode === "lead";

  useEffect(() => {
    const visibleRatios = new Map<string, number>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestIdx = 0;
        let bestScore = -1;
        HOME_PROGRESS_SECTIONS.forEach((sec, idx) => {
          const ratio = visibleRatios.get(sec.id) ?? 0;
          if (ratio > bestScore) {
            bestScore = ratio;
            bestIdx = idx;
          }
        });
        if (bestScore > 0) {
          setActiveIdx(bestIdx);
        }
      },
      {
        rootMargin: "-18% 0px -35% 0px",
        threshold: [0.05, 0.2, 0.45, 0.7],
      },
    );

    for (const sec of HOME_PROGRESS_SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) io.observe(el);
    }

    return () => io.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (isLead) {
    return (
      <nav
        aria-label="Section index"
        className="fixed right-2.5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 border border-rule bg-surface/92 p-1 shadow-sm backdrop-blur-xs lg:flex xl:right-4"
      >
        {HOME_PROGRESS_SECTIONS.map((sec, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              data-tooltip={`${sec.code} // ${sec.leadLabel}`}
              aria-label={`Jump to ${sec.leadLabel}`}
              aria-current={active ? "location" : undefined}
              className={cn(
                "cursor-pointer px-1.5 py-0.5 font-mono text-[10px] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                active
                  ? "bg-accent font-semibold text-accent-contrast"
                  : "text-muted hover:bg-surface-alt hover:text-foreground",
              )}
            >
              {sec.code}
            </button>
          );
        })}
      </nav>
    );
  }

  const pct =
    HOME_PROGRESS_SECTIONS.length > 1
      ? (activeIdx / (HOME_PROGRESS_SECTIONS.length - 1)) * 100
      : 0;

  return (
    <nav
      aria-label="Chapter constellations"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-rule/80 bg-surface/85 px-2 py-3 shadow-sm backdrop-blur-xs lg:flex xl:right-5"
    >
      {/* Illuminated constellation thread connecting passed stars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 top-4 w-[1.5px] bg-rule/70"
      >
        <div
          className="w-full bg-gradient-to-b from-accent to-mode-secondary transition-[height] duration-300"
          style={{ height: `${pct}%` }}
        />
      </div>

      {HOME_PROGRESS_SECTIONS.map((sec, idx) => {
        const active = idx === activeIdx;
        const passed = idx <= activeIdx;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => jumpTo(sec.id)}
            data-tooltip={sec.leylineLabel}
            aria-label={`Jump to ${sec.leylineLabel}`}
            aria-current={active ? "location" : undefined}
            className={cn(
              "relative z-10 flex h-3 w-3 cursor-pointer items-center justify-center rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              active ? "scale-125" : "hover:scale-110",
            )}
          >
            <span
              className={cn(
                "block rounded-full border transition-colors",
                active
                  ? "h-2.5 w-2.5 border-accent bg-accent shadow-[0_0_8px_var(--accent)]"
                  : passed
                    ? "h-2 w-2 border-mode-secondary bg-mode-secondary"
                    : "h-1.5 w-1.5 border-rule-strong bg-background",
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
