"use client";

import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";

import { ModIcon } from "@/components/ModIcon";
import type { ModeCopy } from "@/content/modes";
import { PILLARS } from "@/content/packStory";
import { getCategoryTheme } from "@/lib/categoryThemes";
import { displayName } from "@/lib/format";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeCopy["home"]["pillars"];
  modsByFile: Map<string, EnrichedMod>;
};

export function PillarsSection({ mode, copy, modsByFile }: Props) {
  const isLead = mode === "lead";

  return (
    <section aria-labelledby="pillars-heading" className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
        <h2 id="pillars-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
          {copy.title}
        </h2>
        <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
      </div>

      {/* Distinct structural layout per mode: 3-column blueprint spec grid in Lead vs 2-column airy editorial plates in Leylines */}
      <div
        className={cn(
          "grid grid-cols-1 gap-5",
          isLead ? "md:grid-cols-2 lg:grid-cols-3" : "lg:grid-cols-2 lg:gap-7",
        )}
      >
        {PILLARS.map((pillar) => {
          const catTheme = getCategoryTheme(pillar.categorySlug, mode);
          const pillarMods = pillar.modFiles
            .map((file) => modsByFile.get(file))
            .filter((m): m is EnrichedMod => Boolean(m));

          return (
            <article
              key={pillar.id}
              className={cn(
                "mode-card flex flex-col justify-between overflow-hidden border border-rule bg-surface",
                isLead ? "border-t-[3px]" : "p-1",
              )}
              style={isLead ? { borderTopColor: catTheme.accent } : undefined}
            >
              <div>
                {/* Labeled real-screenshot drop-in slot */}
                <div
                  className={cn(
                    "relative flex aspect-[16/9] flex-col items-center justify-center border-b border-rule bg-surface-alt/70 px-5 text-center",
                    !isLead && "rounded-t-[10px]",
                  )}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${catTheme.accent}, transparent 72%)`,
                    }}
                  />
                  <div className="relative flex flex-wrap items-center justify-center gap-2">
                    {pillarMods.map((mod) => (
                      <span
                        key={mod.file}
                        className="inv-slot-icon inline-flex h-10 w-10 items-center justify-center overflow-hidden border border-rule-strong bg-background shadow-sm"
                      >
                        <ModIcon
                          name={mod.name}
                          iconUrl={mod.iconUrl}
                          category={mod.category}
                          size={40}
                          textClassName="text-xs"
                        />
                      </span>
                    ))}
                  </div>
                  <div className="mode-badge relative mt-3 inline-flex items-center gap-1.5 border border-rule bg-surface/90 px-2.5 py-1 font-mono text-xs text-muted">
                    <Camera className="h-3.5 w-3.5 text-accent-text" aria-hidden />
                    <span>{pillar.screenshotSlot} [TODO]</span>
                  </div>
                </div>

                <div className={cn("p-5", !isLead && "sm:p-6")}>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-accent-text">
                      {isLead ? pillar.indexLead : `Chapter ${pillar.indexLeyline}`}
                    </span>
                    <Link
                      href={`/mods?category=${encodeURIComponent(pillar.categorySlug)}`}
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent-text"
                    >
                      <span>Browse category</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>

                  <h3 className="mode-display mt-2 text-2xl text-foreground">
                    {isLead ? pillar.leadTitle : pillar.leylineTitle}
                  </h3>

                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {isLead ? pillar.leadSummary : pillar.leylineSummary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-rule/80 px-5 py-3.5">
                {pillarMods.map((mod) => (
                  <Link
                    key={mod.file}
                    href={`/mods?mod=${encodeURIComponent(mod.file)}`}
                    className="mode-badge border border-rule bg-background px-2 py-0.5 text-xs font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                  >
                    {displayName(mod.name)}
                  </Link>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
