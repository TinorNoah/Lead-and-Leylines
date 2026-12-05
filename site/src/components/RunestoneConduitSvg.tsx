"use client";

import type { ReactNode } from "react";

import { getRunestoneTemplate } from "@/data/runestone-templates";
import { schoolTokenVar, type LeylineSchool, type ModRole } from "@/lib/modMeta";
import { cn } from "@/lib/utils";

const CRYSTAL_CLIP_MAP: Record<LeylineSchool, string> = {
  Arcana: "polygon(50% 15%, 79% 30%, 79% 70%, 50% 85%, 21% 70%, 21% 30%)",
  Craft: "polygon(32% 16%, 68% 16%, 84% 32%, 84% 68%, 68% 84%, 32% 84%, 16% 68%, 16% 32%)",
  Realms: "polygon(50% 14%, 86% 50%, 50% 86%, 14% 50%)",
  Relics: "polygon(50% 15%, 80% 31%, 73% 74%, 50% 86%, 27% 74%, 20% 31%)",
  Wild: "polygon(50% 15%, 77% 30%, 81% 64%, 50% 85%, 19% 64%, 23% 30%)",
  Lore: "polygon(28% 18%, 72% 18%, 83% 50%, 72% 82%, 28% 82%, 17% 50%)",
};

export function getCrystalClipPath(school: LeylineSchool): string {
  return CRYSTAL_CLIP_MAP[school] ?? CRYSTAL_CLIP_MAP.Arcana;
}

export function computePhialFillCount(dependentCount: number): number {
  if (dependentCount <= 0) return 1;
  return Math.min(5, Math.max(1, Math.ceil(Math.log2(dependentCount + 1) * 0.82)));
}

/**
 * 1-5 glass mana phials with log-scale fill of `dependentCount`, concave meniscus curve, and specular highlight.
 * Uses `<use href="#rs-vial-glass">` so total DOM SVG elements stay <= 11.
 */
export function ManaVialsSvg({
  school,
  dependentCount,
  active = false,
  className,
}: {
  school: LeylineSchool;
  dependentCount: number;
  active?: boolean;
  className?: string;
}) {
  const schoolColor = schoolTokenVar(school);
  const phialsLit = computePhialFillCount(dependentCount);

  return (
    <svg
      viewBox="0 0 68 22"
      role="img"
      aria-label={`Linked tomes: ${dependentCount}`}
      data-tooltip={`Linked tomes: ${dependentCount}`}
      className={cn("h-[22px] w-[68px] shrink-0 overflow-visible", className)}
    >
      {Array.from({ length: 5 }, (_, idx) => {
        const vx = idx * 13 + 1;
        const lit = idx < phialsLit;
        // Graduated liquid levels across the 5 vials (log-scale filled)
        const topY = 15.2 - idx * 1.45;
        const liquidD = `M ${vx + 2.2} ${topY} Q ${vx + 6} ${topY + 1.5} ${vx + 9.8} ${topY} L ${vx + 9.8} 17.6 Q ${vx + 9.8} 20.1 ${vx + 6} 20.1 Q ${vx + 2.2} 20.1 ${vx + 2.2} 17.6 Z`;

        return (
          <g key={idx}>
            {lit ? (
              <path
                data-phial-fill=""
                d={liquidD}
                fill={schoolColor}
                fillOpacity={active ? 0.92 : 0.72}
                style={{ transformOrigin: `${vx + 6}px 20px` }}
              />
            ) : null}
            <use href="#rs-vial-glass" x={vx} y="0" width="12" height="22" />
          </g>
        );
      })}
    </svg>
  );
}

type ConduitProps = {
  seed: number;
  school: LeylineSchool;
  role: ModRole;
  dependencyCount: number;
  dependentCount: number;
  active?: boolean;
  reducedMotion?: boolean;
  crystalSize?: number;
  crystalRef?: React.RefObject<HTMLDivElement | null>;
  iconSlot?: ReactNode;
  className?: string;
};

/**
 * Carved runestone conduit channels v2 + enlarged 1.5x faceted crystal + 3 hover-orbiting runes.
 * Base carved 3-layer inset channels reference `#rs-base-*` via `<use>` to keep total card SVG elements < 40.
 */
export function RunestoneConduitSvg({
  seed,
  school,
  role,
  dependencyCount,
  dependentCount,
  active = false,
  reducedMotion = false,
  crystalSize = 94,
  crystalRef,
  iconSlot,
  className,
}: ConduitProps) {
  const tpl = getRunestoneTemplate(school, seed);
  const schoolSlug = school.toLowerCase();
  const schoolColor = schoolTokenVar(school);
  const isCore = role === "core";
  const isLibrary = role === "library";
  const isAddon = role === "addon";
  const lit = active || reducedMotion;

  const activeCount = Math.max(
    isLibrary ? 2 : 3,
    Math.min(tpl.flowGrooves.length, dependencyCount + (dependentCount > 0 ? 1 : 0) + 2),
  );
  const activeGrooves = tpl.flowGrooves.slice(0, activeCount);
  const combinedFlowD = activeGrooves.map((g) => g.d).join(" ");

  const manaStroke = isCore ? "#F2C46D" : schoolColor;
  const inLitCount = Math.min(tpl.inPorts.length, dependencyCount);
  const outLitCount = Math.min(tpl.outPorts.length, dependentCount);

  const inPortsD = tpl.inPorts
    .slice(0, inLitCount)
    .map((p) => `M ${p.x} ${p.y - 3} L ${p.x + 3} ${p.y} L ${p.x} ${p.y + 3} L ${p.x - 3} ${p.y} Z`)
    .join(" ");
  const outPortsD = tpl.outPorts
    .slice(0, outLitCount)
    .map((p) => `M ${p.x} ${p.y - 3} L ${p.x + 3} ${p.y} L ${p.x} ${p.y + 3} L ${p.x - 3} ${p.y} Z`)
    .join(" ");

  const coreInlayD = isCore
    ? `${activeGrooves.slice(0, 3).map((g) => g.d).join(" ")} ${tpl.coreCrackD}`
    : "";

  return (
    <div className={cn("relative w-full select-none", className)}>
      <svg
        viewBox="0 0 260 156"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        {/* Static 3-layer carved inset groove channels from shared SVG sprite (1 DOM node) */}
        <use
          href={`#rs-base-${tpl.id}`}
          x="0"
          y="0"
          width="260"
          height="156"
          style={{
            color: schoolColor,
            opacity: isLibrary ? 0.72 : 0.96,
          }}
        />

        {/* Core rarity: #F2C46D gold-leaf inlay inside carved grooves & cracks (only gold in Leylines) */}
        {isCore && coreInlayD ? (
          <path
            d={coreInlayD}
            fill="none"
            stroke="#F2C46D"
            strokeWidth="1.15"
            strokeDasharray="7 5"
            strokeLinecap="round"
            opacity={lit ? 0.95 : 0.62}
          />
        ) : null}

        {/* Addon rarity: organic conduit groove descending to the bottom edge toward parent */}
        {isAddon ? (
          <>
            <path
              d={tpl.addonExitD}
              fill="none"
              stroke="var(--slab-groove-core)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              data-conduit-flow=""
              data-len={tpl.addonExitLen}
              d={tpl.addonExitD}
              fill="none"
              stroke={manaStroke}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeDasharray={tpl.addonExitLen}
              strokeDashoffset={lit ? 0 : tpl.addonExitLen}
              opacity={lit ? 0.92 : 0}
            />
          </>
        ) : null}

        {/* Combined soft outer mana bloom */}
        <path
          data-conduit-glow=""
          data-len="240"
          d={combinedFlowD}
          fill="none"
          stroke={manaStroke}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeDasharray="240"
          strokeDashoffset={lit ? 0 : 240}
          opacity={lit ? (isLibrary ? 0.14 : 0.28) : 0}
        />

        {/* Directional mana-flood strokes (spiral inward / delta upward / roots upward) */}
        {activeGrooves.map((g, idx) => (
          <path
            key={idx}
            data-conduit-flow=""
            data-len={g.length}
            d={g.d}
            fill="none"
            stroke={manaStroke}
            strokeWidth={isLibrary ? "1.45" : "2.0"}
            strokeLinecap="round"
            strokeDasharray={g.length}
            strokeDashoffset={lit ? 0 : g.length}
            opacity={lit ? (isLibrary ? 0.62 : 0.95) : 0}
          />
        ))}

        {/* Perimeter ports placed around all 4 slab edges (max 2 combined paths) */}
        {inPortsD ? (
          <path d={inPortsD} fill={manaStroke} opacity={lit ? 0.98 : 0.72} />
        ) : null}
        {outPortsD ? (
          <path d={outPortsD} fill={schoolColor} opacity={lit ? 0.98 : 0.72} />
        ) : null}

        {/* Three small runes orbiting the enlarged crystal socket on hover */}
        <g
          data-orbit-ring=""
          style={{ transformOrigin: "130px 74px" }}
          opacity={active && !reducedMotion ? 0.94 : 0}
        >
          {[0, 120, 240].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const rx = Math.round((130 + Math.cos(rad) * 51) * 10) / 10;
            const ry = Math.round((74 + Math.sin(rad) * 51) * 10) / 10;
            return (
              <polygon
                key={deg}
                data-orbit-rune=""
                points="0,-3.8 3.2,0 0,3.8 -3.2,0"
                transform={`translate(${rx}, ${ry})`}
                fill={isCore && idx === 0 ? "#F2C46D" : schoolColor}
              />
            );
          })}
        </g>
      </svg>

      {/* Enlarged ~1.5x Faceted Attunement Crystal Socket with soft radial stone glow beneath */}
      <div
        ref={crystalRef}
        data-crystal-socket=""
        style={{
          left: "50%",
          top: "47.4%",
          width: `${crystalSize}px`,
          height: `${crystalSize}px`,
          transform: "translate(-50%, -50%)",
          color: isCore ? "#F2C46D" : schoolColor,
        }}
        className="pointer-events-none absolute flex items-center justify-center"
      >
        {/* Soft stone glow spreading across the slab under the crystal */}
        <span
          data-crystal-bloom=""
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${schoolColor} 0%, transparent 72%)`,
            opacity: lit ? (isLibrary ? 0.2 : 0.52) : isLibrary ? 0.06 : 0.16,
            transform: lit ? "scale(1.22)" : "scale(1)",
          }}
          className="absolute -inset-6 rounded-full transition-[opacity,transform] duration-300"
        />

        {/* School crystal cut frame */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="relative z-10 h-full w-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
        >
          <use
            href={`#rs-crystal-${schoolSlug}`}
            x="0"
            y="0"
            width="100"
            height="100"
            style={{ color: schoolColor }}
          />
        </svg>

        {/* Mod icon nestled inside crystal table without cropping */}
        {iconSlot ? (
          <div
            style={{ borderColor: `color-mix(in srgb, ${schoolColor} 55%, transparent)` }}
            className="absolute z-20 flex h-[47%] w-[47%] items-center justify-center overflow-hidden rounded-[8px] border bg-background/92 p-[2px] shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          >
            {iconSlot}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Mini faceted crystal glyph for compact codex rows and list view. */
export function MiniSchoolCrystal({
  school,
  core = false,
  className,
}: {
  school: LeylineSchool;
  core?: boolean;
  className?: string;
}) {
  const color = core ? "#F2C46D" : schoolTokenVar(school);
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("h-5 w-5 shrink-0", className)}
      style={{ color }}
    >
      <use href={`#rs-crystal-mini-${school.toLowerCase()}`} x="0" y="0" width="24" height="24" />
    </svg>
  );
}
