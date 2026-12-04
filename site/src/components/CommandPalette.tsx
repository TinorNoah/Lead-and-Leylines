"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  Compass,
  Hash,
  History,
  LayoutGrid,
  List,
  Moon,
  RotateCcw,
  Rows3,
  Search,
  Sparkles,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { Badge } from "@/components/ui/badge";
import { getModDescription } from "@/content/modDescriptions";
import { displayName } from "@/lib/format";
import { switchModeWithTransition } from "@/lib/modeTransition";
import {
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
} from "@/lib/preferences";
import { queryMods, type SearchIndex } from "@/lib/search";
import type { CategorySummary, EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type ViewMode = "cards" | "list" | "grouped";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  searchIndex: SearchIndex;
  categories: CategorySummary[];
  categoryCounts: Map<string, number>;
  tagCounts: Array<[string, number]>;
  tagVocabulary: Record<string, string>;
  onSelectMod: (mod: EnrichedMod) => void;
  onSelectCategory: (slug: string) => void;
  onToggleTag: (tag: string) => void;
  onChangeView: (view: ViewMode) => void;
  onChangeSide: (side: string) => void;
  onResetFilters: () => void;
  onOpenTimeline?: () => void;
  onTriggerEasterEgg?: (kind: "overclock" | "confluence") => void;
};

const EXCEPTION_BADGE: Record<string, { label: string; variant: "antwerp" | "ocher" }> = {
  client: { label: "client-only", variant: "antwerp" },
  server: { label: "server-only", variant: "ocher" },
};

export function CommandPalette({
  open,
  onOpenChange,
  searchIndex,
  categories,
  categoryCounts,
  tagCounts,
  tagVocabulary,
  onSelectMod,
  onSelectCategory,
  onToggleTag,
  onChangeView,
  onChangeSide,
  onResetFilters,
  onOpenTimeline,
  onTriggerEasterEgg,
}: Props) {
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useThemePreference();
  const [mode, setMode] = useModePreference();
  const [reducedPref, setReducedPref, effectiveReduced] = useReducedMotionPreference();

  const trimmed = search.trim();
  const lower = trimmed.toLowerCase();

  const modResults = useMemo(() => {
    return queryMods(searchIndex, {
      query: trimmed,
      category: "",
      side: "",
      tags: [],
      sort: "featured",
    }).mods.slice(0, trimmed ? 10 : 8);
  }, [searchIndex, trimmed]);

  useEffect(() => {
    if (!open) return;
    for (const mod of modResults.slice(0, 8)) {
      if (!mod.iconUrl) continue;
      const img = new window.Image();
      img.decoding = "async";
      img.src = mod.iconUrl;
    }
  }, [open, modResults]);

  const categoryResults = useMemo(() => {
    if (!lower) return categories.slice(0, 5);
    return categories
      .filter(
        (c) =>
          c.title.toLowerCase().includes(lower) || c.slug.toLowerCase().includes(lower),
      )
      .slice(0, 6);
  }, [categories, lower]);

  const tagResults = useMemo(() => {
    if (!lower) return tagCounts.slice(0, 6);
    return tagCounts
      .filter(([tag]) => tag.toLowerCase().includes(lower))
      .slice(0, 8);
  }, [tagCounts, lower]);

  const actions = useMemo(() => {
    const items = [
      {
        id: "action-mode",
        label: mode === "lead" ? "Switch to Leyline mode (arcane)" : "Switch to Lead mode (brass)",
        keywords: "mode theme lead leyline duality brass magic",
        icon: mode === "lead" ? Sparkles : Wrench,
        run: () =>
          switchModeWithTransition(
            mode === "lead" ? "leyline" : "lead",
            setMode,
            null,
            effectiveReduced,
          ),
      },
      {
        id: "action-theme",
        label: theme === "dark" ? "Switch to Paper light theme" : "Switch to Slate dark theme",
        keywords: "theme paper slate light dark",
        icon: theme === "dark" ? Sun : Moon,
        run: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
      {
        id: "action-reduced-motion",
        label: effectiveReduced ? "Disable reduced-motion override" : "Enable reduced-motion mode",
        keywords: "reduced motion accessibility animation",
        icon: Zap,
        run: () => setReducedPref(reducedPref === "on" ? "off" : "on"),
      },
      {
        id: "action-view-cards",
        label: "View: Inventory Cards",
        keywords: "view cards grid",
        icon: LayoutGrid,
        run: () => onChangeView("cards"),
      },
      {
        id: "action-view-list",
        label: "View: Compact List",
        keywords: "view list table",
        icon: List,
        run: () => onChangeView("list"),
      },
      {
        id: "action-view-grouped",
        label: "View: Grouped by Category",
        keywords: "view grouped categories",
        icon: Rows3,
        run: () => onChangeView("grouped"),
      },
      {
        id: "action-side-all",
        label: "Filter side: All",
        keywords: "side all reset",
        icon: Compass,
        run: () => onChangeSide(""),
      },
      {
        id: "action-side-both",
        label: "Filter side: Both (client + server)",
        keywords: "side both",
        icon: Compass,
        run: () => onChangeSide("both"),
      },
      {
        id: "action-side-client",
        label: "Filter side: Client only",
        keywords: "side client",
        icon: Compass,
        run: () => onChangeSide("client"),
      },
      {
        id: "action-side-server",
        label: "Filter side: Server only",
        keywords: "side server",
        icon: Compass,
        run: () => onChangeSide("server"),
      },
      {
        id: "action-reset",
        label: "Clear all active filters",
        keywords: "clear reset filters",
        icon: RotateCcw,
        run: () => onResetFilters(),
      },
    ];

    if (onOpenTimeline) {
      items.unshift({
        id: "action-timeline",
        label: "Open Release Timeline & Version Diff",
        keywords: "release timeline changelog diff version added removed",
        icon: History,
        run: () => onOpenTimeline(),
      });
    }

    if (!lower) return items.slice(0, 6);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(lower) || item.keywords.includes(lower),
    );
  }, [
    mode,
    setMode,
    theme,
    setTheme,
    effectiveReduced,
    reducedPref,
    setReducedPref,
    onChangeView,
    onChangeSide,
    onResetFilters,
    onOpenTimeline,
    lower,
  ]);

  const secretMatch =
    lower.includes("overclock")
      ? ("overclock" as const)
      : lower.includes("confluence")
        ? ("confluence" as const)
        : null;

  const closeAndRun = (fn: () => void) => {
    onOpenChange(false);
    setSearch("");
    fn();
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setSearch("");
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed left-1/2 top-[12vh] z-50 w-[calc(100vw-24px)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-sm border border-rule-strong bg-surface shadow-2xl outline-none">
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search mods, categories, tags, and quick actions
          </Dialog.Description>

          <Command shouldFilter={false} loop className="flex flex-col">
            <div className="flex items-center gap-2.5 border-b border-rule bg-background px-3.5 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-accent-text" />
              <Command.Input
                value={search}
                onValueChange={setSearch}
                placeholder="Jump to mod, category, #tag, or command…"
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted outline-none"
                autoFocus
              />
              <kbd className="shrink-0 rounded-sm border border-rule bg-surface px-1.5 py-0.5 font-mono text-xs text-muted">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-[min(60vh,460px)] overflow-y-auto p-2 [scrollbar-width:thin]">
              <Command.Empty className="px-4 py-8 text-center text-sm text-muted">
                No matching mods, categories, or commands for &ldquo;{trimmed}&rdquo;.
              </Command.Empty>

              {secretMatch && onTriggerEasterEgg ? (
                <Command.Group
                  heading="Arcane Resonance"
                  className="mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-accent-text"
                >
                  <Command.Item
                    value={`secret-${secretMatch}`}
                    onSelect={() => closeAndRun(() => onTriggerEasterEgg(secretMatch))}
                    className="flex cursor-pointer items-center justify-between rounded-sm border border-accent-border bg-accent-soft px-2.5 py-2 text-sm text-foreground aria-selected:ring-1 aria-selected:ring-accent"
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <Sparkles className="h-4 w-4 text-accent-text" />
                      {secretMatch === "overclock"
                        ? "Ignite Brass Overclock (Lead surge)"
                        : "Invoke Leyline Confluence (Reality Collision)"}
                    </span>
                    <span className="font-mono text-xs text-accent-text">Trigger</span>
                  </Command.Item>
                </Command.Group>
              ) : null}

              {modResults.length > 0 ? (
                <Command.Group
                  heading={trimmed ? "Mods" : "Featured Mods"}
                  className="mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  {modResults.map((mod) => {
                    const sideException = EXCEPTION_BADGE[mod.side];
                    return (
                      <Command.Item
                        key={mod.file}
                        value={`mod:${mod.file}`}
                        onSelect={() => closeAndRun(() => onSelectMod(mod))}
                        className="mode-control flex cursor-pointer items-center gap-3 px-2.5 py-2 text-left text-sm transition-colors aria-selected:bg-accent-soft aria-selected:text-foreground"
                      >
                        <span className="inv-slot-icon flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden border border-rule bg-surface-alt">
                          <ModIcon
                            name={mod.name}
                            iconUrl={mod.iconUrl}
                            category={mod.category}
                            size={28}
                            decorative
                            textClassName="text-xs"
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-medium text-foreground">{displayName(mod.name)}</span>
                            {sideException ? (
                              <Badge variant={sideException.variant}>{sideException.label}</Badge>
                            ) : null}
                          </div>
                          <p className="truncate text-xs text-muted">
                            {mod.category_title} — {getModDescription(mod)}
                          </p>
                        </div>
                      </Command.Item>
                    );
                  })}
                </Command.Group>
              ) : null}

              {categoryResults.length > 0 ? (
                <Command.Group
                  heading="Categories"
                  className="mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  {categoryResults.map((cat) => (
                    <Command.Item
                      key={cat.slug}
                      value={`cat:${cat.slug}`}
                      onSelect={() => closeAndRun(() => onSelectCategory(cat.slug))}
                      className="flex cursor-pointer items-center justify-between rounded-sm px-2.5 py-1.5 text-sm aria-selected:bg-accent-soft"
                    >
                      <span className="font-medium text-foreground">{cat.title}</span>
                      <span className="font-mono text-xs text-muted">
                        {categoryCounts.get(cat.slug) ?? 0} mods
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : null}

              {tagResults.length > 0 ? (
                <Command.Group
                  heading="Tags"
                  className="mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  {tagResults.map(([tag, count]) => (
                    <Command.Item
                      key={tag}
                      value={`tag:${tag}`}
                      onSelect={() => closeAndRun(() => onToggleTag(tag))}
                      className="flex cursor-pointer items-center justify-between rounded-sm px-2.5 py-1.5 text-sm aria-selected:bg-accent-soft"
                    >
                      <span className="flex items-center gap-2 font-mono text-xs text-foreground">
                        <Hash className="h-3.5 w-3.5 text-muted" />
                        <span>{tag}</span>
                        {tagVocabulary[tag] ? (
                          <span className="hidden font-sans text-muted sm:inline">
                            · {tagVocabulary[tag]}
                          </span>
                        ) : null}
                      </span>
                      <span className="font-mono text-xs text-muted">{count}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : null}

              {actions.length > 0 ? (
                <Command.Group
                  heading="Actions"
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
                >
                  {actions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <Command.Item
                        key={action.id}
                        value={action.id}
                        onSelect={() => closeAndRun(action.run)}
                        className="flex cursor-pointer items-center gap-2.5 rounded-sm px-2.5 py-1.5 text-sm text-foreground aria-selected:bg-accent-soft"
                      >
                        <Icon
                          className={cn(
                            "h-3.5 w-3.5 shrink-0 text-muted",
                            action.id === "action-mode" && "text-accent-text",
                          )}
                        />
                        <span>{action.label}</span>
                      </Command.Item>
                    );
                  })}
                </Command.Group>
              ) : null}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
