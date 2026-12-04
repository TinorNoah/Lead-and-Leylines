"use client";

import { Check, Sparkles, Wrench } from "lucide-react";
import { useRef } from "react";

import { ModIcon } from "@/components/ModIcon";
import type { ModeCopy } from "@/content/modes";
import { displayName } from "@/lib/format";
import { switchModeWithTransition } from "@/lib/modeTransition";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeCopy["home"]["twoPaths"];
  setMode: (next: DualityMode) => void;
  reducedMotion: boolean;
  modsByFile: Map<string, EnrichedMod>;
  leadFeaturedFiles: string[];
  leylineFeaturedFiles: string[];
};

export function TwoPathsSection({
  mode,
  copy,
  setMode,
  reducedMotion,
  modsByFile,
  leadFeaturedFiles,
  leylineFeaturedFiles,
}: Props) {
  const leadCardRef = useRef<HTMLButtonElement>(null);
  const leyCardRef = useRef<HTMLButtonElement>(null);

  const cards = [
    {
      key: "lead" as const,
      ref: leadCardRef,
      icon: Wrench,
      title: "Lead — Brass, Steel & Ballistics",
      eyebrow: "DOCTRINE A // FIELD SERVICE MANUAL",
      summary:
        "Drive multi-floor Create contraptions, climb Modern Industrialization's Steam-to-Quantum tech spine, chamber TaCZ rifles, wire AE2/RS logistics, and field SKY ACES aircraft.",
      highlights: ["Create + Trains", "Modern Industrialization", "TaCZ + Point Blank", "AE2 / Mekanism"],
      files: leadFeaturedFiles,
    },
    {
      key: "leyline" as const,
      ref: leyCardRef,
      icon: Sparkles,
      title: "Leylines — Arcana, Realms & Relics",
      eyebrow: "Chapter B · Illuminated Grimoire",
      summary:
        "Weave Ars Nouveau glyphs, collect Iron's Spells scrolls, roll Keeper-gated Apotheosis World Tiers, brave The Twilight Forest, and mine Spectrum's hidden light veins.",
      highlights: ["Ars Nouveau", "Iron's Spells", "Apotheosis Tiers", "Twilight, Deeper & Starlight"],
      files: leylineFeaturedFiles,
    },
  ];

  return (
    <section aria-labelledby="two-paths-heading" className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
        <h2 id="two-paths-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
          {copy.title}
        </h2>
        <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {cards.map((card) => {
          const active = mode === card.key;
          const Icon = card.icon;
          const sampleMods = card.files
            .map((file) => modsByFile.get(file))
            .filter((m): m is EnrichedMod => Boolean(m));

          return (
            <button
              key={card.key}
              ref={card.ref}
              type="button"
              aria-pressed={active}
              onClick={() =>
                switchModeWithTransition(card.key, setMode, card.ref.current, reducedMotion)
              }
              className={cn(
                "mode-card group relative flex cursor-pointer flex-col justify-between border p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                card.key === "lead" ? "rounded-[2px]" : "rounded-[14px]",
                active
                  ? "border-accent bg-surface ring-1 ring-accent-border"
                  : "border-rule bg-surface/75 hover:border-rule-strong hover:bg-surface",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <Icon className="h-3.5 w-3.5 text-accent-text" aria-hidden />
                    <span>{card.eyebrow}</span>
                  </span>
                  <span
                    className={cn(
                      "mode-badge inline-flex items-center gap-1 px-2.5 py-0.5 font-mono text-xs",
                      active
                        ? "bg-accent font-semibold text-accent-contrast"
                        : "border border-rule bg-background text-muted group-hover:text-foreground",
                    )}
                  >
                    {active ? <Check className="h-3 w-3" /> : null}
                    <span>{active ? "Active Lens" : `Switch to ${card.key === "lead" ? "Lead" : "Leyline"}`}</span>
                  </span>
                </div>

                <h3
                  className={cn(
                    "mt-3 text-2xl text-foreground",
                    card.key === "lead"
                      ? "font-lead-display font-bold uppercase tracking-wide"
                      : "font-ley-display font-semibold italic",
                  )}
                >
                  {card.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{card.summary}</p>
              </div>

              <div className="mt-5 space-y-3 border-t border-rule pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {card.highlights.map((item) => (
                    <span
                      key={item}
                      className="mode-badge border border-rule bg-background px-2 py-0.5 font-mono text-xs text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {sampleMods.map((mod) => (
                    <span
                      key={mod.file}
                      title={displayName(mod.name)}
                      className="inv-slot-icon inline-flex h-8 w-8 items-center justify-center overflow-hidden border border-rule-strong bg-background"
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
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
