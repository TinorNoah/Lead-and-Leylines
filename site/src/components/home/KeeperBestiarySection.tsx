"use client";

import { Eye, Lock, ShieldAlert } from "lucide-react";
import { useState } from "react";

import { MiniSchoolCrystal } from "@/components/RunestoneConduitSvg";
import { KEEPER_BESTIARY } from "@/content/packWorld";
import { getRunestoneTemplate, getSlabClipPath } from "@/data/runestone-templates";
import { schoolTokenVar, type LeylineSchool } from "@/lib/modMeta";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  showSpoilers: boolean;
  onToggleSpoilers: () => void;
};

const TIER_SCHOOLS: readonly LeylineSchool[] = [
  "Craft",
  "Relics",
  "Wild",
  "Realms",
  "Arcana",
  "Lore",
];

// 10 distinct stamped threat-plate geometries (one per Keeper in Lead mode)
const THREAT_PLATES: readonly { hull: string; inner: string }[] = [
  { hull: "M18 2 L32 10 V26 L18 34 L4 26 V10 Z", inner: "M18 8 L26 18 L18 28 L10 18 Z" },
  { hull: "M4 6 H32 L28 30 H8 Z", inner: "M10 12 H26 V24 H10 Z" },
  { hull: "M18 2 L34 18 L18 34 L2 18 Z", inner: "M18 9 L27 18 L18 27 L9 18 Z" },
  { hull: "M6 4 H30 L34 18 L30 32 H6 L2 18 Z", inner: "M11 10 H25 V26 H11 Z" },
  { hull: "M18 3 L33 12 L27 32 H9 L3 12 Z", inner: "M18 9 L26 16 L22 27 H14 L10 16 Z" },
  { hull: "M10 3 H26 L33 10 V26 L26 33 H10 L3 26 V10 Z", inner: "M13 13 H23 V23 H13 Z" },
  { hull: "M3 10 L18 2 L33 10 L29 31 L18 34 L7 31 Z", inner: "M10 14 H26 L18 27 Z" },
  { hull: "M5 5 H31 V23 L18 34 L5 23 Z", inner: "M11 10 H25 V20 L18 27 L11 20 Z" },
  { hull: "M18 2 L24 12 L34 14 L26 23 L28 34 L18 28 L8 34 L10 23 L2 14 L12 12 Z", inner: "M18 11 L23 19 L18 26 L13 19 Z" },
  { hull: "M4 4 H32 V32 H4 Z", inner: "M18 7 L29 18 L18 29 L7 18 Z" },
];

function ThreatPlateEmblem({
  index,
  masked,
  active,
}: {
  index: number;
  masked: boolean;
  active: boolean;
}) {
  const shape = THREAT_PLATES[index % THREAT_PLATES.length]!;
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className="h-9 w-9 shrink-0">
      <path
        d={shape.hull}
        fill="var(--surface-alt)"
        stroke={masked ? "var(--mode-signal)" : active ? "var(--accent-text)" : "var(--accent)"}
        strokeWidth="1.5"
      />
      <path
        d={shape.inner}
        fill="none"
        stroke="var(--rule-strong)"
        strokeWidth="1"
        strokeDasharray={active ? undefined : "2 2"}
      />
      <text
        x="18"
        y="21"
        textAnchor="middle"
        fontSize="8"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--foreground)"
      >
        {masked ? "??" : String(index + 1).padStart(2, "0")}
      </text>
    </svg>
  );
}

// 10 distinct v2 carved runestone sigils (Leylines mode — school groove silhouette + crystal)
function RunestoneKeeperEmblem({
  index,
  school,
  masked,
  active,
}: {
  index: number;
  school: LeylineSchool;
  masked: boolean;
  active: boolean;
}) {
  const isCore = !masked && index >= 7;
  const color = masked ? "var(--rule-strong)" : isCore ? "#F2C46D" : schoolTokenVar(school);
  const tpl = getRunestoneTemplate(school, index + 11);
  const clip = getSlabClipPath(index);

  return (
    <div
      style={{ clipPath: clip }}
      className={cn(
        "relative h-11 w-11 shrink-0 p-[1.5px]",
        active && !masked ? "bg-accent" : isCore ? "bg-[#F2C46D]/70" : "runestone-slab-shell",
      )}
    >
      <div
        style={{ clipPath: clip }}
        className="runestone-slab-inner relative flex h-full w-full items-center justify-center overflow-hidden"
      >
        <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-35" />
        <svg
          viewBox="0 0 260 156"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ color, opacity: active ? 0.95 : 0.65 }}
        >
          <use href={`#rs-base-${tpl.id}`} x="0" y="0" width="260" height="156" />
          {active && !masked ? (
            <path
              d={tpl.flowGrooves.slice(0, 2).map((g) => g.d).join(" ")}
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.78"
            />
          ) : null}
        </svg>
        <MiniSchoolCrystal
          school={school}
          core={isCore}
          className="relative z-10 h-5 w-5"
        />
      </div>
    </div>
  );
}

/**
 * 10 Armageddon & Endgame Keeper bosses rendered with 10 unique Lead Threat-Plate Emblems
 * or 10 unique Leylines carved Runestone Sigils, with keyboard-operable hover/focus insight reveals.
 */
export function KeeperBestiarySection({ mode, showSpoilers, onToggleSpoilers }: Props) {
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const isLead = mode === "lead";
  const isDev = process.env.NODE_ENV !== "production";

  return (
    <section id="keeper-bestiary" aria-labelledby="keeper-bestiary-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            {isLead ? "HOSTILE CLEARANCE ARCHIVE // 10 KEEPERS" : "Bestiary of the Ten Seals"}
          </p>
          <h2 id="keeper-bestiary-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {isLead ? "Keeper Threat Dossiers" : "The Sovereign Wardens"}
          </h2>
          <p className="text-[15px] text-muted">
            {isLead
              ? "Every tier advancement and dimensional portal locks behind an Armageddon Keeper. Hover or focus any dossier to inspect its clearance gate."
              : "Ten Major Arcana sentinels stand between Bastion Zero and the Omniversal Recompiler Core. Hover or focus a tablet to trace its seal."}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSpoilers}
          aria-pressed={showSpoilers}
          className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-accent-border bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent-text transition-colors hover:bg-accent/20"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showSpoilers ? "Hide Hardmode dossiers" : "Unseal Keepers VIII–X"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {KEEPER_BESTIARY.map((keeper, idx) => {
          const masked = Boolean(keeper.spoiler && !showSpoilers);
          const keeperSchool = TIER_SCHOOLS[idx % TIER_SCHOOLS.length]!;
          const active = revealedId === keeper.id;

          return (
            <article
              key={keeper.id}
              tabIndex={0}
              data-revealed={active ? "true" : "false"}
              onMouseEnter={() => setRevealedId(keeper.id)}
              onMouseLeave={() => setRevealedId((prev) => (prev === keeper.id ? null : prev))}
              onFocus={() => setRevealedId(keeper.id)}
              onBlur={() => setRevealedId((prev) => (prev === keeper.id ? null : prev))}
              onClick={() => setRevealedId((prev) => (prev === keeper.id ? null : keeper.id))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setRevealedId((prev) => (prev === keeper.id ? null : keeper.id));
                }
              }}
              data-tooltip={isDev && !masked ? `Dev Advancement ID: ${keeper.advancementId}` : undefined}
              style={!isLead ? { clipPath: getSlabClipPath(idx) } : undefined}
              className={cn(
                "group relative flex cursor-pointer flex-col justify-between overflow-hidden outline-none transition-[border-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-accent",
                isLead
                  ? "border border-rule bg-surface p-4 hover:border-accent-border"
                  : "runestone-slab-shell p-[1.5px]",
                isLead && active && "border-accent shadow-[var(--shadow-card-hover)]",
              )}
            >
              <div
                style={!isLead ? { clipPath: getSlabClipPath(idx) } : undefined}
                className={cn(
                  "relative flex h-full w-full flex-col justify-between",
                  !isLead && "runestone-slab-inner p-4",
                )}
              >
              {!isLead ? (
                <>
                  <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-30" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-[5px] border border-rule/45" />
                </>
              ) : null}

              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  {isLead ? (
                    <ThreatPlateEmblem index={idx} masked={masked} active={active} />
                  ) : (
                    <RunestoneKeeperEmblem
                      index={idx}
                      school={keeperSchool}
                      masked={masked}
                      active={active}
                    />
                  )}

                  <div className="text-right font-mono text-[10px]">
                    <div className="text-accent-text">{isLead ? keeper.threatClass : keeper.tier}</div>
                    {keeper.spoiler ? (
                      <span className="inline-flex items-center gap-1 text-mode-signal-text">
                        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>Act II–III</span>
                      </span>
                    ) : null}
                  </div>
                </div>

                <div>
                  <h3 className="mode-display text-xl leading-tight text-foreground">
                    {masked
                      ? isLead
                        ? "[REDACTED THREAT]"
                        : "Veiled Arcana"
                      : isLead
                        ? keeper.name
                        : keeper.arcanaTitle}
                  </h3>
                  {!masked && !isLead ? (
                    <p className="mt-0.5 font-mono text-[11px] text-accent-text">{keeper.name}</p>
                  ) : null}
                </div>

                {masked ? (
                  <div className="space-y-1.5 border border-dashed border-rule-strong bg-background/60 p-2.5 text-xs text-muted">
                    <div className="flex items-center gap-1 font-mono text-[10px] text-mode-signal-text">
                      <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                      <span>{keeper.tier} · SPOILER SEAL</span>
                    </div>
                    <p>Unlock above to reveal Acts II–III endgame Keeper intel.</p>
                  </div>
                ) : (
                  <p className={cn("text-xs leading-relaxed text-muted", !isLead && "font-ley-display text-[13.5px] not-italic")}>
                    {keeper.lore}
                  </p>
                )}
              </div>

              <div className="relative z-10 mt-4 border-t border-rule/80 pt-2.5 font-mono text-[10px] text-muted">
                <div className="truncate text-foreground/85">{keeper.realm}</div>
                {active && !masked ? (
                  <div className="mt-1.5 border-t border-dashed border-accent-border/50 pt-1.5 text-accent-text">
                    {isLead ? `GATE // ${keeper.tier}` : `SEAL // ${keeperSchool} Focus`}
                  </div>
                ) : null}
              </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
