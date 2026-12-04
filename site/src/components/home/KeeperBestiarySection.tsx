"use client";

import { Eye, Lock, ShieldAlert, Skull } from "lucide-react";

import { KEEPER_BESTIARY } from "@/content/packWorld";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  showSpoilers: boolean;
  onToggleSpoilers: () => void;
};

/** 10 Armageddon & Endgame Keeper bosses rendered as Redacted Dossiers or Major Arcana. */
export function KeeperBestiarySection({ mode, showSpoilers, onToggleSpoilers }: Props) {
  const isLead = mode === "lead";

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
        {KEEPER_BESTIARY.map((keeper) => {
          const masked = Boolean(keeper.spoiler && !showSpoilers);

          return (
            <article
              key={keeper.id}
              className={cn(
                "flex flex-col justify-between border p-4 transition-colors",
                isLead
                  ? "border-rule bg-surface hover:border-accent-border"
                  : "rounded-2xl border-rule/80 bg-surface/85 hover:border-accent-border/75",
              )}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-accent-text">
                    {isLead ? keeper.threatClass : keeper.tier}
                  </span>
                  {keeper.spoiler ? (
                    <Lock className="h-3.5 w-3.5 text-mode-signal" aria-hidden="true" />
                  ) : (
                    <Skull className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  )}
                </div>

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
                  <p className="font-mono text-[11px] text-accent-text">{keeper.name}</p>
                ) : null}

                {masked ? (
                  <div className="space-y-1.5 border border-dashed border-rule-strong bg-background/60 p-2.5 text-xs text-muted">
                    <div className="flex items-center gap-1 font-mono text-[10px] text-mode-signal">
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
                {!masked ? (
                  <div className="mt-0.5 truncate opacity-80">{keeper.advancementId}</div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
