"use client";

import { Eye, EyeOff, Lock, ShieldAlert } from "lucide-react";
import { useState } from "react";

import type { ModeCopy } from "@/content/modes";
import { PROGRESSION_STAGES } from "@/content/packStory";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeCopy["home"]["progression"];
};

export function ProgressionSection({ mode, copy }: Props) {
  const [showSpoilers, setShowSpoilers] = useState(false);
  const isLead = mode === "lead";

  return (
    <section id="progression" aria-labelledby="progression-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
          <h2 id="progression-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {copy.title}
          </h2>
          <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowSpoilers((prev) => !prev)}
          aria-pressed={showSpoilers}
          className="mode-control inline-flex cursor-pointer items-center gap-2 border border-accent-border bg-accent-soft px-3.5 py-2 font-mono text-xs font-medium text-accent-text transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {showSpoilers ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{showSpoilers ? copy.spoilerHide : copy.spoilerPrompt}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {PROGRESSION_STAGES.map((stage) => {
          const masked = Boolean(stage.spoiler && !showSpoilers);

          return (
            <article
              key={stage.id}
              className={cn(
                "mode-card relative flex flex-col justify-between border p-5",
                stage.spoiler
                  ? "border-accent-border/75 bg-surface/85"
                  : "border-rule bg-surface",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="mode-badge bg-accent-soft px-2 py-0.5 font-semibold text-accent-text">
                    {stage.tiers}
                  </span>
                  {stage.spoiler ? (
                    <span className="inline-flex items-center gap-1 text-mode-signal">
                      <Lock className="h-3 w-3" />
                      <span>Classified</span>
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 font-mono text-xs text-muted">{stage.actLabel}</p>
                <h3 className="mode-display mt-1 text-xl leading-snug text-foreground">
                  {masked
                    ? isLead
                      ? "Sealed Beyond Act I Anchor Collapse"
                      : "Veiled Beyond the Shattered Anchor"
                    : isLead
                      ? stage.leadTitle
                      : stage.leylineTitle}
                </h3>

                {masked ? (
                  <div className="mt-4 space-y-2.5 border border-dashed border-rule-strong bg-background/60 p-3.5 text-sm text-muted">
                    <div className="flex items-center gap-1.5 font-mono text-xs text-foreground">
                      <ShieldAlert className="h-3.5 w-3.5 text-mode-signal" />
                      <span>Spoiler Shield Active</span>
                    </div>
                    <p className="text-xs leading-relaxed">
                      Hidden FTB Quest chapters and Hardmode dimensions stay sealed in-game until Act I concludes. Toggle &ldquo;{copy.spoilerPrompt}&rdquo; above to preview Tiers 6–9.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <div className="font-mono text-xs uppercase tracking-wider text-muted">
                        Keeper Gates
                      </div>
                      <p className="mt-0.5 text-foreground">{stage.keepers.join(" · ")}</p>
                    </div>
                    <div>
                      <div className="font-mono text-xs uppercase tracking-wider text-muted">
                        Unlocked Realms
                      </div>
                      <p className="mt-0.5 text-muted">{stage.dimensions.join(" · ")}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {stage.systems.map((sys) => (
                        <span
                          key={sys}
                          className="mode-badge border border-rule bg-background px-2 py-0.5 font-mono text-xs text-foreground"
                        >
                          {sys}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-rule pt-3 text-xs text-muted">
                {masked ? "Contains post-Twist Act II & Act III campaign milestones." : stage.capstone}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
