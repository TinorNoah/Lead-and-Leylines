"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, ExternalLink, History, Minus, Plus, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { displayName, sideLabel } from "@/lib/format";
import { computeRangeDiff, type ReleaseHistoryEntry } from "@/lib/releaseDiff";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  modsByFile: Map<string, EnrichedMod>;
  onSelectMod: (mod: EnrichedMod, triggerEl?: HTMLElement | null) => void;
};

const SIDE_BADGE_VARIANT: Record<string, "cossack" | "antwerp" | "ocher"> = {
  both: "cossack",
  client: "antwerp",
  server: "ocher",
};

export function ReleaseTimeline({ open, onOpenChange, modsByFile, onSelectMod }: Props) {
  const [entries, setEntries] = useState<ReleaseHistoryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [fromTag, setFromTag] = useState("");
  const [toTag, setToTag] = useState("");
  const [filterText, setFilterText] = useState("");
  const railRef = useRef<HTMLDivElement>(null);

  const loading = open && entries.length === 0 && !error;

  useEffect(() => {
    if (!open || entries.length > 0) return;
    let cancelled = false;

    fetch("/api/releases")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as { entries: ReleaseHistoryEntry[] };
      })
      .then((data) => {
        if (cancelled) return;
        const list = data.entries ?? [];
        setEntries(list);
        if (list.length >= 2) {
          setFromTag(list[list.length - 2]!.tag);
          setToTag(list[list.length - 1]!.tag);
        } else if (list.length === 1) {
          setFromTag(list[0]!.tag);
          setToTag(list[0]!.tag);
        }
      })
      .catch(() => {
        if (!cancelled) setError("Could not load release history.");
      });

    return () => {
      cancelled = true;
    };
  }, [open, entries.length]);

  // Auto-scroll release rail to the rightmost (latest) release when opened or loaded.
  useEffect(() => {
    if (!open || entries.length === 0) return;
    const raf = requestAnimationFrame(() => {
      const rail = railRef.current;
      if (rail) {
        rail.scrollLeft = rail.scrollWidth;
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [open, entries.length]);

  const diff = useMemo(() => {
    if (entries.length === 0) return null;
    return computeRangeDiff(entries, fromTag, toTag);
  }, [entries, fromTag, toTag]);

  const maxModCount = useMemo(
    () => Math.max(1, ...entries.map((e) => e.modCount)),
    [entries],
  );

  const queryLower = filterText.trim().toLowerCase();
  const filteredAdded = useMemo(() => {
    if (!diff) return [];
    if (!queryLower) return diff.added;
    return diff.added.filter(
      (m) =>
        m.name.toLowerCase().includes(queryLower) ||
        m.category_title.toLowerCase().includes(queryLower),
    );
  }, [diff, queryLower]);

  const filteredRemoved = useMemo(() => {
    if (!diff) return [];
    if (!queryLower) return diff.removed;
    return diff.removed.filter(
      (m) =>
        m.name.toLowerCase().includes(queryLower) ||
        m.category_title.toLowerCase().includes(queryLower),
    );
  }, [diff, queryLower]);

  const showAdded = filteredAdded.length > 0;
  const showRemoved = filteredRemoved.length > 0;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[88vh] w-[calc(100vw-24px)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-sm border border-rule-strong bg-surface shadow-2xl outline-none">
          <div className="flex items-start justify-between gap-4 border-b border-rule px-5 py-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-accent-text">
                <History className="h-3.5 w-3.5" />
                <span>Pack Evolution</span>
              </div>
              <DialogPrimitive.Title className="mt-1 font-display text-2xl font-medium text-foreground">
                Release Timeline &amp; Mod Diff
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-0.5 text-sm text-muted">
                Compare installed mods between any two pack releases. Click a release chip or mod row to inspect.
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close
              aria-label="Close release timeline"
              className="rounded-sm p-1.5 text-muted transition-colors hover:bg-surface-alt hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 [scrollbar-width:thin]">
            {loading ? (
              <div className="py-12 text-center font-mono text-sm text-muted">
                Loading release history…
              </div>
            ) : error ? (
              <div className="rounded-sm border border-vermilion/40 bg-surface-alt p-6 text-center text-sm text-vermilion">
                {error}
              </div>
            ) : entries.length > 0 ? (
              <div className="space-y-5">
                {/* Interactive horizontal version rail (auto-scrolled to latest) */}
                <div ref={railRef} className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
                  {entries.map((entry, idx) => {
                    const isTo = diff?.toEntry.tag === entry.tag;
                    const isFrom = diff?.fromEntry.tag === entry.tag;
                    const barPct = Math.max(18, Math.round((entry.modCount / maxModCount) * 100));
                    return (
                      <button
                        key={entry.tag}
                        type="button"
                        onClick={(event) => {
                          if (event.shiftKey && idx < entries.length - 1) {
                            setFromTag(entry.tag);
                          } else {
                            setToTag(entry.tag);
                            if (idx > 0) setFromTag(entries[idx - 1]!.tag);
                            else setFromTag(entry.tag);
                          }
                        }}
                        className={cn(
                          "flex w-[132px] shrink-0 flex-col justify-between rounded-sm border p-2.5 text-left transition-colors",
                          isTo
                            ? "border-accent bg-accent-soft/65"
                            : isFrom
                              ? "border-antwerp bg-antwerp-soft/55"
                              : "border-rule bg-background hover:border-rule-strong",
                        )}
                      >
                        <div className="flex items-center justify-between gap-1 font-mono text-xs">
                          <span className="font-semibold text-foreground">{entry.tag}</span>
                          <span className="text-xs text-muted">{entry.modCount}</span>
                        </div>
                        <div className="mt-1 font-mono text-xs text-muted">{entry.date}</div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
                          <div
                            className="h-full bg-accent"
                            style={{ width: `${barPct}%` }}
                          />
                        </div>
                        <div className="mt-1.5 flex items-center gap-1.5 font-mono text-xs">
                          {entry.added.length > 0 ? (
                            <span className="text-cossack">+{entry.added.length}</span>
                          ) : null}
                          {entry.removed.length > 0 ? (
                            <span className="text-vermilion">-{entry.removed.length}</span>
                          ) : null}
                          {entry.added.length === 0 && entry.removed.length === 0 ? (
                            <span className="text-muted">No changes</span>
                          ) : null}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Version range controls + stats */}
                {diff ? (
                  <>
                    <div className="flex flex-col gap-3 rounded-sm border border-rule bg-background p-3.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="sr-only" htmlFor="timeline-from">
                          From release
                        </label>
                        <select
                          id="timeline-from"
                          value={diff.fromEntry.tag}
                          onChange={(e) => setFromTag(e.target.value)}
                          className="h-8 rounded-sm border border-rule bg-surface px-2.5 font-mono text-xs text-foreground"
                        >
                          {entries.map((entry) => (
                            <option key={entry.tag} value={entry.tag}>
                              From {entry.tag} ({entry.modCount})
                            </option>
                          ))}
                        </select>
                        <ArrowRight className="h-3.5 w-3.5 text-muted" />
                        <label className="sr-only" htmlFor="timeline-to">
                          To release
                        </label>
                        <select
                          id="timeline-to"
                          value={diff.toEntry.tag}
                          onChange={(e) => setToTag(e.target.value)}
                          className="h-8 rounded-sm border border-rule bg-surface px-2.5 font-mono text-xs text-foreground"
                        >
                          {entries.map((entry) => (
                            <option key={entry.tag} value={entry.tag}>
                              To {entry.tag} ({entry.modCount})
                            </option>
                          ))}
                        </select>
                        <a
                          href={diff.toEntry.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-8 items-center gap-1 rounded-sm border border-rule bg-surface px-2.5 font-mono text-xs text-muted hover:text-foreground"
                        >
                          <span>Release notes</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="inline-flex items-center gap-1 rounded-sm border border-cossack/40 bg-cossack-soft px-2 py-1 text-cossack">
                          <Plus className="h-3 w-3" />
                          <span>{diff.added.length} added</span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-sm border border-vermilion/40 bg-surface px-2 py-1 text-vermilion">
                          <Minus className="h-3 w-3" />
                          <span>{diff.removed.length} removed</span>
                        </span>
                        <span className="rounded-sm border border-rule bg-surface px-2 py-1 text-foreground">
                          Δ {diff.netDelta >= 0 ? `+${diff.netDelta}` : diff.netDelta}
                        </span>
                      </div>
                    </div>

                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                      <Input
                        value={filterText}
                        onChange={(e) => setFilterText(e.target.value)}
                        placeholder="Filter changed mods by name or category…"
                        className="h-9 pl-9 text-xs"
                      />
                    </div>

                    {!showAdded && !showRemoved ? (
                      <div className="rounded-sm border border-rule bg-background p-6 text-center text-sm text-muted">
                        No mod changes in this range.
                      </div>
                    ) : (
                      <div className="grid gap-4 md:grid-cols-2">
                        {showAdded ? (
                          <div
                            className={cn(
                              "rounded-sm border border-rule bg-background p-3.5",
                              !showRemoved && "md:col-span-2",
                            )}
                          >
                            <div className="mb-2.5 flex items-center justify-between border-b border-rule pb-2">
                              <span className="font-mono text-xs font-semibold text-cossack">
                                Added ({filteredAdded.length})
                              </span>
                            </div>
                            <ul className="max-h-64 space-y-1.5 overflow-y-auto pr-1 [scrollbar-width:thin]">
                              {filteredAdded.map((item) => {
                                const liveMod = modsByFile.get(item.file);
                                return (
                                  <li key={item.file}>
                                    <button
                                      type="button"
                                      disabled={!liveMod}
                                      onClick={(e) => {
                                        if (!liveMod) return;
                                        onOpenChange(false);
                                        onSelectMod(liveMod, e.currentTarget);
                                      }}
                                      className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm border border-rule/70 bg-surface px-2.5 py-2 text-left text-xs transition-colors hover:border-cossack/60 disabled:cursor-default disabled:opacity-75"
                                    >
                                      <div className="min-w-0">
                                        <div className="truncate font-medium text-foreground">
                                          {displayName(item.name)}
                                        </div>
                                        <div className="truncate font-mono text-xs text-muted">
                                          {item.category_title}
                                        </div>
                                      </div>
                                      <Badge variant={SIDE_BADGE_VARIANT[item.side] ?? "cossack"}>
                                        {sideLabel(item.side)}
                                      </Badge>
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ) : null}

                        {showRemoved ? (
                          <div
                            className={cn(
                              "rounded-sm border border-rule bg-background p-3.5",
                              !showAdded && "md:col-span-2",
                            )}
                          >
                            <div className="mb-2.5 flex items-center justify-between border-b border-rule pb-2">
                              <span className="font-mono text-xs font-semibold text-vermilion">
                                Removed ({filteredRemoved.length})
                              </span>
                            </div>
                            <ul className="max-h-64 space-y-1.5 overflow-y-auto pr-1 [scrollbar-width:thin]">
                              {filteredRemoved.map((item) => {
                                const liveMod = modsByFile.get(item.file);
                                return (
                                  <li key={item.file}>
                                    {liveMod ? (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          onOpenChange(false);
                                          onSelectMod(liveMod, e.currentTarget);
                                        }}
                                        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm border border-rule/70 bg-surface px-2.5 py-2 text-left text-xs transition-colors hover:border-vermilion/60"
                                      >
                                        <div className="min-w-0">
                                          <div className="truncate font-medium text-foreground">
                                            {displayName(item.name)}
                                          </div>
                                          <div className="truncate font-mono text-xs text-muted">
                                            {item.category_title}
                                          </div>
                                        </div>
                                        <Badge variant={SIDE_BADGE_VARIANT[item.side] ?? "muted"}>
                                          {sideLabel(item.side)}
                                        </Badge>
                                      </button>
                                    ) : (
                                      <div className="flex items-center justify-between gap-2 rounded-sm border border-rule/70 bg-surface px-2.5 py-2 text-xs">
                                        <div className="min-w-0">
                                          <div className="truncate font-medium text-foreground">
                                            {displayName(item.name)}
                                          </div>
                                          <div className="truncate font-mono text-xs text-muted">
                                            {item.category_title}
                                          </div>
                                        </div>
                                        <Badge variant={SIDE_BADGE_VARIANT[item.side] ?? "muted"}>
                                          {sideLabel(item.side)}
                                        </Badge>
                                      </div>
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    )}
                  </>
                ) : null}
              </div>
            ) : null}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
