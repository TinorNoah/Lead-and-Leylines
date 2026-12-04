"use client";

import { Eye, Lock, ShieldAlert } from "lucide-react";

import { SigilCircuitSvg } from "@/components/SigilCircuitSvg";
import { KEEPER_BESTIARY } from "@/content/packWorld";
import type { LeylineSchool } from "@/lib/modMeta";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  showSpoilers: boolean;
  onToggleSpoilers: () => void;
};

const TIER_SCHOOLS: readonly LeylineSchool[] = ["Craft", "Relics", "Wild", "Realms", "Arcana"];

function ThreatPlateEmblem({ index, masked }: { index: number; masked: boolean }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className="h-8 w-8 shrink-0">
      <polygon
        points="18,2 32,10 32,26 18,34 4,26 4,10"
        fill="var(--surface-alt)"
        stroke={masked ? "var(--mode-signal)" : "var(--accent)"}
        strokeWidth="1.5"
      />
      <circle
        cx="18"
        cy="18"
        r="7"
        fill="none"
        stroke="var(--rule-strong)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <text
        x="18"
        y="21"
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--foreground)"
      >
        {masked ? "??" : String(index + 1).padStart(2, "0")}
      </text>
    </svg>
  );
}

/**
 * 10 Armageddon & Endgame Keeper bosses rendered with Lead Threat-Plate Emblems
 * or Leylines Major Arcana Sigils. Raw internal advancement IDs stay hidden in dev-only tooltips.
 */
export function KeeperBestiarySection({ mode, showSpoilers, onToggleSpoilers }: Props) {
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
              ? "Every tier advancement and dimensional portal locks behind an Armageddon Keeper. Later Hardmode dossiers remain redacted by default."
              : "Ten Major Arcana sentinels stand between Bastion Zero and the Omniversal Recompiler Core."}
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

          return (
            <article
              key={keeper.id}
              title={isDev && !masked ? `Dev Advancement ID: ${keeper.advancementId}` : undefined}
              className={cn(
                "flex flex-col justify-between border p-4 transition-colors",
                isLead
                  ? "border-rule bg-surface hover:border-accent-border"
                  : "rounded-2xl border-rule/80 bg-surface/85 hover:border-accent-border/75",
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  {isLead ? (
                    <ThreatPlateEmblem index={idx} masked={masked} />
                  ) : (
                    <div className="h-9 w-9 shrink-0">
                      <SigilCircuitSvg
                        seed={idx * 7919 + 313}
                        school={keeperSchool}
                        role="core"
                        dependencyCount={2}
                        dependentCount={idx + 2}
                        name={keeper.name}
                        simplified
                        desaturated={masked}
                        showParticles={false}
                        className="h-9 w-9"
                      />
                    </div>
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
                  <p className="text-xs leading-relaxed text-muted">{keeper.lore}</p>
                )}
              </div>

              <div className="mt-4 border-t border-rule/80 pt-2.5 font-mono text-[10px] text-muted">
                <div className="truncate text-foreground/85">{keeper.realm}</div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
