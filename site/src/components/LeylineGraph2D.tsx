"use client";

import { useMemo, useState } from "react";

import { getGraphNodeHex } from "@/lib/categoryThemes";
import { getDependencyChain, type LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import type { DualityMode, SiteTheme } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  graph: LeylineGraph;
  mode: DualityMode;
  siteTheme?: SiteTheme;
  onSelectMod: (mod: EnrichedMod) => void;
  onHoverMod?: (mod: EnrichedMod | null) => void;
  highlightedId?: string | null;
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

const VIEW_W = 680;
const VIEW_H = 460;
const PAD_X = 36;
const PAD_Y = 30;

// Deterministic isometric rotation matching the initial 3D camera orientation.
const YAW = 0.35;
const PITCH = 0.16;
const COS_Y = Math.cos(YAW);
const SIN_Y = Math.sin(YAW);
const COS_X = Math.cos(PITCH);
const SIN_X = Math.sin(PITCH);

export function LeylineGraph2D({
  graph,
  mode,
  siteTheme = "dark",
  onSelectMod,
  onHoverMod,
  highlightedId = null,
}: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId ?? highlightedId;

  const { projectedNodes, projectedEdges, labelPositions } = useMemo(() => {
    const raw = graph.nodes.map((node) => {
      const rx = node.x * COS_Y - node.z * SIN_Y;
      const rz = node.x * SIN_Y + node.z * COS_Y;
      const ry = node.y * COS_X - rz * SIN_X;
      const depth = node.y * SIN_X + rz * COS_X;
      return { node, rx, ry, depth };
    });

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const item of raw) {
      if (item.rx < minX) minX = item.rx;
      if (item.rx > maxX) maxX = item.rx;
      if (item.ry < minY) minY = item.ry;
      if (item.ry > maxY) maxY = item.ry;
    }

    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const scale = Math.min((VIEW_W - PAD_X * 2) / spanX, (VIEW_H - PAD_Y * 2) / spanY);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    const mapped = raw
      .map(({ node, rx, ry, depth }) => ({
        node,
        depth,
        sx: round2(VIEW_W / 2 + (rx - midX) * scale),
        sy: round2(VIEW_H / 2 - (ry - midY) * scale),
        r: round2(Math.min(11.5, Math.max(3.0, 3.0 + Math.log1p(node.downstreamCount) * 2.3))),
      }))
      // Painter's order: far nodes first
      .sort((a, b) => a.depth - b.depth);

    const byId = new Map(mapped.map((m) => [m.node.id, m]));
    const edges = graph.edges
      .map((edge, index) => ({
        index,
        edge,
        from: byId.get(edge.source),
        to: byId.get(edge.target),
      }))
      .filter(
        (item): item is {
          index: number;
          edge: typeof item.edge;
          from: NonNullable<typeof item.from>;
          to: NonNullable<typeof item.to>;
        } => Boolean(item.from && item.to),
      );

    // Label top 12 hubs with greedy bounding-box collision avoidance (4px padding).
    const top12Ids = graph.topHubIds.slice(0, 12);
    const placed: Array<{ left: number; right: number; top: number; bottom: number }> = [];
    const labels = new Map<string, { lx: number; ly: number; text: string }>();

    for (const id of top12Ids) {
      const p = byId.get(id);
      if (!p) continue;
      const text = displayName(p.node.mod.name);
      const boxW = Math.max(48, text.length * 7.1 + 14);
      const boxH = 18;
      const lx = round2(Math.max(boxW / 2 + 8, Math.min(VIEW_W - boxW / 2 - 8, p.sx)));
      const preferBelow = p.sy < 54;
      const ly = round2(preferBelow ? p.sy + p.r + 14 : p.sy - p.r - 9);

      const candidate = {
        left: lx - boxW / 2 - 4,
        right: lx + boxW / 2 + 4,
        top: ly - boxH / 2 - 4,
        bottom: ly + boxH / 2 + 4,
      };

      const collides = placed.some(
        (box) =>
          candidate.left < box.right &&
          candidate.right > box.left &&
          candidate.top < box.bottom &&
          candidate.bottom > box.top,
      );
      if (collides) continue;

      placed.push(candidate);
      labels.set(id, { lx, ly, text });
    }

    return { projectedNodes: mapped, projectedEdges: edges, labelPositions: labels };
  }, [graph]);

  const activeChain = useMemo(
    () => (activeId ? getDependencyChain(activeId, graph, 2) : null),
    [activeId, graph],
  );

  const isLight = siteTheme === "light";
  const linkBaseColor = isLight ? "#2b2a26" : mode === "leyline" ? "#8b6ef3" : "#c99b42";
  const highlightColor = isLight ? "#005f78" : mode === "leyline" ? "#22d3ee" : "#e2b540";
  const accentRing = isLight ? "#2b2a26" : mode === "leyline" ? "#c4b5fd" : "#f0c65a";
  const strokeRing = isLight ? "#f7f8f5" : "#192328";

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Static dependency constellation of ${graph.nodes.length} mods and ${graph.edges.length} links`}
    >
      {projectedEdges.map(({ edge, from, to, index }) => {
        const highlighted = activeChain?.edgeIndices.has(index) ?? false;
        const dimmed = Boolean(activeChain) && !highlighted;
        return (
          <line
            key={`${edge.source}-${edge.target}`}
            x1={from.sx}
            y1={from.sy}
            x2={to.sx}
            y2={to.sy}
            stroke={highlighted ? highlightColor : linkBaseColor}
            strokeWidth={highlighted ? 1.8 : 0.9}
            strokeOpacity={dimmed ? 0.08 : highlighted ? 0.9 : isLight ? 0.35 : 0.28}
          />
        );
      })}

      {projectedNodes.map(({ node, sx, sy, r }) => {
        const isHovered = activeId === node.id;
        const inChain = activeChain?.nodeIds.has(node.id) ?? false;
        const dimmed = Boolean(activeChain) && !inChain;
        const isHub = node.downstreamCount >= 3 || node.degree >= 5;
        const catHex = getGraphNodeHex(node.mod.category, mode, siteTheme);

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
            <circle r={round2(r + 5)} fill="transparent" />
            <circle
              r={isHovered ? round2(r + 2) : r}
              fill={inChain ? highlightColor : catHex}
              fillOpacity={dimmed ? 0.16 : isHovered ? 1 : isHub ? 0.98 : 0.88}
              stroke={inChain ? strokeRing : isHub ? accentRing : strokeRing}
              strokeWidth={inChain ? 1.4 : isHub ? 1.6 : 0.7}
            />
          </g>
        );
      })}

      {projectedNodes.map(({ node }) => {
        const label = labelPositions.get(node.id);
        if (!label) return null;
        const inChain = activeChain?.nodeIds.has(node.id) ?? false;
        const dimmed = Boolean(activeChain) && !inChain;
        if (dimmed) return null;

        return (
          <text
            key={`lbl-${node.id}`}
            x={label.lx}
            y={label.ly}
            textAnchor="middle"
            paintOrder="stroke"
            stroke={strokeRing}
            strokeWidth={3.2}
            strokeLinejoin="round"
            className="pointer-events-none fill-foreground font-mono text-xs font-medium"
            opacity={activeChain ? 1 : 0.9}
          >
            {label.text}
          </text>
        );
      })}
    </svg>
  );
}
