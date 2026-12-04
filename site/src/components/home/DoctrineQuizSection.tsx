"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, Stamp, Wrench } from "lucide-react";
import { useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { DOCTRINE_QUIZ, QUIZ_RECOMMENDATIONS } from "@/content/packWorld";
import { displayName } from "@/lib/format";
import type { DualityMode } from "@/lib/preferences";
import { playUiSound } from "@/lib/sound";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  modsByFile: Map<string, EnrichedMod>;
  onApplyDoctrine?: (rec: DualityMode) => void;
};

/** 3-question interactive Doctrine Quiz styled as Lead Requisition LL-01 or Leylines Tarot Draw. */
export function DoctrineQuizSection({ mode, modsByFile, onApplyDoctrine }: Props) {
  const [answers, setAnswers] = useState<Partial<Record<string, DualityMode>>>({});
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
    playUiSound(mode, nextDone ? "complete" : "click");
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
            {isLead ? "FORM LL-01 // DOCTRINE TRIAGE" : "Divination Spread // Three Arcana"}
          </p>
          <h2 id="doctrine-quiz-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {isLead ? "Loadout Requisition Quiz" : "Consult Your Doctrine"}
          </h2>
          <p className="max-w-2xl text-[15px] text-muted">
            {isLead
              ? "Answer three field-deployment prompts to compute your optimal starter spine and first Quest chapters."
              : "Draw three cards across sanctuary, armaments, and routing to reveal which current awaits you."}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="mode-badge border border-rule bg-background px-2.5 py-1 text-foreground">
            {answeredCount}/{DOCTRINE_QUIZ.length} {isLead ? "SIGNED" : "DRAWN"}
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

              <div className="space-y-2.5">
                {(
                  [
                    ["lead", question.leadChoice, Wrench, isLead ? "OPTION A · IRON" : "Path of Brass"],
                    ["leyline", question.leylineChoice, Sparkles, isLead ? "OPTION B · AETHER" : "Path of Rune"],
                  ] as const
                ).map(([choiceMode, copy, Icon, tag]) => {
                  const selected = current === choiceMode;
                  return (
                    <button
                      key={choiceMode}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => choose(question.id, choiceMode)}
                      className={cn(
                        "w-full cursor-pointer border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        isLead ? "" : "rounded-xl",
                        selected
                          ? "border-accent bg-accent-soft shadow-xs"
                          : "border-rule bg-surface hover:border-rule-strong",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-text">
                          <Icon className="h-3 w-3" aria-hidden="true" />
                          <span>{tag}</span>
                        </span>
                        {selected ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                        ) : (
                          <span className="font-mono text-[10px] text-muted">
                            {String(qIdx + 1).padStart(2, "0")}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-foreground">{copy.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{copy.detail}</p>
                    </button>
                  );
                })}
              </div>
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
