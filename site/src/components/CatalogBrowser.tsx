"use client";

import dynamic from "next/dynamic";
import { Command as CommandIcon, LayoutGrid, List, Rows3, Search, Shuffle, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { FeaturedShowcaseRow } from "@/components/FeaturedShowcaseRow";
import { FilterSidebar } from "@/components/FilterSidebar";
import { LeylineGraphHero } from "@/components/LeylineGraphHero";
import { MinecraftTooltip, useMinecraftTooltip } from "@/components/MinecraftTooltip";
import type { CardDensity } from "@/components/ModCard";
import type { ModConnections } from "@/components/ModDetailDrawer";
import {
  VirtualizedModGrid,
  type DensityScrollAnchor,
  type GroupedSection,
} from "@/components/VirtualizedModGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getModeContent } from "@/content/modes";
import { triggerEasterEgg } from "@/lib/easterEggs";
import { buildModCardMetaMap, FEATURED_PILLAR_FILES } from "@/lib/modMeta";
import {
  useIsApplePlatform,
  useMediaQuery,
  useModePreference,
  useReducedMotionPreference,
} from "@/lib/preferences";
import { buildSearchIndex, queryMods, type SortMode } from "@/lib/search";
import type { CategorySummary, EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

const CategoryCarousel = dynamic(
  () => import("@/components/CategoryCarousel").then((m) => m.CategoryCarousel),
  {
    ssr: false,
    loading: () => (
      <section className="mode-card mt-4 overflow-hidden border border-rule bg-surface/85" aria-hidden="true">
        <div className="h-[45px] border-b border-rule" />
        <div className="h-[214px] sm:h-[228px]" />
      </section>
    ),
  },
);

const ModDetailDrawer = dynamic(
  () => import("@/components/ModDetailDrawer").then((m) => m.ModDetailDrawer),
  { ssr: false },
);

const MobileFilterSheet = dynamic(
  () => import("@/components/MobileFilterSheet").then((m) => m.MobileFilterSheet),
  { ssr: false },
);

const ModList = dynamic(
  () => import("@/components/ModList").then((m) => m.ModList),
  { ssr: false },
);

const CommandPalette = dynamic(
  () => import("@/components/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);

const ReleaseTimeline = dynamic(
  () => import("@/components/ReleaseTimeline").then((m) => m.ReleaseTimeline),
  { ssr: false },
);

const EasterEggOverlay = dynamic(
  () => import("@/components/EasterEggOverlay").then((m) => m.EasterEggOverlay),
  { ssr: false },
);

const PullAModWidget = dynamic(
  () => import("@/components/PullAModWidget").then((m) => m.PullAModWidget),
  { ssr: false },
);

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
  releaseTag?: string;
  source?: string;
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
  if (value === "name" || value === "category" || value === "side" || value === "featured") {
    return value;
  }
  return "featured";
}

function buildNextUrl(fields: {
  query: string;
  selectedCategory: string;
  selectedSide: string;
  selectedTags: string[];
  view: ViewMode;
  sort: SortMode;
  selectedModFile: string;
}): string {
  const params = new URLSearchParams();
  const trimmed = fields.query.trim();
  if (trimmed) params.set("q", trimmed);
  if (fields.selectedCategory) params.set("category", fields.selectedCategory);
  if (fields.selectedSide) params.set("side", fields.selectedSide);
  if (fields.selectedTags.length > 0) params.set("tags", fields.selectedTags.join(","));
  if (fields.view !== "cards") params.set("view", fields.view);
  if (fields.sort !== "featured") params.set("sort", fields.sort);
  if (fields.selectedModFile) params.set("mod", fields.selectedModFile);

  const qs = params.toString();
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
}

export function CatalogBrowser({
  mods,
  categories,
  tagVocabulary,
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
  const [drawerTrail, setDrawerTrail] = useState<EnrichedMod[]>(() => {
    const initialFile = initialQueryParams?.mod ?? "";
    const match = initialFile ? mods.find((m) => m.file === initialFile) : undefined;
    return match ? [match] : [];
  });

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
  const [drawerReturnFocusEl, setDrawerReturnFocusEl] = useState<HTMLElement | null>(null);

  const scrollAnchorRef = useRef<DensityScrollAnchor | null>(null);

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
  const isApple = useIsApplePlatform();
  const copy = getModeContent(mode).modsPage;
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const interactiveMotion = !reducedMotion;
  const { tooltipAnchor, scheduleTooltip, hideTooltip } = useMinecraftTooltip(
    isFinePointer && interactiveMotion,
  );
  const prefetchedDrawerRef = useRef(false);
  const handleCardHoverStart = useCallback(
    (mod: EnrichedMod, el: HTMLElement | null, kind?: import("@/components/cards/types").HoverTriggerKind) => {
      if (!prefetchedDrawerRef.current) {
        prefetchedDrawerRef.current = true;
        void import("@/components/ModDetailDrawer");
        void import("@/lib/anime");
      }
      scheduleTooltip(mod, el, kind);
    },
    [scheduleTooltip],
  );

  const modByFile = useMemo(() => new Map(mods.map((m) => [m.file, m])), [mods]);
  const [pullOpen, setPullOpen] = useState(false);
  const cardMetaMap = useMemo(() => buildModCardMetaMap(mods), [mods]);
  const downstreamMap = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const [id, m] of cardMetaMap.entries()) {
      map.set(id, [...m.dependents]);
    }
    return map;
  }, [cardMetaMap]);
  const downstreamCountMap = useMemo(() => {
    const counts = new Map<string, number>();
    for (const [id, m] of cardMetaMap.entries()) {
      counts.set(id, m.dependentCount);
    }
    return counts;
  }, [cardMetaMap]);
  const totalEdgesCount = useMemo(() => {
    let total = 0;
    for (const m of cardMetaMap.values()) total += m.dependencyCount;
    return total;
  }, [cardMetaMap]);
  const searchIndex = useMemo(
    () => buildSearchIndex(mods, downstreamCountMap),
    [mods, downstreamCountMap],
  );

  // Sync state when navigating Back/Forward in browser history.
  useEffect(() => {
    function onPopState() {
      const params = new URLSearchParams(window.location.search);
      const nextModFile = params.get("mod") ?? "";
      setQuery(params.get("q") ?? "");
      setSelectedCategory(params.get("category") ?? "");
      setSelectedSide(params.get("side") ?? "");
      setSelectedTags(parseList(params.get("tags")));
      setExplicitView(parseViewOrNull(params.get("view")));
      setSort(parseSort(params.get("sort")));
      setSelectedModFile(nextModFile);
      if (!nextModFile) {
        setDrawerTrail([]);
        setDrawerOriginRect(null);
      } else {
        const match = modByFile.get(nextModFile);
        if (match) {
          setDrawerTrail((prev) =>
            prev.some((m) => m.file === nextModFile)
              ? prev.slice(0, prev.findIndex((m) => m.file === nextModFile) + 1)
              : [match],
          );
        }
      }
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [modByFile]);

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

  // Debounced URL sync for search/filters via replaceState (preserves ?mod=).
  useEffect(() => {
    const handle = window.setTimeout(() => {
      const nextUrl = buildNextUrl({
        query,
        selectedCategory,
        selectedSide,
        selectedTags,
        view,
        sort,
        selectedModFile,
      });
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.replaceState(null, "", nextUrl);
      }
    }, URL_SYNC_DEBOUNCE_MS);
    return () => window.clearTimeout(handle);
  }, [query, selectedCategory, selectedSide, selectedTags, view, sort, selectedModFile]);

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
    const meta = cardMetaMap.get(selectedMod.file);
    const upIds = meta?.dependsOn ?? [];
    const downIds = meta?.dependents ?? [];
    const upstream = upIds
      .map((id) => modByFile.get(id))
      .filter((m): m is EnrichedMod => Boolean(m));
    const downstream = downIds
      .map((id) => modByFile.get(id))
      .filter((m): m is EnrichedMod => Boolean(m));
    return { upstream, downstream };
  }, [selectedMod, cardMetaMap, modByFile]);

  const getTooltipCounts = useCallback(
    (file: string) => {
      const meta = cardMetaMap.get(file);
      return {
        upstream: meta?.dependencyCount ?? 0,
        downstream: meta?.dependentCount ?? 0,
      };
    },
    [cardMetaMap],
  );

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  }, []);

  const pushModUrl = useCallback(
    (modFile: string) => {
      const nextUrl = buildNextUrl({
        query,
        selectedCategory,
        selectedSide,
        selectedTags,
        view,
        sort,
        selectedModFile: modFile,
      });
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.pushState(null, "", nextUrl);
      }
    },
    [query, selectedCategory, selectedSide, selectedTags, view, sort],
  );

  const openMod = useCallback(
    (
      mod: EnrichedMod,
      originRect?: DOMRect | null,
      triggerEl?: HTMLElement | null,
      inDrawer = false,
    ) => {
      hideTooltip();
      if (!inDrawer) {
        const trigger =
          triggerEl ??
          (document.activeElement instanceof HTMLElement ? document.activeElement : null);
        setDrawerReturnFocusEl(trigger);
        setDrawerTrail([mod]);
      } else {
        setDrawerTrail((prev) => [...prev, mod]);
      }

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
      pushModUrl(mod.file);
    },
    [hideTooltip, pushModUrl],
  );

  const closeDrawer = useCallback(() => {
    setSelectedModFile("");
    setDrawerOriginRect(null);
    setDrawerTrail([]);
    const nextUrl = buildNextUrl({
      query,
      selectedCategory,
      selectedSide,
      selectedTags,
      view,
      sort,
      selectedModFile: "",
    });
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [query, selectedCategory, selectedSide, selectedTags, view, sort]);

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
      if (next !== density) {
        const toolbarBottom = toolbarRef.current?.getBoundingClientRect().bottom ?? 0;
        const cards = Array.from(
          document.querySelectorAll<HTMLElement>("[data-mod-file]"),
        );
        const anchorCard = cards.find((el) => {
          const r = el.getBoundingClientRect();
          return r.bottom > toolbarBottom + 4;
        });
        if (anchorCard?.dataset.modFile) {
          scrollAnchorRef.current = {
            file: anchorCard.dataset.modFile,
            topOffset: anchorCard.getBoundingClientRect().top,
          };
        }
      }
      try {
        localStorage.setItem("ll-density", next);
        window.dispatchEvent(new Event("ll-density-change"));
      } catch {
        // Ignore storage errors.
      }
    },
    [density, hideTooltip],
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

  const hasSearchQuery = query.trim().length > 0;
  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedSide ? 1 : 0) +
    selectedTags.length +
    (hasSearchQuery ? 1 : 0);
  const showFeaturedRail = activeFilterCount === 0 && view === "cards";
  const gridMods = useMemo(
    () =>
      showFeaturedRail
        ? filtered.filter((m) => !FEATURED_PILLAR_FILES.has(m.file))
        : filtered,
    [filtered, showFeaturedRail],
  );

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
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
        <LeylineGraphHero
          mods={mods}
          modCount={mods.length}
          edgeCount={totalEdgesCount}
          categoryCount={categories.length}
          onSelectMod={(mod) => openMod(mod, null)}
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
          downstream={downstreamMap}
          totalModCount={mods.length}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Sticky single-row toolbar at >= 1024px */}
        <div
          ref={toolbarRef}
          className="sticky top-0 z-20 -mx-4 mt-4 border-b border-rule bg-background/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        >
          <div className="flex flex-col gap-2 lg:flex-row lg:flex-nowrap lg:items-center lg:gap-2">
            <form
              className="relative min-w-0 flex-1"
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
                placeholder={copy.searchPlaceholder}
                className="mode-control h-9 pl-9 pr-14 text-[13px] xl:h-10 xl:text-[14px]"
                autoComplete="off"
                spellCheck={false}
              />
              <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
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
                  <kbd className="hidden rounded-sm border border-rule bg-surface px-1.5 py-0.5 font-mono text-xs text-muted sm:inline">
                    /
                  </kbd>
                )}
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-1.5 lg:flex-nowrap lg:justify-end">
              {/* Desktop side filter pills */}
              <div
                role="group"
                aria-label="Filter by mod side"
                className="mode-control hidden shrink-0 items-center border border-rule bg-surface p-0.5 md:flex"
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
                  if (value !== "" && numericCount === 0 && !active) {
                    return null;
                  }
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSide(value)}
                      className={cn(
                        "mode-control inline-flex cursor-pointer items-center gap-1 px-2 py-1 text-[13px] font-medium transition-colors",
                        active
                          ? "bg-accent text-accent-contrast"
                          : "text-muted hover:text-foreground",
                      )}
                    >
                      <span>{label}</span>
                      <span
                        className={cn(
                          "hidden font-mono text-xs tabular-nums xl:inline",
                          active ? "opacity-90" : "opacity-85",
                        )}
                      >
                        {numericCount}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap">
                <label className="sr-only" htmlFor="sort-select">
                  Sort mods
                </label>
                <select
                  id="sort-select"
                  value={hasSearchQuery ? "__best_match" : sort}
                  onChange={(event) => {
                    const nextVal = event.target.value;
                    if (nextVal !== "__best_match") {
                      setSort(nextVal as SortMode);
                    }
                  }}
                  className="mode-control h-8 shrink-0 border border-rule bg-surface px-2 text-[13px] font-medium text-foreground outline-none focus:border-accent"
                >
                  {hasSearchQuery ? (
                    <option value="__best_match">Sort: Best match</option>
                  ) : null}
                  <option value="featured">Sort: Featured</option>
                  <option value="name">Sort: Name A–Z</option>
                  <option value="category">Sort: Category</option>
                  <option value="side">Sort: Side</option>
                </select>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={openCommandPalette}
                  title={`Open command palette (${isApple ? "⌘K" : "Ctrl K"})`}
                  className="hidden h-8 shrink-0 gap-1 px-2 font-mono text-xs [@media(hover:hover)]:inline-flex"
                >
                  {isApple ? (
                    <>
                      <CommandIcon className="h-3.5 w-3.5 text-accent-text" />
                      <span>K</span>
                    </>
                  ) : (
                    <span>Ctrl K</span>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="text-[13px] lg:hidden"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Filters</span>
                  {activeFilterCount > 0 ? (
                    <span className="mode-badge bg-accent px-1.5 py-0.2 font-mono text-xs text-accent-contrast">
                      {activeFilterCount}
                    </span>
                  ) : null}
                </Button>

                <div
                  role="group"
                  aria-label="View mode"
                  className="mode-control flex shrink-0 border border-rule bg-surface p-0.5"
                >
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
                        aria-label={label}
                        aria-pressed={active}
                        onClick={() => handleViewChange(viewKey)}
                        className={cn(
                          "mode-control inline-flex cursor-pointer items-center gap-1.5 px-2 py-1 text-[13px] font-medium transition-colors",
                          active
                            ? "bg-accent text-accent-contrast"
                            : "text-muted hover:text-foreground",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden xl:inline">{label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Card density toggle */}
                <div
                  role="group"
                  aria-label="Card density"
                  className="mode-control flex shrink-0 border border-rule bg-surface p-0.5"
                >
                  {(
                    [
                      ["comfortable", "Comfy", "Comfortable"],
                      ["compact", "Compact", "Compact"],
                    ] as const
                  ).map(([densityKey, shortLabel, fullLabel]) => {
                    const active = density === densityKey;
                    return (
                      <button
                        key={densityKey}
                        type="button"
                        aria-label={`${fullLabel} density`}
                        aria-pressed={active}
                        onClick={() => handleDensityChange(densityKey)}
                        className={cn(
                          "mode-control inline-flex cursor-pointer items-center px-2 py-1 text-[13px] font-medium transition-colors",
                          active
                            ? "bg-accent text-accent-contrast"
                            : "text-muted hover:text-foreground",
                        )}
                      >
                        <span className="xl:hidden">{shortLabel}</span>
                        <span className="hidden xl:inline">{fullLabel}</span>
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
              className="inline-flex items-center gap-1 rounded-sm border border-rule bg-surface px-2.5 py-0.5 font-mono text-xs font-medium tabular-nums text-foreground"
            >
              {showFeaturedRail ? `${gridMods.length} below · ${filtered.length - gridMods.length} featured` : `${filtered.length}/${mods.length}`}
              {!showFeaturedRail ? <span className="text-muted">mods</span> : null}
            </span>

            <button
              type="button"
              aria-pressed={pullOpen}
              onClick={() => setPullOpen((prev) => !prev)}
              className={cn(
                "mode-control ml-auto inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-0.5 font-mono text-xs transition-colors",
                pullOpen
                  ? "border-accent bg-accent-soft text-accent-text"
                  : "border-rule bg-surface text-muted hover:border-accent-border hover:text-accent-text",
              )}
            >
              <Shuffle className="h-3 w-3" aria-hidden="true" />
              <span>{mode === "lead" ? "Pull-a-Mod" : "Draw Random"}</span>
            </button>

            {selectedCategory ? (
              <button
                type="button"
                aria-label={`Clear category filter ${activeCategoryTitle}`}
                onClick={() => setSelectedCategory("")}
                className="inline-flex items-center gap-1 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 text-[13px] font-medium text-accent-text transition-colors hover:bg-accent/20"
              >
                <span>
                  Category:{" "}
                  <EnchantedText text={activeCategoryTitle} triggerOnChange duration={380} />
                </span>
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}

            {selectedSide ? (
              <button
                type="button"
                aria-label={`Clear side filter ${selectedSide}`}
                onClick={() => setSelectedSide("")}
                className="inline-flex items-center gap-1 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 text-[13px] font-medium capitalize text-accent-text transition-colors hover:bg-accent/20"
              >
                <span>Side: {selectedSide}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}

            {selectedTags.map((tag) => (
              <button
                key={`chip-tag-${tag}`}
                type="button"
                aria-label={`Remove tag filter ${tag}`}
                onClick={() => toggleTag(tag)}
                className="inline-flex items-center gap-1 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 text-[13px] font-medium text-accent-text transition-colors hover:bg-accent/20"
              >
                <span>{tag}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            ))}

            {hasSearchQuery ? (
              <button
                type="button"
                aria-label={`Clear search filter ${query.trim()}`}
                onClick={() => setQuery("")}
                className="inline-flex items-center gap-1 rounded-sm border border-rule bg-surface px-2 py-0.5 text-[13px] text-foreground transition-colors hover:border-rule-strong"
              >
                <span>&ldquo;{query.trim()}&rdquo;</span>
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}

            {activeFilterCount > 1 ? (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 rounded-sm px-2 py-0.5 text-[13px] font-medium text-muted transition-colors hover:bg-surface-alt hover:text-foreground"
              >
                Clear all
              </button>
            ) : null}
          </div>
        </div>

        {/* Main layout */}
        <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[232px_minmax(0,1fr)] xl:grid-cols-[256px_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <FilterSidebar {...filterProps} />
          </div>

          <section aria-label="Filtered mods" className="min-w-0 space-y-4">
            <h2 className="sr-only">Mod Catalog</h2>
            {showFeaturedRail ? (
              <FeaturedShowcaseRow
                mode={mode}
                mods={mods}
                cardMetaMap={cardMetaMap}
                selectedFile={selectedModFile}
                onOpen={openMod}
                onTagClick={toggleTag}
                onHoverStart={handleCardHoverStart}
                onHoverEnd={hideTooltip}
              />
            ) : null}
            {pullOpen ? (
              <PullAModWidget
                mods={mods}
                cardMetaMap={cardMetaMap}
                compact
                onSelectMod={(mod) => openMod(mod)}
              />
            ) : null}
            {filtered.length === 0 ? (
              <div className="mode-card relative border border-dashed border-rule-strong bg-surface p-10 text-center">
                <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                  {mode === "lead" ? "STATUS // 0 MATCHES" : "No Stars Aligned"}
                </p>
                <p className="mode-display mt-2 text-2xl text-foreground">{copy.emptyTitle}</p>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
                  {copy.emptyBody}
                </p>
                <Button variant="outline" size="sm" className="mt-5" onClick={resetFilters}>
                  {copy.emptyReset}
                </Button>
              </div>
            ) : view === "cards" ? (
              <VirtualizedModGrid
                view="cards"
                density={density}
                mods={gridMods}
                grouped={[]}
                cardMetaMap={cardMetaMap}
                selectedFile={selectedModFile}
                tiltEnabled={isFinePointer && interactiveMotion}
                validCategorySlugs={validCategorySlugs}
                scrollAnchorRef={scrollAnchorRef}
                onOpen={openMod}
                onTagClick={toggleTag}
                onSelectCategory={setSelectedCategory}
                onHoverStart={handleCardHoverStart}
                onHoverEnd={hideTooltip}
              />
            ) : view === "list" ? (
              <ModList
                mods={filtered}
                cardMetaMap={cardMetaMap}
                selectedFile={selectedModFile}
                onOpen={openMod}
                onTagClick={toggleTag}
                onHoverStart={handleCardHoverStart}
                onHoverEnd={hideTooltip}
              />
            ) : (
              <VirtualizedModGrid
                view="grouped"
                density={density}
                mods={filtered}
                grouped={grouped}
                cardMetaMap={cardMetaMap}
                selectedFile={selectedModFile}
                tiltEnabled={isFinePointer && interactiveMotion}
                validCategorySlugs={validCategorySlugs}
                scrollAnchorRef={scrollAnchorRef}
                onOpen={openMod}
                onTagClick={toggleTag}
                onSelectCategory={setSelectedCategory}
                onHoverStart={handleCardHoverStart}
                onHoverEnd={hideTooltip}
              />
            )}
          </section>
        </div>

        <MinecraftTooltip anchor={tooltipAnchor} getCounts={getTooltipCounts} />

        {selectedMod ? (
          <ModDetailDrawer
            mod={selectedMod}
            meta={cardMetaMap.get(selectedMod.file) ?? null}
            open
            originRect={drawerOriginRect}
            returnFocusEl={drawerReturnFocusEl}
            breadcrumb={drawerTrail}
            onBreadcrumbClick={(crumb, idx) => {
              setDrawerTrail((prev) => prev.slice(0, idx + 1));
              setSelectedModFile(crumb.file);
              pushModUrl(crumb.file);
            }}
            onOpenChange={(open) => {
              if (!open) {
                closeDrawer();
              }
            }}
            tagVocabulary={tagVocabulary}
            connections={selectedModConnections}
            onSelectMod={(rel) => openMod(rel, null, null, true)}
            onTagClick={(tag) => {
              toggleTag(tag);
              closeDrawer();
            }}
            onCategoryClick={(slug) => {
              setSelectedCategory(slug);
              closeDrawer();
            }}
            onPrev={
              selectedIndex > 0
                ? () => {
                    const prevMod = filtered[selectedIndex - 1]!;
                    setDrawerTrail([prevMod]);
                    setSelectedModFile(prevMod.file);
                    pushModUrl(prevMod.file);
                  }
                : undefined
            }
            onNext={
              selectedIndex >= 0 && selectedIndex < filtered.length - 1
                ? () => {
                    const nextMod = filtered[selectedIndex + 1]!;
                    setDrawerTrail([nextMod]);
                    setSelectedModFile(nextMod.file);
                    pushModUrl(nextMod.file);
                  }
                : undefined
            }
            positionLabel={
              selectedIndex >= 0 ? `${selectedIndex + 1} / ${filtered.length}` : undefined
            }
          />
        ) : null}

        {mobileFiltersOpen ? (
          <MobileFilterSheet
            open
            onOpenChange={setMobileFiltersOpen}
            resultCount={filtered.length}
            onReset={resetFilters}
            {...filterProps}
          />
        ) : null}

        {paletteMounted ? (
          <CommandPalette
            open={paletteOpen}
            onOpenChange={setPaletteOpen}
            searchIndex={searchIndex}
            categories={categories}
            categoryCounts={queryResult.categoryCounts}
            tagCounts={tagCounts}
            tagVocabulary={tagVocabulary}
            onSelectMod={(mod) => openMod(mod, null)}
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
            onSelectMod={(mod, triggerEl) => openMod(mod, null, triggerEl)}
          />
        ) : null}

        <EasterEggOverlay />
      </div>
  );
}
