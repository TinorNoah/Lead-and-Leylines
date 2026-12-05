"use client";

import Link from "next/link";
import { Play, RotateCcw, Sparkles, Terminal, Wrench, Zap } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { LoadRevealOverlay } from "@/components/LoadRevealOverlay";
import { ModCard } from "@/components/ModCard";
import { ModDetailDrawer, type ModConnections } from "@/components/ModDetailDrawer";
import { ModList } from "@/components/ModList";
import { ModeTransitionStageVisual } from "@/components/ModeTransitionLayer";
import { ClosingSceneSection } from "@/components/home/ClosingSceneSection";
import { DoctrineQuizSection } from "@/components/home/DoctrineQuizSection";
import { KeeperBestiarySection } from "@/components/home/KeeperBestiarySection";
import { RealmMapSection } from "@/components/home/RealmMapSection";
import { HOME_PROGRESS_SECTIONS } from "@/components/home/SectionProgressRail";
import { WhatsNewSection } from "@/components/home/WhatsNewSection";
import { HOME_MODE_CONTENT } from "@/content/homeModes";
import { computeLeylineGraph } from "@/lib/dependencies";
import { triggerEasterEgg } from "@/lib/easterEggs";
import { prefetchModeFonts } from "@/lib/fontLoader";
import { playModeLoadReveal, type LoadRevealController } from "@/lib/loadReveal";
import type { AvailableMediaMap } from "@/lib/mediaSlots";
import { buildModCardMetaMap, type LeylineSchool, type ModRole } from "@/lib/modMeta";
import { switchModeWithTransition } from "@/lib/modeTransition";
import { playModeSwitchAnimation } from "@/lib/modeTransitionCanvas";
import {
  useModePreference,
  useReducedMotionPreference,
  type DualityMode,
  type SiteTheme,
} from "@/lib/preferences";
import { playUiSound, useSoundPreference } from "@/lib/sound";
import type { EnrichedMod, PackInfo, ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  pack?: PackInfo;
  mods: EnrichedMod[];
  tagVocabulary: Record<string, string>;
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
  availableMedia: AvailableMediaMap;
};

type LabScope = "cards" | "reveals" | "lists" | "sections";

const MATRIX_COMBOS: Array<{ mode: DualityMode; theme: SiteTheme; title: string }> = [
  { mode: "lead", theme: "light", title: "Lead · Light Paper" },
  { mode: "lead", theme: "dark", title: "Lead · Dark Gunmetal" },
  { mode: "leyline", theme: "light", title: "Leylines · Light Vellum" },
  { mode: "leyline", theme: "dark", title: "Leylines · Dark Indigo" },
];

const FALLBACK_PACK: PackInfo = {
  name: "Lead and Leylines",
  version: "0.3.0",
  minecraft: "1.21.1",
  loader: "NeoForge",
  loader_version: "21.1.267",
};

const ALL_SCHOOLS: readonly LeylineSchool[] = [
  "Arcana",
  "Craft",
  "Realms",
  "Relics",
  "Wild",
  "Lore",
];

const ALL_RARITIES: readonly ModRole[] = ["core", "library", "addon", "client"];

/** Dev-only Pass 5 Design Workbench covering all 4 theme×mode variants, Runestone schools/rarities, reveals, transitions, tooltips, and pack sections. */
export function DesignLabClient({
  pack = FALLBACK_PACK,
  mods,
  tagVocabulary,
  official,
  prerelease,
}: Props) {
  const [siteMode, setSiteMode] = useModePreference();
  const [reducedPref, setReducedPref, effectiveReduced] = useReducedMotionPreference();
  const [soundEnabled, setSoundEnabled] = useSoundPreference();

  const [scope, setScope] = useState<LabScope>("cards");
  const [replaySeed, setReplaySeed] = useState(0);
  const [schoolReplaySeeds, setSchoolReplaySeeds] = useState<Partial<Record<LeylineSchool, number>>>({});
  const [previewSpoilers, setPreviewSpoilers] = useState(false);
  const [matrixTheme, setMatrixTheme] = useState<SiteTheme>("dark");
  const [showBothThemes, setShowBothThemes] = useState(true);
  const [greyscaleMode, setGreyscaleMode] = useState(false);

  useEffect(() => {
    prefetchModeFonts("lead");
    prefetchModeFonts("leyline");
  }, []);

  const graph = useMemo(() => computeLeylineGraph(mods), [mods]);
  const cardMetaMap = useMemo(() => buildModCardMetaMap(mods, graph), [mods, graph]);
  const modsByFile = useMemo(() => new Map(mods.map((m) => [m.file, m])), [mods]);

  // Full 6 schools x 4 rarities (24-cell) matrix using real catalog mods (cloning role only if a cell is empty in catalog).
  const fullMatrix = useMemo(() => {
    return ALL_SCHOOLS.map((school) => {
      const usedInSchool = new Set<string>();
      const cells = ALL_RARITIES.map((role) => {
        const exact = mods.find(
          (m) =>
            !usedInSchool.has(m.file) &&
            cardMetaMap.get(m.file)?.school === school &&
            cardMetaMap.get(m.file)?.role === role,
        );
        const schoolFallback =
          exact ??
          mods.find((m) => !usedInSchool.has(m.file) && cardMetaMap.get(m.file)?.school === school) ??
          mods.find((m) => cardMetaMap.get(m.file)?.school === school) ??
          mods[0]!;
        usedInSchool.add(schoolFallback.file);
        const baseMeta = cardMetaMap.get(schoolFallback.file)!;
        const cellMeta = exact
          ? baseMeta
          : {
              ...baseMeta,
              school,
              role,
            };
        return { role, mod: schoolFallback, meta: cellMeta };
      });
      return { school, cells };
    });
  }, [mods, cardMetaMap]);

  const matrixMods = useMemo(() => {
    const pick = [
      "create.pw.toml",
      "irons-spells-n-spellbooks.pw.toml",
      "applied-energistics-2.pw.toml",
      "timeless-and-classics-zero.pw.toml",
    ];
    return pick.map((f) => modsByFile.get(f) ?? mods[0]!);
  }, [mods, modsByFile]);

  // Drawer preview state (with shared-element originRect)
  const [drawerMod, setDrawerMod] = useState<EnrichedMod | null>(null);
  const [drawerMode, setDrawerMode] = useState<DualityMode>("leyline");
  const [drawerOriginRect, setDrawerOriginRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  const drawerConnections: ModConnections | null = useMemo(() => {
    if (!drawerMod) return null;
    const up = (graph.upstream.get(drawerMod.file) ?? [])
      .map((f) => modsByFile.get(f))
      .filter((m): m is EnrichedMod => Boolean(m));
    const down = (graph.downstream.get(drawerMod.file) ?? [])
      .map((f) => modsByFile.get(f))
      .filter((m): m is EnrichedMod => Boolean(m));
    return { upstream: up, downstream: down };
  }, [drawerMod, graph, modsByFile]);

  const openSampleDrawer = useCallback(
    (mod: EnrichedMod, mode: DualityMode, rect?: DOMRect | null) => {
      setDrawerMode(mode);
      setDrawerOriginRect(
        rect
          ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
          : null,
      );
      setDrawerMod(mod);
    },
    [],
  );

  // Load reveal preview controllers (Lead Blueprint Ignition + Leylines Rift Opening)
  const leadHeroBoxRef = useRef<HTMLDivElement>(null);
  const leadOverlayRef = useRef<HTMLDivElement>(null);
  const leadRevealCtrlRef = useRef<LoadRevealController | null>(null);

  const leyHeroBoxRef = useRef<HTMLDivElement>(null);
  const leyOverlayRef = useRef<HTMLDivElement>(null);
  const leyRevealCtrlRef = useRef<LoadRevealController | null>(null);

  const replayLoadPreview = useCallback(
    (mode: DualityMode) => {
      const box = mode === "lead" ? leadHeroBoxRef.current : leyHeroBoxRef.current;
      const overlay = mode === "lead" ? leadOverlayRef.current : leyOverlayRef.current;
      const ref = mode === "lead" ? leadRevealCtrlRef : leyRevealCtrlRef;
      if (!box) return;
      ref.current?.dispose();
      ref.current = playModeLoadReveal(box, overlay, mode, {
        reducedMotion: effectiveReduced,
      });
    },
    [effectiveReduced],
  );

  // Contained transition stage refs
  const toLeyStageRef = useRef<HTMLDivElement>(null);
  const toLeadStageRef = useRef<HTMLDivElement>(null);
  const cancelSwitchRef = useRef<Record<string, (() => void) | undefined>>({});
  const [toLeyTargetVisual, setToLeyTargetVisual] = useState<DualityMode>("lead");
  const [toLeadTargetVisual, setToLeadTargetVisual] = useState<DualityMode>("leyline");

  const replayTransition = useCallback(
    (key: "toLey" | "toLead", to: DualityMode) => {
      const stage = key === "toLey" ? toLeyStageRef.current : toLeadStageRef.current;
      if (!stage) return;
      cancelSwitchRef.current[key]?.();
      if (key === "toLey") setToLeyTargetVisual("lead");
      else setToLeadTargetVisual("leyline");

      cancelSwitchRef.current[key] = playModeSwitchAnimation(stage, to, {
        reducedMotion: effectiveReduced,
        onMidpoint: () => {
          if (key === "toLey") setToLeyTargetVisual(to);
          else setToLeadTargetVisual(to);
        },
      });
    },
    [effectiveReduced],
  );

  const runDoubleClickTest = useCallback(() => {
    const startMode = siteMode;
    const first: DualityMode = startMode === "lead" ? "leyline" : "lead";
    switchModeWithTransition(first, setSiteMode, null, effectiveReduced);
    window.setTimeout(() => {
      switchModeWithTransition(startMode, setSiteMode, null, effectiveReduced);
    }, 180);
  }, [siteMode, setSiteMode, effectiveReduced]);

  useEffect(() => {
    const leadCtrl = leadRevealCtrlRef;
    const leyCtrl = leyRevealCtrlRef;
    const switchMap = cancelSwitchRef.current;
    return () => {
      leadCtrl.current?.dispose();
      leyCtrl.current?.dispose();
      switchMap.toLey?.();
      switchMap.toLead?.();
    };
  }, []);

  return (
    <div data-design-lab="" className="mx-auto w-full max-w-[1440px] space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Global Controls */}
      <div className="mode-card flex flex-wrap items-center justify-between gap-4 border border-rule bg-surface p-6">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            DEV WORKBENCH // PASS 6 QA &amp; VISUAL MATRIX (404 IN PRODUCTION)
          </p>
          <h1 className="mode-display text-3xl text-foreground sm:text-4xl">
            Lead &amp; Leylines Pass-6 Design Lab
          </h1>
          <p className="text-sm text-muted">
            Runestone Conduit v2 (6 schools × 4 rarities in both themes), greyscale silhouette check, live reveals, View Transitions, tooltips, and closing scenes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setReplaySeed((s) => s + 1)}
            className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-accent-border bg-accent px-3 py-1.5 font-mono text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Card Hover ({replaySeed})</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setReducedPref(
                reducedPref === "on" ? "off" : reducedPref === "off" ? "system" : "on",
              )
            }
            className={cn(
              "mode-control inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-xs transition-colors",
              effectiveReduced
                ? "border-accent-border bg-accent-soft text-accent-text"
                : "border-rule bg-background text-muted hover:text-foreground",
            )}
          >
            <span>Reduced motion: {reducedPref}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playUiSound(siteMode, "click");
            }}
            className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-background px-3 py-1.5 font-mono text-xs text-muted hover:text-foreground"
          >
            <span>SFX: {soundEnabled ? "on" : "muted"}</span>
          </button>

          <button
            type="button"
            onClick={() => triggerEasterEgg("level-30")}
            className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-background px-3 py-1.5 font-mono text-xs text-muted hover:text-foreground"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Test Egg Toast</span>
          </button>

          <Link
            href="/mods"
            className="mode-control border border-rule bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:border-accent-border hover:text-accent-text"
          >
            Open /mods →
          </Link>
        </div>
      </div>

      {/* Lab Scope Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["cards", "Cards (6 Schools × 4 Rarities × 4 Themes)"],
              ["reveals", "Load Reveals & Mode Transitions"],
              ["lists", "Lists & Tooltips"],
              ["sections", "Pack Sections & Closing Scenes"],
            ] as Array<[LabScope, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setScope(id)}
              className={cn(
                "mode-control cursor-pointer border px-3.5 py-2 font-mono text-xs transition-colors",
                scope === id
                  ? "border-accent-border bg-accent text-accent-contrast"
                  : "border-rule bg-surface text-muted hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setGreyscaleMode((g) => !g)}
            className={cn(
              "mode-control cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors",
              greyscaleMode
                ? "border-accent-border bg-accent-soft text-accent-text"
                : "border-rule bg-surface text-muted hover:text-foreground",
            )}
          >
            Greyscale Silhouettes: {greyscaleMode ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={() => setShowBothThemes((b) => !b)}
            className={cn(
              "mode-control cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors",
              showBothThemes
                ? "border-accent-border bg-accent-soft text-accent-text"
                : "border-rule bg-surface text-muted hover:text-foreground",
            )}
          >
            Themes: {showBothThemes ? "BOTH (Dark + Light)" : matrixTheme.toUpperCase()}
          </button>

          {!showBothThemes ? (
            <button
              type="button"
              onClick={() => setMatrixTheme((t) => (t === "dark" ? "light" : "dark"))}
              className="mode-control cursor-pointer border border-rule bg-surface px-3 py-1.5 font-mono text-xs text-foreground hover:border-accent-border"
            >
              Toggle {matrixTheme === "dark" ? "Light" : "Dark"}
            </button>
          ) : null}
        </div>
      </div>

      {/* TAB 1: RUNESTONE v2 (6 SCHOOLS x 4 RARITIES IN BOTH THEMES) + 4-THEME MATRIX */}
      {scope === "cards" ? (
        <div className="space-y-8">
          {(showBothThemes ? (["dark", "light"] as const) : [matrixTheme]).map((themeVariant) => (
            <section
              key={themeVariant}
              data-mode="leyline"
              data-theme={themeVariant}
              className="rounded-xl border border-rule bg-background p-5 text-foreground shadow-sm"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    RUNESTONE CONDUIT V2 MATRIX // {themeVariant.toUpperCase()} THEME (6 SCHOOLS × 4 RARITIES)
                  </p>
                  <h2 className="mode-display text-2xl text-foreground">
                    {themeVariant === "dark"
                      ? "Obsidian Slabs & Luminous Grooves"
                      : "Moonstone Slabs & Ink-Dark Grooves"}
                  </h2>
                </div>
                <span className="font-mono text-xs text-muted">
                  Core (Gold #F2C46D) · Library (Dormant) · Addon (Bottom Exit) · Client (Ghost)
                </span>
              </div>

              <div className={cn("space-y-7", greyscaleMode && "grayscale contrast-125")}>
                {fullMatrix.map(({ school, cells }) => {
                  const rowReplay = replaySeed + (schoolReplaySeeds[school] ?? 0);
                  return (
                    <div key={`${themeVariant}-${school}`} className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule/60 pb-1.5">
                        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                          <span className="font-semibold text-accent-text">School: {school}</span>
                          <span className="text-muted">4 Rarities</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setSchoolReplaySeeds((prev) => ({
                              ...prev,
                              [school]: (prev[school] ?? 0) + 1,
                            }))
                          }
                          className="inline-flex cursor-pointer items-center gap-1 rounded border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-foreground hover:border-accent-border hover:text-accent-text"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Replay {school}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {cells.map(({ role, mod, meta }) => (
                          <div
                            key={`${themeVariant}-${school}-${role}`}
                            className="flex flex-col gap-1.5"
                          >
                            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
                              <span>
                                {school} · {role}
                              </span>
                              <span>{meta.romanNumeral}</span>
                            </div>
                            <div className="min-h-0 flex-1">
                              <ModCard
                                mod={mod}
                                meta={meta}
                                modeOverride="leyline"
                                replaySignal={rowReplay}
                                onOpen={(m, rect) => openSampleDrawer(m, "leyline", rect)}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Side-by-side 4-theme matrix comparing Lead Machine Module vs Leylines Runestone Conduit v2 */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {MATRIX_COMBOS.map((combo) => (
              <section
                key={`${combo.mode}-${combo.theme}`}
                data-mode={combo.mode}
                data-theme={combo.theme}
                className="rounded-xl border border-rule bg-background p-5 text-foreground shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between border-b border-rule pb-3">
                  <div className="flex items-center gap-2">
                    {combo.mode === "lead" ? (
                      <Wrench className="h-4 w-4 text-accent-text" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-accent-text" />
                    )}
                    <h2 className="mode-display text-xl text-foreground">{combo.title}</h2>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {combo.mode === "lead" ? "Machine Module (Fixed)" : "Runestone Conduit v2"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {matrixMods.slice(0, 2).map((mod) => (
                    <div key={`${combo.mode}-${combo.theme}-${mod.file}`} className="flex flex-col">
                      <div className="min-h-0 flex-1">
                        <ModCard
                          mod={mod}
                          meta={cardMetaMap.get(mod.file)}
                          modeOverride={combo.mode}
                          replaySignal={replaySeed}
                          onOpen={(m, rect) => openSampleDrawer(m, combo.mode, rect)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      ) : null}

      {/* TAB 2: LOAD REVEALS & VIEW TRANSITIONS */}
      {scope === "reveals" ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Lead Blueprint Ignition Preview */}
            <section
              data-mode="lead"
              data-theme={matrixTheme}
              className="space-y-3 rounded-lg border border-rule bg-background p-5 text-foreground"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    LEAD LOAD REVEAL · ≤ 1.6s
                  </p>
                  <h2 className="mode-display text-2xl text-foreground">Blueprint Ignition</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => replayLoadPreview("lead")}
                    className="inline-flex cursor-pointer items-center gap-1 border border-accent-border bg-accent px-3 py-1 font-mono text-xs text-accent-contrast"
                  >
                    <Play className="h-3 w-3" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => leadRevealCtrlRef.current?.skip()}
                    className="cursor-pointer border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-muted hover:text-foreground"
                  >
                    Skip
                  </button>
                </div>
              </div>

              <div
                ref={leadHeroBoxRef}
                className="relative min-h-[270px] overflow-hidden border border-rule bg-surface p-6"
              >
                <LoadRevealOverlay overlayRef={leadOverlayRef} mode="lead" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p className="font-mono text-xs text-accent-text">SPEC-03 // REVEAL</p>
                    <h3 className="mode-display mt-2 text-3xl text-foreground">
                      {"Steel, Ballistics & Heavy Industry".split(" ").map((w, i) => (
                        <span key={i} data-lead-word="" className="inline-block mr-[0.26em]">
                          {w}
                        </span>
                      ))}
                    </h3>
                    <div className="mt-4 flex gap-5 font-mono text-xs">
                      <div data-hero-stat="">623 MODS</div>
                      <div data-hero-stat="">20 QUESTS</div>
                      <div data-hero-stat="">10 TIERS</div>
                    </div>
                    <div className="mt-5 flex gap-2">
                      <span
                        data-hero-cta=""
                        className="inline-flex border border-accent-border bg-accent px-3 py-1.5 font-mono text-xs text-accent-contrast"
                      >
                        Install &amp; Launch
                      </span>
                      <span
                        data-hero-cta=""
                        className="inline-flex border border-rule bg-background px-3 py-1.5 font-mono text-xs text-foreground"
                      >
                        Inspect Spec
                      </span>
                    </div>
                  </div>
                  <div
                    data-hero-media=""
                    className="flex min-h-[170px] items-center justify-center border border-accent-border/40 bg-background/70 font-mono text-xs text-muted"
                  >
                    [PLOTTER VIEWPORT]
                  </div>
                </div>
              </div>
            </section>

            {/* Leylines Rift Opening Preview */}
            <section
              data-mode="leyline"
              data-theme={matrixTheme}
              className="space-y-3 rounded-2xl border border-rule bg-background p-5 text-foreground"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    LEYLINES LOAD REVEAL · ≤ 1.8s
                  </p>
                  <h2 className="mode-display text-2xl text-foreground">Rift Opening</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => replayLoadPreview("leyline")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-accent-border bg-accent px-3 py-1 font-mono text-xs text-accent-contrast"
                  >
                    <Play className="h-3 w-3" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => leyRevealCtrlRef.current?.skip()}
                    className="cursor-pointer rounded-md border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-muted hover:text-foreground"
                  >
                    Skip
                  </button>
                </div>
              </div>

              <div
                ref={leyHeroBoxRef}
                className="relative min-h-[270px] overflow-hidden rounded-xl border border-rule bg-surface p-6"
              >
                <LoadRevealOverlay overlayRef={leyOverlayRef} mode="leyline" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p className="font-mono text-xs text-accent-text">CODEX III · REVEAL</p>
                    <h3 className="mode-display mt-2 text-3xl text-foreground">
                      {"Spellcraft, Relics & Torn Realms".split(" ").map((w, i) => (
                        <span key={i} data-lead-word="" className="inline-block mr-[0.24em]">
                          {w}
                        </span>
                      ))}
                    </h3>
                    <div className="mt-4 flex gap-5 font-mono text-xs">
                      <div data-hero-stat="">623 TOMES</div>
                      <div data-hero-stat="">21 REALMS</div>
                      <div data-hero-stat="">10 SEALS</div>
                    </div>
                    <div className="mt-5 flex gap-2">
                      <span
                        data-hero-cta=""
                        className="inline-flex rounded-md border border-accent-border bg-accent px-3 py-1.5 font-mono text-xs text-accent-contrast"
                      >
                        Begin Your Campaign
                      </span>
                      <span
                        data-hero-cta=""
                        className="inline-flex rounded-md border border-rule bg-background px-3 py-1.5 font-mono text-xs text-foreground"
                      >
                        Compendium
                      </span>
                    </div>
                  </div>
                  <div
                    data-hero-media=""
                    className="flex min-h-[170px] items-center justify-center rounded-xl border border-accent-border/40 bg-background/70 font-mono text-xs text-muted"
                  >
                    [ASTRAL VISTA]
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Bidirectional Theme-Switch Transitions */}
          <div className="rounded-xl border border-rule bg-surface p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                  VIEW TRANSITIONS API + SINGLE CANVAS PARTICLE/SHUTTER EFFECTS (700–900ms)
                </p>
                <h2 className="mode-display text-2xl text-foreground">
                  Transmutation &amp; Forge Press Switch Previews
                </h2>
              </div>
              <button
                type="button"
                onClick={runDoubleClickTest}
                className="mode-control cursor-pointer border border-accent-border bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent-text hover:bg-accent/20"
              >
                Interruptible Double-Click Live Test ({siteMode})
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-foreground">
                    Lead → Leylines · &ldquo;Transmutation&rdquo; (Rune Iris + Dissolving Brass Motes)
                  </span>
                  <button
                    type="button"
                    onClick={() => replayTransition("toLey", "leyline")}
                    className="cursor-pointer border border-accent-border bg-accent px-3 py-1 font-mono text-xs text-accent-contrast"
                  >
                    Play Transmutation
                  </button>
                </div>
                <div
                  ref={toLeyStageRef}
                  data-mode={toLeyTargetVisual}
                  data-theme={matrixTheme}
                  className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-lg border border-rule bg-background p-6 text-foreground"
                >
                  <ModeTransitionStageVisual targetMode={toLeyTargetVisual} contained />
                  <div className="relative z-10 text-center">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                      CURRENT SURFACE: {toLeyTargetVisual.toUpperCase()}
                    </p>
                    <p className="mode-display mt-1 text-2xl">
                      {toLeyTargetVisual === "lead"
                        ? "Brass Machine Housing"
                        : "Astral Runestone Sanctuary"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-foreground">
                    Leylines → Lead · &ldquo;Forge Press&rdquo; (Chevron Shutters + Seam Sparks)
                  </span>
                  <button
                    type="button"
                    onClick={() => replayTransition("toLead", "lead")}
                    className="cursor-pointer border border-accent-border bg-accent px-3 py-1 font-mono text-xs text-accent-contrast"
                  >
                    Play Forge Press
                  </button>
                </div>
                <div
                  ref={toLeadStageRef}
                  data-mode={toLeadTargetVisual}
                  data-theme={matrixTheme}
                  className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-lg border border-rule bg-background p-6 text-foreground"
                >
                  <ModeTransitionStageVisual targetMode={toLeadTargetVisual} contained />
                  <div className="relative z-10 text-center">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                      CURRENT SURFACE: {toLeadTargetVisual.toUpperCase()}
                    </p>
                    <p className="mode-display mt-1 text-2xl">
                      {toLeadTargetVisual === "leyline"
                        ? "Moonstone Grimoire Surface"
                        : "Locked Steel & Brass Panel"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* TAB 3: LISTS & MINECRAFT/TERMINAL TOOLTIPS */}
      {scope === "lists" ? (
        <div className="space-y-6">
          <section className="mode-card space-y-4 border border-rule bg-surface p-5">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                SITE-WIDE FLOATING UI TOOLTIP VARIANTS
              </p>
              <h2 className="mode-display text-2xl text-foreground">
                Minecraft Spell Border (Leylines) vs Amber Scanline Readout (Lead)
              </h2>
              <p className="text-sm text-muted">
                Hover for 250ms, tab-focus, or long-press on touch to inspect active tooltips across modes:
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                data-tooltip="Tome XII · School of Arcana · Linked by 18 downstream grimoires"
                className="mode-control cursor-pointer border border-accent-border bg-background px-3.5 py-2 font-mono text-xs text-foreground hover:border-accent"
              >
                Hover/Focus Tooltip Target A (Site-Wide Floating UI)
              </button>
              <button
                type="button"
                data-tooltip="SPEC LINEAGE // Create -> Mekanism -> Chronos Ark"
                className="mode-control cursor-pointer border border-rule bg-background px-3.5 py-2 font-mono text-xs text-foreground hover:border-accent"
              >
                <Terminal className="mr-1.5 inline h-3.5 w-3.5 text-accent-text" />
                Tooltip Target B (Terminal / Tome Formula)
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div data-mode="leyline" data-theme="dark" className="rounded-lg bg-background p-4">
                <div className="mc-tooltip max-w-[300px] rounded-[2px] px-3 py-2 font-mono text-xs">
                  <div className="font-semibold text-[#55ffff]">Iron&apos;s Spells &apos;n Spellbooks</div>
                  <div className="text-[#c9cce6]">School: Arcana · Tome XIX of 623</div>
                  <div className="text-[#9e94bf]">GeckoLib → Iron&apos;s Spells → 9 addons</div>
                </div>
              </div>
              <div data-mode="lead" data-theme="dark" className="rounded-lg bg-background p-4">
                <div className="mc-tooltip max-w-[300px] rounded-[2px] px-3 py-2 font-mono text-xs">
                  <div className="font-semibold">Create // PART #0114</div>
                  <div>IN: 2 buses · OUT: 46 downstream</div>
                  <div className="opacity-80">HOST SIDE: Client + Server</div>
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {MATRIX_COMBOS.map((combo) => (
              <section
                key={`list-${combo.mode}-${combo.theme}`}
                data-mode={combo.mode}
                data-theme={combo.theme}
                className="rounded-xl border border-rule bg-background p-5 text-foreground"
              >
                <h2 className="mode-display mb-3 text-xl text-foreground">
                  {combo.title} · {combo.mode === "lead" ? "BOM Spec Rows" : "Codex Index Rows"}
                </h2>
                <ModList
                  mods={matrixMods}
                  cardMetaMap={cardMetaMap}
                  modeOverride={combo.mode}
                  onOpen={(m, rect) => openSampleDrawer(m, combo.mode, rect)}
                />
              </section>
            ))}
          </div>
        </div>
      ) : null}

      {/* TAB 4: PACK SECTIONS & CLOSING SCENE */}
      {scope === "sections" ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div data-mode="lead" data-theme={matrixTheme} className="rounded-lg border border-rule bg-background p-5 text-foreground">
              <p className="mb-3 font-mono text-xs text-accent-text">CLOSING SCENE // LEAD LAUNCH SEQUENCE</p>
              <ClosingSceneSection mode="lead" pack={pack} modCount={mods.length} />
            </div>
            <div data-mode="leyline" data-theme={matrixTheme} className="rounded-2xl border border-rule bg-background p-5 text-foreground">
              <p className="mb-3 font-mono text-xs text-accent-text">CLOSING SCENE · LEYLINES STEP THROUGH RIFT</p>
              <ClosingSceneSection mode="leyline" pack={pack} modCount={mods.length} />
            </div>
          </div>

          <section className="mode-card border border-rule bg-surface p-5">
            <h2 className="mode-display mb-3 text-xl text-foreground">
              Fixed Progress Rail Variants (Hidden Below 1024px)
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div data-mode="lead" data-theme={matrixTheme} className="rounded-sm border border-rule bg-background p-4">
                <p className="mb-2 font-mono text-xs text-accent-text">LEAD // INDEX TABS</p>
                <div className="flex flex-wrap gap-1.5">
                  {HOME_PROGRESS_SECTIONS.slice(0, 6).map((s, i) => (
                    <span
                      key={s.id}
                      className={cn(
                        "border px-2 py-0.5 font-mono text-[11px]",
                        i === 2
                          ? "border-accent-border bg-accent-soft text-accent-text"
                          : "border-rule bg-surface text-muted",
                      )}
                    >
                      {s.code} {s.leadLabel}
                    </span>
                  ))}
                </div>
              </div>
              <div data-mode="leyline" data-theme={matrixTheme} className="rounded-xl border border-rule bg-background p-4">
                <p className="mb-2 font-mono text-xs text-accent-text">LEYLINES · CONSTELLATION NODES</p>
                <div className="flex flex-wrap items-center gap-2">
                  {HOME_PROGRESS_SECTIONS.slice(0, 6).map((s, i) => (
                    <span key={s.id} className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full border",
                          i <= 2
                            ? "border-accent bg-accent shadow-[0_0_8px_var(--accent)]"
                            : "border-rule-strong bg-background",
                        )}
                      />
                      <span>{s.leylineLabel}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="flex items-center justify-between">
            <h2 className="mode-display text-2xl text-foreground">
              Interactive Story, Realm Map (+13 Veiled Chip) &amp; Bestiary Emblems
            </h2>
            <button
              type="button"
              onClick={() => setPreviewSpoilers((p) => !p)}
              className="mode-control cursor-pointer border border-accent-border bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent-text"
            >
              Preview Spoilers: {previewSpoilers ? "Revealed" : "Hidden"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {(["lead", "leyline"] as const).map((m) => (
              <div
                key={`sec-${m}`}
                data-mode={m}
                data-theme={matrixTheme}
                className="space-y-6 rounded-xl border border-rule bg-background p-5 text-foreground"
              >
                <DoctrineQuizSection mode={m} modsByFile={modsByFile} />
                <RealmMapSection
                  mode={m}
                  showSpoilers={previewSpoilers}
                  onToggleSpoilers={() => setPreviewSpoilers((p) => !p)}
                />
                <KeeperBestiarySection
                  mode={m}
                  showSpoilers={previewSpoilers}
                  onToggleSpoilers={() => setPreviewSpoilers((p) => !p)}
                />
                <WhatsNewSection
                  mode={m}
                  copy={HOME_MODE_CONTENT[m].whatsNew}
                  official={official}
                  prerelease={prerelease}
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <ModDetailDrawer
        mod={drawerMod}
        meta={drawerMod ? cardMetaMap.get(drawerMod.file) ?? null : null}
        modeOverride={drawerMode}
        open={Boolean(drawerMod)}
        originRect={drawerOriginRect}
        onOpenChange={(open) => {
          if (!open) setDrawerMod(null);
        }}
        tagVocabulary={tagVocabulary}
        connections={drawerConnections}
        onSelectMod={(m) => {
          setDrawerMod(m);
          setDrawerOriginRect(null);
        }}
      />
    </div>
  );
}
