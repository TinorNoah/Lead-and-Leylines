"use client";

import type { ReactNode } from "react";

import { getRunestoneTemplate } from "@/data/runestone-templates";
import { schoolTokenVar, type LeylineSchool, type ModRole } from "@/lib/modMeta";
import { cn } from "@/lib/utils";

const CRYSTAL_CLIP_MAP: Record<LeylineSchool, string> = {
  Arcana: "polygon(50% 15%, 72% 30%, 72% 70%, 50% 85%, 28% 70%, 28% 30%)",
  Craft: "polygon(34% 17%, 66% 17%, 83% 34%, 83% 66%, 66% 83%, 34% 83%, 17% 66%, 17% 34%)",
  Realms: "polygon(50% 16%, 74% 41%, 50% 82%, 26% 41%)",
  Relics: "polygon(50% 16%, 73% 33%, 65% 74%, 50% 84%, 35% 74%, 27% 33%)",
  Wild: "polygon(50% 17%, 69% 34%, 73% 60%, 50% 83%, 27% 60%, 31% 34%)",
  Lore: "polygon(30% 19%, 70% 19%, 77% 50%, 70% 81%, 30% 81%, 23% 50%)",
};

export function getCrystalClipPath(school: LeylineSchool): string {
  return CRYSTAL_CLIP_MAP[school] ?? CRYSTAL_CLIP_MAP.Arcana;
}

type ConduitProps = {
  seed: number;
  school: LeylineSchool;
  role: ModRole;
  dependencyCount: number;
  dependentCount: number;
  active?: boolean;
  reducedMotion?: boolean;
  crystalRef?: React.RefObject<HTMLDivElement | null>;
  iconSlot?: ReactNode;
  className?: string;
};

/**
 * Carved runestone conduit channels + faceted school crystal socket + 3 hover-orbiting runes.
 * Base carved grooves reference the pre-generated `#rs-base-*` SVG sprite via `<use>`.
 */
export function RunestoneConduitSvg({
  seed,
  school,
  role,
  dependencyCount,
  dependentCount,
  active = false,
  reducedMotion = false,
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

  const activeLeftCount = Math.max(1, Math.min(4, dependencyCount));
  const activeRightCount = Math.max(1, Math.min(4, dependentCount));
  const activeLeft = tpl.leftGrooves.slice(0, activeLeftCount);
  const activeRight = tpl.rightGrooves.slice(0, activeRightCount);
  const activeGrooves = [...activeLeft, ...activeRight];

  const manaStroke = isCore ? "var(--rarity-core)" : schoolColor;
  const uid = `${seed.toString(36)}-${schoolSlug}`;

  return (
    <div className={cn("relative w-full select-none", className)}>
      <svg
        viewBox="0 0 260 132"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={`rs-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={manaStroke} stopOpacity="0.45" />
            <stop offset="50%" stopColor={manaStroke} stopOpacity="1" />
            <stop offset="100%" stopColor={schoolColor} stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Static carved inset groove channels from shared SVG sprite */}
        <use
          href={`#rs-base-${tpl.id}`}
          x="0"
          y="0"
          width="260"
          height="132"
          style={{
            color: "var(--mat-slab-groove)",
            opacity: isLibrary ? 0.65 : 0.9,
          }}
        />

        {/* Core rarity: subtle gold-leaf inlay + faint crack of light (only gold in Leylines) */}
        {isCore ? (
          <g opacity={active ? 0.92 : 0.52}>
            {activeGrooves.map((g, i) => (
              <path
                key={`gold-${i}`}
                d={g.d}
                fill="none"
                stroke="var(--rarity-core)"
                strokeWidth="0.9"
                strokeDasharray="6 5"
                strokeLinecap="round"
              />
            ))}
            <path
              d={tpl.coreCrackD}
              fill="none"
              stroke="var(--rarity-core)"
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity={active ? 0.95 : 0.65}
            />
          </g>
        ) : null}

        {/* Addon rarity: conduit groove exiting the bottom edge toward parent */}
        {isAddon ? (
          <g>
            <path
              d={tpl.addonExitD}
              fill="none"
              stroke="var(--mat-slab-groove)"
              strokeWidth="3.6"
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
              strokeDashoffset={reducedMotion && active ? 0 : tpl.addonExitLen}
              opacity={reducedMotion && active ? 0.9 : 0}
            />
          </g>
        ) : null}

        {/* Luminous mana-flood paths (animated from ports -> crystal on hover/focus) */}
        {activeGrooves.map((g, idx) => (
          <g key={`flow-${idx}`}>
            {/* Soft outer bloom stroke */}
            <path
              data-conduit-glow=""
              data-len={g.length}
              d={g.d}
              fill="none"
              stroke={manaStroke}
              strokeWidth="4.4"
              strokeLinecap="round"
              strokeDasharray={g.length}
              strokeDashoffset={reducedMotion && active ? 0 : g.length}
              opacity={reducedMotion && active ? (isLibrary ? 0.14 : 0.28) : 0}
            />
            {/* Crisp luminous mana core */}
            <path
              data-conduit-flow=""
              data-len={g.length}
              d={g.d}
              fill="none"
              stroke={`url(#rs-grad-${uid})`}
              strokeWidth={isLibrary ? "1.45" : "2.05"}
              strokeLinecap="round"
              strokeDasharray={g.length}
              strokeDashoffset={reducedMotion && active ? 0 : g.length}
              opacity={reducedMotion && active ? (isLibrary ? 0.62 : 0.96) : 0}
            />
          </g>
        ))}

        {/* Edge port notch sockets aligned with left/right grooves */}
        {tpl.leftGrooves.map((g, idx) => {
          const lit = idx < dependencyCount;
          return (
            <rect
              key={`lp-${idx}`}
              x="0"
              y={g.portY - 3}
              width="5"
              height="6"
              rx="1"
              fill={lit ? (isCore ? "var(--rarity-core)" : schoolColor) : "var(--mat-slab-groove)"}
              opacity={lit ? (active ? 1 : 0.72) : 0.35}
            />
          );
        })}
        {tpl.rightGrooves.map((g, idx) => {
          const lit = idx < dependentCount;
          return (
            <rect
              key={`rp-${idx}`}
              x="255"
              y={g.portY - 3}
              width="5"
              height="6"
              rx="1"
              fill={lit ? schoolColor : "var(--mat-slab-groove)"}
              opacity={lit ? (active ? 1 : 0.72) : 0.35}
            />
          );
        })}

        {/* Three small runes orbiting the crystal socket on hover */}
        <g
          data-orbit-ring=""
          style={{ transformOrigin: "130px 56px" }}
          opacity={active && !reducedMotion ? 0.92 : 0}
        >
          {[0, 120, 240].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const rx = Math.round((130 + Math.cos(rad) * 35) * 10) / 10;
            const ry = Math.round((56 + Math.sin(rad) * 35) * 10) / 10;
            return (
              <g
                key={deg}
                data-orbit-rune=""
                transform={`translate(${rx}, ${ry})`}
              >
                <polygon
                  points="0,-3.5 3,0 0,3.5 -3,0"
                  fill={isCore && idx === 0 ? "var(--rarity-core)" : schoolColor}
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Upper-third faceted Attunement Crystal Socket */}
      <div
        ref={crystalRef}
        data-crystal-socket=""
        style={{
          left: "50%",
          top: "42.4%",
          transform: "translate(-50%, -50%)",
          color: isCore ? "var(--rarity-core)" : schoolColor,
        }}
        className="pointer-events-none absolute flex h-[62px] w-[62px] items-center justify-center"
      >
        {/* Facet aura glow */}
        <span
          data-crystal-bloom=""
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${schoolColor} 0%, transparent 70%)`,
            opacity: active ? (isLibrary ? 0.18 : 0.44) : isLibrary ? 0.04 : 0.14,
          }}
          className="absolute -inset-2 rounded-full transition-opacity duration-300"
        />

        {/* School crystal cut frame */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="relative z-10 h-full w-full drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
        >
          <use
            href={`#rs-crystal-${schoolSlug}`}
            x="0"
            y="0"
            width="100"
            height="100"
            style={{ color: schoolColor }}
          />
          {isCore ? (
            <polygon
              points="50,7 84,26 84,74 50,93 16,74 16,26"
              fill="none"
              stroke="var(--rarity-core)"
              strokeWidth="1.2"
              opacity="0.7"
            />
          ) : null}
        </svg>

        {/* Mod icon nestled inside crystal facets */}
        {iconSlot ? (
          <div
            style={{ clipPath: getCrystalClipPath(school) }}
            className="absolute inset-[10px] z-20 flex items-center justify-center overflow-hidden bg-background/75"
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
  const color = core ? "var(--rarity-core)" : schoolTokenVar(school);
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
