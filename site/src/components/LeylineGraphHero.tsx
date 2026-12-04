"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ChevronDown, ChevronUp, GitBranch } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { getModeContent } from "@/content/modes";
import { useModePreference } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

const LeylineGraphStage = dynamic(
  () => import("@/components/LeylineGraphStage").then((m) => m.LeylineGraphStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
        <div className="h-36 w-36 rounded-full border border-dashed border-accent-border/35" />
      </div>
    ),
  },
);

type Props = {
  mods: EnrichedMod[];
  modCount: number;
  edgeCount: number;
  categoryCount: number;
  onSelectMod: (mod: EnrichedMod) => void;
  onJumpToIndex: () => void;
};

export function LeylineGraphHero({
  mods,
  modCount,
  edgeCount,
  categoryCount,
  onSelectMod,
  onJumpToIndex,
}: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [inView, setInView] = useState(true);
  const [stageReady, setStageReady] = useState(false);

  const [mode] = useModePreference();
  const copy = getModeContent(mode).modsPage;

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setStageReady(true), { timeout: 600 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setStageReady(true), 150);
    return () => window.clearTimeout(timer);
  }, []);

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

  if (collapsed) {
    return (
      <section
        ref={containerRef}
        aria-label={copy.graphCollapsedLabel}
        className="mode-card mt-4 flex items-center justify-between border border-rule bg-surface px-4 py-2 text-xs"
      >
        <div className="flex items-center gap-2 font-mono text-muted">
          <GitBranch className="h-3.5 w-3.5 text-accent-text" />
          <span className="font-medium text-foreground">{copy.graphCollapsedLabel}</span>
          <span className="hidden sm:inline">
            · {modCount} mods · {edgeCount} links
          </span>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="inline-flex cursor-pointer items-center gap-1 font-mono text-accent-text hover:underline"
        >
          <span>Expand</span>
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label={copy.graphCollapsedLabel}
      className="mode-card relative mt-4 overflow-hidden border border-rule bg-surface"
    >
      <div className="grid grid-cols-1 min-[1100px]:min-h-[520px] min-[1100px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Copy / Stats / CTA column (SSR-rendered immediately for zero LCP delay & zero CLS) */}
        <div className="flex flex-col justify-center p-5 sm:p-7 min-[1100px]:p-9">
          <div className="max-w-[520px]">
            <div className="mode-badge inline-flex items-center gap-1.5 border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent-text">
              <GitBranch className="h-3.5 w-3.5" />
              <span>{copy.graphKicker}</span>
            </div>

            <h1 className="mode-display mt-3 text-[clamp(30px,3.4vw,46px)] leading-[1.06] text-foreground">
              {copy.graphHeadline}
            </h1>

            <p className="mt-3 text-[15px] leading-relaxed text-muted">{copy.graphSubhead}</p>

            {/* Editorial SSR-exact stat strip right under copy */}
            <dl className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-rule/80 py-3.5">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Modules</dt>
                <dd className="mode-display mt-1 text-2xl leading-none tabular-nums text-foreground sm:text-[28px]">
                  {modCount}
                </dd>
              </div>
              <div aria-hidden className="h-8 w-px bg-rule" />
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Links</dt>
                <dd className="mode-display mt-1 text-2xl leading-none tabular-nums text-foreground sm:text-[28px]">
                  {edgeCount}
                </dd>
              </div>
              <div aria-hidden className="h-8 w-px bg-rule" />
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  {mode === "lead" ? "Subsystems" : "Realms"}
                </dt>
                <dd className="mode-display mt-1 text-2xl leading-none tabular-nums text-foreground sm:text-[28px]">
                  {categoryCount}
                </dd>
              </div>
            </dl>

            {/* Single CTA directly under stats */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button type="button" size="sm" onClick={onJumpToIndex}>
                <ArrowDown className="h-3.5 w-3.5" />
                <span>Jump to Filter Bar</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Dedicated Fixed-Height Graph Pane */}
        <div className="hero-graph-stage relative h-[250px] border-t border-rule min-[700px]:h-[clamp(280px,45vw,420px)] min-[1100px]:h-full min-[1100px]:min-h-[520px] min-[1100px]:border-l min-[1100px]:border-t-0">
          {/* Decorative mode-reactive frame rendered purely via CSS attributes so SSR & client never diverge */}
          <svg
            viewBox="0 0 400 400"
            aria-hidden
            className="pointer-events-none absolute inset-0 m-auto hidden h-[84%] w-[84%] text-accent-text opacity-[0.12] [html[data-mode='leyline']_&]:block [html[data-theme='light']_&]:block [html[data-theme='light']_&]:text-foreground [html[data-theme='light']_&]:opacity-[0.08]"
          >
            <circle
              cx="200"
              cy="200"
              r="176"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="3 5"
            />
            <circle cx="200" cy="200" r="128" fill="none" stroke="currentColor" strokeWidth="0.75" />
            <circle
              cx="200"
              cy="200"
              r="78"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="2 4"
            />
          </svg>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-3 [html[data-mode='leyline']_&]:hidden [html[data-theme='light']_&]:hidden"
          >
            <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-accent-border/45" />
            <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-accent-border/45" />
            <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-accent-border/45" />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-accent-border/45" />
          </div>

          {stageReady ? (
            <LeylineGraphStage mods={mods} inView={inView} onSelectMod={onSelectMod} />
          ) : (
            <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
              <div className="h-36 w-36 rounded-full border border-dashed border-accent-border/35" />
            </div>
          )}

          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label={`Collapse ${copy.graphCollapsedLabel}`}
            title="Collapse graph"
            className="mode-control absolute right-3 top-3 z-10 inline-flex cursor-pointer items-center gap-1 border border-rule bg-surface/90 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-rule-strong hover:text-foreground"
          >
            <span className="hidden sm:inline">Collapse</span>
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
