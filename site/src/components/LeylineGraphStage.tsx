"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";

import { LeylineGraph2D } from "@/components/LeylineGraph2D";
import { getModeContent } from "@/content/modes";
import { computeLeylineGraph, type LeylineGraph } from "@/lib/dependencies";
import { useEffectsTier } from "@/lib/effectsTier";
import { displayName } from "@/lib/format";
import { useMediaQuery, useModePreference } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

const LeylineGraphCanvas = dynamic(
  () => import("@/components/LeylineGraphCanvas").then((m) => m.LeylineGraphCanvas),
  { ssr: false },
);

type Props = {
  mods?: EnrichedMod[];
  graph?: LeylineGraph;
  inView: boolean;
  onSelectMod: (mod: EnrichedMod) => void;
};

export function LeylineGraphStage({
  mods,
  graph: providedGraph,
  inView,
  onSelectMod,
}: Props) {
  const graph = useMemo(
    () => providedGraph ?? computeLeylineGraph(mods ?? []),
    [providedGraph, mods],
  );
  const [idleReady, setIdleReady] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [focusedHubId, setFocusedHubId] = useState<string | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{
    mod: EnrichedMod;
    upstream: number;
    downstream: number;
  } | null>(null);

  const [mode] = useModePreference();
  const tier = useEffectsTier();
  const canUseInteractiveCanvas = useMediaQuery("(min-width: 700px)", false);
  const copy = getModeContent(mode).modsPage;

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
    if (!canUseInteractiveCanvas || tier === "lite" || !inView || graph.nodes.length <= 300) return;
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
  }, [canUseInteractiveCanvas, tier, inView, graph.nodes.length]);

  const showInteractiveCanvas =
    canUseInteractiveCanvas && tier === "full" && idleReady && graph.nodes.length > 300;

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleHubKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (topHubs.length === 0) return;
    if (event.key === "Enter" && focusedHubId) {
      const node = graph.nodes[graph.nodeIndexById.get(focusedHubId) ?? -1];
      if (node) {
        event.preventDefault();
        onSelectMod(node.mod);
      }
      return;
    }
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const curIdx = focusedHubId ? topHubs.findIndex((h) => h.id === focusedHubId) : -1;
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIdx =
      curIdx === -1
        ? delta === 1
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

  return (
    <div
      tabIndex={0}
      onKeyDown={handleHubKeyDown}
      onBlur={() => setFocusedHubId(null)}
      role="img"
      aria-label={`Interactive ${copy.graphAriaKind} showing ${graph.nodes.length} mods, ${graph.edges.length} links, and top hubs: ${topHubs.slice(0, 6).map((h) => displayName(h.mod.name)).join(", ")}. Use Left and Right arrow keys to cycle hubs, Enter to inspect.`}
      className="relative h-full w-full outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
    >
      {/* Static real-layout SVG poster rendered immediately on load and when <= 300 visible nodes */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-400",
          showInteractiveCanvas && sceneReady ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <LeylineGraph2D
          graph={graph}
          mode={mode}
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

      {/* Interactive 2D Canvas + Web Worker (> 300 nodes, full effects tier) */}
      {showInteractiveCanvas ? (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-400",
            sceneReady ? "opacity-100" : "opacity-0",
          )}
        >
          <LeylineGraphCanvas
            graph={graph}
            mode={mode}
            active={inView}
            externalHoveredId={focusedHubId}
            onSelectMod={onSelectMod}
            onHoverChange={setHoveredInfo}
            onReady={handleSceneReady}
          />
        </div>
      ) : null}

      {/* Non-shifting hover readout or quiet orbit hint pinned bottom-left of graph pane */}
      {hoveredInfo ? (
        <div className="mode-control pointer-events-none absolute bottom-3 left-3 right-3 z-10 border border-accent-border bg-surface/95 px-3 py-2 text-xs shadow-md backdrop-blur-[2px] sm:right-auto sm:max-w-[320px]">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-display text-sm font-medium text-foreground">
              {displayName(hoveredInfo.mod.name)}
            </span>
            <span className="shrink-0 font-mono text-xs text-accent-text">Click to inspect</span>
          </div>
          <div className="mt-0.5 font-mono text-xs text-muted">
            {hoveredInfo.mod.category_title} · {hoveredInfo.upstream} upstream ·{" "}
            {hoveredInfo.downstream} downstream
          </div>
        </div>
      ) : (
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden font-mono text-xs text-muted min-[700px]:block">
          {copy.graphHint}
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
  );
}
