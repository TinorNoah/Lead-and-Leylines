"use client";

import { useMemo } from "react";

import { schoolTokenVar, type LeylineSchool, type ModRole } from "@/lib/modMeta";
import { getSigilGeometry } from "@/lib/sigilSvg";
import { cn } from "@/lib/utils";

type Props = {
  seed: number;
  school: LeylineSchool;
  role: ModRole;
  dependencyCount: number;
  dependentCount: number;
  name: string;
  className?: string;
  simplified?: boolean;
  desaturated?: boolean;
  showParticles?: boolean;
};

/**
 * Shared procedural SVG renderer for Sigil Circuit cards, drawer header blooms,
 * Codex Index mini glyphs, Bestiary emblems, Quiz cards, and Pillar chapter sigils.
 */
export function SigilCircuitSvg({
  seed,
  school,
  role,
  dependencyCount,
  dependentCount,
  name,
  className,
  simplified = false,
  desaturated = false,
  showParticles = true,
}: Props) {
  const geo = useMemo(
    () =>
      getSigilGeometry({
        seed,
        school,
        role,
        dependencyCount,
        dependentCount,
        name,
      }),
    [seed, school, role, dependencyCount, dependentCount, name],
  );

  const strokeColor = desaturated
    ? "var(--ink-muted)"
    : role === "core"
      ? "var(--mat-gold-leaf)"
      : schoolTokenVar(school);

  const secondaryStroke = desaturated ? "var(--rule-strong)" : schoolTokenVar(school);

  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={cn("overflow-visible select-none", className)}
    >
      {/* Curved ley-traces extending from outer ring toward card perimeter */}
      {!simplified
        ? geo.leyTraces.map((d, idx) => (
            <g key={`trace-${idx}`}>
              <path
                d={d}
                fill="none"
                stroke={secondaryStroke}
                strokeOpacity={0.28}
                strokeWidth="1.15"
              />
              <path
                data-sigil-trace=""
                d={d}
                fill="none"
                stroke={strokeColor}
                strokeOpacity={0.75}
                strokeWidth="1.5"
                strokeDasharray="34 150"
                strokeDashoffset="0"
              />
            </g>
          ))
        : null}

      {/* Chords connecting dependency / dependent nodes */}
      {!simplified && geo.chords.length > 0 ? (
        <g stroke={secondaryStroke} strokeOpacity={0.34} strokeWidth="0.9">
          {geo.chords.map((c, idx) => (
            <line key={`ch-${idx}`} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} />
          ))}
        </g>
      ) : null}

      {/* Outer clockwise rotating ring assembly */}
      <g
        data-sigil-ring-cw=""
        style={{ transformOrigin: "100px 100px" }}
      >
        {geo.rings[0] ? (
          <circle
            cx="100"
            cy="100"
            r={geo.rings[0]}
            fill="none"
            stroke={strokeColor}
            strokeWidth={role === "library" ? "1.1" : "1.5"}
            strokeOpacity={role === "library" ? 0.55 : 0.85}
            strokeDasharray={role === "client" ? "5 4" : undefined}
          />
        ) : null}

        {/* Outer ring nodes (1 per dependent up to 12) */}
        {!simplified
          ? geo.nodes.map((node, idx) => (
              <circle
                key={`nd-${idx}`}
                cx={node.x}
                cy={node.y}
                r="2.7"
                fill="var(--surface)"
                stroke={strokeColor}
                strokeWidth="1.35"
              />
            ))
          : null}

        {!simplified && geo.overflowCount > 0 ? (
          <g transform="translate(166, 30)">
            <rect
              x="-14"
              y="-8"
              width="28"
              height="16"
              rx="8"
              fill="var(--surface)"
              stroke={strokeColor}
              strokeWidth="1"
            />
            <text
              x="0"
              y="3"
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
              fill={strokeColor}
            >
              +{geo.overflowCount}
            </text>
          </g>
        ) : null}
      </g>

      {/* Inner counter-rotating rings & school geometry */}
      <g
        data-sigil-ring-ccw=""
        style={{ transformOrigin: "100px 100px" }}
      >
        {geo.rings.slice(1).map((r, idx) => (
          <circle
            key={`ir-${idx}`}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke={secondaryStroke}
            strokeOpacity={0.62 - idx * 0.14}
            strokeWidth="1.1"
            strokeDasharray={idx === 0 ? "3 3" : undefined}
          />
        ))}

        {geo.innerCircleR ? (
          <circle
            cx="100"
            cy="100"
            r={geo.innerCircleR}
            fill="none"
            stroke={secondaryStroke}
            strokeOpacity={0.65}
            strokeWidth="1.15"
          />
        ) : null}

        {geo.polygonPath ? (
          <path
            d={geo.polygonPath}
            fill="none"
            stroke={secondaryStroke}
            strokeOpacity={simplified ? 0.85 : 0.72}
            strokeWidth={simplified ? "2.4" : "1.25"}
          />
        ) : null}

        {geo.spiralPath ? (
          <path
            d={geo.spiralPath}
            fill="none"
            stroke={secondaryStroke}
            strokeOpacity={simplified ? 0.85 : 0.78}
            strokeWidth={simplified ? "2.4" : "1.3"}
          />
        ) : null}

        {/* Radial SGA rune band spelling the mod's name */}
        {!simplified
          ? geo.runes.map((rune, idx) => (
              <g
                key={`rune-${idx}`}
                data-sigil-rune=""
                opacity={0.46}
                transform={`translate(${rune.x}, ${rune.y}) rotate(${rune.rotateDeg}) translate(-3.5, -3.5) scale(0.7)`}
              >
                <path
                  d={rune.glyph.path}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))
          : null}
      </g>

      {/* Enchanting-table rising glyph particles animated on hover/focus only */}
      {!simplified && showParticles
        ? geo.particles.map((pt, idx) => (
            <g
              key={`pt-${idx}`}
              data-sigil-particle=""
              opacity="0"
              transform={`translate(${pt.x}, ${pt.y})`}
            >
              <path
                d={pt.path}
                fill="none"
                stroke={strokeColor}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))
        : null}
    </svg>
  );
}
