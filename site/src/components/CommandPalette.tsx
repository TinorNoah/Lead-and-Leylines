"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  BookOpen,
  Eraser,
  Hash,
  History,
  LayoutGrid,
  List,
  Moon,
  Pause,
  Pickaxe,
  Rows3,
  Search,
  Server,
  Monitor,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { Islet } from "@/components/mods/Islet";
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

type ViewMode = "cards" | "list" | "grouped";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  searchIndex: SearchIndex;
  categories: CategorySummary[];
  categoryCounts: Map<string, number>;
  tagCounts: Array<[string, number]>;
  tagVocabulary: Record<string, string>;
  onSelectMod: (mod: EnrichedMod, opener: HTMLElement | null) => void;
  onSelectCategory: (slug: string) => void;
  onToggleTag: (tag: string) => void;
  onChangeView: (view: ViewMode) => void;
  onChangeSide: (side: string) => void;
  onResetFilters: () => void;
  onOpenTimeline?: () => void;
  onTriggerEasterEgg?: (kind: "overclock" | "confluence") => void;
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
  const router = useRouter();
  const [search, setSearch] = useState("");
  const openerRef = useRef<HTMLElement | null>(null);
  const [theme, setTheme] = useThemePreference();
  const [mode, setMode] = useModePreference();
  const [, setReducedPref, effectiveReduced] = useReducedMotionPreference();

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
        label: mode === "lead" ? "Switch to the Leylines side" : "Switch to the Lead side",
        keywords: "mode lead leylines side switch magic guns",
        icon: ArrowLeftRight,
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
        label: theme === "dark" ? "Use light colours" : "Use dark colours",
        keywords: "theme light dark colours colors",
        icon: theme === "dark" ? Sun : Moon,
        run: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
      {
        id: "action-side-client",
        label: "Show only client mods",
        keywords: "side client filter",
        icon: Monitor,
        run: () => onChangeSide("client"),
      },
      {
        id: "action-side-server",
        label: "Show only server mods",
        keywords: "side server filter",
        icon: Server,
        run: () => onChangeSide("server"),
      },
      {
        id: "action-reset",
        label: "Clear every filter",
        keywords: "clear reset filters all",
        icon: Eraser,
        run: () => onResetFilters(),
      },
      {
        id: "action-side-both",
        label: "Show only mods for client and server",
        keywords: "side both filter",
        icon: ArrowLeftRight,
        run: () => onChangeSide("both"),
      },
      {
        id: "action-side-all",
        label: "Show client and server mods together",
        keywords: "side all reset filter",
        icon: Eraser,
        run: () => onChangeSide(""),
      },
      {
        id: "action-view-cards",
        label: "Show mods as cards",
        keywords: "view cards grid",
        icon: LayoutGrid,
        run: () => onChangeView("cards"),
      },
      {
        id: "action-view-list",
        label: "Show mods as a list",
        keywords: "view list table rows",
        icon: List,
        run: () => onChangeView("list"),
      },
      {
        id: "action-view-grouped",
        label: "Show mods by category",
        keywords: "view grouped categories shelves",
        icon: Rows3,
        run: () => onChangeView("grouped"),
      },
      {
        id: "action-reduced-motion",
        label: effectiveReduced ? "Turn motion on" : "Turn motion off",
        keywords: "reduced motion accessibility animation",
        icon: Pause,
        run: () => setReducedPref(effectiveReduced ? "off" : "on"),
      },
    ];

    if (onOpenTimeline) {
      items.unshift({
        id: "action-timeline",
        label: "Open the changelog",
        keywords: "release timeline changelog version history added removed changes",
        icon: History,
        run: () => onOpenTimeline(),
      });
    }

    if (!lower) return items.slice(0, 6);
    const words = lower.split(/\s+/);
    return items.filter((item) => {
      const text = `${item.label} ${item.keywords}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [
    mode,
    setMode,
    theme,
    setTheme,
    effectiveReduced,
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
        <Dialog.Overlay className="pane-shade" />
        <Dialog.Content
          className="pane cmd"
          onOpenAutoFocus={() => {
            openerRef.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus({ preventScroll: true });
          }}
        >
          <Dialog.Title className="sr-only">Search and shortcuts</Dialog.Title>
          <Dialog.Description className="sr-only">
            Find mods, categories and tags, or change what the page shows.
          </Dialog.Description>

          <Command shouldFilter={false} loop label="Search and shortcuts">
            <div className="cmd-top">
              <Search aria-hidden />
              <Command.Input
                value={search}
                onValueChange={setSearch}
                placeholder="Search mods, tags or actions"
              />
              <Dialog.Close aria-label="Close search" className="pane-close">
                <X aria-hidden />
              </Dialog.Close>
            </div>

            <Command.List>
              <Command.Empty>Nothing matches &ldquo;{trimmed}&rdquo;. Try a shorter word.</Command.Empty>

              {secretMatch && onTriggerEasterEgg ? (
                <Command.Group heading="You found something">
                  <Command.Item
                    value={`secret-${secretMatch}`}
                    onSelect={() => closeAndRun(() => onTriggerEasterEgg(secretMatch))}
                  >
                    <Pickaxe aria-hidden />
                    <span>{secretMatch === "overclock" ? "Overclock the Lead side" : "Make the leylines meet"}</span>
                  </Command.Item>
                </Command.Group>
              ) : null}

              {modResults.length > 0 ? (
                <Command.Group heading={trimmed ? "Mods" : "Featured mods"}>
                  {modResults.map((mod) => (
                    <Command.Item
                      key={mod.file}
                      value={`mod:${mod.file}`}
                      onSelect={() => closeAndRun(() => onSelectMod(mod, openerRef.current?.isConnected ? openerRef.current : null))}
                    >
                      <span className="slot">
                        <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={40} decorative />
                      </span>
                      <span className="cmd-mod">
                        <b>{displayName(mod.name)}</b>
                        <small>{getModDescription(mod)}</small>
                      </span>
                      <small className="cmd-end">
                        {mod.category_title}
                        {mod.side === "both" || mod.side === mod.category ? "" : `, ${mod.side} only`}
                      </small>
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : null}

              <Command.Item
                value="reference"
                onSelect={() => closeAndRun(() => router.push(`/reference?q=${encodeURIComponent(trimmed)}`))}
              >
                <BookOpen aria-hidden />
                <span>{trimmed ? `Search the reference for “${trimmed}”` : "Open the mod reference"}</span>
              </Command.Item>

              {categoryResults.length > 0 ? (
                <Command.Group heading="Categories">
                  {categoryResults.map((cat) => (
                    <Command.Item
                      key={cat.slug}
                      value={`cat:${cat.slug}`}
                      onSelect={() => closeAndRun(() => onSelectCategory(cat.slug))}
                    >
                      <Islet slug={cat.slug} />
                      <span>{cat.title}</span>
                      <small className="cmd-end">{categoryCounts.get(cat.slug) ?? 0} mods</small>
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : null}

              {tagResults.length > 0 ? (
                <Command.Group heading="Tags">
                  {tagResults.map(([tag, count]) => (
                    <Command.Item
                      key={tag}
                      value={`tag:${tag}`}
                      onSelect={() => closeAndRun(() => onToggleTag(tag))}
                    >
                      <Hash aria-hidden />
                      <span className="cmd-mod">
                        <b>{tag}</b>
                        {tagVocabulary[tag] ? <small>{tagVocabulary[tag]}</small> : null}
                      </span>
                      <small className="cmd-end">{count} mods</small>
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : null}

              {actions.length > 0 ? (
                <Command.Group heading="Actions">
                  {actions.map(({ id, label, icon: Icon, run }) => (
                    <Command.Item key={id} value={id} onSelect={() => closeAndRun(run)}>
                      <Icon aria-hidden />
                      <span>{label}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : null}
            </Command.List>
            <p className="cmd-keys">Up and down to move, Enter to choose, Escape to close</p>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
