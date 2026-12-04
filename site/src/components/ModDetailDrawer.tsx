"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, GitBranch, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { ModIcon } from "@/components/ModIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getModDescription } from "@/content/modDescriptions";
import { getModeContent } from "@/content/modes";
import { displayName, sideLabel } from "@/lib/format";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

export type ModConnections = {
  upstream: EnrichedMod[];
  downstream: EnrichedMod[];
};

type Props = {
  mod: EnrichedMod | null;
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

const EXCEPTION_BADGE: Record<string, { label: string; variant: "antwerp" | "ocher" }> = {
  client: { label: "client-only", variant: "antwerp" },
  server: { label: "server-only", variant: "ocher" },
};

export function ModDetailDrawer({
  mod,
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
  const [mode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const copy = getModeContent(mode).modsPage;
  const copied = Boolean(mod && copiedFile === mod.file);
  const description = mod ? getModDescription(mod) : "";
  const sideException = mod ? EXCEPTION_BADGE[mod.side] : undefined;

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

  const drawerTransition = reducedMotion
    ? { duration: 0.01 }
    : mode === "lead"
      ? { type: "spring" as const, stiffness: 380, damping: 34, mass: 0.85 }
      : { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && mod ? (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
                className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px]"
              />
            </DialogPrimitive.Overlay>

            {/* Shared-element morph from clicked card/row icon slot into drawer slot */}
            {originRect && !reducedMotion ? (
              <motion.div
                aria-hidden
                initial={{
                  left: originRect.left + 16,
                  top: originRect.top + 16,
                  width: 44,
                  height: 44,
                  opacity: 0.95,
                  borderRadius: 4,
                }}
                animate={{
                  left: "calc(100vw - min(512px, 100vw) + 20px)",
                  top: 136,
                  width: 64,
                  height: 64,
                  opacity: 0,
                  borderRadius: 4,
                }}
                transition={drawerTransition}
                className="pointer-events-none fixed z-[60] overflow-hidden border border-accent bg-surface shadow-lg"
              >
                <ModIcon
                  name={mod.name}
                  iconUrl={mod.iconUrl}
                  category={mod.category}
                  size={64}
                  decorative
                  textClassName="text-sm"
                />
              </motion.div>
            ) : null}

            <DialogPrimitive.Content
              asChild
              forceMount
              onCloseAutoFocus={(event) => {
                if (returnFocusEl && returnFocusEl.isConnected) {
                  event.preventDefault();
                  returnFocusEl.focus({ preventScroll: true });
                }
              }}
            >
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { x: "100%", opacity: 0.85 }}
                animate={{ x: 0, opacity: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { x: "100%", opacity: 0.85 }}
                transition={drawerTransition}
                className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-lg flex-col border-l border-rule bg-surface shadow-2xl outline-none"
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

                  <DialogPrimitive.Title className="mt-1 font-display text-2xl font-medium text-foreground">
                    <EnchantedText text={mod.name} triggerOnChange duration={380} />
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="text-[15px] text-muted">
                    {description}
                  </DialogPrimitive.Description>
                </div>

                <ScrollArea className="flex-1 px-5 py-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={mod.file}
                      initial={{ opacity: reducedMotion ? 1 : 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: reducedMotion ? 1 : 0 }}
                      transition={{ duration: reducedMotion ? 0.01 : 0.12 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="inv-slot-icon flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-rule-strong bg-background">
                          <ModIcon
                            name={mod.name}
                            iconUrl={mod.iconUrl}
                            category={mod.category}
                            size={64}
                            decorative
                            textClassName="text-lg"
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => onCategoryClick?.(mod.category)}
                              className="mode-badge cursor-pointer border border-rule bg-background px-2 py-0.5 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
                            >
                              {mod.category_title}
                            </button>
                            {sideException ? (
                              <Badge variant={sideException.variant}>{sideException.label}</Badge>
                            ) : null}
                            <Badge variant="default">{mod.source}</Badge>
                          </div>
                          <p className="text-sm text-muted">
                            Group: <span className="font-medium text-foreground">{mod.group}</span>
                          </p>
                        </div>
                      </div>

                      {mod.summary && mod.summary !== mod.blurb && mod.summary !== description ? (
                        <div className="mt-6">
                          <h3 className="text-xs font-semibold text-foreground">Store description</h3>
                          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{mod.summary}</p>
                        </div>
                      ) : null}

                      <div className="mt-6">
                        <h3 className="text-xs font-semibold text-foreground">Tags</h3>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {mod.tags.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              title={tagVocabulary[tag]}
                              onClick={() => onTagClick?.(tag)}
                              className="mode-badge cursor-pointer border border-rule bg-background px-2 py-1 font-sans text-xs font-medium text-muted transition-colors hover:border-accent-border hover:text-accent-text"
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>

                      {connections &&
                      (connections.upstream.length > 0 || connections.downstream.length > 0) ? (
                        <div className="mode-control mt-6 space-y-3 border border-rule bg-background/70 p-3.5">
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
                      ) : null}

                      <div className="mode-control mt-6 space-y-2.5 border border-rule bg-surface-alt/55 p-3.5 font-mono text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-muted">Jar file: </span>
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
                                <Check className="h-3 w-3 text-mode-secondary" />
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
                          <span className="text-muted">Pack entry: </span>
                          <span className="break-all text-foreground">{mod.file}</span>
                        </div>
                        <div>
                          <span className="text-muted">Side: </span>
                          <span className="text-foreground">
                            {mod.side === "both" ? "Client + Server" : sideLabel(mod.side)}
                          </span>
                          <span className="mx-2 text-rule-strong">/</span>
                          <span className="text-muted">Kind: </span>
                          <span className="text-foreground">{mod.kind}</span>
                          <span className="mx-2 text-rule-strong">/</span>
                          <span className="text-muted">Folder: </span>
                          <span className="text-foreground">{mod.folder}</span>
                        </div>
                      </div>

                      {mod.storeUrl ? (
                        <div className="mt-6 pb-6">
                          <Button asChild className="w-full">
                            <a href={mod.storeUrl} target="_blank" rel="noreferrer">
                              View on {mod.source === "modrinth" ? "Modrinth" : "CurseForge"}
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      ) : null}
                    </motion.div>
                  </AnimatePresence>
                </ScrollArea>

                <DialogPrimitive.Close
                  className="absolute right-3.5 top-3.5 rounded-sm p-1.5 text-muted transition-colors hover:bg-surface-alt hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </DialogPrimitive.Close>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        ) : null}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
