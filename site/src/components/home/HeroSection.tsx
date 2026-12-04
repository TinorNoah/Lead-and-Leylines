"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Download, Film, MessageSquare, Server, X } from "lucide-react";
import { useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { Button } from "@/components/ui/button";
import type { ModeCopy } from "@/content/modes";
import { CAMPAIGN_METRICS } from "@/content/packStory";
import type { DualityMode } from "@/lib/preferences";
import type { PackInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeCopy["home"]["hero"];
  pack: PackInfo;
  modCount: number;
};

export function HeroSection({ mode, copy, pack, modCount }: Props) {
  const [trailerSlotOpen, setTrailerSlotOpen] = useState(false);
  const [showBastionKeyArt, setShowBastionKeyArt] = useState(false);
  const isLead = mode === "lead";
  const heroSrc = showBastionKeyArt
    ? "/screens/hero-keyart.jpg"
    : isLead
      ? "/screens/hero-lead.jpg"
      : "/screens/hero-leyline.jpg";
  const heroAlt = showBastionKeyArt
    ? "Lead & Leylines Bastion Zero key artwork showing modern rifles beside ruined arcane arches under an aurora sky"
    : isLead
      ? "Fortified industrial foundry bunker with interlocking brass cogwheels, copper pipes, molten blast furnace, and a rifle workbench"
      : "Shattered gothic stone observatory and glowing rune causeway beneath an aurora-teal and starlit indigo sky";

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

        {/* Media / Trailer / Official Pack Painting Frame */}
        <div className={cn("space-y-2.5", !isLead && "lg:order-2")}>
          <div
            className={cn(
              "mode-card relative aspect-[16/9] overflow-hidden border border-rule-strong bg-background",
            )}
          >
            <Image
              src={heroSrc}
              alt={heroAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-opacity duration-300"
            />
            <div
              aria-hidden
              className={cn(
                "absolute inset-0",
                isLead
                  ? "bg-gradient-to-tr from-black/55 via-transparent to-black/20"
                  : "bg-gradient-to-t from-[#0c0b18]/70 via-transparent to-[#4fdcc7]/10",
              )}
            />

            {/* Top frame metadata strip */}
            <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
              <span className="mode-badge border border-white/20 bg-black/70 px-2.5 py-0.5 font-mono text-xs text-white backdrop-blur-xs">
                {isLead ? "ARCHIVE CAPTURE // BASTION-01" : "Illuminated Plate · Bastion Causeway"}
              </span>
              <button
                type="button"
                onClick={() => setTrailerSlotOpen((prev) => !prev)}
                className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-accent-border bg-black/75 px-2.5 py-1 font-mono text-xs text-white transition-colors hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {trailerSlotOpen ? <X className="h-3.5 w-3.5" /> : <Film className="h-3.5 w-3.5 text-accent-text" />}
                <span>{trailerSlotOpen ? "Close Slot" : copy.trailerLabel}</span>
              </button>
            </div>

            {trailerSlotOpen ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/85 p-6 text-center text-white backdrop-blur-xs">
                <Film className="h-8 w-8 text-accent-text" />
                <p className="mt-3 font-display text-xl text-white">
                  Gameplay Trailer Slot [TODO]
                </p>
                <p className="mt-1.5 max-w-sm text-sm text-zinc-300">
                  No trailer video file is checked into the repository yet. Drop a hosted YouTube embed or `/public/screens/trailer.mp4` here once recorded.
                </p>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-muted">{copy.mediaCaption}</p>
            <button
              type="button"
              onClick={() => setShowBastionKeyArt((prev) => !prev)}
              className="mode-badge cursor-pointer border border-rule bg-background px-2.5 py-0.5 font-mono text-xs text-muted transition-colors hover:border-accent-border hover:text-foreground"
            >
              {showBastionKeyArt
                ? isLead
                  ? "Show Foundry Plate"
                  : "Show Observatory Plate"
                : "Show Bastion Painting"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
