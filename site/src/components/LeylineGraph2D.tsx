"use client";

import { useMemo, useState } from "react";

import { getDependencyChain, type LeylineGraph } from "@/lib/dependencies";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  graph: LeylineGraph;
  mode: DualityMode;
  onSelectMod: (mod: EnrichedMod) => void;
  onHoverMod?: (mod: EnrichedMod | null) => void;
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function LeylineGraph2D({ graph, mode, onSelectMod, onHoverMod }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const { hubNodes, hubEdges } = useMemo(() => {
    const sorted = [...graph.nodes]
      .sort((a, b) => b.degree - a.degree || a.mod.name.localeCompare(b.mod.name))
      .slice(0, 34);
    const idSet = new Set(sorted.map((n) => n.id));
    const projected = sorted.map((node, idx) => {
      const angle = (idx / sorted.length) * Math.PI * 2;
      const ring = idx < 10 ? 78 : idx < 22 ? 128 : 168;
      return {
        node,
        sx: round2(320 + Math.cos(angle) * ring * 1.45),
        sy: round2(170 + Math.sin(angle) * ring * 0.78),
      };
    });
    const posMap = new Map(projected.map((p) => [p.node.id, p]));
    const edges = graph.edges
      .map((edge, index) => ({ edge, index }))
      .filter(({ edge }) => idSet.has(edge.source) && idSet.has(edge.target))
      .map(({ edge, index }) => ({
        index,
        edge,
        from: posMap.get(edge.source)!,
        to: posMap.get(edge.target)!,
      }));

    return { hubNodes: projected, hubEdges: edges };
  }, [graph]);

  const activeChain = useMemo(
    () => (hoveredId ? getDependencyChain(hoveredId, graph, 2) : null),
    [hoveredId, graph],
  );

  const primaryColor = mode === "leyline" ? "#a78bfa" : "#d4a84f";
  const secondaryColor = mode === "leyline" ? "#22d3ee" : "#39a4c2";

  return (
    <svg
      viewBox="0 0 640 340"
      className="h-full w-full select-none"
      role="img"
      aria-label="Interactive Leyline mod dependency constellation"
    >
      <defs>
        <radialGradient id="ley-constellation-glow" cx="55%" cy="50%" r="55%">
          <stop offset="0%" stopColor={primaryColor} stopOpacity="0.16" />
          <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="340" fill="url(#ley-constellation-glow)" />

      {/* Subtle orbital rings */}
      <ellipse cx="320" cy="170" rx="115" ry="62" fill="none" stroke="currentColor" strokeOpacity="0.08" />
      <ellipse cx="320" cy="170" rx="220" ry="120" fill="none" stroke="currentColor" strokeOpacity="0.06" />

      {hubEdges.map(({ edge, from, to, index }) => {
        const highlighted = activeChain?.edgeIndices.has(index) ?? false;
        const dimmed = Boolean(activeChain) && !highlighted;
        return (
          <line
            key={`${edge.source}-${edge.target}`}
            x1={from.sx}
            y1={from.sy}
            x2={to.sx}
            y2={to.sy}
            stroke={highlighted ? secondaryColor : primaryColor}
            strokeWidth={highlighted ? 1.8 : 0.9}
            strokeOpacity={dimmed ? 0.08 : highlighted ? 0.9 : 0.28}
          />
        );
      })}

      {hubNodes.map(({ node, sx, sy }) => {
        const isHovered = hoveredId === node.id;
        const inChain = activeChain?.nodeIds.has(node.id) ?? false;
        const dimmed = Boolean(activeChain) && !inChain;
        const radius = round2(Math.min(9.5, Math.max(3.2, 3.2 + Math.log1p(node.downstreamCount) * 2.1)));

        return (
          <g
            key={node.id}
            transform={`translate(${sx}, ${sy})`}
            className="cursor-pointer"
            onMouseEnter={() => {
              setHoveredId(node.id);
              onHoverMod?.(node.mod);
            }}
            onMouseLeave={() => {
              setHoveredId(null);
              onHoverMod?.(null);
            }}
            onClick={() => onSelectMod(node.mod)}
          >
            <circle
              r={radius + 6}
              fill="transparent"
            />
            <circle
              r={isHovered ? radius + 2 : radius}
              fill={inChain ? secondaryColor : primaryColor}
              fillOpacity={dimmed ? 0.22 : isHovered ? 1 : 0.82}
              stroke="var(--bg)"
              strokeWidth={1.2}
            />
            {node.degree >= 5 || isHovered || inChain ? (
              <text
                y={radius + 11}
                textAnchor="middle"
                className="fill-foreground font-mono text-[9px]"
                opacity={dimmed ? 0.2 : 0.88}
              >
                {node.mod.name.slice(0, 18)}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
