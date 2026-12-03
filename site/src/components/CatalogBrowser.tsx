"use client";

import { Command as CommandIcon, LayoutGrid, List, Rows3, Search, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CategoryCarousel } from "@/components/CategoryCarousel";
import { CommandPalette } from "@/components/CommandPalette";
import { EasterEggOverlay } from "@/components/EasterEggOverlay";
import { EnchantedText } from "@/components/EnchantedText";
import { FilterSidebar } from "@/components/FilterSidebar";
import { LeylineGraphHero } from "@/components/LeylineGraphHero";
import { MinecraftTooltip, useMinecraftTooltip } from "@/components/MinecraftTooltip";
import { MobileFilterSheet } from "@/components/MobileFilterSheet";
import { ModDetailDrawer, type ModConnections } from "@/components/ModDetailDrawer";
import { ModList } from "@/components/ModList";
import type { CardDensity } from "@/components/ModCard";
import { ReleaseTimeline } from "@/components/ReleaseTimeline";
import { VirtualizedModGrid, type GroupedSection } from "@/components/VirtualizedModGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { computeLeylineGraph } from "@/lib/dependencies";
import { triggerEasterEgg } from "@/lib/easterEggs";
import {
  useMediaQuery,
  useModePreference,
  useReducedMotionPreference,
} from "@/lib/preferences";
import { buildSearchIndex, queryMods, type SortMode } from "@/lib/search";
import type { CategorySummary, EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

export type InitialQueryParams = {
  q?: string | null;
  category?: string | null;
  side?: string | null;
  tags?: string | null;
  view?: string | null;
  sort?: string | null;
  mod?: string | null;
};

type Props = {
  mods: EnrichedMod[];
  categories: CategorySummary[];
  tagVocabulary: Record<string, string>;
  releaseTag: string;
  source: string;
  initialQueryParams?: InitialQueryParams;
};

type ViewMode = "cards" | "list" | "grouped";

const URL_SYNC_DEBOUNCE_MS = 150;

function parseList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseViewOrNull(value: string | null): ViewMode | null {
  if (value === "list" || value === "grouped" || value === "cards") {
    return value;
  }
  return null;
}

function subscribeViewPref(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener("ll-view-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("ll-view-change", callback);
  };
}

function getViewPrefSnapshot(): ViewMode | null {
  try {
    return parseViewOrNull(localStorage.getItem("ll-view"));
  } catch {
    return null;
  }
}

function getServerViewPrefSnapshot(): ViewMode | null {
  return null;
}

function parseDensityOrNull(value: string | null): CardDensity | null {
  if (value === "compact" || value === "comfortable") {
    return value;
  }
  return null;
}

function subscribeDensityPref(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener("ll-density-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("ll-density-change", callback);
  };
}

function getDensityPrefSnapshot(): CardDensity | null {
  try {
    return parseDensityOrNull(localStorage.getItem("ll-density"));
  } catch {
    return null;
  }
}

function getServerDensityPrefSnapshot(): CardDensity | null {
  return null;
}

function parseSort(value: string | null): SortMode {
  if (value === "name" || value === "category" || value === "side" || value === "relevance") {
    return value;
  }
  return "relevance";
}

export function CatalogBrowser({
  mods,
  categories,
  tagVocabulary,
  releaseTag,
  source,
  initialQueryParams,
}: Props) {
  const [query, setQuery] = useState(() => initialQueryParams?.q ?? "");
  const [selectedCategory, setSelectedCategory] = useState(
    () => initialQueryParams?.category ?? "",
  );
  const [selectedSide, setSelectedSide] = useState(() => initialQueryParams?.side ?? "");
  const [selectedTags, setSelectedTags] = useState(() =>
    parseList(initialQueryParams?.tags ?? null),
  );
  const [explicitView, setExplicitView] = useState<ViewMode | null>(() =>
    parseViewOrNull(initialQueryParams?.view ?? null),
  );
  const savedView = useSyncExternalStore(
    subscribeViewPref,
    getViewPrefSnapshot,
    getServerViewPrefSnapshot,
  );
  const view: ViewMode = explicitView ?? savedView ?? "cards";

  const savedDensity = useSyncExternalStore(
    subscribeDensityPref,
    getDensityPrefSnapshot,
    getServerDensityPrefSnapshot,
  );
  const density: CardDensity = savedDensity ?? "comfortable";

  const [sort, setSort] = useState<SortMode>(() => parseSort(initialQueryParams?.sort ?? null));
  const [selectedModFile, setSelectedModFile] = useState(
    () => initialQueryParams?.mod ?? "",
  );

  const [tagQuery, setTagQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [timelineMounted, setTimelineMounted] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [drawerOriginRect, setDrawerOriginRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  const openCommandPalette = useCallback(() => {
    setPaletteMounted(true);
    setPaletteOpen(true);
  }, []);

  const openTimeline = useCallback(() => {
    setTimelineMounted(true);
    setTimelineOpen(true);
  }, []);

  useEffect(() => {
    const handler = () => openTimeline();
    window.addEventListener("ll-open-timeline", handler);
    return () => window.removeEventListener("ll-open-timeline", handler);
  }, [openTimeline]);

  const searchRef = useRef<HTMLInputElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  const [mode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const interactiveMotion = !reducedMotion;
  const { tooltipAnchor, scheduleTooltip, hideTooltip } = useMinecraftTooltip(
    isFinePointer && interactiveMotion,
  );

  const modeTransition = useMemo(
    () =>
      mode === "lead"
        ? { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.8 }
        : { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
    [mode],
  );

  // Keep state synced if user hits browser Back/Forward.
  useEffect(() => {
    function onPopState() {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
      setSelectedCategory(params.get("category") ?? "");
      setSelectedSide(params.get("side") ?? "");
      setSelectedTags(parseList(params.get("tags")));
      setExplicitView(parseViewOrNull(params.get("view")));
      setSort(parseSort(params.get("sort")));
      setSelectedModFile(params.get("mod") ?? "");
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Keyboard shortcuts: Cmd/Ctrl+K toggles command palette; '/' focuses inline search.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteMounted(true);
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target as HTMLElement | null;
        const isTyping =
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable);
        if (!isTyping) {
          event.preventDefault();
          searchRef.current?.focus();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Sync URL cleanly via history.replaceState (zero Next.js RSC roundtrips).
  useEffect(() => {
    const handle = window.setTimeout(() => {
      const params = new URLSearchParams();
      const trimmed = query.trim();
      if (trimmed) params.set("q", trimmed);
      if (selectedCategory) params.set("category", selectedCategory);
      if (selectedSide) params.set("side", selectedSide);
      if (selectedTags.length > 0) params.set("tags", selectedTags.join(","));
      if (view !== "cards") params.set("view", view);
      if (sort !== "relevance") params.set("sort", sort);
      if (selectedModFile) params.set("mod", selectedModFile);

      const qs = params.toString();
      const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.replaceState(null, "", nextUrl);
      }
    }, URL_SYNC_DEBOUNCE_MS);
    return () => window.clearTimeout(handle);
  }, [query, selectedCategory, selectedSide, selectedTags, view, sort, selectedModFile]);

  const searchIndex = useMemo(() => buildSearchIndex(mods), [mods]);
  const leylineGraph = useMemo(() => computeLeylineGraph(mods), [mods]);
  const modByFile = useMemo(() => new Map(mods.map((m) => [m.file, m])), [mods]);

  const queryResult = useMemo(
    () =>
      queryMods(searchIndex, {
        query,
        category: selectedCategory,
        side: selectedSide,
        tags: selectedTags,
        sort,
      }),
    [searchIndex, query, selectedCategory, selectedSide, selectedTags, sort],
  );

  const filtered = queryResult.mods;

  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const mod of mods) {
      for (const tag of mod.manual_tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [mods]);

  const grouped: GroupedSection[] = useMemo(() => {
    if (view !== "grouped") return [];
    const byCategory = new Map<string, Map<string, EnrichedMod[]>>();
    for (const mod of filtered) {
      if (!byCategory.has(mod.category)) byCategory.set(mod.category, new Map());
      const groups = byCategory.get(mod.category)!;
      if (!groups.has(mod.group)) groups.set(mod.group, []);
      groups.get(mod.group)!.push(mod);
    }
    return categories
      .filter((category) => byCategory.has(category.slug))
      .map((category) => ({
        category,
        groups: [...(byCategory.get(category.slug)?.entries() || [])].map(([name, items]) => ({
          name,
          mods: items,
        })),
      }));
  }, [filtered, categories, view]);

  const selectedIndex = useMemo(
    () => (selectedModFile ? filtered.findIndex((mod) => mod.file === selectedModFile) : -1),
    [filtered, selectedModFile],
  );

  const selectedMod = useMemo(
    () =>
      selectedIndex >= 0
        ? (filtered[selectedIndex] ?? null)
        : (mods.find((mod) => mod.file === selectedModFile) ?? null),
    [filtered, selectedIndex, mods, selectedModFile],
  );

  const selectedModConnections: ModConnections | null = useMemo(() => {
    if (!selectedMod) return null;
    const upIds = leylineGraph.upstream.get(selectedMod.file) ?? [];
    const downIds = leylineGraph.downstream.get(selectedMod.file) ?? [];
    const upstream = upIds
      .map((id) => modByFile.get(id))
      .filter((m): m is EnrichedMod => Boolean(m));
    const downstream = downIds
      .map((id) => modByFile.get(id))
      .filter((m): m is EnrichedMod => Boolean(m));
    return { upstream, downstream };
  }, [selectedMod, leylineGraph, modByFile]);

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  }, []);

  const openMod = useCallback(
    (mod: EnrichedMod, originRect?: DOMRect | null) => {
      hideTooltip();
      setDrawerOriginRect(
        originRect
          ? {
              left: originRect.left,
              top: originRect.top,
              width: originRect.width,
              height: originRect.height,
            }
          : null,
      );
      setSelectedModFile(mod.file);
    },
    [hideTooltip],
  );

  const handleViewChange = useCallback(
    (next: ViewMode) => {
      hideTooltip();
      setExplicitView(next);
      try {
        localStorage.setItem("ll-view", next);
        window.dispatchEvent(new Event("ll-view-change"));
      } catch {
        // Ignore storage errors.
      }
    },
    [hideTooltip],
  );

  const handleDensityChange = useCallback(
    (next: CardDensity) => {
      hideTooltip();
      try {
        localStorage.setItem("ll-density", next);
        window.dispatchEvent(new Event("ll-density-change"));
      } catch {
        // Ignore storage errors.
      }
    },
    [hideTooltip],
  );

  const resetFilters = useCallback(() => {
    setQuery("");
    setTagQuery("");
    setSelectedCategory("");
    setSelectedSide("");
    setSelectedTags([]);
  }, []);

  const activeCategoryTitle = useMemo(
    () => categories.find((c) => c.slug === selectedCategory)?.title ?? selectedCategory,
    [categories, selectedCategory],
  );

  const validCategorySlugs = useMemo(
    () => new Set(categories.map((c) => c.slug)),
    [categories],
  );

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedSide ? 1 : 0) +
    selectedTags.length +
    (query.trim() ? 1 : 0);

  const filterTransitionKey = `${query}|${selectedCategory}|${selectedSide}|${selectedTags.join(",")}|${sort}`;

  const filterProps = {
    selectedSide,
    sideCounts: queryResult.sideCounts,
    selectedTags,
    tagCounts,
    tagVocabulary,
    tagQuery,
    onTagQueryChange: setTagQuery,
    onSide: setSelectedSide,
    onToggleTag: toggleTag,
    onClearTags: () => setSelectedTags([]),
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <LayoutGroup id="catalog-views">
        <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
          <LeylineGraphHero
            graph={leylineGraph}
            categoryCount={categories.length}
            onSelectMod={(mod) => openMod(mod, null)}
            onOpenPalette={openCommandPalette}
            onOpenTimeline={openTimeline}
            onJumpToIndex={() =>
              toolbarRef.current?.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
              })
            }
          />

          <CategoryCarousel
            categories={categories}
            categoryCounts={queryResult.categoryCounts}
            mods={mods}
            downstream={leylineGraph.downstream}
            totalModCount={mods.length}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {/* Sticky toolbar */}
          <div
            ref={toolbarRef}
            className="sticky top-0 z-20 -mx-4 mt-4 border-b border-rule bg-background/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          >
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
              <form
                className="relative flex-1"
                onSubmit={(event) => {
                  event.preventDefault();
                  searchRef.current?.blur();
                }}
              >
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input
                  ref={searchRef}
                  value={query}
                  onChange={(event) => {
                    const next = event.target.value;
                    setQuery(next);
                    if (next.trim().toLowerCase() === "/leyline") {
                      triggerEasterEgg("reality-collision");
                    }
                  }}
                  placeholder="Search mods, tags, or jar names…"
                  className="h-10 pl-9 pr-24"
                  autoComplete="off"
                  spellCheck={false}
                />
                <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
                  {query.trim() ? (
                    <span
                      aria-hidden
                      className="hidden max-w-[110px] truncate rounded-sm border border-accent-border/60 bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent-text sm:inline-block"
                    >
                      <EnchantedText text={query.trim()} triggerOnChange duration={340} />
                    </span>
                  ) : null}
                  {query ? (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        setQuery("");
                        searchRef.current?.focus();
                      }}
                      className="rounded-sm p-1 text-muted hover:bg-surface-alt hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <kbd className="hidden rounded-sm border border-rule bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
                      /
                    </kbd>
                  )}
                </div>
              </form>

              <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-end">
                {/* Desktop side filter pills */}
                <div
                  role="group"
                  aria-label="Filter by mod side"
                  className="hidden items-center rounded-sm border border-rule bg-surface p-0.5 md:flex"
                >
                  {(
                    [
                      ["", "All", queryResult.sideCounts.all],
                      ["both", "Both", queryResult.sideCounts.both],
                      ["client", "Client", queryResult.sideCounts.client],
                      ["server", "Server", queryResult.sideCounts.server],
                    ] as const
                  ).map(([value, label, count]) => {
                    const active = selectedSide === value;
                    const numericCount = count ?? 0;
                    const disabled = value !== "" && numericCount === 0 && !active;
                    return (
                      <button
                        key={label}
                        type="button"
                        disabled={disabled}
                        aria-disabled={disabled || undefined}
                        onClick={() => {
                          if (!disabled) setSelectedSide(value);
                        }}
                        className={cn(
                          "relative inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                          active
                            ? "text-accent-contrast"
                            : disabled
                              ? "cursor-not-allowed text-muted/45 opacity-45"
                              : "text-muted hover:text-foreground",
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId="active-side-pill"
                            transition={modeTransition}
                            className="absolute inset-0 rounded-sm bg-accent"
                          />
                        ) : null}
                        <span className="relative z-10">{label}</span>
                        <span
                          className={cn(
                            "relative z-10 font-mono text-[10px] tabular-nums",
                            active ? "opacity-90" : "opacity-85",
                          )}
                        >
                          {numericCount}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor="sort-select">
                    Sort mods
                  </label>
                  <select
                    id="sort-select"
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortMode)}
                    className="h-8 rounded-sm border border-rule bg-surface px-2.5 text-xs font-medium text-foreground outline-none focus:border-accent"
                  >
                    <option value="relevance">
                      {query.trim() ? "Sort: Relevance" : "Sort: A–Z"}
                    </option>
                    <option value="name">Sort: Name A–Z</option>
                    <option value="category">Sort: Category</option>
                    <option value="side">Sort: Side</option>
                  </select>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={openCommandPalette}
                    title="Open command palette (⌘K)"
                    className="gap-1.5 font-mono text-xs"
                  >
                    <CommandIcon className="h-3.5 w-3.5 text-accent-text" />
                    <span className="hidden sm:inline">K</span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="lg:hidden"
                    onClick={() => setMobileFiltersOpen(true)}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Filters</span>
                    {activeFilterCount > 0 ? (
                      <span className="rounded-sm bg-accent px-1.5 py-0.2 font-mono text-[10px] text-accent-contrast">
                        {activeFilterCount}
                      </span>
                    ) : null}
                  </Button>

                  <div className="flex rounded-sm border border-rule bg-surface p-0.5">
                    {(
                      [
                        ["cards", LayoutGrid, "Cards"],
                        ["list", List, "List"],
                        ["grouped", Rows3, "Grouped"],
                      ] as const
                    ).map(([viewKey, Icon, label]) => {
                      const active = view === viewKey;
                      return (
                        <button
                          key={viewKey}
                          type="button"
                          title={label}
                          onClick={() => handleViewChange(viewKey)}
                          className={cn(
                            "relative inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                            active
                              ? "text-accent-contrast"
                              : "text-muted hover:text-foreground",
                          )}
                        >
                          {active ? (
                            <motion.span
                              layoutId="active-view-pill"
                              transition={modeTransition}
                              className="absolute inset-0 rounded-sm bg-accent"
                            />
                          ) : null}
                          <Icon className="relative z-10 h-3.5 w-3.5" />
                          <span className="relative z-10 hidden sm:inline">{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Card density toggle */}
                  <div
                    role="group"
                    aria-label="Card density"
                    className="flex rounded-sm border border-rule bg-surface p-0.5"
                  >
                    {(
                      [
                        ["comfortable", "Comfortable"],
                        ["compact", "Compact"],
                      ] as const
                    ).map(([densityKey, label]) => {
                      const active = density === densityKey;
                      return (
                        <button
                          key={densityKey}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleDensityChange(densityKey)}
                          className={cn(
                            "relative inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium transition-colors",
                            active
                              ? "text-accent-contrast"
                              : "text-muted hover:text-foreground",
                          )}
                        >
                          {active ? (
                            <motion.span
                              layoutId="active-density-pill"
                              transition={modeTransition}
                              className="absolute inset-0 rounded-sm bg-accent"
                            />
                          ) : null}
                          <span className="relative z-10">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Result count & active-filter chips */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
              <span
                aria-live="polite"
                className="inline-flex items-center gap-1 rounded-sm border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-foreground"
              >
                <AnimatedCounter value={filtered.length} duration={260} />/{mods.length}
                <span className="text-muted">mods</span>
              </span>

              <AnimatePresence initial={false}>
                {selectedCategory ? (
                  <motion.button
                    key="chip-category"
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    type="button"
                    aria-label={`Clear category filter ${activeCategoryTitle}`}
                    onClick={() => setSelectedCategory("")}
                    className="inline-flex items-center gap-1 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 font-medium text-accent-text transition-colors hover:bg-accent/20"
                  >
                    <span>
                      Category:{" "}
                      <EnchantedText text={activeCategoryTitle} triggerOnChange duration={380} />
                    </span>
                    <X className="h-3 w-3" />
                  </motion.button>
                ) : null}
                {selectedSide ? (
                  <motion.button
                    key="chip-side"
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    type="button"
                    aria-label={`Clear side filter ${selectedSide}`}
                    onClick={() => setSelectedSide("")}
                    className="inline-flex items-center gap-1 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 font-medium capitalize text-accent-text transition-colors hover:bg-accent/20"
                  >
                    <span>Side: {selectedSide}</span>
                    <X className="h-3 w-3" />
                  </motion.button>
                ) : null}
                {selectedTags.map((tag) => (
                  <motion.button
                    key={`chip-tag-${tag}`}
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    type="button"
                    aria-label={`Remove tag filter ${tag}`}
                    onClick={() => toggleTag(tag)}
                    className="inline-flex items-center gap-1 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-accent-text transition-colors hover:bg-accent/20"
                  >
                    <span>#{tag}</span>
                    <X className="h-3 w-3" />
                  </motion.button>
                ))}
                {query.trim() ? (
                  <motion.button
                    key="chip-query"
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    type="button"
                    aria-label={`Clear search filter ${query.trim()}`}
                    onClick={() => setQuery("")}
                    className="inline-flex items-center gap-1 rounded-sm border border-rule bg-surface px-2 py-0.5 text-foreground transition-colors hover:border-rule-strong"
                  >
                    <span>&ldquo;{query.trim()}&rdquo;</span>
                    <X className="h-3 w-3" />
                  </motion.button>
                ) : null}
              </AnimatePresence>

              {activeFilterCount > 1 ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 font-mono text-[11px] text-vermilion hover:underline"
                >
                  Clear all
                </button>
              ) : null}
            </div>
          </div>

          {/* Main layout */}
          <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
            <div className="hidden lg:block">
              <FilterSidebar {...filterProps} />
            </div>

            <section className="min-w-0 space-y-4">
              <AnimatePresence mode="wait" initial={false}>
                {filtered.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={modeTransition}
                    className="rounded-sm border border-dashed border-rule-strong bg-surface p-10 text-center"
                  >
                    <p className="font-display text-lg text-foreground">No mods match these filters</p>
                    <p className="mt-1 text-sm text-muted">
                      Try clearing a category, side, or tag filter.
                    </p>
                    <Button variant="outline" size="sm" className="mt-4" onClick={resetFilters}>
                      Reset filters
                    </Button>
                  </motion.div>
                ) : view === "cards" ? (
                  <motion.div
                    key="view-cards"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={modeTransition}
                  >
                    <VirtualizedModGrid
                      view="cards"
                      mode={mode}
                      density={density}
                      filterTransitionKey={filterTransitionKey}
                      mods={filtered}
                      grouped={[]}
                      selectedFile={selectedModFile}
                      tiltEnabled={isFinePointer && interactiveMotion}
                      validCategorySlugs={validCategorySlugs}
                      onOpen={openMod}
                      onTagClick={toggleTag}
                      onSelectCategory={setSelectedCategory}
                      onHoverStart={scheduleTooltip}
                      onHoverEnd={hideTooltip}
                    />
                  </motion.div>
                ) : view === "list" ? (
                  <motion.div
                    key="view-list"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={modeTransition}
                  >
                    <ModList
                      mods={filtered}
                      mode={mode}
                      selectedFile={selectedModFile}
                      onOpen={openMod}
                      onTagClick={toggleTag}
                      onHoverStart={scheduleTooltip}
                      onHoverEnd={hideTooltip}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="view-grouped"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={modeTransition}
                  >
                    <VirtualizedModGrid
                      view="grouped"
                      mode={mode}
                      density={density}
                      filterTransitionKey={filterTransitionKey}
                      mods={filtered}
                      grouped={grouped}
                      selectedFile={selectedModFile}
                      tiltEnabled={isFinePointer && interactiveMotion}
                      validCategorySlugs={validCategorySlugs}
                      onOpen={openMod}
                      onTagClick={toggleTag}
                      onSelectCategory={setSelectedCategory}
                      onHoverStart={scheduleTooltip}
                      onHoverEnd={hideTooltip}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 font-mono text-xs text-muted">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-[1px] bg-[#34454c]" />
                    <span className="h-2.5 w-2.5 rounded-[1px] bg-[#007190]" />
                    <span className="h-2.5 w-2.5 rounded-[1px] bg-[#e2b540]" />
                    <span className="h-2.5 w-2.5 rounded-[1px] bg-[#437742]" />
                  </span>
                  <span>Palette from Sanzo Wada Combinations #140 &amp; #5</span>
                </div>
                <div>
                  Cached at {releaseTag} ({source}) — updates on new GitHub pre-release
                </div>
              </footer>
            </section>
          </div>

          <MinecraftTooltip anchor={tooltipAnchor} />

          <ModDetailDrawer
            mod={selectedMod}
            open={Boolean(selectedMod)}
            originRect={drawerOriginRect}
            onOpenChange={(open) => {
              if (!open) {
                setSelectedModFile("");
                setDrawerOriginRect(null);
              }
            }}
            tagVocabulary={tagVocabulary}
            connections={selectedModConnections}
            onSelectMod={(rel) => openMod(rel, null)}
            onTagClick={(tag) => {
              toggleTag(tag);
              setSelectedModFile("");
            }}
            onCategoryClick={(slug) => {
              setSelectedCategory(slug);
              setSelectedModFile("");
            }}
            onPrev={
              selectedIndex > 0
                ? () => setSelectedModFile(filtered[selectedIndex - 1]!.file)
                : undefined
            }
            onNext={
              selectedIndex >= 0 && selectedIndex < filtered.length - 1
                ? () => setSelectedModFile(filtered[selectedIndex + 1]!.file)
                : undefined
            }
            positionLabel={
              selectedIndex >= 0 ? `${selectedIndex + 1} / ${filtered.length}` : undefined
            }
          />

          <MobileFilterSheet
            open={mobileFiltersOpen}
            onOpenChange={setMobileFiltersOpen}
            resultCount={filtered.length}
            onReset={resetFilters}
            {...filterProps}
          />

          {paletteMounted ? (
            <CommandPalette
              open={paletteOpen}
              onOpenChange={setPaletteOpen}
              mods={mods}
              categories={categories}
              categoryCounts={queryResult.categoryCounts}
              tagCounts={tagCounts}
              tagVocabulary={tagVocabulary}
              onSelectMod={openMod}
              onSelectCategory={setSelectedCategory}
              onToggleTag={toggleTag}
              onChangeView={handleViewChange}
              onChangeSide={setSelectedSide}
              onResetFilters={resetFilters}
              onOpenTimeline={openTimeline}
              onTriggerEasterEgg={(kind) => triggerEasterEgg(kind)}
            />
          ) : null}

          {timelineMounted ? (
            <ReleaseTimeline
              open={timelineOpen}
              onOpenChange={setTimelineOpen}
              modsByFile={modByFile}
              onSelectMod={(mod) => openMod(mod, null)}
            />
          ) : null}

          <EasterEggOverlay />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
