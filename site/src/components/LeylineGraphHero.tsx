"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ChevronDown, ChevronUp, Command as CommandIcon, GitBranch, History } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AnimatedCounter } from "@/components/AnimatedCounter";
import { EnchantedText } from "@/components/EnchantedText";
import { LeylineGraph2D } from "@/components/LeylineGraph2D";
import { Button } from "@/components/ui/button";
import type { LeylineGraph } from "@/lib/dependencies";
import {
  useMediaQuery,
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
} from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

const LeylineGraphScene = dynamic(
  () => import("@/components/LeylineGraphScene").then((m) => m.LeylineGraphScene),
  { ssr: false },
);

type Props = {
  graph: LeylineGraph;
  categoryCount: number;
  onSelectMod: (mod: EnrichedMod) => void;
  onOpenPalette: () => void;
  onOpenTimeline?: () => void;
  onJumpToIndex: () => void;
};

export function LeylineGraphHero({
  graph,
  categoryCount,
  onSelectMod,
  onOpenPalette,
  onOpenTimeline,
  onJumpToIndex,
}: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [inView, setInView] = useState(true);
  const [idleReady, setIdleReady] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{
    mod: EnrichedMod;
    upstream: number;
    downstream: number;
  } | null>(null);

  const [mode] = useModePreference();
  const [siteTheme] = useThemePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const isDesktop = useMediaQuery("(min-width: 768px)", false);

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
    if (!isDesktop || reducedMotion || collapsed) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setIdleReady(true), { timeout: 1100 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setIdleReady(true), 500);
    return () => window.clearTimeout(timer);
  }, [isDesktop, reducedMotion, collapsed]);

  const show3D = isDesktop && !reducedMotion && idleReady && !collapsed;

  if (collapsed) {
    return (
      <section
        ref={containerRef}
        aria-label="Leyline dependency constellation"
        className="mt-4 flex items-center justify-between rounded-sm border border-rule bg-surface px-4 py-2 text-xs"
      >
        <div className="flex items-center gap-2 font-mono text-muted">
          <GitBranch className="h-3.5 w-3.5 text-accent-text" />
          <span className="font-medium text-foreground">Leyline Graph</span>
          <span className="hidden sm:inline">
            · {graph.nodes.length} mods · {graph.edges.length} links
          </span>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="inline-flex items-center gap-1 font-mono text-accent-text hover:underline"
        >
          <span>Expand constellation</span>
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Leyline dependency constellation"
      className="relative mt-4 h-[330px] overflow-hidden rounded-sm border border-rule bg-surface sm:h-[380px]"
    >
      {/* Background constellation canvas / 2D fallback */}
      <div
        className="absolute inset-0"
        onMouseEnter={() => {
          if (isDesktop && !reducedMotion && !idleReady) setIdleReady(true);
        }}
      >
        {show3D ? (
          <LeylineGraphScene
            graph={graph}
            mode={mode}
            siteTheme={siteTheme}
            active={inView}
            onSelectMod={onSelectMod}
            onHoverChange={setHoveredInfo}
          />
        ) : (
          <div className="h-full w-full md:pl-[38%]">
            <LeylineGraph2D
              graph={graph}
              mode={mode}
              onSelectMod={onSelectMod}
              onHoverMod={(mod) =>
                setHoveredInfo(mod ? { mod, upstream: 0, downstream: 0 } : null)
              }
            />
          </div>
        )}
      </div>

      {/* Left HUD scrim */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-surface via-surface/94 to-transparent md:w-[50%]" />

      {/* Left HUD content */}
      <div className="relative z-10 flex h-full max-w-lg flex-col justify-between p-4 sm:p-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent-text">
            <GitBranch className="h-3 w-3" />
            <span>{mode === "lead" ? "Brass Blueprint Topology" : "Leyline Resonance Graph"}</span>
          </div>

          <h2 className="mt-2.5 font-display text-2xl font-medium tracking-tight text-foreground sm:text-[30px] sm:leading-tight">
            <EnchantedText
              text={mode === "lead" ? "Precision Gearwork & Ordinance" : "Arcane Conduits & Leylines"}
              triggerOnChange
              duration={500}
            />
          </h2>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted sm:text-[13.5px]">
            Explore mod dependencies, library roots, and addon ecosystems parsed live from the pack manifest. Hover a node to trace its chain, or click to inspect.
          </p>

          <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
            <span className="rounded-sm border border-rule bg-background/90 px-2 py-1 text-foreground">
              <AnimatedCounter value={graph.nodes.length} animateOnMount /> mods
            </span>
            <span className="rounded-sm border border-rule bg-background/90 px-2 py-1 text-foreground">
              <AnimatedCounter value={graph.edges.length} animateOnMount /> links
            </span>
            <span className="rounded-sm border border-rule bg-background/90 px-2 py-1 text-muted">
              {categoryCount} categories
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {hoveredInfo ? (
            <div className="rounded-sm border border-accent-border bg-background/95 px-3 py-2 text-xs shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-display text-sm font-medium text-foreground">
                  {hoveredInfo.mod.name}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-accent-text">
                  Click to inspect
                </span>
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-muted">
                {hoveredInfo.mod.category_title} · {hoveredInfo.upstream} upstream ·{" "}
                {hoveredInfo.downstream} downstream
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" onClick={onJumpToIndex}>
              <ArrowDown className="h-3.5 w-3.5" />
              <span>Browse Index</span>
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={onOpenPalette}>
              <CommandIcon className="h-3.5 w-3.5" />
              <span>⌘K Search</span>
            </Button>
            {onOpenTimeline ? (
              <Button type="button" variant="outline" size="sm" onClick={onOpenTimeline}>
                <History className="h-3.5 w-3.5" />
                <span>Release Diff</span>
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setHoveredInfo(null);
          setCollapsed(true);
        }}
        aria-label="Collapse Leyline Graph"
        title="Collapse graph"
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-sm border border-rule bg-surface/90 px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-rule-strong hover:text-foreground"
      >
        <span className="hidden sm:inline">Collapse</span>
        <ChevronUp className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
