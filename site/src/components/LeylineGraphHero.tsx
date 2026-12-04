"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ChevronDown, ChevronUp, Command as CommandIcon, GitBranch } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { LeylineGraph2D } from "@/components/LeylineGraph2D";
import { Button } from "@/components/ui/button";
import type { LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import {
  useIsApplePlatform,
  useMediaQuery,
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
} from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

const LeylineGraphScene = dynamic(
  () => import("@/components/LeylineGraphScene").then((m) => m.LeylineGraphScene),
  { ssr: false },
);

type Props = {
  graph: LeylineGraph;
  categoryCount: number;
  onSelectMod: (mod: EnrichedMod) => void;
  onOpenPalette: () => void;
  onJumpToIndex: () => void;
};

export function LeylineGraphHero({
  graph,
  categoryCount,
  onSelectMod,
  onOpenPalette,
  onJumpToIndex,
}: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [inView, setInView] = useState(true);
  const [idleReady, setIdleReady] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [focusedHubId, setFocusedHubId] = useState<string | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{
    mod: EnrichedMod;
    upstream: number;
    downstream: number;
  } | null>(null);

  const [mode] = useModePreference();
  const [siteTheme] = useThemePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const isApple = useIsApplePlatform();
  const canUseWebGL = useMediaQuery("(min-width: 700px)", false);

  const topHubs = useMemo(() => {
    return graph.topHubIds
      .slice(0, 12)
      .map((id) => {
        const idx = graph.nodeIndexById.get(id);
        return idx !== undefined ? graph.nodes[idx] : undefined;
      })
      .filter((n): n is NonNullable<typeof n> => Boolean(n));
  }, [graph]);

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
    if (!canUseWebGL || reducedMotion || collapsed || !inView) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setIdleReady(true), { timeout: 900 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setIdleReady(true), 350);
    return () => window.clearTimeout(timer);
  }, [canUseWebGL, reducedMotion, collapsed, inView]);

  const show3D = canUseWebGL && !reducedMotion && idleReady && !collapsed;

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleHubKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (topHubs.length === 0) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Enter") return;

    if (event.key === "Enter" && focusedHubId) {
      const match = topHubs.find((h) => h.id === focusedHubId);
      if (match) {
        event.preventDefault();
        onSelectMod(match.mod);
      }
      return;
    }

    event.preventDefault();
    const curIdx = focusedHubId ? topHubs.findIndex((h) => h.id === focusedHubId) : -1;
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIdx =
      curIdx < 0
        ? delta > 0
          ? 0
          : topHubs.length - 1
        : (curIdx + delta + topHubs.length) % topHubs.length;
    const nextHub = topHubs[nextIdx]!;
    setFocusedHubId(nextHub.id);
    setHoveredInfo({
      mod: nextHub.mod,
      upstream: graph.upstream.get(nextHub.id)?.length ?? 0,
      downstream: graph.downstream.get(nextHub.id)?.length ?? 0,
    });
  };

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
      className="relative mt-4 overflow-hidden rounded-sm border border-rule bg-surface"
    >
      <div className="grid grid-cols-1 min-[1100px]:min-h-[520px] min-[1100px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Copy / Stats / CTAs column (never overlaps graph canvas) */}
        <div className="flex flex-col justify-center p-5 sm:p-7 min-[1100px]:p-9">
          <div className="max-w-[520px]">
            <div className="inline-flex items-center gap-1.5 rounded-sm border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent-text">
              <GitBranch className="h-3.5 w-3.5" />
              <span>{mode === "lead" ? "Brass Blueprint Topology" : "Leyline Resonance Graph"}</span>
            </div>

            <h1 className="mt-3 font-display text-[clamp(30px,3.4vw,46px)] font-medium leading-[1.08] tracking-tight text-foreground">
              <EnchantedText
                text={mode === "lead" ? "Precision Gearwork & Ordnance" : "Arcane Conduits & Leylines"}
                triggerOnChange
                duration={500}
              />
            </h1>

            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Explore mod dependencies, library roots, and addon ecosystems parsed live from the pack manifest. Hover or cycle nodes to trace chains, or click any node to inspect.
            </p>

            {/* Editorial SSR-exact stat strip right under copy */}
            <dl className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-rule/80 py-3.5">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Mods</dt>
                <dd className="mt-1 font-display text-2xl font-medium leading-none tabular-nums text-foreground sm:text-[28px]">
                  {graph.nodes.length}
                </dd>
              </div>
              <div aria-hidden className="h-8 w-px bg-rule" />
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Links</dt>
                <dd className="mt-1 font-display text-2xl font-medium leading-none tabular-nums text-foreground sm:text-[28px]">
                  {graph.edges.length}
                </dd>
              </div>
              <div aria-hidden className="h-8 w-px bg-rule" />
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Categories</dt>
                <dd className="mt-1 font-display text-2xl font-medium leading-none tabular-nums text-foreground sm:text-[28px]">
                  {categoryCount}
                </dd>
              </div>
            </dl>

            {/* CTAs directly under stats */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button type="button" size="sm" onClick={onJumpToIndex}>
                <ArrowDown className="h-3.5 w-3.5" />
                <span>Browse Index</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onOpenPalette}
                className="hidden [@media(hover:hover)]:inline-flex"
              >
                <CommandIcon className="h-3.5 w-3.5" />
                <span>{isApple ? "⌘K Search" : "Ctrl K Search"}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Dedicated Graph Pane */}
        <div
          tabIndex={0}
          onKeyDown={handleHubKeyDown}
          onBlur={() => setFocusedHubId(null)}
          role="img"
          aria-label={`Interactive dependency constellation showing ${graph.nodes.length} mods, ${graph.edges.length} links, and top hubs: ${topHubs.slice(0, 6).map((h) => displayName(h.mod.name)).join(", ")}. Use Left and Right arrow keys to cycle hubs, Enter to inspect.`}
          className="hero-graph-stage relative h-[250px] border-t border-rule outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent min-[700px]:h-[clamp(280px,45vw,420px)] min-[1100px]:h-full min-[1100px]:min-h-[520px] min-[1100px]:border-l min-[1100px]:border-t-0"
        >
          {/* Decorative mode-reactive frame (drafting circles / astrolabe rings / corner marks) */}
          {siteTheme === "light" || mode === "leyline" ? (
            <svg
              viewBox="0 0 400 400"
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-0 m-auto h-[84%] w-[84%]",
                siteTheme === "light"
                  ? "text-foreground opacity-[0.08]"
                  : "text-accent-text opacity-[0.14]",
              )}
            >
              <circle cx="200" cy="200" r="176" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
              <circle cx="200" cy="200" r="128" fill="none" stroke="currentColor" strokeWidth="0.75" />
              <circle cx="200" cy="200" r="78" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" />
            </svg>
          ) : (
            <div aria-hidden className="pointer-events-none absolute inset-3">
              <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-accent-border/45" />
              <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-accent-border/45" />
              <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-accent-border/45" />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-accent-border/45" />
            </div>
          )}

          {/* Static real-layout SVG poster rendered immediately on SSR and for mobile/reduced-motion */}
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-400",
              show3D && sceneReady ? "pointer-events-none opacity-0" : "opacity-100",
            )}
          >
            <LeylineGraph2D
              graph={graph}
              mode={mode}
              siteTheme={siteTheme}
              highlightedId={focusedHubId}
              onSelectMod={onSelectMod}
              onHoverMod={(mod) =>
                setHoveredInfo(
                  mod
                    ? {
                        mod,
                        upstream: graph.upstream.get(mod.file)?.length ?? 0,
                        downstream: graph.downstream.get(mod.file)?.length ?? 0,
                      }
                    : null,
                )
              }
            />
          </div>

          {/* Interactive 3D WebGL scene layered over poster with smooth 400ms cross-fade */}
          {show3D ? (
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-400",
                sceneReady ? "opacity-100" : "opacity-0",
              )}
            >
              <LeylineGraphScene
                graph={graph}
                mode={mode}
                siteTheme={siteTheme}
                active={inView}
                externalHoveredId={focusedHubId}
                onSelectMod={onSelectMod}
                onHoverChange={setHoveredInfo}
                onReady={handleSceneReady}
              />
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => {
              setHoveredInfo(null);
              setFocusedHubId(null);
              setSceneReady(false);
              setCollapsed(true);
            }}
            aria-label="Collapse Leyline Graph"
            title="Collapse graph"
            className="absolute right-3 top-3 z-10 inline-flex cursor-pointer items-center gap-1 rounded-sm border border-rule bg-surface/90 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-rule-strong hover:text-foreground"
          >
            <span className="hidden sm:inline">Collapse</span>
            <ChevronUp className="h-3.5 w-3.5" />
          </button>

          {/* Non-shifting hover readout or quiet orbit hint pinned bottom-left of graph pane */}
          {hoveredInfo ? (
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 rounded-sm border border-accent-border bg-surface/95 px-3 py-2 text-xs shadow-md backdrop-blur-[2px] sm:right-auto sm:max-w-[320px]">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-display text-sm font-medium text-foreground">
                  {displayName(hoveredInfo.mod.name)}
                </span>
                <span className="shrink-0 font-mono text-xs text-accent-text">
                  Click to inspect
                </span>
              </div>
              <div className="mt-0.5 font-mono text-xs text-muted">
                {hoveredInfo.mod.category_title} · {hoveredInfo.upstream} upstream ·{" "}
                {hoveredInfo.downstream} downstream
              </div>
            </div>
          ) : (
            <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden font-mono text-xs text-muted min-[700px]:block">
              Drag to orbit · Hover to trace · Click to inspect
            </div>
          )}

          {/* Keyboard/Screen-reader accessible list of top dependency hubs */}
          <div className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:bottom-3 focus-within:left-3 focus-within:right-3 focus-within:z-20 focus-within:rounded-sm focus-within:border focus-within:border-rule-strong focus-within:bg-surface focus-within:p-3 focus-within:shadow-lg">
            <h2 className="mb-2 font-mono text-xs font-semibold text-foreground">
              Top dependency hubs
            </h2>
            <ul className="flex flex-wrap gap-1.5">
              {topHubs.map((hub) => (
                <li key={hub.id}>
                  <button
                    type="button"
                    onFocus={() => setFocusedHubId(hub.id)}
                    onClick={() => onSelectMod(hub.mod)}
                    className="rounded-sm border border-rule bg-background px-2 py-1 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {displayName(hub.mod.name)} ({hub.downstreamCount})
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
