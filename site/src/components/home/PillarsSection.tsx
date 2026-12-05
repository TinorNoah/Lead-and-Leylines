"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { MediaSlotFrame } from "@/components/home/MediaSlotFrame";
import { Button } from "@/components/ui/button";
import type { ModeHomeCopy } from "@/content/homeModes";
import { PILLARS } from "@/content/packStory";
type PackPillar = (typeof PILLARS)[number];
import { loadAnime } from "@/lib/anime";
import { getCategoryTheme } from "@/lib/categoryThemes";
import { displayName } from "@/lib/format";
import type { AvailableMediaMap } from "@/lib/mediaSlots";
import type { LeylineSchool } from "@/lib/modMeta";
import { useMediaQuery, type DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

const PILLAR_SCHOOL_MAP: Record<string, LeylineSchool> = {
  automation: "Craft",
  firearms: "Relics",
  combat: "Relics",
  magic: "Arcana",
  storage: "Craft",
  farming: "Wild",
};

const RunestoneConduitSvg = dynamic(
  () => import("@/components/RunestoneConduitSvg").then((m) => m.RunestoneConduitSvg),
  { ssr: false, loading: () => <div className="h-28 w-full" aria-hidden="true" /> },
);

function LeylineChapterSigil({ pillar, mods }: { pillar: PackPillar; mods: EnrichedMod[] }) {
  const school = PILLAR_SCHOOL_MAP[pillar.id] ?? "Arcana";
  let seed = 1337;
  for (let i = 0; i < pillar.id.length; i += 1) {
    seed = (seed * 33 + pillar.id.charCodeAt(i)) >>> 0;
  }
  return (
    <div className="runestone-slab relative flex items-center justify-center overflow-hidden rounded-xl border p-4">
      <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative z-10 w-full max-w-[240px]">
        <RunestoneConduitSvg
          seed={seed}
          school={school}
          role="core"
          dependencyCount={3}
          dependentCount={Math.max(4, mods.length * 3)}
          active
          reducedMotion
          crystalSize={68}
          className="h-32 w-full"
          iconSlot={
            <span className="font-ley-display text-lg font-semibold text-accent-text">
              {pillar.indexLeyline}
            </span>
          }
        />
      </div>
    </div>
  );
}

type Props = {
  mode: DualityMode;
  copy: ModeHomeCopy["pillars"];
  modsByFile: Map<string, EnrichedMod>;
  availableMedia: AvailableMediaMap;
  reducedMotion: boolean;
};

function LeylineDivider({ vertical = false }: { vertical?: boolean }) {
  if (vertical) {
    return (
      <div aria-hidden="true" className="flex shrink-0 flex-col items-center justify-center gap-2 px-1 text-accent/45">
        <span className="h-16 w-px bg-rule" />
        <svg viewBox="0 0 20 20" className="h-4 w-4">
          <path d="M10 1 L13 7 L19 10 L13 13 L10 19 L7 13 L1 10 L7 7 Z" fill="currentColor" />
        </svg>
        <span className="h-16 w-px bg-rule" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex items-center gap-3 py-1 text-accent/45">
      <span className="h-px flex-1 bg-rule" />
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0">
        <path d="M10 1 L13 7 L19 10 L13 13 L10 19 L7 13 L1 10 L7 7 Z" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-rule" />
    </div>
  );
}

export function PillarsSection({
  mode,
  copy,
  modsByFile,
  availableMedia,
  reducedMotion,
}: Props) {
  const isLead = mode === "lead";
  const isDesktop = useMediaQuery("(min-width: 1024px)", false);
  const usePinnedScroll = !isLead && isDesktop && !reducedMotion;

  const pinOuterRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [activeFolioIdx, setActiveFolioIdx] = useState(0);

  useEffect(() => {
    if (!usePinnedScroll) return;
    const outerEl = pinOuterRef.current;
    const viewportEl = viewportRef.current;
    const stripEl = stripRef.current;
    if (!outerEl || !viewportEl || !stripEl) return;

    let cancelled = false;
    let anim: { revert: () => void } | null = null;
    let rafId = 0;

    let animeMods: { animate: typeof import("animejs").animate; onScroll: typeof import("animejs").onScroll } | null = null;

    const bindScroll = () => {
      if (cancelled || !animeMods) return;
      anim?.revert();
      stripEl.style.transform = "";
      const maxShift = Math.max(0, stripEl.scrollWidth - viewportEl.clientWidth);
      if (maxShift <= 8) return;

      anim = animeMods.animate(stripEl, {
        x: [0, -maxShift],
        ease: "linear",
        autoplay: animeMods.onScroll({
          target: outerEl,
          enter: "top top",
          leave: "bottom bottom",
          sync: 0.25,
          onUpdate: (observer) => {
            const p = Math.max(0, Math.min(1, observer.progress));
            const idx = Math.min(PILLARS.length - 1, Math.round(p * (PILLARS.length - 1)));
            setActiveFolioIdx(idx);
          },
        }),
      });
    };

    void loadAnime().then((m) => {
      if (cancelled) return;
      animeMods = m;
      bindScroll();
    });

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(bindScroll);
    });
    ro.observe(viewportEl);
    ro.observe(stripEl);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      anim?.revert();
    };
  }, [usePinnedScroll]);

  const jumpToFolio = (index: number) => {
    const outerEl = pinOuterRef.current;
    if (!outerEl) return;
    const rect = outerEl.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, outerEl.offsetHeight - window.innerHeight);
    const ratio = PILLARS.length > 1 ? index / (PILLARS.length - 1) : 0;
    window.scrollTo({
      top: top + scrollable * ratio,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  if (isLead) {
    // Lead Mode: Dense Bento Spec Grid (2 large tiles + 4 compact tiles >=1024px, 1 col on mobile)
    return (
      <section id="pillars" aria-labelledby="pillars-heading" className="cv-section space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-4">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
            <h2 id="pillars-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
              {copy.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
          </div>
          <span className="mode-badge border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-muted">
            BENTO MATRIX // 2 PRIMARY + 4 AUXILIARY
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {PILLARS.map((pillar, idx) => {
            const isHeroTile = idx < 2;
            const catTheme = getCategoryTheme(pillar.categorySlug, "lead");
            const pillarMods = pillar.modFiles
              .map((file) => modsByFile.get(file))
              .filter((m): m is EnrichedMod => Boolean(m));

            return (
              <article
                key={pillar.id}
                className={cn(
                  "mode-card group flex flex-col justify-between overflow-hidden border border-rule border-t-[3px] bg-surface",
                  isHeroTile ? "lg:col-span-6 p-4 sm:p-5" : "lg:col-span-3 p-4",
                )}
                style={{ borderTopColor: catTheme.accent }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-rule pb-2 font-mono text-xs">
                    <span className="font-semibold text-accent-text">{pillar.indexLead}</span>
                    <span className="truncate text-muted">
                      {pillar.categorySlug.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <MediaSlotFrame
                      src={pillar.screenshotSlot}
                      alt={pillar.screenshotAlt}
                      hasAsset={Boolean(availableMedia[pillar.screenshotSlot])}
                      mode="lead"
                      variant="pillar"
                      label={pillar.indexLead}
                      mods={pillarMods}
                      compact={!isHeroTile}
                      maxHeightClass={isHeroTile ? "max-h-[220px]" : "max-h-[148px]"}
                      sizes={isHeroTile ? "(max-width: 1024px) 100vw, 46vw" : "(max-width: 1024px) 100vw, 23vw"}
                    />
                  </div>

                  <h3
                    className={cn(
                      "mode-display mt-3.5 text-foreground",
                      isHeroTile ? "text-2xl" : "text-lg leading-snug xl:text-xl",
                    )}
                  >
                    {pillar.leadTitle}
                  </h3>

                  <p
                    className={cn(
                      "mt-2 leading-relaxed text-muted",
                      isHeroTile ? "text-[15px]" : "text-sm",
                    )}
                  >
                    {pillar.leadSummary}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-rule pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {pillarMods.slice(0, isHeroTile ? 4 : 2).map((mod) => (
                      <Link
                        key={mod.file}
                        href={`/mods?mod=${encodeURIComponent(mod.file)}`}
                        className="mode-badge border border-rule bg-background px-2 py-0.5 text-xs font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                      >
                        {displayName(mod.name)}
                      </Link>
                    ))}
                  </div>

                  <Button asChild variant="outline" size="sm" className="w-full justify-between">
                    <Link href={`/mods?category=${encodeURIComponent(pillar.categorySlug)}`}>
                      <span>Browse category</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  // Leylines Mode: Pinned horizontal grimoire scroll (>=1024px & full motion), vertical stack on mobile/reduced motion
  return (
    <section id="pillars" aria-labelledby="pillars-heading" className="space-y-6">
      {usePinnedScroll ? (
        <div ref={pinOuterRef} className="relative h-[290vh]">
          <div className="sticky top-16 flex flex-col gap-5 py-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
                <h2 id="pillars-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
                  {copy.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
              </div>

              {/* Grimoire Chapter Progress Strip */}
              <div
                role="navigation"
                aria-label="Grimoire chapters"
                className="flex items-center gap-1 rounded-full border border-rule bg-surface/90 p-1 backdrop-blur-xs"
              >
                {PILLARS.map((pillar, i) => (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => jumpToFolio(i)}
                    className={cn(
                      "cursor-pointer rounded-full px-2.5 py-1 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      activeFolioIdx === i
                        ? "bg-accent font-semibold text-accent-contrast"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    {pillar.indexLeyline}
                  </button>
                ))}
              </div>
            </div>

            <div ref={viewportRef} className="overflow-hidden py-2">
              <div ref={stripRef} className="flex w-max items-stretch gap-5 will-change-transform">
                {PILLARS.map((pillar, idx) => {
                  const pillarMods = pillar.modFiles
                    .map((file) => modsByFile.get(file))
                    .filter((m): m is EnrichedMod => Boolean(m));

                  return (
                    <div key={pillar.id} className="flex items-stretch gap-5">
                      <article className="mode-card flex w-[min(70vw,640px)] shrink-0 flex-col justify-between border border-rule bg-surface/95 p-6">
                        <div className="space-y-4">
                          <div className="flex items-baseline justify-between gap-4 border-b border-rule/80 pb-3">
                            <div className="flex items-baseline gap-3">
                              <span className="font-ley-display text-4xl font-semibold italic leading-none text-accent-text">
                                {pillar.indexLeyline}
                              </span>
                              <span className="font-mono text-xs text-muted">
                                Folio {pillar.indexLeyline} of VI
                              </span>
                            </div>
                            <Link
                              href={`/mods?category=${encodeURIComponent(pillar.categorySlug)}`}
                              className="inline-flex items-center gap-1 font-mono text-xs text-accent-text hover:underline"
                            >
                              <span>Browse realm</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>

                          {availableMedia[pillar.screenshotSlot] ? (
                            <MediaSlotFrame
                              src={pillar.screenshotSlot}
                              alt={pillar.screenshotAlt}
                              hasAsset
                              mode="leyline"
                              variant="pillar"
                              label={`Plate ${pillar.indexLeyline}`}
                              caption={pillar.screenshotAlt}
                              mods={pillarMods}
                              compact
                              maxHeightClass="max-h-[245px]"
                              sizes="(max-width: 1024px) 100vw, 640px"
                            />
                          ) : (
                            <LeylineChapterSigil pillar={pillar} mods={pillarMods} />
                          )}

                          <div>
                            <h3 className="mode-display text-2xl text-foreground">
                              {pillar.leylineTitle}
                            </h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-muted">
                              {pillar.leylineSummary}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule/80 pt-3.5">
                          {pillarMods.map((mod) => (
                            <Link
                              key={mod.file}
                              href={`/mods?mod=${encodeURIComponent(mod.file)}`}
                              className="mode-badge border border-rule bg-background px-2.5 py-0.5 text-xs font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                            >
                              {displayName(mod.name)}
                            </Link>
                          ))}
                        </div>
                      </article>

                      {idx < PILLARS.length - 1 ? <LeylineDivider vertical /> : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
            <h2 id="pillars-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
              {copy.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
          </div>

          <div className="space-y-4">
            {PILLARS.map((pillar, idx) => {
              const pillarMods = pillar.modFiles
                .map((file) => modsByFile.get(file))
                .filter((m): m is EnrichedMod => Boolean(m));

              return (
                <div key={pillar.id} className="space-y-4">
                  <article className="grid grid-cols-1 items-center gap-5 py-2 md:grid-cols-[0.95fr_1.05fr]">
                    {availableMedia[pillar.screenshotSlot] ? (
                      <MediaSlotFrame
                        src={pillar.screenshotSlot}
                        alt={pillar.screenshotAlt}
                        hasAsset
                        mode="leyline"
                        variant="pillar"
                        label={`Plate ${pillar.indexLeyline}`}
                        mods={pillarMods}
                        compact
                        maxHeightClass="max-h-[240px]"
                        sizes="(max-width: 768px) 100vw, 45vw"
                      />
                    ) : (
                      <LeylineChapterSigil pillar={pillar} mods={pillarMods} />
                    )}
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-ley-display text-3xl font-semibold italic text-accent-text">
                          Chapter {pillar.indexLeyline}
                        </span>
                        <Link
                          href={`/mods?category=${encodeURIComponent(pillar.categorySlug)}`}
                          className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-accent-text"
                        >
                          <span>Browse realm</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                      <h3 className="mode-display text-2xl text-foreground">{pillar.leylineTitle}</h3>
                      <p className="text-[15px] leading-relaxed text-muted">{pillar.leylineSummary}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {pillarMods.map((mod) => (
                          <Link
                            key={mod.file}
                            href={`/mods?mod=${encodeURIComponent(mod.file)}`}
                            className="mode-badge border border-rule bg-surface px-2.5 py-0.5 text-xs font-medium text-foreground hover:border-accent-border"
                          >
                            {displayName(mod.name)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </article>
                  {idx < PILLARS.length - 1 ? <LeylineDivider /> : null}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
