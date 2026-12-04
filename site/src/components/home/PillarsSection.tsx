"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
                "mode-card group flex flex-col justify-between overflow-hidden border border-rule bg-surface",
                isLead && "border-t-[3px]",
              )}
              style={isLead ? { borderTopColor: catTheme.accent } : undefined}
            >
              <div>
                {/* Cohesive 16:9 illustration frame with mod icon overlay */}
                <div className="relative aspect-[16/9] overflow-hidden border-b border-rule bg-background">
                  <Image
                    src={pillar.screenshotSlot}
                    alt={pillar.screenshotAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {pillarMods.map((mod) => (
                        <span
                          key={mod.file}
                          title={displayName(mod.name)}
                          className="inv-slot-icon inline-flex h-8 w-8 items-center justify-center overflow-hidden border border-white/25 bg-black/75 backdrop-blur-xs"
                        >
                          <ModIcon
                            name={mod.name}
                            iconUrl={mod.iconUrl}
                            category={mod.category}
                            size={32}
                            textClassName="text-xs"
                          />
                        </span>
                      ))}
                    </div>
                    <span className="mode-badge border border-white/25 bg-black/70 px-2 py-0.5 font-mono text-xs text-white/90 backdrop-blur-xs">
                      {isLead ? pillar.indexLead : `Plate ${pillar.indexLeyline}`}
                    </span>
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
