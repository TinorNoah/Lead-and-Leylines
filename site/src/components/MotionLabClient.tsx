"use client";

import { Play, RefreshCw, Sparkles, Wrench } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { ModeTransitionStageVisual } from "@/components/ModeTransitionLayer";
import { MorphingEmblem } from "@/components/MorphingEmblem";
import { Button } from "@/components/ui/button";
import { loadAnime } from "@/lib/anime";
import { switchModeWithTransition } from "@/lib/modeTransition";
import { playModeSwitchAnimation } from "@/lib/modeTransitionCanvas";
import { runHeroIntro, runMicroAction, runScrollReveal } from "@/lib/motionPresets";
import { useModePreference, useReducedMotionPreference, type DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type MotionCardId =
  | "switch-to-ley"
  | "switch-to-lead"
  | "emblem-morph"
  | "lead-hero"
  | "lead-scramble"
  | "lead-reveal"
  | "lead-graph"
  | "lead-micro"
  | "ley-hero"
  | "ley-scramble"
  | "ley-scroll"
  | "ley-graph"
  | "ley-micro";

type CardReducedMap = Partial<Record<MotionCardId, boolean>>;

function LabCardHeader({
  title,
  tag,
  timing,
  cardReduced,
  onToggleReduced,
  onReplay,
}: {
  title: string;
  tag: string;
  timing: string;
  cardReduced: boolean;
  onToggleReduced: () => void;
  onReplay: () => void;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3">
      <div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="mode-badge border border-accent-border bg-accent-soft px-2 py-0.5 text-accent-text">
            {tag}
          </span>
          <span className="text-muted">{timing}</span>
        </div>
        <h3 className="mt-1.5 font-display text-xl text-foreground">{title}</h3>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleReduced}
          aria-pressed={cardReduced}
          className={cn(
            "mode-control cursor-pointer border px-2 py-1 font-mono text-xs transition-colors",
            cardReduced
              ? "border-accent-border bg-accent-soft text-accent-text"
              : "border-rule bg-background text-muted hover:text-foreground",
          )}
        >
          {cardReduced ? "Reduced: ON" : "Reduced: OFF"}
        </button>
        <button
          type="button"
          onClick={onReplay}
          className="mode-control inline-flex cursor-pointer items-center gap-1 border border-rule bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
        >
          <Play className="h-3 w-3" />
          <span>Replay</span>
        </button>
      </div>
    </div>
  );
}

export function MotionLabClient() {
  const [siteMode, setSiteMode] = useModePreference();
  const [, setGlobalReducedPref, effectiveGlobalReduced] = useReducedMotionPreference();
  const [cardReduced, setCardReduced] = useState<CardReducedMap>({});

  const switchStageToLeyRef = useRef<HTMLDivElement>(null);
  const switchStageToLeadRef = useRef<HTMLDivElement>(null);
  const switchCancelRef = useRef<Record<string, (() => void) | undefined>>({});

  const [emblemMode, setEmblemMode] = useState<DualityMode>("lead");
  const [leadScrambleSignal, setLeadScrambleSignal] = useState(0);
  const [leyScrambleSignal, setLeyScrambleSignal] = useState(0);
  const [leyPageOffset, setLeyPageOffset] = useState(0);

  const leadHeroRef = useRef<HTMLDivElement>(null);
  const leyHeroRef = useRef<HTMLDivElement>(null);
  const leadRevealRef = useRef<HTMLDivElement>(null);
  const leadGraphPulseRef = useRef<SVGCircleElement>(null);
  const leyGraphPulseRef = useRef<SVGCircleElement>(null);
  const leadMicroRef = useRef<HTMLDivElement>(null);
  const leyMicroRef = useRef<HTMLDivElement>(null);
  const leyScrollStripRef = useRef<HTMLDivElement>(null);

  const isReducedFor = useCallback(
    (id: MotionCardId) => cardReduced[id] ?? effectiveGlobalReduced,
    [cardReduced, effectiveGlobalReduced],
  );

  const toggleCardReduced = (id: MotionCardId) => {
    setCardReduced((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? effectiveGlobalReduced),
    }));
  };

  const replaySwitchStage = useCallback(
    (id: "switch-to-ley" | "switch-to-lead", to: DualityMode) => {
      const stage = id === "switch-to-ley" ? switchStageToLeyRef.current : switchStageToLeadRef.current;
      if (!stage) return;
      switchCancelRef.current[id]?.();
      switchCancelRef.current[id] = playModeSwitchAnimation(stage, to, {
        reducedMotion: isReducedFor(id),
      });
    },
    [isReducedFor],
  );

  const replayGraphPulse = useCallback(
    (el: SVGCircleElement | null, mode: DualityMode, id: MotionCardId) => {
      if (!el) return;
      const reduced = isReducedFor(id);
      void loadAnime().then(({ animate }) => {
        if (!el.isConnected) return;
        if (reduced) {
          animate(el, { opacity: [0.3, 1, 0.4], duration: 150 });
          return;
        }
        if (mode === "lead") {
          animate(el, {
            cx: [22, 110, 110, 218],
            cy: [72, 72, 28, 28],
            opacity: [0, 1, 1, 0],
            duration: 640,
            ease: "linear",
          });
        } else {
          animate(el, {
            cx: [22, 120, 218],
            cy: [72, 18, 32],
            r: [4, 6.5, 4],
            opacity: [0, 1, 0],
            duration: 920,
            ease: "inOutQuad",
          });
        }
      });
    },
    [isReducedFor],
  );

  const replayLeyScroll = useCallback(
    (reduced: boolean, nextPage?: number) => {
      const strip = leyScrollStripRef.current;
      if (!strip) return;
      const page = nextPage ?? (leyPageOffset + 1) % 3;
      setLeyPageOffset(page);
      void loadAnime().then(({ animate }) => {
        if (!strip.isConnected) return;
        animate(strip, {
          x: -(page * 148),
          duration: reduced ? 120 : 520,
          ease: reduced ? "linear" : "outCubic",
        });
      });
    },
    [leyPageOffset],
  );

  const replayAll = () => {
    replaySwitchStage("switch-to-ley", "leyline");
    replaySwitchStage("switch-to-lead", "lead");
    setEmblemMode((prev) => (prev === "lead" ? "leyline" : "lead"));
    if (leadHeroRef.current) runHeroIntro(leadHeroRef.current, "lead", isReducedFor("lead-hero"));
    if (leyHeroRef.current) runHeroIntro(leyHeroRef.current, "leyline", isReducedFor("ley-hero"));
    if (leadRevealRef.current) runScrollReveal(leadRevealRef.current, "lead", isReducedFor("lead-reveal"));
    if (leadMicroRef.current) runMicroAction(leadMicroRef.current, "lead", isReducedFor("lead-micro"));
    if (leyMicroRef.current) runMicroAction(leyMicroRef.current, "leyline", isReducedFor("ley-micro"));
    setLeadScrambleSignal((n) => n + 1);
    setLeyScrambleSignal((n) => n + 1);
    replayGraphPulse(leadGraphPulseRef.current, "lead", "lead-graph");
    replayGraphPulse(leyGraphPulseRef.current, "leyline", "ley-graph");
    replayLeyScroll(isReducedFor("ley-scroll"));
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Global Controls */}
      <section className="mode-card flex flex-wrap items-center justify-between gap-4 border border-rule bg-surface p-6">
        <div>
          <span className="mode-badge border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent-text">
            DEV ONLY · NODE_ENV !== production
          </span>
          <h1 className="mode-display mt-2 text-3xl text-foreground sm:text-4xl">
            Lead &amp; Leylines Motion Lab
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            Interactive staging ground for the signature theme switch, hero intros, scroll reveals, graph pulses, and micro-interactions across both identities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              switchModeWithTransition(
                siteMode === "lead" ? "leyline" : "lead",
                setSiteMode,
                null,
                effectiveGlobalReduced,
              )
            }
          >
            {siteMode === "lead" ? <Sparkles className="h-3.5 w-3.5" /> : <Wrench className="h-3.5 w-3.5" />}
            <span>Trigger Live Site Switch</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setGlobalReducedPref(effectiveGlobalReduced ? "off" : "on")}
          >
            <span>Global Reduced: {effectiveGlobalReduced ? "ON" : "OFF"}</span>
          </Button>
          <Button type="button" size="sm" onClick={replayAll}>
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Replay All</span>
          </Button>
        </div>
      </section>

      {/* Group 1: Signature Theme Switch */}
      <section className="space-y-4">
        <h2 className="mode-display text-2xl text-foreground">01 · Signature Theme-Switch Sequences</h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Lead → Leylines Fracture"
              tag="SWITCH"
              timing="820ms · Plates scatter -> swirling motes"
              cardReduced={isReducedFor("switch-to-ley")}
              onToggleReduced={() => toggleCardReduced("switch-to-ley")}
              onReplay={() => replaySwitchStage("switch-to-ley", "leyline")}
            />
            <div
              ref={switchStageToLeyRef}
              className="relative h-40 overflow-hidden border border-rule bg-background"
            >
              <ModeTransitionStageVisual targetMode="leyline" contained />
              <div className="flex h-full items-center justify-center font-mono text-xs text-muted">
                Click Replay to watch brass plates fracture into motes
              </div>
            </div>
          </div>

          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Leylines → Lead Rivet"
              tag="SWITCH"
              timing="820ms · Motes condense -> outBack(1.65)"
              cardReduced={isReducedFor("switch-to-lead")}
              onToggleReduced={() => toggleCardReduced("switch-to-lead")}
              onReplay={() => replaySwitchStage("switch-to-lead", "lead")}
            />
            <div
              ref={switchStageToLeadRef}
              className="relative h-40 overflow-hidden border border-rule bg-background"
            >
              <ModeTransitionStageVisual targetMode="lead" contained />
              <div className="flex h-full items-center justify-center font-mono text-xs text-muted">
                Click Replay to watch motes rivet into steel plates
              </div>
            </div>
          </div>

          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Compass ↔ Astrolabe Morph"
              tag="svg.morphTo"
              timing="760ms · +/-180deg rotor + path morph"
              cardReduced={isReducedFor("emblem-morph")}
              onToggleReduced={() => toggleCardReduced("emblem-morph")}
              onReplay={() => setEmblemMode((prev) => (prev === "lead" ? "leyline" : "lead"))}
            />
            <div className="flex h-40 items-center justify-center gap-6 border border-rule bg-background">
              <div className="h-24 w-24">
                <MorphingEmblem
                  mode={emblemMode}
                  reducedMotion={isReducedFor("emblem-morph")}
                  listenGlobalEvents={false}
                />
              </div>
              <div className="font-mono text-xs text-muted">
                <div>State: {emblemMode}</div>
                <div className="mt-1">Octagon ⇄ Star Compass</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Group 2: Lead Doctrine */}
      <section className="space-y-4">
        <h2 className="font-lead-display text-2xl font-bold uppercase tracking-wide text-foreground">
          02 · Lead Doctrine (Mechanical / Blueprint)
        </h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Lead Hero Shutter & Stagger"
              tag="HERO"
              timing="280ms · outQuad + outBack(1.3)"
              cardReduced={isReducedFor("lead-hero")}
              onToggleReduced={() => toggleCardReduced("lead-hero")}
              onReplay={() => {
                if (leadHeroRef.current) runHeroIntro(leadHeroRef.current, "lead", isReducedFor("lead-hero"));
              }}
            />
            <div ref={leadHeroRef} className="grid grid-cols-[1fr_140px] gap-3 border border-rule bg-background p-4">
              <div className="space-y-2">
                <div data-hero-intro className="h-3 w-24 bg-accent-soft" />
                <div data-hero-intro className="font-lead-display text-xl font-bold uppercase text-foreground">
                  Steel &amp; Ballistics
                </div>
                <div data-hero-intro className="h-2.5 w-3/4 bg-rule" />
              </div>
              <div data-hero-media className="border border-accent-border bg-surface p-2 font-mono text-xs text-accent-text">
                FIG 01 FRAME
              </div>
            </div>
          </div>

          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Headline Mechanical Scramble"
              tag="TEXT"
              timing="420ms · outQuad"
              cardReduced={isReducedFor("lead-scramble")}
              onToggleReduced={() => toggleCardReduced("lead-scramble")}
              onReplay={() => setLeadScrambleSignal((n) => n + 1)}
            />
            <div className="border border-rule bg-background p-5 font-lead-display text-2xl font-bold uppercase text-foreground">
              {isReducedFor("lead-scramble") ? (
                "Steel, Ballistics & Heavy Industry"
              ) : (
                <EnchantedText
                  text="Steel, Ballistics & Heavy Industry"
                  scrambleSignal={leadScrambleSignal}
                  duration={420}
                />
              )}
            </div>
          </div>

          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Stepped Bento Reveal"
              tag="SCROLL"
              timing="240ms · 45ms stagger"
              cardReduced={isReducedFor("lead-reveal")}
              onToggleReduced={() => toggleCardReduced("lead-reveal")}
              onReplay={() => {
                if (leadRevealRef.current) runScrollReveal(leadRevealRef.current, "lead", isReducedFor("lead-reveal"));
              }}
            />
            <div ref={leadRevealRef} className="grid grid-cols-3 gap-2 border border-rule bg-background p-3">
              {["SYS-01", "SYS-02", "SYS-03"].map((code) => (
                <div
                  key={code}
                  data-reveal-item
                  className="border border-rule bg-surface p-3 font-mono text-xs text-foreground"
                >
                  {code}
                </div>
              ))}
            </div>
          </div>

          <div className="mode-card grid grid-cols-1 gap-4 border border-rule bg-surface p-5 sm:grid-cols-2">
            <div className="space-y-3">
              <LabCardHeader
                title="Circuit Spark Pulse"
                tag="GRAPH"
                timing="640ms · orthogonal trace"
                cardReduced={isReducedFor("lead-graph")}
                onToggleReduced={() => toggleCardReduced("lead-graph")}
                onReplay={() => replayGraphPulse(leadGraphPulseRef.current, "lead", "lead-graph")}
              />
              <svg viewBox="0 0 240 96" className="h-24 w-full border border-rule bg-background">
                <path d="M 22 72 L 110 72 L 110 28 L 218 28" fill="none" stroke="var(--accent)" strokeWidth="2" />
                <rect x="16" y="66" width="12" height="12" fill="var(--accent)" />
                <rect x="212" y="22" width="12" height="12" fill="var(--mode-signal)" />
                <circle ref={leadGraphPulseRef} cx="22" cy="72" r="5" fill="var(--mode-signal)" opacity="0" />
              </svg>
            </div>

            <div className="space-y-3">
              <LabCardHeader
                title="Detent Micro-Press"
                tag="MICRO"
                timing="210ms · outBack(1.7)"
                cardReduced={isReducedFor("lead-micro")}
                onToggleReduced={() => toggleCardReduced("lead-micro")}
                onReplay={() => {
                  if (leadMicroRef.current) runMicroAction(leadMicroRef.current, "lead", isReducedFor("lead-micro"));
                }}
              />
              <div className="flex h-24 items-center justify-center border border-rule bg-background">
                <div
                  ref={leadMicroRef}
                  className="border border-accent bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-contrast"
                >
                  ENGAGE DETENT
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Group 3: Leylines Codex */}
      <section className="space-y-4">
        <h2 className="font-ley-display text-3xl font-semibold italic text-foreground">
          03 · Leylines Codex (Fluid / Grimoire)
        </h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Leylines Hero Reveal"
              tag="HERO"
              timing="540ms · outCubic"
              cardReduced={isReducedFor("ley-hero")}
              onToggleReduced={() => toggleCardReduced("ley-hero")}
              onReplay={() => {
                if (leyHeroRef.current) runHeroIntro(leyHeroRef.current, "leyline", isReducedFor("ley-hero"));
              }}
            />
            <div ref={leyHeroRef} className="grid grid-cols-[1fr_140px] gap-3 rounded-xl border border-rule bg-background p-4">
              <div className="space-y-2">
                <div data-hero-intro className="h-3 w-24 rounded-full bg-accent-soft" />
                <div data-hero-intro className="font-ley-display text-2xl font-semibold italic text-foreground">
                  Twenty Torn Realms
                </div>
                <div data-hero-intro className="h-2.5 w-3/4 rounded-full bg-rule" />
              </div>
              <div data-hero-media className="rounded-lg border border-accent-border bg-surface p-2 font-mono text-xs text-accent-text">
                Plate I
              </div>
            </div>
          </div>

          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="Grimoire Horizontal Page Scrub"
              tag="onScroll"
              timing="520ms · Chapter strip advance"
              cardReduced={isReducedFor("ley-scroll")}
              onToggleReduced={() => toggleCardReduced("ley-scroll")}
              onReplay={() => replayLeyScroll(isReducedFor("ley-scroll"))}
            />
            <div className="overflow-hidden rounded-xl border border-rule bg-background p-3">
              <div ref={leyScrollStripRef} className="flex w-max gap-3">
                {["Plate I", "Plate II", "Plate III", "Plate IV", "Plate V", "Plate VI"].map((label) => (
                  <div
                    key={label}
                    className="w-32 shrink-0 rounded-lg border border-rule bg-surface p-3 text-center font-ley-display text-lg italic text-foreground"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mode-card space-y-4 border border-rule bg-surface p-5">
            <LabCardHeader
              title="SGA Rune Text Shift"
              tag="TEXT"
              timing="520ms · outCubic"
              cardReduced={isReducedFor("ley-scramble")}
              onToggleReduced={() => toggleCardReduced("ley-scramble")}
              onReplay={() => setLeyScrambleSignal((n) => n + 1)}
            />
            <div className="rounded-xl border border-rule bg-background p-5 font-ley-display text-2xl italic text-foreground">
              {isReducedFor("ley-scramble") ? (
                "Spellcraft, Relics & Twenty Torn Realms"
              ) : (
                <EnchantedText
                  text="Spellcraft, Relics & Twenty Torn Realms"
                  scrambleSignal={leyScrambleSignal}
                  duration={520}
                />
              )}
            </div>
          </div>

          <div className="mode-card grid grid-cols-1 gap-4 border border-rule bg-surface p-5 sm:grid-cols-2">
            <div className="space-y-3">
              <LabCardHeader
                title="Constellation Ley Pulse"
                tag="GRAPH"
                timing="920ms · curved halo arc"
                cardReduced={isReducedFor("ley-graph")}
                onToggleReduced={() => toggleCardReduced("ley-graph")}
                onReplay={() => replayGraphPulse(leyGraphPulseRef.current, "leyline", "ley-graph")}
              />
              <svg viewBox="0 0 240 96" className="h-24 w-full rounded-lg border border-rule bg-background">
                <path d="M 22 72 Q 120 8 218 32" fill="none" stroke="var(--accent)" strokeWidth="2" />
                <circle cx="22" cy="72" r="6" fill="var(--accent)" />
                <circle cx="218" cy="32" r="6" fill="var(--mode-secondary)" />
                <circle ref={leyGraphPulseRef} cx="22" cy="72" r="5" fill="var(--mode-secondary)" opacity="0" />
              </svg>
            </div>

            <div className="space-y-3">
              <LabCardHeader
                title="Spring Levitation"
                tag="MICRO"
                timing="460ms · outCubic"
                cardReduced={isReducedFor("ley-micro")}
                onToggleReduced={() => toggleCardReduced("ley-micro")}
                onReplay={() => {
                  if (leyMicroRef.current) runMicroAction(leyMicroRef.current, "leyline", isReducedFor("ley-micro"));
                }}
              />
              <div className="flex h-24 items-center justify-center rounded-lg border border-rule bg-background">
                <div
                  ref={leyMicroRef}
                  className="rounded-full border border-accent bg-accent-soft px-4 py-2 font-ley-display text-sm italic text-accent-text"
                >
                  Channel Relic
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
