"use client";

import { Eye, EyeOff, Lock, ShieldAlert } from "lucide-react";
import { useState } from "react";

import type { ModeHomeCopy } from "@/content/homeModes";
import { PROGRESSION_STAGES } from "@/content/packStory";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeHomeCopy["progression"];
  showSpoilers?: boolean;
  onToggleSpoilers?: () => void;
};

const ROMAN = ["I", "II", "III", "IV"];

export function ProgressionSection({
  mode,
  copy,
  showSpoilers: controlledSpoilers,
  onToggleSpoilers,
}: Props) {
  const [internalSpoilers, setInternalSpoilers] = useState(false);
  const showSpoilers = controlledSpoilers ?? internalSpoilers;
  const toggleSpoilers =
    onToggleSpoilers ?? (() => setInternalSpoilers((prev) => !prev));
  const isLead = mode === "lead";

  return (
    <section id="progression" aria-labelledby="progression-heading" className="space-y-7">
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
          onClick={toggleSpoilers}
          aria-pressed={showSpoilers}
          className="mode-control inline-flex cursor-pointer items-center gap-2 border border-accent-border bg-accent-soft px-3.5 py-2 font-mono text-xs font-medium text-accent-text transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {showSpoilers ? (
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{showSpoilers ? copy.spoilerHide : copy.spoilerPrompt}</span>
        </button>
      </div>

      {isLead ? (
        /* Lead Mode: Schematic Engineering Bus Rail with Numbered Nodes */
        <div className="relative pt-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-6 hidden h-0.5 bg-accent/45 lg:block"
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            {PROGRESSION_STAGES.map((stage, idx) => {
              const masked = Boolean(stage.spoiler && !showSpoilers);
              const nodeNum = String(idx + 1).padStart(2, "0");

              return (
                <div key={stage.id} className="relative flex flex-col">
                  {/* Bus node + vertical leader stub */}
                  <div className="mb-3 flex items-center gap-2.5 lg:flex-col lg:items-start lg:gap-1.5">
                    <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center border-2 border-accent bg-surface font-mono text-xs font-bold text-accent-text shadow-xs">
                      {nodeNum}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-rule lg:h-3 lg:w-px lg:flex-none lg:ml-4 lg:bg-accent/60" />
                  </div>

                  <article
                    className={cn(
                      "mode-card relative flex flex-1 flex-col justify-between border p-5",
                      stage.spoiler
                        ? "border-accent-border/80 bg-surface/90"
                        : "border-rule bg-surface",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="mode-badge bg-accent-soft px-2 py-0.5 font-semibold text-accent-text">
                          {stage.tiers}
                        </span>
                        {stage.spoiler ? (
                          <span className="inline-flex items-center gap-1 text-mode-signal-text">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>Classified</span>
                          </span>
                        ) : (
                          <span className="text-muted">NODE-{nodeNum}</span>
                        )}
                      </div>

                      <p className="mt-3 font-mono text-xs text-muted">{stage.actLabel}</p>
                      <h3 className="mode-display mt-1 text-xl leading-snug text-foreground">
                        {masked ? "Sealed Beyond Act I Anchor Collapse" : stage.leadTitle}
                      </h3>

                      {masked ? (
                        <div className="mt-4 space-y-2 border border-dashed border-rule-strong bg-background/60 p-3.5 text-sm text-muted">
                          <div className="flex items-center gap-1.5 font-mono text-xs text-foreground">
                            <ShieldAlert className="h-3.5 w-3.5 text-mode-signal" aria-hidden="true" />
                            <span>Spoiler Shield Active</span>
                          </div>
                          <p className="text-xs leading-relaxed">
                            Hidden FTB Quest chapters and Hardmode realms stay locked until Act I concludes. Toggle &ldquo;{copy.spoilerPrompt}&rdquo; to inspect Tiers 6–9.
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

                    <div className="mt-4 border-t border-rule pt-3 font-mono text-xs text-muted">
                      {masked ? "Contains Acts II–III campaign milestones." : stage.capstone}
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Leylines Mode: Winding Constellation Timeline with Open Editorial Milestones */
        <div className="relative mx-auto max-w-5xl py-2">
          {/* Winding SVG constellation spine on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 800"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-1/2 top-4 hidden h-[calc(100%-2rem)] w-24 -translate-x-1/2 text-accent/40 md:block"
          >
            <path
              d="M 50 10 C 82 130, 18 260, 50 390 C 82 520, 18 650, 50 790"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
          </svg>

          <div className="space-y-8 md:space-y-10">
            {PROGRESSION_STAGES.map((stage, idx) => {
              const masked = Boolean(stage.spoiler && !showSpoilers);
              const isRight = idx % 2 === 1;
              const roman = ROMAN[idx] ?? String(idx + 1);

              return (
                <article
                  key={stage.id}
                  className={cn(
                    "relative grid grid-cols-1 items-start gap-4 md:grid-cols-[1fr_64px_1fr] md:gap-6",
                  )}
                >
                  {/* Desktop constellation node centered between alternating columns */}
                  <div className="flex items-center gap-3 md:col-start-2 md:flex-col md:justify-center md:pt-1">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent-border bg-surface font-ley-display text-xl font-semibold italic text-accent-text shadow-[0_0_20px_var(--accent-soft)]">
                      {roman}
                    </span>
                    <span className="font-mono text-xs text-muted md:hidden">
                      {stage.tiers} · {stage.actLabel}
                    </span>
                  </div>

                  {/* Editorial prose column (alternating left/right on md+) */}
                  <div
                    className={cn(
                      "space-y-3 border-l border-rule/80 pl-5 md:border-l-0 md:pl-0",
                      isRight ? "md:col-start-3 md:row-start-1" : "md:col-start-1 md:row-start-1 md:text-right",
                    )}
                  >
                    <div
                      className={cn(
                        "hidden items-center gap-2 font-mono text-xs md:flex",
                        !isRight && "md:justify-end",
                      )}
                    >
                      <span className="mode-badge border border-accent-border bg-accent-soft px-2.5 py-0.5 text-accent-text">
                        {stage.tiers}
                      </span>
                      <span className="text-muted">{stage.actLabel}</span>
                      {stage.spoiler ? (
                        <span className="inline-flex items-center gap-1 text-mode-signal-text">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Veiled</span>
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mode-display text-2xl leading-snug text-foreground">
                      {masked ? "Veiled Beyond the Shattered Anchor" : stage.leylineTitle}
                    </h3>

                    {masked ? (
                      <div className="space-y-2 rounded-xl border border-dashed border-accent-border/70 bg-surface/65 p-4 text-left text-sm text-muted">
                        <div className="flex items-center gap-1.5 font-mono text-xs text-accent-text">
                          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Chronicle Seal Active</span>
                        </div>
                        <p className="text-xs leading-relaxed">
                          Endgame star realms and Keepers remain veiled until Act I falls. Choose &ldquo;{copy.spoilerPrompt}&rdquo; above to read Tiers 6–9.
                        </p>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm text-muted">
                          <strong className="font-medium text-foreground">Keepers:</strong>{" "}
                          {stage.keepers.join(" · ")}
                        </p>
                        <p className="text-sm text-muted">
                          <strong className="font-medium text-foreground">Realms:</strong>{" "}
                          {stage.dimensions.join(" · ")}
                        </p>
                        <blockquote
                          className={cn(
                            "text-sm italic text-foreground/90",
                            isRight
                              ? "border-l-2 border-accent pl-3"
                              : "md:border-r-2 md:border-accent md:pr-3 max-md:border-l-2 max-md:border-accent max-md:pl-3",
                          )}
                        >
                          {stage.capstone}
                        </blockquote>
                        <div className="flex flex-wrap items-center justify-start gap-1.5 pt-1">
                          {stage.systems.slice(0, 3).map((sys) => (
                            <span
                              key={sys}
                              className="mode-badge border border-rule bg-surface/80 px-2.5 py-0.5 font-mono text-xs text-foreground"
                            >
                              {sys}
                            </span>
                          ))}
                          {stage.systems.length > 3 ? (
                            <span
                              title={stage.systems.slice(3).join(", ")}
                              className="mode-badge border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent-text"
                            >
                              +{stage.systems.length - 3}
                            </span>
                          ) : null}
                        </div>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
