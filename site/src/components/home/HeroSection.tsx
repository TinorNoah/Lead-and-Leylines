"use client";

import Link from "next/link";
import { Compass, Download, Film, Layers, MessageSquare, Play, Server, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { AnimatedCounter } from "@/components/AnimatedCounter";
import { LoadRevealOverlay } from "@/components/LoadRevealOverlay";
import { MediaSlotFrame } from "@/components/home/MediaSlotFrame";
import { Button } from "@/components/ui/button";
import type { ModeHomeCopy } from "@/content/homeModes";
import { CAMPAIGN_METRICS } from "@/content/packStory";
import { playModeLoadReveal, type LoadRevealController } from "@/lib/loadReveal";
import { HERO_MEDIA_SLOTS, type AvailableMediaMap } from "@/lib/mediaSlots";
import type { DualityMode } from "@/lib/preferences";
import type { PackInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeHomeCopy["hero"];
  pack: PackInfo;
  modCount: number;
  availableMedia: AvailableMediaMap;
  reducedMotion: boolean;
};

export function HeroSection({
  mode,
  copy,
  pack,
  modCount,
  availableMedia,
  reducedMotion,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const revealOverlayRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);
  const [trailerSlotOpen, setTrailerSlotOpen] = useState(false);
  const isLead = mode === "lead";

  // Real in-game capture drop-in slots: /public/screens/hero-lead.webp & /public/screens/hero-leyline.webp
  const heroSrc = isLead ? HERO_MEDIA_SLOTS.lead : HERO_MEDIA_SLOTS.leyline;
  const heroHasAsset = Boolean(availableMedia[heroSrc]);
  const heroAlt = isLead
    ? "In-game Lead & Leylines bastion industrial capture featuring rotary factories, machinery, and firearms"
    : "In-game Lead & Leylines arcane citadel vista beneath auroras and starlit fracture sky";

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || playedRef.current) return;

    let forceReveal = false;
    try {
      forceReveal = new URLSearchParams(window.location.search).get("reveal") === "1";
    } catch {
      // Ignore URL parsing errors.
    }

    let seen = false;
    if (!forceReveal) {
      try {
        seen = sessionStorage.getItem("ll-load-reveal-seen") === "1";
      } catch {
        // Ignore storage errors.
      }
    }
    if (seen) return;

    let disposed = false;
    let ctrl: LoadRevealController | null = null;
    let skipBindTimer: number | null = null;
    let listenersAttached = false;

    const markSeen = () => {
      playedRef.current = true;
      try {
        sessionStorage.setItem("ll-load-reveal-seen", "1");
      } catch {
        // Ignore storage errors.
      }
    };

    const onSkipEvent = (event: Event) => {
      if (!event.isTrusted) return;
      ctrl?.skip();
    };

    const detachSkipListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener("pointerdown", onSkipEvent);
      window.removeEventListener("keydown", onSkipEvent);
      window.removeEventListener("wheel", onSkipEvent);
      window.removeEventListener("touchmove", onSkipEvent);
    };

    const rafId = window.requestAnimationFrame(() => {
      if (disposed) return;
      ctrl = playModeLoadReveal(el, revealOverlayRef.current, mode, {
        reducedMotion,
        onComplete: () => {
          detachSkipListeners();
          markSeen();
        },
      });

      skipBindTimer = window.setTimeout(() => {
        if (disposed) return;
        listenersAttached = true;
        window.addEventListener("pointerdown", onSkipEvent, { once: true, passive: true });
        window.addEventListener("keydown", onSkipEvent, { once: true });
        window.addEventListener("wheel", onSkipEvent, { once: true, passive: true });
        window.addEventListener("touchmove", onSkipEvent, { once: true, passive: true });
      }, 180);
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      if (skipBindTimer !== null) window.clearTimeout(skipBindTimer);
      detachSkipListeners();
      ctrl?.dispose();
    };
  }, [mode, reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="home-hero-heading"
      className={cn(
        "relative overflow-hidden",
        isLead
          ? "mode-card border border-rule bg-surface/95 p-5 sm:p-8 lg:p-10"
          : "px-1 py-6 sm:px-4 sm:py-10 lg:px-8",
      )}
    >
      <LoadRevealOverlay overlayRef={revealOverlayRef} mode={mode} />
      {/* Mode-specific background frame ornament */}
      {isLead ? (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-3">
            <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-accent" />
            <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-accent" />
            <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-accent" />
            <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-accent" />
          </div>
          {/* Blueprint millimeter top tick bar */}
          <div
            aria-hidden="true"
            className="mb-4 flex items-center justify-between border-b border-rule/80 pb-2 font-mono text-[11px] uppercase tracking-widest text-muted"
          >
            <span>DWG-01 // CAMPAIGN SPECIFICATION</span>
            <span className="hidden sm:inline">REV {pack.version} · SCALE 1:1</span>
          </div>
        </>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none -right-24 -top-24 absolute h-[440px] w-[440px] text-accent opacity-[0.08]"
        >
          <circle cx="300" cy="300" r="240" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="300" cy="300" r="170" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M300 40 L316 284 L560 300 L316 316 L300 560 L284 316 L40 300 L284 284 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      )}

      <div
        className={cn(
          "relative grid grid-cols-1 items-center gap-8 lg:gap-12",
          isLead ? "lg:grid-cols-[1.08fr_0.92fr]" : "lg:grid-cols-[1.04fr_0.96fr]",
        )}
      >
        <div>
          <div data-hero-intro className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="mode-badge inline-flex items-center gap-1.5 border border-accent-border bg-accent-soft px-2.5 py-0.5 text-accent-text">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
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
            data-hero-intro
            id="home-hero-heading"
            className={cn(
              "mode-display mt-4 leading-[1.02] text-foreground",
              isLead
                ? "text-[clamp(36px,5vw,60px)]"
                : "text-[clamp(40px,5.4vw,68px)]",
            )}
          >
            {copy.headline.split(" ").map((word, idx, arr) => (
              <span
                key={`${word}-${idx}`}
                data-lead-word=""
                className="inline-block"
              >
                {word}
                {idx < arr.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </h1>

          <p
            data-hero-intro
            className={cn(
              "mt-4 max-w-[54ch] text-[15px] leading-relaxed text-muted sm:text-base",
              !isLead && "mode-dropcap",
            )}
          >
            {copy.pitch}
          </p>

          {/* Player-meaningful stats: display-size condensed numerals (Lead) vs large serif numerals (Leylines) with count-up */}
          <dl
            data-hero-intro
            className={cn(
              "mt-6 grid grid-cols-2 gap-4 py-4 sm:gap-5 lg:grid-cols-4",
              isLead
                ? "border-y border-rule bg-background/45 px-4"
                : "border-t border-rule/80 px-0 pt-5",
            )}
          >
            <div data-hero-stat className="min-w-0">
              <dd
                className={cn(
                  "mode-display text-[clamp(1.85rem,3vw,2.65rem)] leading-none tabular-nums text-foreground",
                  isLead ? "font-lead-display font-bold" : "font-ley-display font-semibold italic",
                )}
              >
                <AnimatedCounter value={modCount} animateOnMount duration={560} />
              </dd>
              <dt className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                {isLead ? "INSTALLED MODS // JAR" : "Bound Tomes & Mods"}
              </dt>
            </div>
            <div data-hero-stat className="min-w-0">
              <dd
                className={cn(
                  "mode-display text-[clamp(1.85rem,3vw,2.65rem)] leading-none tabular-nums text-foreground",
                  isLead ? "font-lead-display font-bold" : "font-ley-display font-semibold italic",
                )}
              >
                <AnimatedCounter value={CAMPAIGN_METRICS.paths} animateOnMount duration={360} />
              </dd>
              <dt className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                {isLead ? "DUAL DOCTRINES // PATHS" : "Paths · Lead & Leyline"}
              </dt>
            </div>
            <div data-hero-stat className="min-w-0">
              <dd
                className={cn(
                  "mode-display text-[clamp(1.85rem,3vw,2.65rem)] leading-none tabular-nums text-foreground",
                  isLead ? "font-lead-display font-bold" : "font-ley-display font-semibold italic",
                )}
              >
                <AnimatedCounter value={CAMPAIGN_METRICS.chapters} animateOnMount duration={460} />
              </dd>
              <dt className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                {isLead ? "FTB QUEST CHAPTERS" : "Chronicle Chapters"}
              </dt>
            </div>
            <div data-hero-stat className="min-w-0">
              <dd
                className={cn(
                  "mode-display text-[clamp(1.85rem,3vw,2.65rem)] leading-none tabular-nums text-foreground",
                  isLead ? "font-lead-display font-bold" : "font-ley-display font-semibold italic",
                )}
              >
                <AnimatedCounter value={CAMPAIGN_METRICS.tiers} animateOnMount duration={420} />
              </dd>
              <dt className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                {isLead ? "PROGRESSION // TIERS" : "Keeper-Sealed Tiers"}
              </dt>
            </div>
          </dl>

          {/* Primary CTAs with explicit plain-language sub-labels (readable within 2 seconds) */}
          <div data-hero-intro className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <Button data-hero-cta asChild size="default" className="h-auto min-h-[50px] justify-start px-3.5 py-2 text-left">
              <a href="#getting-started" className="flex w-full items-center gap-3">
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight">{copy.primaryCta}</span>
                  <span className="mt-0.5 block font-mono text-[11px] opacity-85">{copy.primarySub}</span>
                </span>
              </a>
            </Button>

            <Button data-hero-cta asChild variant="secondary" size="default" className="h-auto min-h-[50px] justify-start px-3.5 py-2 text-left">
              <Link href="/mods" className="flex w-full items-center gap-3">
                <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-tight">{copy.secondaryCta}</span>
                  <span className="mt-0.5 block font-mono text-[11px] opacity-85">{copy.secondarySub}</span>
                </span>
              </Link>
            </Button>

            <Button data-hero-cta asChild variant="outline" size="default" className="h-auto min-h-[48px] justify-start px-3.5 py-2 text-left">
              <a href="#server-info" className="flex w-full items-center gap-3">
                <Server className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-tight">{copy.serverCta}</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-muted">{copy.serverSub}</span>
                </span>
              </a>
            </Button>

            <Button data-hero-cta asChild variant="outline" size="default" className="h-auto min-h-[48px] justify-start px-3.5 py-2 text-left">
              <a href="#server-info" className="flex w-full items-center gap-3">
                <MessageSquare className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-tight">{copy.discordCta}</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-muted">{copy.discordSub}</span>
                </span>
              </a>
            </Button>
          </div>
        </div>

        {/* Media / Real In-Game Capture & Styled Trailer Poster Frame */}
        <div data-hero-media className={cn("relative space-y-2.5", !isLead && "lg:pl-4")}>
          {isLead ? (
            <div aria-hidden="true" className="hidden items-center gap-2 font-mono text-[11px] text-accent-text lg:flex">
              <span>FIG 01</span>
              <span className="h-px flex-1 bg-accent-border" />
              <span>──▶</span>
            </div>
          ) : null}

          <MediaSlotFrame
            src={heroSrc}
            alt={heroAlt}
            hasAsset={heroHasAsset}
            mode={mode}
            label={isLead ? "CAPTURE // BASTION-01" : "Plate I · Bastion Vista"}
            caption={
              isLead
                ? "In-game Lead industrial capture slot — press Trailer Reel to preview poster frame."
                : "In-game Leylines vista slot — open the Vision Reel below."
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
                {trailerSlotOpen ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current text-accent-text" aria-hidden="true" />
                )}
                <span>{trailerSlotOpen ? "Close Poster" : copy.trailerLabel}</span>
              </button>
            </div>

            {trailerSlotOpen ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/95 p-6 text-center backdrop-blur-xs">
                <div className="mode-control flex h-14 w-14 items-center justify-center border border-accent-border bg-accent-soft text-accent-text shadow-md">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-text">
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Trailer Poster Frame</span>
                </div>
                <p className="mt-1 font-display text-xl text-foreground">
                  Gameplay Trailer · Coming Soon
                </p>
                {/* Drop /public/screens/trailer.mp4 or YouTube embed URL once trailer footage ships */}
                <p className="mt-1.5 max-w-sm text-sm text-muted">
                  Campaign trailer footage is in post-production. A direct stream or video embed attaches here for launch.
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
