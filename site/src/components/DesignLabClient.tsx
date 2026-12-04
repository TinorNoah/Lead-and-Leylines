"use client";

import Link from "next/link";
import { RotateCcw, Server, Sparkles, Volume2, Wrench, Zap } from "lucide-react";
import { useMemo, useState } from "react";

import { ModCard } from "@/components/ModCard";
import { ModDetailDrawer, type ModConnections } from "@/components/ModDetailDrawer";
import { ModList } from "@/components/ModList";
import { PullAModWidget } from "@/components/PullAModWidget";
import { DoctrineQuizSection } from "@/components/home/DoctrineQuizSection";
import { KeeperBestiarySection } from "@/components/home/KeeperBestiarySection";
import { RealmMapSection } from "@/components/home/RealmMapSection";
import { ScreenshotGallerySection } from "@/components/home/ScreenshotGallerySection";
import { WhatsNewSection } from "@/components/home/WhatsNewSection";
import { HOME_MODE_CONTENT } from "@/content/homeModes";
import { computeLeylineGraph } from "@/lib/dependencies";
import { triggerEasterEgg } from "@/lib/easterEggs";
import { displayName } from "@/lib/format";
import type { AvailableMediaMap } from "@/lib/mediaSlots";
import { buildModCardMetaMap } from "@/lib/modMeta";
import {
  useModePreference,
  useReducedMotionPreference,
  type DualityMode,
  type SiteTheme,
} from "@/lib/preferences";
import { playUiSound, useSoundPreference } from "@/lib/sound";
import type { EnrichedMod, ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mods: EnrichedMod[];
  tagVocabulary: Record<string, string>;
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
  availableMedia: AvailableMediaMap;
};

type LabScope = "cards" | "sections" | "lists" | "stretch";

const MATRIX_COMBOS: Array<{ mode: DualityMode; theme: SiteTheme; title: string }> = [
  { mode: "lead", theme: "light", title: "Lead · Light Paper" },
  { mode: "lead", theme: "dark", title: "Lead · Dark Gunmetal" },
  { mode: "leyline", theme: "light", title: "Leylines · Light Vellum" },
  { mode: "leyline", theme: "dark", title: "Leylines · Dark Indigo" },
];

/** Dev-only Pass 3 Design Workbench rendering a 4-cell Mode×Theme matrix + stretch prototypes. */
export function DesignLabClient({
  mods,
  tagVocabulary,
  official,
  prerelease,
  availableMedia,
}: Props) {
  const [siteMode] = useModePreference();
  const [reducedPref, setReducedPref, effectiveReduced] = useReducedMotionPreference();
  const [soundEnabled, setSoundEnabled] = useSoundPreference();

  const [scope, setScope] = useState<LabScope>("cards");
  const [replaySeed, setReplaySeed] = useState(0);
  const [previewSpoilers, setPreviewSpoilers] = useState(false);

  const graph = useMemo(() => computeLeylineGraph(mods), [mods]);
  const cardMetaMap = useMemo(() => buildModCardMetaMap(mods, graph), [mods, graph]);
  const modsByFile = useMemo(() => new Map(mods.map((m) => [m.file, m])), [mods]);

  // 8 curated real sample mods covering every role (core, library, addon, client),
  // every Lead housing (tech, weapons, storage, farming, client, library, forge),
  // and every Leylines school (Arcana, Craft, Realms, Relics, Wild).
  const sampleMods = useMemo(() => {
    const pick = (pred: (m: EnrichedMod) => boolean, used: Set<string>) =>
      mods.find((m) => !used.has(m.file) && pred(m));

    const used = new Set<string>();
    const chosen: Array<{ mod: EnrichedMod; label: string }> = [];
    const specs: Array<{ label: string; test: (m: EnrichedMod) => boolean }> = [
      { label: "Core · Tech · Craft", test: (m) => m.file === "create.pw.toml" },
      { label: "Core · Storage · Craft", test: (m) => m.file === "applied-energistics-2.pw.toml" },
      { label: "Core · Weapons · Relics", test: (m) => m.file === "timeless-and-classics-zero.pw.toml" },
      { label: "Core · Forge · Arcana", test: (m) => m.file === "irons-spells-n-spellbooks.pw.toml" },
      { label: "Addon · Wild Farming", test: (m) => cardMetaMap.get(m.file)?.housing === "farming" && cardMetaMap.get(m.file)?.role === "addon" },
      { label: "Library · Bare PCB", test: (m) => m.category === "libraries" && cardMetaMap.get(m.file)?.role === "library" },
      { label: "Client · CRT Ghosts", test: (m) => cardMetaMap.get(m.file)?.role === "client" },
      { label: "Core · Realms Heptagon", test: (m) => cardMetaMap.get(m.file)?.school === "Realms" },
    ];

    for (const s of specs) {
      const found = pick(s.test, used) ?? pick(() => true, used);
      if (found) {
        used.add(found.file);
        chosen.push({ mod: found, label: s.label });
      }
    }
    return chosen;
  }, [mods, cardMetaMap]);

  // Drawer preview state
  const [drawerMod, setDrawerMod] = useState<EnrichedMod | null>(null);
  const [drawerMode, setDrawerMode] = useState<DualityMode>("lead");

  // Stretch prototypes state
  const [cursorAccent, setCursorAccent] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [loadoutFiles, setLoadoutFiles] = useState<string[]>(() =>
    sampleMods.slice(0, 3).map((entry) => entry.mod.file),
  );
  const [fusedActive, setFusedActive] = useState(false);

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

  const toggleLoadoutFile = (file: string) => {
    setLoadoutFiles((prev) => {
      if (prev.includes(file)) return prev.filter((f) => f !== file);
      if (prev.length >= 3) return [...prev.slice(1), file];
      return [...prev, file];
    });
  };

  return (
    <div
      className="mx-auto w-full max-w-[1440px] space-y-8 px-4 py-8 sm:px-6 lg:px-8"
      onPointerMove={
        cursorAccent && !effectiveReduced
          ? (e) => setCursorPos({ x: e.clientX, y: e.clientY })
          : undefined
      }
    >
      {/* Stretch Prototype #1: Optional cursor reticle / rune halo inside /design-lab */}
      {cursorAccent && !effectiveReduced ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2"
          style={{ left: cursorPos.x, top: cursorPos.y }}
        >
          {siteMode === "lead" ? (
            <div className="h-7 w-7 border border-accent/80" />
          ) : (
            <div className="h-8 w-8 rounded-full border border-accent/70 shadow-[0_0_16px_var(--accent)]" />
          )}
        </div>
      ) : null}

      {/* Header & Global Controls */}
      <div className="mode-card flex flex-wrap items-center justify-between gap-4 border border-rule bg-surface p-6">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            DEV WORKBENCH // NOT SHIPPED IN PRODUCTION
          </p>
          <h1 className="mode-display text-3xl text-foreground sm:text-4xl">
            Pass 4 Design Lab ({mods.length} Live Mods)
          </h1>
          <p className="text-sm text-muted">
            Side-by-side 4-theme matrix for Machine Module &amp; Sigil Circuit cards (8 variants), drawers, tables, and homepage fixes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setReplaySeed((s) => s + 1)}
            className="mode-control inline-flex cursor-pointer items-center gap-1.5 bg-accent px-3.5 py-2 font-mono text-xs font-semibold text-accent-contrast"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay Animations ({replaySeed})</span>
          </button>

          <button
            type="button"
            aria-pressed={effectiveReduced}
            onClick={() =>
              setReducedPref(reducedPref === "on" || effectiveReduced ? "off" : "on")
            }
            className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-background px-3 py-2 font-mono text-xs text-foreground"
          >
            <Zap className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            <span>Reduced Motion: {effectiveReduced ? "ON" : "OFF"}</span>
          </button>

          <Link
            href="/motion-lab"
            className="mode-control border border-rule bg-background px-3 py-2 font-mono text-xs text-muted hover:text-foreground"
          >
            Open /motion-lab
          </Link>
        </div>
      </div>

      {/* Scope Tabs */}
      <div role="tablist" aria-label="Design lab workbench tabs" className="flex flex-wrap gap-2">
        {(
          [
            ["cards", "01 · 4-Theme Signature Cards"],
            ["lists", "02 · Tables & Drawers"],
            ["sections", "03 · Part C Pack Sections"],
            ["stretch", "04 · Stretch Prototypes"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={scope === id}
            onClick={() => setScope(id)}
            className={cn(
              "mode-control cursor-pointer border px-4 py-2 font-mono text-xs transition-colors",
              scope === id
                ? "border-accent bg-accent text-accent-contrast"
                : "border-rule bg-surface text-muted hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Scope 1: 4-Panel Mode x Theme Signature Card Matrix (8 real role/category variants) */}
      {scope === "cards" ? (
        <div className="grid grid-cols-1 gap-6">
          {MATRIX_COMBOS.map((combo) => (
            <section
              key={`${combo.mode}-${combo.theme}`}
              data-mode={combo.mode}
              data-theme={combo.theme}
              className="rounded-xl border border-rule bg-background p-5 text-foreground shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-accent-text">
                  {combo.mode === "lead" ? (
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{combo.title}</span>
                </span>
                <span className="text-muted">8 Variants · Core · Addon · Library · Client · Tech/Weapons/Storage/Farming/Forge</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {sampleMods.map(({ mod, label }) => (
                  <div key={mod.file} className="space-y-1.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {label}
                    </div>
                    <ModCard
                      mod={mod}
                      meta={cardMetaMap.get(mod.file)}
                      modeOverride={combo.mode}
                      replaySignal={replaySeed}
                      onOpen={(m) => {
                        setDrawerMode(combo.mode);
                        setDrawerMod(m);
                      }}
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}

      {/* Scope 2: Mode-Specific Tables & Drawers */}
      {scope === "lists" ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {(["lead", "leyline"] as const).map((m) => (
              <div
                key={m}
                data-mode={m}
                className="space-y-3 rounded-xl border border-rule bg-background p-5 text-foreground"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    {m === "lead" ? "Lead Parts BOM List" : "Leylines Codex Index"}
                  </span>
                  {sampleMods[0] ? (
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerMode(m);
                        setDrawerMod(sampleMods[0]!.mod);
                      }}
                      className="mode-control cursor-pointer bg-accent px-3 py-1 font-mono text-xs font-semibold text-accent-contrast"
                    >
                      Open {m === "lead" ? "Datasheet" : "Open Book"} Drawer
                    </button>
                  ) : null}
                </div>
                <ModList
                  mods={sampleMods.map((entry) => entry.mod)}
                  cardMetaMap={cardMetaMap}
                  modeOverride={m}
                  onOpen={(mod) => {
                    setDrawerMode(m);
                    setDrawerMod(mod);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Scope 3: Side-by-Side Part C Pack Sections */}
      {scope === "sections" ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {(["lead", "leyline"] as const).map((m) => (
              <div
                key={m}
                data-mode={m}
                className="space-y-6 rounded-xl border border-rule bg-background p-5 text-foreground"
              >
                <DoctrineQuizSection mode={m} modsByFile={modsByFile} />
                <PullAModWidget
                  mods={mods}
                  cardMetaMap={cardMetaMap}
                  modeOverride={m}
                  compact
                  onSelectMod={(mod) => {
                    setDrawerMode(m);
                    setDrawerMod(mod);
                  }}
                />
                <WhatsNewSection
                  mode={m}
                  copy={HOME_MODE_CONTENT[m].whatsNew}
                  official={official}
                  prerelease={prerelease}
                />
                <ScreenshotGallerySection
                  mode={m}
                  availableMedia={availableMedia}
                  forcePreview
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {(["lead", "leyline"] as const).map((m) => (
              <div
                key={`world-${m}`}
                data-mode={m}
                className="space-y-6 rounded-xl border border-rule bg-background p-5 text-foreground"
              >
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
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Scope 4: Stretch Prototypes */}
      {scope === "stretch" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Prototype A: Live Server Status Widget (Mock pending public server IP) */}
          <div className="mode-card space-y-3 border border-rule bg-surface p-5">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-accent-text">
                <Server className="h-3.5 w-3.5" aria-hidden="true" />
                <span>STRETCH // SERVER STATUS WIDGET PROTOTYPE</span>
              </span>
              <span className="border border-mode-signal/50 bg-mode-signal-soft px-2 py-0.5 text-[10px] text-mode-signal">
                AWAITING PUBLIC IP
              </span>
            </div>
            <div className="flex items-center justify-between border border-rule bg-background p-4">
              <div>
                <div className="font-mono text-sm font-semibold text-foreground">
                  Lead & Leylines Community Node
                </div>
                <div className="font-mono text-xs text-muted">
                  Status: Standby (mock telemetry — wire `NEXT_PUBLIC_SERVER_HOST` when live)
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                <span className="h-2.5 w-2.5 rounded-full bg-mode-signal" />
                <span>0 / 24</span>
              </span>
            </div>
          </div>

          {/* Prototype B: Sound Effects, Fused Easter Egg, & Cursor Accents */}
          <div className="mode-card space-y-3 border border-rule bg-surface p-5">
            <p className="font-mono text-xs text-accent-text">
              STRETCH // AUDIO, FUSED DOCTRINE & CURSOR RETICLE
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled;
                  setSoundEnabled(next);
                  if (next) playUiSound(siteMode, "complete");
                }}
                className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-background px-3 py-2 font-mono text-xs text-foreground"
              >
                <Volume2 className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                <span>Sound Effects: {soundEnabled ? "On" : "Off"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !fusedActive;
                  setFusedActive(next);
                  if (next) {
                    document.documentElement.setAttribute("data-fused", "true");
                    triggerEasterEgg("fused");
                  } else {
                    document.documentElement.removeAttribute("data-fused");
                  }
                }}
                className="mode-control cursor-pointer border border-rule bg-background px-3 py-2 font-mono text-xs text-foreground"
              >
                Toggle Fused Mode: {fusedActive ? "Active" : "Off"}
              </button>

              <button
                type="button"
                onClick={() => setCursorAccent((c) => !c)}
                className="mode-control cursor-pointer border border-rule bg-background px-3 py-2 font-mono text-xs text-foreground"
              >
                Cursor Accent Halo: {cursorAccent ? "On" : "Off"}
              </button>
            </div>
          </div>

          {/* Prototype C: Starter Loadout Builder */}
          <div className="mode-card space-y-3 border border-rule bg-surface p-5 lg:col-span-2">
            <p className="font-mono text-xs text-accent-text">
              STRETCH // STARTER LOADOUT BUILDER (PICK 3 MODS TO PLAN DAY-1 PROGRESSION)
            </p>
            <div className="flex flex-wrap gap-2">
              {mods.slice(0, 12).map((m) => {
                const picked = loadoutFiles.includes(m.file);
                return (
                  <button
                    key={m.file}
                    type="button"
                    aria-pressed={picked}
                    onClick={() => toggleLoadoutFile(m.file)}
                    className={cn(
                      "cursor-pointer border px-2.5 py-1 font-mono text-xs",
                      picked
                        ? "border-accent bg-accent text-accent-contrast"
                        : "border-rule bg-background text-muted hover:text-foreground",
                    )}
                  >
                    {displayName(m.name)}
                  </button>
                );
              })}
            </div>
            <div className="border border-rule bg-background p-3 font-mono text-xs text-foreground">
              Selected Deck ({loadoutFiles.length}/3):{" "}
              {loadoutFiles
                .map((f) => displayName(modsByFile.get(f)?.name ?? f))
                .join(" · ")}
            </div>
          </div>
        </div>
      ) : null}

      <ModDetailDrawer
        mod={drawerMod}
        meta={drawerMod ? cardMetaMap.get(drawerMod.file) ?? null : null}
        modeOverride={drawerMode}
        open={Boolean(drawerMod)}
        onOpenChange={(open) => {
          if (!open) setDrawerMod(null);
        }}
        tagVocabulary={tagVocabulary}
        connections={drawerConnections}
      />
    </div>
  );
}
