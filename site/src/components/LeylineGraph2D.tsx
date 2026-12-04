"use client";

import { useMemo, useState } from "react";

import { getGraphNodeHex } from "@/lib/categoryThemes";
import { getDependencyChain, type LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import { readGraphTokens } from "@/lib/graphTokens";
import { useReducedMotionPreference, type DualityMode, type SiteTheme } from "@/lib/preferences";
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

function buildSchematicPath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = round2((x1 + x2) / 2);
  return `M ${x1} ${y1} L ${mx} ${y1} L ${mx} ${y2} L ${x2} ${y2}`;
}

function buildConstellationPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  index: number,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const dir = index % 2 === 0 ? 1 : -1;
  const bend = Math.min(34, len * 0.16) * dir;
  const cx = round2((x1 + x2) / 2 - (dy / len) * bend);
  const cy = round2((y1 + y2) / 2 + (dx / len) * bend);
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export function LeylineGraph2D({
  graph,
  mode,
  siteTheme = "dark",
  onSelectMod,
  onHoverMod,
  highlightedId = null,
}: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [, , reducedMotion] = useReducedMotionPreference();
  const activeId = hoveredId ?? highlightedId;
  const isLead = mode === "lead";

  const { projectedNodes, projectedEdges, labelPositions } = useMemo(() => {
    const raw = graph.nodes.map((node) => {
      const nx = mode === "leyline" ? node.constellationX : node.x;
      const ny = mode === "leyline" ? node.constellationY : node.y;
      const nz = mode === "leyline" ? node.constellationZ : node.z;
      const rx = nx * COS_Y - nz * SIN_Y;
      const rz = nx * SIN_Y + nz * COS_Y;
      const ry = ny * COS_X - rz * SIN_X;
      const depth = ny * SIN_X + rz * COS_X;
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
  }, [graph, mode]);

  const activeChain = useMemo(
    () => (activeId ? getDependencyChain(activeId, graph, 2) : null),
    [activeId, graph],
  );

  const tokens = useMemo(() => readGraphTokens(mode, siteTheme), [mode, siteTheme]);
  const isLight = siteTheme === "light";
  const linkBaseColor = tokens.link;
  const highlightColor = tokens.highlight;
  const pulseColor = tokens.pulse;
  const accentRing = tokens.halo;
  const strokeRing = tokens.ring;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Static dependency diagram of ${graph.nodes.length} mods and ${graph.edges.length} links`}
    >
      {projectedEdges.map(({ edge, from, to, index }) => {
        const highlighted = activeChain?.edgeIndices.has(index) ?? false;
        const dimmed = Boolean(activeChain) && !highlighted;
        const d = isLead
          ? buildSchematicPath(from.sx, from.sy, to.sx, to.sy)
          : buildConstellationPath(from.sx, from.sy, to.sx, to.sy, index);
        return (
          <g key={`${edge.source}-${edge.target}`}>
            <path
              d={d}
              fill="none"
              stroke={highlighted ? highlightColor : linkBaseColor}
              strokeWidth={highlighted ? 1.85 : isLead ? 1.0 : 0.95}
              strokeOpacity={dimmed ? 0.08 : highlighted ? 0.92 : isLight ? 0.34 : 0.28}
            />
            {highlighted && !reducedMotion ? (
              <path
                d={d}
                fill="none"
                stroke={pulseColor}
                strokeWidth={2.2}
                strokeLinecap={isLead ? "square" : "round"}
                className="graph-pulse-edge"
              />
            ) : !isLead && highlighted ? (
              <path
                d={d}
                fill="none"
                stroke={pulseColor}
                strokeOpacity={0.35}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
            ) : null}
          </g>
        );
      })}

      {projectedNodes.map(({ node, sx, sy, r }) => {
        const isHovered = activeId === node.id;
        const inChain = activeChain?.nodeIds.has(node.id) ?? false;
        const dimmed = Boolean(activeChain) && !inChain;
        const isHub = node.downstreamCount >= 3 || node.degree >= 5;
        const catHex = getGraphNodeHex(node.mod.category, mode, siteTheme);
        const radius = isHovered ? round2(r + 2) : r;
        const fill = inChain ? highlightColor : catHex;
        const fillOpacity = dimmed ? 0.16 : isHovered ? 1 : isHub ? 0.98 : 0.88;
        const stroke = inChain ? strokeRing : isHub ? accentRing : strokeRing;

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
            {isLead ? (
              <rect
                x={round2(-radius * 0.92)}
                y={round2(-radius * 0.92)}
                width={round2(radius * 1.84)}
                height={round2(radius * 1.84)}
                rx={1.2}
                transform={isHub ? "rotate(45)" : undefined}
                fill={fill}
                fillOpacity={fillOpacity}
                stroke={stroke}
                strokeWidth={inChain ? 1.4 : isHub ? 1.6 : 0.7}
              />
            ) : (
              <>
                {isHub && !dimmed ? (
                  <>
                    <circle
                      r={round2(radius + 3.4 + Math.min(3, node.downstreamCount * 0.25))}
                      fill="none"
                      stroke={accentRing}
                      strokeOpacity={inChain ? 0.85 : 0.48}
                      strokeWidth={inChain ? 1.3 : 0.9}
                    />
                    <circle
                      r={round2(radius + 6.8 + Math.min(4, node.downstreamCount * 0.3))}
                      fill={pulseColor}
                      fillOpacity={inChain ? 0.22 : 0.08}
                    />
                  </>
                ) : null}
                <circle
                  r={radius}
                  fill={fill}
                  fillOpacity={fillOpacity}
                  stroke={stroke}
                  strokeWidth={inChain ? 1.4 : isHub ? 1.5 : 0.7}
                  className={!isLead && !reducedMotion && !activeChain ? "animate-pulse" : undefined}
                />
              </>
            )}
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
            className={cnLabelClass(isLead)}
            opacity={activeChain ? 1 : 0.92}
          >
            {label.text}
          </text>
        );
      })}
    </svg>
  );
}

function cnLabelClass(isLead: boolean): string {
  return isLead
    ? "pointer-events-none fill-foreground font-mono text-xs font-medium uppercase"
    : "pointer-events-none fill-foreground font-display text-[13px] font-semibold italic";
}
