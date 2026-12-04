"use client";

import Link from "next/link";
import { ArrowRight, Compass, Download, Film, MessageSquare, Play, Server, X } from "lucide-react";
import { useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { MediaSlotFrame } from "@/components/home/MediaSlotFrame";
import { Button } from "@/components/ui/button";
import type { ModeCopy } from "@/content/modes";
import { CAMPAIGN_METRICS } from "@/content/packStory";
import { HERO_MEDIA_SLOTS, type AvailableMediaMap } from "@/lib/mediaSlots";
import type { DualityMode } from "@/lib/preferences";
import type { PackInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeCopy["home"]["hero"];
  pack: PackInfo;
  modCount: number;
  availableMedia: AvailableMediaMap;
};

export function HeroSection({ mode, copy, pack, modCount, availableMedia }: Props) {
  const [trailerSlotOpen, setTrailerSlotOpen] = useState(false);
  const isLead = mode === "lead";
  // Real in-game capture drop-in slots: /public/screens/hero-lead.webp & /public/screens/hero-leyline.webp
  const heroSrc = isLead ? HERO_MEDIA_SLOTS.lead : HERO_MEDIA_SLOTS.leyline;
  const heroHasAsset = Boolean(availableMedia[heroSrc]);
  const heroAlt = isLead
    ? "In-game Lead & Leylines bastion industrial capture featuring rotary factories, machinery, and firearms"
    : "In-game Lead & Leylines arcane citadel vista beneath auroras and starlit fracture sky";

  return (
    <section
      aria-labelledby="home-hero-heading"
      className={cn(
        "relative overflow-hidden border border-rule bg-surface/95",
        isLead ? "mode-card p-5 sm:p-8 lg:p-10" : "mode-card px-5 py-8 sm:px-10 sm:py-12 lg:px-12",
      )}
    >
      {/* Mode-specific background frame ornament */}
      {isLead ? (
        <div aria-hidden className="pointer-events-none absolute inset-3">
          <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-accent" />
          <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-accent" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-accent" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-accent" />
        </div>
      ) : (
        <svg
          aria-hidden
          viewBox="0 0 600 600"
          className="pointer-events-none -right-24 -top-24 absolute h-[420px] w-[420px] text-accent opacity-[0.07]"
        >
          <circle cx="300" cy="300" r="240" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="300" cy="300" r="170" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M300 40 L316 284 L560 300 L316 316 L300 560 L284 316 L40 300 L284 284 Z" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}

      <div
        className={cn(
          "relative grid grid-cols-1 items-center gap-8 lg:gap-10",
          isLead ? "lg:grid-cols-[1.08fr_0.92fr]" : "lg:grid-cols-[0.95fr_1.05fr]",
        )}
      >
        <div className={cn(!isLead && "lg:order-1")}>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="mode-badge inline-flex items-center gap-1.5 border border-accent-border bg-accent-soft px-2.5 py-0.5 text-accent-text">
              <Compass className="h-3.5 w-3.5" aria-hidden />
              <span>{copy.kicker}</span>
            </span>
            <span className="mode-badge border border-rule bg-background px-2 py-0.5 text-foreground">
              MC {pack.minecraft}
            </span>
            <span className="mode-badge border border-rule bg-background px-2 py-0.5 text-muted">
              {pack.loader} {pack.loader_version}
            </span>
            <span className="mode-badge border border-rule bg-background px-2 py-0.5 text-muted">
              v{pack.version}
            </span>
          </div>

          <h1
            id="home-hero-heading"
            className={cn(
              "mode-display mt-4 leading-[1.02] text-foreground",
              isLead
                ? "text-[clamp(36px,5vw,60px)]"
                : "text-[clamp(38px,5.2vw,64px)]",
            )}
          >
            <EnchantedText text={copy.headline} triggerOnChange duration={420} />
          </h1>

          <p
            className={cn(
              "mt-4 max-w-[54ch] text-[15px] leading-relaxed text-muted sm:text-base",
              !isLead && "mode-dropcap",
            )}
          >
            {copy.pitch}
          </p>

          {/* Player-meaningful stats grounded in repo facts */}
          <dl
            className={cn(
              "mt-6 grid grid-cols-2 gap-3.5 border-y border-rule py-4 sm:gap-4 lg:grid-cols-4",
              isLead ? "bg-background/45 px-4" : "px-1",
            )}
          >
            <div className="min-w-0">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">Installed Mods</dt>
              <dd className="mode-display mt-1 text-[clamp(1.15rem,2.1vw,1.875rem)] leading-tight tabular-nums text-foreground">
                {modCount}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">Dual Doctrines</dt>
              <dd className="mode-display mt-1 text-[clamp(1.15rem,2.1vw,1.875rem)] leading-tight tabular-nums text-foreground">
                {CAMPAIGN_METRICS.paths} Paths
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">FTB Quests</dt>
              <dd className="mode-display mt-1 text-[clamp(1.15rem,2.1vw,1.875rem)] leading-tight tabular-nums text-foreground">
                {CAMPAIGN_METRICS.chapters} Chapters
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">Progression</dt>
              <dd className="mode-display mt-1 text-[clamp(1.15rem,2.1vw,1.875rem)] leading-tight tabular-nums text-foreground">
                {CAMPAIGN_METRICS.tiers} Tiers
              </dd>
            </div>
          </dl>

          {/* Primary CTAs as crisp graphic buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Button asChild size="default">
              <a href="#getting-started">
                <Download className="h-4 w-4" />
                <span>{copy.primaryCta}</span>
              </a>
            </Button>
            <Button asChild variant="secondary" size="default">
              <Link href="/mods">
                <span>{copy.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="default">
              <a href="#server-info">
                <Server className="h-3.5 w-3.5" />
                <span>{copy.serverCta}</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="default">
              <a href="#server-info">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{copy.discordCta}</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Media / Real In-Game Capture & Trailer Poster Slot */}
        <div className={cn("space-y-2.5", !isLead && "lg:order-2")}>
          <MediaSlotFrame
            src={heroSrc}
            alt={heroAlt}
            hasAsset={heroHasAsset}
            mode={mode}
            label={isLead ? "CAPTURE // BASTION-01" : "Plate I · Bastion Vista"}
            caption={
              isLead
                ? "Industrial Bastion capture ready for hero-lead.webp drop-in."
                : "Arcane convergence horizon capture ready for hero-leyline.webp drop-in."
            }
            maxHeightClass="max-h-[340px]"
            sizes="(max-width: 1024px) 100vw, 48vw"
            priority
          >
            {/* Top frame trailer trigger */}
            <div className="absolute right-3 top-3 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTrailerSlotOpen((prev) => !prev)}
                className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-accent-border bg-surface/95 px-2.5 py-1 font-mono text-xs text-foreground shadow-sm transition-colors hover:border-accent hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {trailerSlotOpen ? <X className="h-3.5 w-3.5" /> : <Film className="h-3.5 w-3.5 text-accent-text" />}
                <span>{trailerSlotOpen ? "Close Trailer" : copy.trailerLabel}</span>
              </button>
            </div>

            {trailerSlotOpen ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/95 p-6 text-center backdrop-blur-xs">
                <div className="mode-control flex h-12 w-12 items-center justify-center border border-accent-border bg-accent-soft text-accent-text">
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-xl text-foreground">
                  Gameplay Trailer · Coming Soon
                </p>
                {/* Drop /public/screens/trailer.mp4 or configure YouTube embed URL here once recorded */}
                <p className="mt-1.5 max-w-sm text-sm text-muted">
                  Campaign footage is in production. A hosted gameplay reel will attach to this poster frame before launch.
                </p>
              </div>
            ) : null}
          </MediaSlotFrame>

          <p className="font-mono text-xs text-muted">{copy.mediaCaption}</p>
        </div>
      </div>
    </section>
  );
}
