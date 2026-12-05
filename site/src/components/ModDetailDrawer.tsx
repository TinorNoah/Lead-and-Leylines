"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Check, ChevronLeft, ChevronRight, Copy, Cpu, ExternalLink, GitBranch, Monitor, Sparkles, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { ModIcon } from "@/components/ModIcon";
import { RunestoneConduitSvg } from "@/components/RunestoneConduitSvg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getModDescription } from "@/content/modDescriptions";
import { getModeContent } from "@/content/modes";
import { loadAnime } from "@/lib/anime";
import { displayName, sideLabel } from "@/lib/format";
import { buildModCardMetaMap, schoolTokenVar, type ModCardMeta } from "@/lib/modMeta";
import { useModePreference, useReducedMotionPreference, type DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

export type ModConnections = {
  upstream: EnrichedMod[];
  downstream: EnrichedMod[];
};

type Props = {
  mod: EnrichedMod | null;
  meta?: ModCardMeta | null;
  modeOverride?: DualityMode;
  open: boolean;
  originRect?: { left: number; top: number; width: number; height: number } | null;
  returnFocusEl?: HTMLElement | null;
  breadcrumb?: EnrichedMod[];
  onBreadcrumbClick?: (mod: EnrichedMod, index: number) => void;
  onOpenChange: (open: boolean) => void;
  tagVocabulary: Record<string, string>;
  connections?: ModConnections | null;
  onSelectMod?: (mod: EnrichedMod) => void;
  onTagClick?: (tag: string) => void;
  onCategoryClick?: (slug: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  positionLabel?: string;
};

type LeadTab = "spec" | "linkage" | "notes";

const EXCEPTION_BADGE: Record<string, { label: string; variant: "antwerp" | "ocher" }> = {
  client: { label: "client-only", variant: "antwerp" },
  server: { label: "server-only", variant: "ocher" },
};

export function ModDetailDrawer({
  mod,
  meta,
  modeOverride,
  open,
  originRect,
  returnFocusEl = null,
  breadcrumb = [],
  onBreadcrumbClick,
  onOpenChange,
  tagVocabulary,
  connections,
  onSelectMod,
  onTagClick,
  onCategoryClick,
  onPrev,
  onNext,
  positionLabel,
}: Props) {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [leadTab, setLeadTab] = useState<LeadTab>("spec");
  const [siteMode] = useModePreference();
  const mode = modeOverride ?? siteMode;
  const [, , reducedMotion] = useReducedMotionPreference();
  const copy = getModeContent(mode).modsPage;
  const copied = Boolean(mod && copiedFile === mod.file);
  const description = mod ? getModDescription(mod) : "";
  const sideException = mod ? EXCEPTION_BADGE[mod.side] : undefined;

  const panelRef = useRef<HTMLDivElement>(null);
  const crystalDestRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);

  const resolvedMeta = useMemo(() => {
    if (meta) return meta;
    if (!mod) return null;
    return buildModCardMetaMap([mod]).get(mod.file) ?? null;
  }, [meta, mod]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      if (event.key === "ArrowLeft" && onPrev) {
        event.preventDefault();
        onPrev();
      } else if (event.key === "ArrowRight" && onNext) {
        event.preventDefault();
        onNext();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onPrev, onNext]);

  // Drawer slide/open-tome entrance + shared-element crystal flight into header crest
  useLayoutEffect(() => {
    if (!open || !mod || reducedMotion) return;
    const panel = panelRef.current;
    const flyer = flyerRef.current;
    let cancelled = false;
    const cleanups: Array<() => void> = [];

    void loadAnime().then(({ animate }) => {
      if (cancelled) return;
      if (panel && panel.isConnected) {
        const a = animate(panel, {
          translateX: [40, 0],
          opacity: [0.6, 1],
          duration: mode === "lead" ? 210 : 320,
          ease: mode === "lead" ? "outQuad" : "outCubic",
        });
        cleanups.push(() => a.pause());
      }

      if (flyer && flyer.isConnected && originRect) {
        const destRect = crystalDestRef.current?.getBoundingClientRect();
        const targetX = destRect
          ? destRect.left + destRect.width / 2 - (originRect.left + originRect.width / 2)
          : window.innerWidth - (mode === "leyline" ? 540 : 420) - originRect.left;
        const targetY = destRect
          ? destRect.top + destRect.height / 2 - (originRect.top + originRect.height / 2)
          : 185 - originRect.top;

        flyer.style.opacity = "0.96";
        flyer.style.transform = "translate(0px, 0px) scale(1)";
        const f = animate(flyer, {
          translateX: [0, targetX],
          translateY: [0, targetY],
          scale: [1, 1.15, 0.92],
          opacity: [0.96, 0.96, 0],
          duration: mode === "leyline" ? 380 : 240,
          ease: "outCubic",
        });
        cleanups.push(() => f.pause());
      }
    });

    return () => {
      cancelled = true;
      for (const fn of cleanups) fn();
    };
  }, [open, mod, mode, originRect, reducedMotion]);

  async function copyFilename() {
    if (!mod) return;
    const targetFile = mod.file;
    try {
      await navigator.clipboard.writeText(mod.filename);
      setCopiedFile(targetFile);
      window.setTimeout(() => {
        setCopiedFile((prev) => (prev === targetFile ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be blocked in insecure contexts.
    }
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      {open && mod ? (
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] transition-opacity duration-200" />

          {/* Shared-element flight from clicked card crystal/icon into drawer header */}
          {originRect && !reducedMotion ? (
            <div
              ref={flyerRef}
              aria-hidden="true"
              style={{
                left: originRect.left,
                top: originRect.top,
                width: Math.max(40, Math.min(64, originRect.width)),
                height: Math.max(40, Math.min(64, originRect.height)),
                borderColor:
                  mode === "leyline" && resolvedMeta
                    ? schoolTokenVar(resolvedMeta.school)
                    : "var(--accent)",
              }}
              className={cn(
                "pointer-events-none fixed z-[65] flex items-center justify-center overflow-hidden border bg-surface shadow-lg",
                mode === "leyline" ? "rounded-[10px]" : "rounded-[2px]",
              )}
            >
              <ModIcon
                name={mod.name}
                iconUrl={mod.iconUrl}
                category={mod.category}
                size={56}
                decorative
                className={mode === "leyline" ? "rounded-[7px] object-contain p-0.5" : undefined}
                textClassName="text-sm"
              />
            </div>
          ) : null}

          <DialogPrimitive.Content
            ref={panelRef}
            onCloseAutoFocus={(event) => {
              if (returnFocusEl && returnFocusEl.isConnected) {
                event.preventDefault();
                returnFocusEl.focus({ preventScroll: true });
              }
            }}
            className={cn(
              "fixed inset-y-0 right-0 z-50 flex h-full w-full flex-col border-l border-rule bg-surface shadow-2xl outline-none",
              mode === "leyline" ? "max-w-2xl" : "max-w-lg",
            )}
          >
            <div className="flex flex-col gap-1.5 border-b border-rule px-5 py-4 pr-12">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!onPrev}
                    onClick={onPrev}
                    aria-label="Previous mod"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-rule bg-background text-foreground transition-colors hover:border-rule-strong disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={!onNext}
                    onClick={onNext}
                    aria-label="Next mod"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-rule bg-background text-foreground transition-colors hover:border-rule-strong disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  {positionLabel ? (
                    <span className="ml-1 font-mono text-xs tabular-nums text-muted">
                      {positionLabel}
                    </span>
                  ) : null}
                </div>

                {resolvedMeta ? (
                  <span
                    data-tooltip={mode === "leyline" ? resolvedMeta.romanTooltip : `Manifest #${resolvedMeta.index} of ${resolvedMeta.total}`}
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text"
                  >
                    {mode === "lead"
                      ? `DATASHEET · ${resolvedMeta.partNumber}`
                      : `FOLIO ${resolvedMeta.romanNumeral} · ${resolvedMeta.school}`}
                  </span>
                ) : null}
              </div>

              {breadcrumb.length > 1 ? (
                <nav aria-label="Mod navigation trail" className="mt-1 flex flex-wrap items-center gap-1 text-xs text-muted">
                  {breadcrumb.map((crumb, idx) => {
                    const isLast = idx === breadcrumb.length - 1;
                    return (
                      <span key={`${crumb.file}-${idx}`} className="inline-flex items-center gap-1">
                        {idx > 0 ? <span aria-hidden>/</span> : null}
                        {isLast ? (
                          <span className="font-medium text-foreground">
                            {displayName(crumb.name)}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onBreadcrumbClick?.(crumb, idx)}
                            className="underline decoration-rule-strong underline-offset-2 hover:text-accent-text"
                          >
                            {displayName(crumb.name)}
                          </button>
                        )}
                      </span>
                    );
                  })}
                </nav>
              ) : null}

              <DialogPrimitive.Title className="mt-1 font-display text-2xl font-semibold text-foreground">
                {mode === "lead" ? (
                  displayName(mod.name)
                ) : (
                  <EnchantedText text={displayName(mod.name)} triggerOnChange duration={360} />
                )}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description
                className={cn(
                  "text-[15px] text-muted",
                  mode === "leyline" && "font-ley-display not-italic",
                )}
              >
                {description}
              </DialogPrimitive.Description>
            </div>

            <div className="ll-scrollbar flex-1 overflow-y-auto px-5 py-4">
              {mode === "lead" ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-4 border border-rule bg-background/70 p-3.5">
                    <div
                      ref={crystalDestRef}
                      className="inv-slot-icon flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-rule-strong bg-surface"
                    >
                      <ModIcon
                        name={mod.name}
                        iconUrl={mod.iconUrl}
                        category={mod.category}
                        size={64}
                        decorative
                        textClassName="text-lg"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onCategoryClick?.(mod.category)}
                          className="cursor-pointer border border-rule bg-surface px-2 py-0.5 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                        >
                          {mod.category_title}
                        </button>
                        {resolvedMeta ? (
                          <span className="border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-text">
                            {resolvedMeta.role}
                          </span>
                        ) : null}
                        {mod.side === "client" ? (
                          <span className="inline-flex items-center gap-1 border border-mode-secondary/45 bg-mode-secondary-soft px-1.5 py-0.5 font-mono text-[11px] text-mode-secondary-text">
                            <Monitor className="h-3 w-3" aria-hidden="true" />
                            client-only
                          </span>
                        ) : sideException ? (
                          <Badge variant={sideException.variant}>{sideException.label}</Badge>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                        <span>Group: <strong className="font-medium text-foreground">{mod.group}</strong></span>
                        {resolvedMeta ? <span>Ver: <strong className="text-foreground">{resolvedMeta.version}</strong></span> : null}
                      </div>
                    </div>
                  </div>

                  {/* Datasheet Tab Switcher */}
                  <div role="tablist" aria-label="Technical datasheet sections" className="grid grid-cols-3 border border-rule bg-surface-alt/65 p-1 font-mono text-xs">
                    {(
                      [
                        ["spec", "Spec"],
                        [
                          "linkage",
                          `Linkage (${(connections?.upstream.length ?? 0) + (connections?.downstream.length ?? 0)})`,
                        ],
                        ["notes", "Notes"],
                      ] as const
                    ).map(([id, label]) => {
                      const active = leadTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setLeadTab(id)}
                          className={
                            active
                              ? "cursor-pointer bg-surface px-2 py-1.5 font-semibold uppercase tracking-wider text-accent-text shadow-xs"
                              : "cursor-pointer px-2 py-1.5 uppercase tracking-wider text-muted hover:text-foreground"
                          }
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  {leadTab === "spec" ? (
                    <div className="space-y-4">
                      {resolvedMeta ? (
                        <dl className="grid grid-cols-2 gap-2 border border-rule bg-background/60 p-3.5 font-mono text-xs">
                          <div>
                            <dt className="text-[10px] uppercase tracking-wider text-muted">Manifest Index</dt>
                            <dd className="mt-0.5 font-semibold text-foreground">
                              {resolvedMeta.partNumber} / {resolvedMeta.total}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] uppercase tracking-wider text-muted">Housing Class</dt>
                            <dd className="mt-0.5 inline-flex items-center gap-1 font-semibold uppercase text-foreground">
                              <Cpu className="h-3 w-3 text-accent-text" aria-hidden="true" />
                              {resolvedMeta.housing} · {resolvedMeta.role}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] uppercase tracking-wider text-muted">Linked Modules</dt>
                            <dd className="mt-0.5 font-semibold text-foreground">
                              {resolvedMeta.dependentCount} out · {resolvedMeta.dependencyCount} in
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] uppercase tracking-wider text-muted">Distribution</dt>
                            <dd className="mt-0.5 font-semibold text-foreground">
                              {mod.source} · {mod.side === "both" ? "Client + Server" : sideLabel(mod.side)}
                            </dd>
                          </div>
                        </dl>
                      ) : null}

                      <div>
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                          Tag Classification
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {mod.tags.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              data-tooltip={tagVocabulary[tag]}
                              onClick={() => onTagClick?.(tag)}
                              className="cursor-pointer border border-rule bg-background px-2 py-1 font-mono text-xs text-muted transition-colors hover:border-accent-border hover:text-accent-text"
                            >
                              #{tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {leadTab === "linkage" ? (
                    <div className="space-y-4">
                      {connections &&
                      (connections.upstream.length > 0 || connections.downstream.length > 0) ? (
                        <div className="space-y-3 border border-rule bg-background/70 p-3.5">
                          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                            <GitBranch className="h-3.5 w-3.5 text-accent-text" />
                            <span>{copy.drawerConnectionsTitle}</span>
                          </div>
                          {connections.upstream.length > 0 ? (
                            <div>
                              <div className="font-mono text-xs uppercase tracking-wider text-muted">
                                {copy.drawerUpstreamLabel} ({connections.upstream.length})
                              </div>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {connections.upstream.map((rel) => (
                                  <button
                                    key={rel.file}
                                    type="button"
                                    onClick={() => onSelectMod?.(rel)}
                                    className="cursor-pointer border border-accent-border/60 bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent-text transition-colors hover:border-accent"
                                  >
                                    {displayName(rel.name)}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ) : null}
                          {connections.downstream.length > 0 ? (
                            <div>
                              <div className="font-mono text-xs uppercase tracking-wider text-muted">
                                {copy.drawerDownstreamLabel} ({connections.downstream.length})
                              </div>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {connections.downstream.map((rel) => (
                                  <button
                                    key={rel.file}
                                    type="button"
                                    onClick={() => onSelectMod?.(rel)}
                                    className="cursor-pointer border border-rule bg-surface px-2 py-0.5 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                                  >
                                    {displayName(rel.name)}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <div className="border border-dashed border-rule p-4 font-mono text-xs text-muted">
                          Standalone chassis component — zero declared upstream or downstream linkages.
                        </div>
                      )}
                    </div>
                  ) : null}

                  {leadTab === "notes" ? (
                    <div className="space-y-4 pb-6">
                      {mod.summary && mod.summary !== mod.blurb && mod.summary !== description ? (
                        <div className="border border-rule bg-background/60 p-3.5">
                          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                            Manifest Description
                          </h3>
                          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{mod.summary}</p>
                        </div>
                      ) : null}

                      <div className="space-y-2.5 border border-rule bg-surface-alt/55 p-3.5 font-mono text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-muted">Jar file: </span>
                            <span className="break-all text-foreground">{mod.filename}</span>
                          </div>
                          <button
                            type="button"
                            onClick={copyFilename}
                            aria-label="Copy jar filename"
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-rule bg-surface px-2 py-1 text-xs text-foreground transition-colors hover:border-rule-strong"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3 text-mode-secondary-text" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3 text-muted" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <div>
                          <span className="text-muted">Packwiz entry: </span>
                          <span className="break-all text-foreground">{mod.file}</span>
                        </div>
                        <div>
                          <span className="text-muted">Kind / Folder: </span>
                          <span className="text-foreground">{mod.kind} / {mod.folder}</span>
                        </div>
                      </div>

                      {mod.storeUrl ? (
                        <Button asChild className="w-full">
                          <a href={mod.storeUrl} target="_blank" rel="noreferrer">
                            View on {mod.source === "modrinth" ? "Modrinth" : "CurseForge"}
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : (
                /* Leylines Open-Tome 2-Page Spread */
                <div className="grid gap-6 pb-6 sm:grid-cols-2 sm:divide-x sm:divide-rule/80">
                  {/* Left Recto Page: Runestone Crystal Crest */}
                  <div className="space-y-5 sm:pr-4">
                    <div className="runestone-slab relative flex flex-col items-center overflow-hidden rounded-xl border p-4 text-center">
                      <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-45" />
                      {resolvedMeta ? (
                        <span
                          data-tooltip={resolvedMeta.romanTooltip}
                          className="relative z-10 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-text"
                        >
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {resolvedMeta.romanNumeral} · {resolvedMeta.school}
                        </span>
                      ) : null}

                      <div className="relative z-10 mt-2 w-full">
                        {resolvedMeta ? (
                          <RunestoneConduitSvg
                            seed={resolvedMeta.seed}
                            school={resolvedMeta.school}
                            role={resolvedMeta.role}
                            dependencyCount={resolvedMeta.dependencyCount}
                            dependentCount={resolvedMeta.dependentCount}
                            active
                            reducedMotion
                            crystalSize={72}
                            crystalRef={crystalDestRef}
                            className="h-[132px] w-full"
                            iconSlot={
                              <ModIcon
                                name={mod.name}
                                iconUrl={mod.iconUrl}
                                category={mod.category}
                                size={44}
                                decorative
                                className="rounded-[6px] object-contain"
                                textClassName="text-base"
                              />
                            }
                          />
                        ) : null}
                      </div>

                      {resolvedMeta ? (
                        <p data-tooltip={resolvedMeta.formulaFull} className="relative z-10 mt-1 max-w-full truncate font-mono text-[10px] text-muted">
                          {resolvedMeta.formulaFull}
                        </p>
                      ) : null}
                      <div className="relative z-10 mt-3 flex flex-wrap justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onCategoryClick?.(mod.category)}
                          className="mode-badge cursor-pointer border border-rule bg-surface px-2.5 py-0.5 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                        >
                          {mod.category_title}
                        </button>
                        {sideException ? (
                          <Badge variant={sideException.variant}>{sideException.label}</Badge>
                        ) : null}
                      </div>
                    </div>

                    {mod.summary && mod.summary !== mod.blurb && mod.summary !== description ? (
                      <div>
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                          Grimoire Inscription
                        </h3>
                        <p className="mt-1.5 font-ley-display text-[15px] not-italic leading-relaxed text-foreground/90">
                          {mod.summary}
                        </p>
                      </div>
                    ) : null}

                    {mod.storeUrl ? (
                      <Button asChild className="w-full">
                        <a href={mod.storeUrl} target="_blank" rel="noreferrer">
                          Consult on {mod.source === "modrinth" ? "Modrinth" : "CurseForge"}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    ) : null}
                  </div>

                  {/* Right Verso Page */}
                  <div className="space-y-5 sm:pl-4">
                    {connections &&
                    (connections.upstream.length > 0 || connections.downstream.length > 0) ? (
                      <div className="space-y-3 rounded-xl border border-rule bg-background/60 p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                          <GitBranch className="h-3.5 w-3.5 text-accent-text" />
                          <span>{copy.drawerConnectionsTitle}</span>
                        </div>
                        {connections.upstream.length > 0 ? (
                          <div>
                            <div className="font-mono text-xs uppercase tracking-wider text-muted">
                              {copy.drawerUpstreamLabel} ({connections.upstream.length})
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {connections.upstream.map((rel) => (
                                <button
                                  key={rel.file}
                                  type="button"
                                  onClick={() => onSelectMod?.(rel)}
                                  className="mode-badge cursor-pointer border border-accent-border/60 bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent-text transition-colors hover:border-accent"
                                >
                                  {displayName(rel.name)}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null}
                        {connections.downstream.length > 0 ? (
                          <div>
                            <div className="font-mono text-xs uppercase tracking-wider text-muted">
                              {copy.drawerDownstreamLabel} ({connections.downstream.length})
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {connections.downstream.map((rel) => (
                                <button
                                  key={rel.file}
                                  type="button"
                                  onClick={() => onSelectMod?.(rel)}
                                  className="mode-badge cursor-pointer border border-rule bg-surface px-2 py-0.5 text-xs font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                                >
                                  {displayName(rel.name)}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-rule p-3.5 text-xs not-italic text-muted">
                        Isolated rune — no declared upstream threads or bound satellites.
                      </div>
                    )}

                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        Marginalia Runes
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {mod.tags.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            data-tooltip={tagVocabulary[tag]}
                            onClick={() => onTagClick?.(tag)}
                            className="mode-badge cursor-pointer border border-rule bg-background px-2.5 py-1 font-sans text-xs font-medium text-muted transition-colors hover:border-accent-border hover:text-accent-text"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 rounded-xl border border-rule bg-surface-alt/55 p-3.5 font-mono text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-muted">Archive: </span>
                          <span className="break-all text-foreground">{mod.filename}</span>
                        </div>
                        <button
                          type="button"
                          onClick={copyFilename}
                          aria-label="Copy jar filename"
                          className="mode-control inline-flex shrink-0 cursor-pointer items-center gap-1 border border-rule bg-surface px-2 py-1 text-xs text-foreground transition-colors hover:border-rule-strong"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3 w-3 text-mode-secondary-text" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 text-muted" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div>
                        <span className="text-muted">Entry: </span>
                        <span className="break-all text-foreground">{mod.file}</span>
                      </div>
                      <div>
                        <span className="text-muted">Domain: </span>
                        <span className="text-foreground">{mod.group}</span>
                        <span className="mx-1.5 text-rule-strong">·</span>
                        <span className="text-foreground">
                          {mod.side === "both" ? "Client + Server" : sideLabel(mod.side)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <DialogPrimitive.Close
              className="absolute right-3.5 top-3.5 rounded-sm p-1.5 text-muted transition-colors hover:bg-surface-alt hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      ) : null}
    </DialogPrimitive.Root>
  );
}
