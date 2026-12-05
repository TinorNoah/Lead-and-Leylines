"use client";

import Link from "next/link";
import { ArrowRight, RotateCcw, Sparkles, Stamp, Wrench } from "lucide-react";
import { useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { RunestoneConduitSvg } from "@/components/RunestoneConduitSvg";
import { getSlabClipPath } from "@/data/runestone-templates";
import { DOCTRINE_QUIZ, QUIZ_RECOMMENDATIONS } from "@/content/packWorld";
import { displayName } from "@/lib/format";
import { useReducedMotionPreference, type DualityMode } from "@/lib/preferences";
import { playUiSound } from "@/lib/sound";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  modsByFile: Map<string, EnrichedMod>;
  onApplyDoctrine?: (rec: DualityMode) => void;
};

/**
 * Interactive 3-question Doctrine Quiz:
 * - Leylines: true face-down Sigil Circuit tarot cards that flip 180° face-up on pick
 * - Lead: Machine Module rocker-switch panels with mechanical lever throw & LED indicator
 */
export function DoctrineQuizSection({ mode, modsByFile, onApplyDoctrine }: Props) {
  const [answers, setAnswers] = useState<Partial<Record<string, DualityMode>>>({});
  const [, , reducedMotion] = useReducedMotionPreference();
  const isLead = mode === "lead";

  const answeredCount = DOCTRINE_QUIZ.filter((q) => Boolean(answers[q.id])).length;
  const complete = answeredCount === DOCTRINE_QUIZ.length;

  let leadVotes = 0;
  let leyVotes = 0;
  for (const q of DOCTRINE_QUIZ) {
    if (answers[q.id] === "lead") leadVotes += 1;
    if (answers[q.id] === "leyline") leyVotes += 1;
  }
  const verdictMode: DualityMode = leyVotes > leadVotes ? "leyline" : "lead";
  const rec = QUIZ_RECOMMENDATIONS[verdictMode];
  const recommendedMods = rec.starterModFiles
    .map((f) => modsByFile.get(f))
    .filter((m): m is EnrichedMod => Boolean(m));

  const choose = (questionId: string, choice: DualityMode) => {
    const nextAnswers = { ...answers, [questionId]: choice };
    setAnswers(nextAnswers);
    const nextDone = DOCTRINE_QUIZ.every((q) => Boolean(nextAnswers[q.id]));
    playUiSound(mode, nextDone ? "complete" : "flip");
  };

  const reset = () => {
    setAnswers({});
    playUiSound(mode, "click");
  };

  return (
    <section
      id="doctrine-quiz"
      aria-labelledby="doctrine-quiz-heading"
      className={cn(
        isLead
          ? "mode-card border border-rule bg-surface p-6 sm:p-8"
          : "rounded-2xl border border-accent-border/45 bg-surface/75 p-6 sm:p-8",
      )}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule/80 pb-4">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            {isLead ? "FORM LL-01 // SWITCHBOARD CALIBRATION" : "Three-Arcana Tarot Spread"}
          </p>
          <h2 id="doctrine-quiz-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {isLead ? "Loadout Switchboard Quiz" : "Draw Your Three Cards"}
          </h2>
          <p className="max-w-2xl text-[15px] text-muted">
            {isLead
              ? "Throw one switch lever per bay to configure your recommended starter chassis and quest route."
              : "Choose one face-down Sigil Card from each pair to reveal whether your run leans Iron or Arcana."}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="mode-badge border border-rule bg-background px-2.5 py-1 text-foreground">
            {answeredCount}/{DOCTRINE_QUIZ.length} {isLead ? "THROWN" : "REVEALED"}
          </span>
          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={reset}
              className="mode-control inline-flex cursor-pointer items-center gap-1 border border-rule bg-background px-2.5 py-1 text-muted transition-colors hover:border-rule-strong hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {DOCTRINE_QUIZ.map((question, qIdx) => {
          const current = answers[question.id];
          const options = [
            ["lead", question.leadChoice, Wrench, "Lead Switch"] as const,
            ["leyline", question.leylineChoice, Sparkles, "Leyline Sigil"] as const,
          ];

          return (
            <fieldset
              key={question.id}
              className={cn(
                "flex flex-col justify-between gap-3 border p-4",
                isLead ? "border-rule bg-background/60" : "rounded-xl border-rule/80 bg-background/45",
              )}
            >
              <legend className="px-1 font-mono text-[11px] uppercase tracking-wider text-accent-text">
                {isLead ? question.leadPrompt : question.leylinePrompt}
              </legend>

              {isLead ? (
                /* Lead Mode: Machine Module Rocker Switch Bay */
                <div className="space-y-3">
                  {options.map(([choiceMode, copy]) => {
                    const selected = current === choiceMode;
                    return (
                      <button
                        key={choiceMode}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => choose(question.id, choiceMode)}
                        className={cn(
                          "group flex w-full cursor-pointer items-center justify-between gap-3 border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                          selected
                            ? "border-accent bg-accent-soft"
                            : "border-rule bg-surface hover:border-rule-strong",
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-2.5 w-2.5 rounded-full border border-black/30",
                                selected ? "bg-mode-secondary shadow-[0_0_8px_var(--mode-secondary)]" : "bg-rule-strong/50",
                              )}
                            />
                            <span className="font-mono text-[10px] uppercase tracking-wider text-accent-text">
                              {choiceMode === "lead" ? "BUS A · IRON" : "BUS B · AETHER"}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-foreground">{copy.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted">{copy.detail}</p>
                        </div>

                        {/* Mechanical Rocker Toggle Lever */}
                        <div
                          aria-hidden="true"
                          className={cn(
                            "flex h-9 w-12 shrink-0 flex-col items-center justify-between rounded-[2px] border border-rule-strong bg-background p-1",
                          )}
                        >
                          <span className="font-mono text-[8px] text-muted">{selected ? "ON" : "OFF"}</span>
                          <span
                            className={cn(
                              "h-3.5 w-8 rounded-[1px] border border-black/40 transition-transform",
                              reducedMotion ? "" : "duration-150",
                              selected
                                ? "-translate-y-0.5 bg-accent shadow-xs"
                                : "translate-y-0.5 bg-surface-alt",
                            )}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Leylines Mode: Real Two-Card Tarot Draw (Face-down -> 180deg flip on choice) */
                <div className="grid grid-cols-2 gap-3">
                  {options.map(([choiceMode, copy], oIdx) => {
                    const selected = current === choiceMode;
                    const faceUp = selected;
                    const school = choiceMode === "lead" ? "Craft" : "Arcana";
                    const slabClip = getSlabClipPath(qIdx * 13 + oIdx * 7);

                    return (
                      <div key={choiceMode} className="arcana-flip-scene h-[222px]">
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => choose(question.id, choiceMode)}
                          className="relative h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <div
                            className="arcana-flip-inner h-full w-full"
                            data-flipped={faceUp ? "true" : "false"}
                          >
                            {/* FACE DOWN RUNESTONE TABLET (v2 Chipped-Corner Carved Stone) */}
                            <div
                              style={{ clipPath: slabClip }}
                              className="arcana-face runestone-slab-shell relative h-full w-full p-[1.5px] text-center"
                            >
                              <div
                                style={{ clipPath: slabClip }}
                                className="runestone-slab-inner relative flex h-full w-full flex-col items-center justify-between overflow-hidden p-3"
                              >
                                <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-35" />
                                <div aria-hidden="true" className="pointer-events-none absolute inset-[5px] border border-rule/45" />
                                <span className="relative z-10 font-mono text-[10px] uppercase tracking-widest text-accent-text">
                                  Draw {["I", "II", "III"][qIdx]} · {oIdx === 0 ? "α" : "ω"}
                                </span>
                                <div className="relative z-10 w-full">
                                  <RunestoneConduitSvg
                                    seed={qIdx * 101 + oIdx * 43 + 17}
                                    school={school}
                                    role={selected ? "core" : "addon"}
                                    dependencyCount={2}
                                    dependentCount={3}
                                    active={selected}
                                    reducedMotion={reducedMotion}
                                    crystalSize={56}
                                    className="h-24 w-full"
                                    iconSlot={
                                      <span className="font-sga text-xs text-accent-text">
                                        {oIdx === 0 ? "I" : "V"}
                                      </span>
                                    }
                                  />
                                </div>
                                <span className="relative z-10 font-ley-display text-xs font-medium not-italic text-muted">
                                  {copy.title}
                                </span>
                              </div>
                            </div>

                            {/* REVEALED FRONT (v2 Chipped-Corner Carved Stone) */}
                            <div
                              style={{ clipPath: slabClip }}
                              className="arcana-face-back absolute inset-0 h-full w-full bg-accent/70 p-[1.5px] text-left shadow-md"
                            >
                              <div
                                style={{ clipPath: slabClip }}
                                className="runestone-slab-inner relative flex h-full w-full flex-col justify-between overflow-hidden p-3"
                              >
                                <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-30" />
                                <div aria-hidden="true" className="pointer-events-none absolute inset-[5px] border border-accent-border/45" />
                                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-accent-text">
                                  <span>{school}</span>
                                  <span>ATTUNED ✦</span>
                                </div>
                                <div className="relative z-10">
                                  <p className="font-ley-display text-base font-semibold leading-tight text-foreground">
                                    {copy.title}
                                  </p>
                                  <p className="mt-1.5 font-ley-display text-[12px] not-italic leading-snug text-muted">
                                    {copy.detail}
                                  </p>
                                </div>
                                <span className="relative z-10 font-mono text-[9px] uppercase tracking-wider text-accent-text">
                                  {choiceMode === "lead" ? "Path of Iron" : "Path of Ley"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      {/* Verdict & Recommended Loadout */}
      {complete ? (
        <div
          role="region"
          aria-live="polite"
          className={cn(
            "mt-6 border-2 p-5 transition-all sm:p-6",
            isLead
              ? "border-accent-border bg-accent-soft/45"
              : "rounded-2xl border-accent-border/75 bg-accent-soft/35",
          )}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 border border-accent-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-accent-text">
                {isLead ? <Stamp className="h-3.5 w-3.5" aria-hidden="true" /> : <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>
                  {isLead
                    ? `STAMPED: ${verdictMode.toUpperCase()} (${leadVotes}:${leyVotes})`
                    : `ORACLE READING: ${rec.headline}`}
                </span>
              </div>
              <h3 className="mode-display text-2xl text-foreground">{rec.headline}</h3>
              <p className="max-w-3xl text-sm leading-relaxed text-muted">{rec.summary}</p>
              <p className="font-mono text-xs text-foreground/90">
                First Quest Track: <span className="text-accent-text">{rec.firstQuestChapter}</span>
              </p>
            </div>

            {onApplyDoctrine && verdictMode !== mode ? (
              <button
                type="button"
                onClick={() => onApplyDoctrine(verdictMode)}
                className="mode-control inline-flex cursor-pointer items-center gap-1.5 bg-accent px-3.5 py-2 font-mono text-xs font-semibold text-accent-contrast transition-opacity hover:opacity-90"
              >
                <span>Switch site to {verdictMode === "lead" ? "Lead" : "Leylines"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {recommendedMods.map((mod) => (
              <Link
                key={mod.file}
                href={`/mods?mod=${encodeURIComponent(mod.file)}`}
                className={cn(
                  "flex items-center gap-2.5 border border-rule bg-surface p-2.5 transition-colors hover:border-accent-border",
                  !isLead && "rounded-xl",
                )}
              >
                <ModIcon
                  name={mod.name}
                  iconUrl={mod.iconUrl}
                  category={mod.category}
                  size={32}
                  decorative
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-foreground">
                    {displayName(mod.name)}
                  </div>
                  <div className="truncate font-mono text-[10px] text-muted">
                    {mod.category_title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
