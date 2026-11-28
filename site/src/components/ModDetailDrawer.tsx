"use client";

import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { monogram, sideLabel } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  mod: EnrichedMod | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tagVocabulary: Record<string, string>;
  onTagClick?: (tag: string) => void;
  onCategoryClick?: (slug: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  positionLabel?: string;
};

const SIDE_BADGE_VARIANT: Record<string, "cossack" | "antwerp" | "ocher"> = {
  both: "cossack",
  client: "antwerp",
  server: "ocher",
};

export function ModDetailDrawer({
  mod,
  open,
  onOpenChange,
  tagVocabulary,
  onTagClick,
  onCategoryClick,
  onPrev,
  onNext,
  positionLabel,
}: Props) {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const copied = Boolean(mod && copiedFile === mod.file);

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

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="p-0">
        {mod ? (
          <>
            <SheetHeader>
              <div className="flex items-center justify-between gap-2">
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
                    <span className="ml-1 font-mono text-[11px] text-muted">{positionLabel}</span>
                  ) : null}
                </div>
              </div>
              <SheetTitle className="mt-1">{mod.name}</SheetTitle>
              <SheetDescription>{mod.blurb || mod.summary || "No summary available."}</SheetDescription>
            </SheetHeader>

            <ScrollArea className="flex-1 px-5 py-4">
              <div className="flex items-start gap-4">
                {mod.iconUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mod.iconUrl}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 rounded-sm border border-rule bg-background object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-rule bg-surface-alt font-display text-lg font-medium text-foreground">
                    {monogram(mod.name)}
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant={SIDE_BADGE_VARIANT[mod.side] ?? "cossack"}>
                      {sideLabel(mod.side)}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => onCategoryClick?.(mod.category)}
                      className="rounded-sm border border-rule bg-background px-2 py-0.5 font-mono text-[11px] text-foreground transition-colors hover:border-antwerp hover:text-antwerp"
                    >
                      {mod.category_title}
                    </button>
                    <Badge variant="default">{mod.source}</Badge>
                  </div>
                  <p className="text-sm text-muted">
                    Group: <span className="font-medium text-foreground">{mod.group}</span>
                  </p>
                </div>
              </div>

              {mod.summary && mod.summary !== mod.blurb ? (
                <div className="mt-6">
                  <h3 className="text-xs font-semibold text-foreground">Store description</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{mod.summary}</p>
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
                      className="rounded-sm border border-rule bg-background px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-antwerp hover:text-antwerp"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-2.5 rounded-sm border border-rule bg-surface-alt/55 p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-muted">Jar file: </span>
                    <span className="break-all text-foreground">{mod.filename}</span>
                  </div>
                  <button
                    type="button"
                    onClick={copyFilename}
                    aria-label="Copy jar filename"
                    className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-rule bg-surface px-2 py-1 text-[11px] text-foreground transition-colors hover:border-rule-strong"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-cossack" />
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
            </ScrollArea>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
