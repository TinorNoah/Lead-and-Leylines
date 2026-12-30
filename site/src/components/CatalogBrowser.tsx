"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import { FilterSidebar } from "@/components/FilterSidebar";
import { MinecraftTooltip, useMinecraftTooltip } from "@/components/MinecraftTooltip";
import type { ModConnections } from "@/components/ModDetailDrawer";
import { CategorySky } from "@/components/mods/CategorySky";
import { Islet } from "@/components/mods/Islet";
import { VirtualizedModGrid, type GroupedSection } from "@/components/VirtualizedModGrid";
import { triggerEasterEgg } from "@/lib/easterEggs";
import { parseDependencyEdges } from "@/lib/dependencies";
import { buildModCardMetaMap, treeOf } from "@/lib/modMeta";
import { useMediaQuery, useModePreference } from "@/lib/preferences";
import { buildSearchIndex, queryMods, type SortMode } from "@/lib/search";
import { categoryLinks } from "@/lib/skyLayout";
import type { CategorySummary, EnrichedMod } from "@/lib/types";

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

const LinksView = dynamic(
  () => import("@/components/mods/LinksView").then((m) => m.LinksView),
  { ssr: false, loading: () => <div className="lv" /> },
);

const EasterEggOverlay = dynamic(
  () => import("@/components/EasterEggOverlay").then((m) => m.EasterEggOverlay),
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
  from?: string | null;
};

type Props = {
  mods: EnrichedMod[];
  missingGuides: string[];
  categories: CategorySummary[];
  tagVocabulary: Record<string, string>;
  releaseTag?: string;
  source?: string;
  initialQueryParams?: InitialQueryParams;
};

type ViewMode = "cards" | "list" | "grouped" | "map";

const URL_SYNC_DEBOUNCE_MS = 150;

function parseList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseViewOrNull(value: string | null): ViewMode | null {
  if (value === "list" || value === "grouped" || value === "cards" || value === "map") {
    return value;
  }
  return null;
}

function countTags(mods: EnrichedMod[]): Array<[string, number]> {
  const counts = new Map<string, number>();
  for (const mod of mods) {
    for (const tag of mod.manual_tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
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
  /** The mod whose tree the Links view shows. */
  from: string;
}): string {
  const params = new URLSearchParams();
  const trimmed = fields.query.trim();
  if (trimmed) params.set("q", trimmed);
  if (fields.selectedCategory) params.set("category", fields.selectedCategory);
  if (fields.selectedSide) params.set("side", fields.selectedSide);
  if (fields.selectedTags.length > 0) params.set("tags", fields.selectedTags.join(","));
  if (fields.view !== "cards") params.set("view", fields.view);
  if (fields.sort !== "featured") params.set("sort", fields.sort);
  if (fields.from && fields.view === "map") params.set("from", fields.from);
  if (fields.selectedModFile) params.set("mod", fields.selectedModFile);

  const qs = params.toString();
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
}

export function CatalogBrowser({
  mods,
  missingGuides,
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

  const [sort, setSort] = useState<SortMode>(() => parseSort(initialQueryParams?.sort ?? null));
  const [selectedModFile, setSelectedModFile] = useState(
    () => initialQueryParams?.mod ?? "",
  );
  const [drawerTrail, setDrawerTrail] = useState<EnrichedMod[]>(() => {
    const initialFile = initialQueryParams?.mod ?? "";
    const match = initialFile ? mods.find((m) => m.file === initialFile) : undefined;
    return match ? [match] : [];
  });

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
  const toolsRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLElement>(null);
  const filtersButtonRef = useRef<HTMLButtonElement>(null);
  /** The address this page last wrote or read, so a change made by a link or Back stands out. */
  const lastUrl = useRef("");
  /** Search has scrolled off the top, so offer a way back to it. */
  const [searchGone, setSearchGone] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setSearchGone(!entry!.isIntersecting && entry!.boundingClientRect.top < 0),
    );
    observer.observe(toolsRef.current!);
    return () => observer.disconnect();
  }, []);
  const filterKey = JSON.stringify([query, selectedCategory, selectedSide, selectedTags, sort]);
  const settledKey = useRef(filterKey);
  // A tree is picked for one search; the next search starts from its own best match.
  const [tree, setTree] = useState({ from: initialQueryParams?.from ?? "", focus: "", key: filterKey });
  const [mode] = useModePreference();

  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const { tooltipAnchor, scheduleTooltip, hideTooltip } = useMinecraftTooltip(isFinePointer);
  const prefetchSheet = useCallback(() => void import("@/components/ModDetailDrawer"), []);

  const modByFile = useMemo(() => new Map(mods.map((m) => [m.file, m])), [mods]);
  const cardMetaMap = useMemo(() => buildModCardMetaMap(mods), [mods]);
  const from = tree.key === filterKey && cardMetaMap.get(tree.from)?.dependents.length ? tree.from : "";
  const downstreamCountMap = useMemo(() => {
    const counts = new Map<string, number>();
    for (const [id, m] of cardMetaMap.entries()) {
      counts.set(id, m.dependents.length);
    }
    return counts;
  }, [cardMetaMap]);
  const categoryTotals = useMemo(() => {
    const totals = new Map<string, number>();
    for (const mod of mods) totals.set(mod.category, (totals.get(mod.category) ?? 0) + 1);
    return totals;
  }, [mods]);
  const islands = useMemo(
    () => categories.map(({ slug }) => ({ slug, count: categoryTotals.get(slug) ?? 0 })),
    [categories, categoryTotals],
  );
  const skyLinks = useMemo(
    () => categoryLinks(parseDependencyEdges(mods), (file) => modByFile.get(file)?.category),
    [mods, modByFile],
  );
  const linkData = useMemo(() => ({ mods: modByFile, links: cardMetaMap }), [modByFile, cardMetaMap]);
  const searchIndex = useMemo(
    () => buildSearchIndex(mods, downstreamCountMap),
    [mods, downstreamCountMap],
  );

  // New filters while far down the page: go back up to the first result.
  useEffect(() => {
    if (filterKey === settledKey.current) return;
    settledKey.current = filterKey;
    const results = resultsRef.current;
    if (results && results.getBoundingClientRect().top < parseFloat(getComputedStyle(results).scrollMarginTop) - 1) {
      results.scrollIntoView({ behavior: "instant" });
    }
  }, [filterKey]);

  const readUrl = useCallback(() => {
    lastUrl.current = `${window.location.pathname}${window.location.search}`;
    const params = new URLSearchParams(window.location.search);
    const next = {
      q: params.get("q") ?? "",
      category: params.get("category") ?? "",
      side: params.get("side") ?? "",
      tags: parseList(params.get("tags")),
      sort: parseSort(params.get("sort")),
      mod: params.get("mod") ?? "",
    };
    settledKey.current = JSON.stringify([next.q, next.category, next.side, next.tags, next.sort]);
    const from = params.get("from") ?? "";
    setTree((prev) => ({ from, focus: prev.from === from && prev.key === settledKey.current ? prev.focus : "", key: settledKey.current }));
    setQuery(next.q);
    setSelectedCategory(next.category);
    setSelectedSide(next.side);
    setSelectedTags(next.tags);
    setExplicitView(parseViewOrNull(params.get("view")));
    setSort(next.sort);
    setSelectedModFile(next.mod);
    const match = modByFile.get(next.mod);
    if (!match) {
      setDrawerTrail([]);
      setDrawerOriginRect(null);
    } else {
      setDrawerTrail((prev) => {
        const at = prev.findIndex((m) => m.file === next.mod);
        return at >= 0 ? prev.slice(0, at + 1) : [match];
      });
    }
  }, [modByFile]);

  // The address can change without us: Back and Forward, or a link to /mods while already here.
  const searchString = useSearchParams().toString();
  useEffect(() => {
    if (`${window.location.pathname}${window.location.search}` !== lastUrl.current) readUrl();
  }, [searchString, readUrl]);
  useEffect(() => {
    window.addEventListener("popstate", readUrl);
    return () => window.removeEventListener("popstate", readUrl);
  }, [readUrl]);

  const writeUrl = useCallback(
    (modFile: string, how: "pushState" | "replaceState", nextFrom = from) => {
      const nextUrl = buildNextUrl({
        query,
        selectedCategory,
        selectedSide,
        selectedTags,
        view,
        sort,
        selectedModFile: modFile,
        from: nextFrom,
      });
      if (`${window.location.pathname}${window.location.search}` === nextUrl) return;
      lastUrl.current = nextUrl;
      // Marks the entry a sheet was opened on, so closing it can go back instead of leaving a dead step.
      const sheet = how === "pushState" ? Boolean(modFile) : Boolean(window.history.state?.sheet);
      window.history[how]({ sheet }, "", nextUrl);
    },
    [query, selectedCategory, selectedSide, selectedTags, view, sort, from],
  );

  const goToSearch = useCallback(() => {
    toolsRef.current?.scrollIntoView({ behavior: "instant" });
    searchRef.current?.focus({ preventScroll: true });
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
          goToSearch();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToSearch]);

  // Keep the address in step with the filters, a moment after typing stops.
  useEffect(() => {
    const handle = window.setTimeout(() => writeUrl(selectedModFile, "replaceState"), URL_SYNC_DEBOUNCE_MS);
    return () => window.clearTimeout(handle);
  }, [writeUrl, selectedModFile]);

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

  const allTagCounts = useMemo(() => countTags(mods), [mods]);
  const tagCounts = useMemo(() => {
    const live = new Map(countTags(filtered));
    return allTagCounts.map(([tag]): [string, number] => [tag, live.get(tag) ?? 0]);
  }, [allTagCounts, filtered]);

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
        upstream: meta?.dependsOn.length ?? 0,
        downstream: meta?.dependents.length ?? 0,
      };
    },
    [cardMetaMap],
  );

  // A row can vanish from under the pointer without the pointer ever leaving it.
  useEffect(() => hideTooltip(), [filtered, hideTooltip]);

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  }, []);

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
      // One history entry for the whole sheet: Back closes it, however many mods were looked at.
      if (!inDrawer) {
        writeUrl("", "replaceState");
        writeUrl(mod.file, "pushState");
      }
    },
    [hideTooltip, writeUrl],
  );

  const closeDrawer = useCallback(() => {
    setSelectedModFile("");
    setDrawerOriginRect(null);
    setDrawerTrail([]);
  }, []);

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

  const resetFilters = useCallback(() => {
    setQuery("");
    setSelectedCategory("");
    setSelectedSide("");
    setSelectedTags([]);
  }, []);

  /** From an open mod to its place on a tree: its own, or the one of the biggest mod it needs. */
  const showLinks = (mod: EnrichedMod) => {
    const main = treeOf(mod, modByFile, cardMetaMap)!.file;
    closeDrawer();
    resetFilters();
    // Not a choice of view to remember, just a link followed.
    setExplicitView("map");
    setTree({ from: main, focus: main === mod.file ? "" : mod.file, key: JSON.stringify(["", "", "", [], sort]) });
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "instant" });
      resultsRef.current?.focus({ preventScroll: true });
    });
  };

  /** For buttons that take themselves off the page: the keyboard goes on from the results. */
  const thenResults = (clear: () => void) => {
    clear();
    resultsRef.current?.focus({ preventScroll: true });
  };

  /** Fly to a category's island, or back up to all of them with an empty slug. */
  const landOn = useCallback((slug: string) => {
    flushSync(() => {
      setSelectedCategory(slug);
      if (slug) setQuery("");
    });
    window.scrollTo({ top: 0, behavior: "instant" });
    if (slug) resultsRef.current?.focus({ preventScroll: true });
  }, []);

  const mainMods = useMemo(
    () =>
      mods
        .filter((mod) => mod.category === selectedCategory)
        .sort((a, b) => (downstreamCountMap.get(b.file) ?? 0) - (downstreamCountMap.get(a.file) ?? 0))
        .slice(0, 9),
    [mods, selectedCategory, downstreamCountMap],
  );

  const activeCategory = categories.find((c) => c.slug === selectedCategory);
  const hasSearchQuery = query.trim().length > 0;
  const chips = [
    ...(activeCategory ? [{ label: activeCategory.title, clear: () => setSelectedCategory("") }] : []),
    ...(selectedSide
      ? [{ label: selectedSide === "both" ? "Client and server" : `${selectedSide === "client" ? "Client" : "Server"} only`, clear: () => setSelectedSide("") }]
      : []),
    ...selectedTags.map((tag) => ({ label: tag, clear: () => toggleTag(tag) })),
    ...(hasSearchQuery ? [{ label: `“${query.trim()}”`, clear: () => setQuery("") }] : []),
  ];

  const filterProps = {
    selectedSide,
    sideCounts: queryResult.sideCounts,
    selectedTags,
    tagCounts,
    tagVocabulary,
    onSide: setSelectedSide,
    onToggleTag: toggleTag,
  };

  const filtersOn = selectedTags.length + (selectedSide ? 1 : 0);
  const digUpRandom = () => {
    const mod = filtered[Math.floor(Math.random() * filtered.length)];
    if (mod) openMod(mod);
  };

  const step = (delta: 1 | -1) => {
    const next = selectedIndex >= 0 ? filtered[selectedIndex + delta] : undefined;
    if (!next) return undefined;
    return () => {
      setDrawerTrail([next]);
      setDrawerOriginRect(null);
      setSelectedModFile(next.file);
    };
  };

  return (
    <div className="mods">
      <CategorySky
        categories={categories}
        totals={categoryTotals}
        counts={queryResult.categoryCounts}
        total={mods.length}
        links={skyLinks}
        selected={activeCategory?.slug ?? ""}
        mainMods={mainMods}
        covered={Boolean(selectedMod)}
        onPick={landOn}
        onOpenMod={openMod}
        onHoverMod={(mod, el) => (mod ? scheduleTooltip(mod, el) : hideTooltip())}
      />

      <div className="mods-floor">
        <div ref={toolsRef} className="mods-tools">
          <form
            role="search"
            className="mods-search"
            onSubmit={(event) => {
              event.preventDefault();
              searchRef.current?.blur();
            }}
          >
            <i className="printer" data-busy={hasSearchQuery || undefined} aria-hidden />
            <label>
              <Search aria-hidden />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  if (event.target.value.trim().toLowerCase() === "/leyline") triggerEasterEgg("reality-collision");
                }}
                placeholder="Search mods"
                aria-label="Search mods by name, tag or description"
                autoComplete="off"
                spellCheck={false}
              />
              <kbd>/</kbd>
            </label>
            {query ? (
              <button
                type="button"
                className="search-clear"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
              >
                <X aria-hidden />
              </button>
            ) : null}
          </form>

          <div role="group" aria-label="How to show the mods" className="tool-views">
            {(
              [
                ["cards", "Cards"],
                ["list", "List"],
                ["grouped", "By category"],
                ["map", "Links"],
              ] as const
            ).map(([key, label]) => (
              <button key={key} type="button" aria-pressed={view === key} onClick={() => handleViewChange(key)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <aside aria-label="Filters" className="mods-aside">
          <FilterSidebar {...filterProps} />
        </aside>

        <section ref={resultsRef} id="links" tabIndex={-1} aria-label="Mods" className="mods-main">
          <div className="mods-status">
            <span className="drums" aria-hidden>
              {String(filtered.length)
                .padStart(3, "0")
                .split("")
                .map((digit, i) => (
                  <i key={i} style={{ "--d": Number(digit) } as React.CSSProperties} />
                ))}
            </span>
            <p aria-live="polite">
              <span className="count">{filtered.length === mods.length ? `All ${mods.length}` : filtered.length}</span>{" "}
              {filtered.length === mods.length ? "mods" : `of ${mods.length} mods`}
            </p>
            {chips.length ? (
              <div className="mods-chips">
                {chips.map((chip) => (
                  <button key={chip.label} type="button" className="tag" aria-label={`Remove filter ${chip.label}`} onClick={() => thenResults(chip.clear)}>
                    {chip.label} <X aria-hidden />
                  </button>
                ))}
                {chips.length > 1 ? (
                  <button type="button" className="text-link" onClick={() => thenResults(resetFilters)}>
                    Clear all
                  </button>
                ) : null}
              </div>
            ) : null}
            <div className="mods-status-end">
              <button ref={filtersButtonRef} type="button" className="tool-btn lg:hidden" onClick={() => setMobileFiltersOpen(true)}>
                <SlidersHorizontal aria-hidden />
                Filters{filtersOn ? ` (${filtersOn})` : ""}
              </button>
              {view === "cards" || view === "list" ? (
                <span className="mods-sort">
                  <select
                    aria-label="Sort mods"
                    value={hasSearchQuery ? "" : sort}
                    onChange={(event) => setSort(event.target.value as SortMode)}
                    disabled={hasSearchQuery}
                    className="field"
                  >
                    {hasSearchQuery ? <option value="">Best match first</option> : null}
                    <option value="featured">Main mods first</option>
                    <option value="name">Name, A to Z</option>
                    <option value="category">Category</option>
                    <option value="side">Where it runs</option>
                  </select>
                </span>
              ) : null}
              <button type="button" className="mods-random" aria-label="Dig up a random mod" onClick={digUpRandom} disabled={filtered.length === 0}>
                <i aria-hidden />
                <span>Dig up a random mod</span>
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mods-none">
              <Islet slug="void" />
              <div>
                <h2 className="mode-display">Nothing down here</h2>
                <p>No mod matches all of that. Try fewer words, or clear the filters.</p>
                <button type="button" className="isl-btn" onClick={() => thenResults(resetFilters)}>
                  Show every mod
                </button>
                {hasSearchQuery && (
                  <Link className="text-link ml-5" href={`/reference?q=${encodeURIComponent(query.trim())}`}>
                    Search the reference
                  </Link>
                )}
              </div>
            </div>
          ) : view === "map" ? (
            <LinksView
              {...linkData}
              mode={mode}
              found={filtered}
              from={from}
              focus={from && tree.focus}
              onFrom={(file, step) => {
                if (step) writeUrl("", "replaceState");
                writeUrl("", step ? "pushState" : "replaceState", file);
                setTree({ from: file, focus: "", key: filterKey });
              }}
              onOpen={openMod}
              onShowCards={() => thenResults(() => handleViewChange("cards"))}
            />
          ) : view === "list" ? (
            <ModList
              mods={filtered}
              cardMetaMap={cardMetaMap}
              selectedFile={selectedModFile}
              onOpen={openMod}
              onHoverStart={(mod, el) => {
                prefetchSheet();
                scheduleTooltip(mod, el);
              }}
              onHoverEnd={hideTooltip}
            />
          ) : (
            <VirtualizedModGrid
              key={view}
              mods={filtered}
              grouped={view === "grouped" ? grouped : undefined}
              hideCategory={Boolean(activeCategory)}
              cardMetaMap={cardMetaMap}
              selectedFile={selectedModFile}
              onOpen={openMod}
              onSelectCategory={landOn}
              onHoverStart={prefetchSheet}
            />
          )}
        </section>
      </div>

      {searchGone && !selectedMod ? (
        <button
          type="button"
          className="mods-back"
          onClick={goToSearch}
        >
          Back to search{chips.length ? ` (${chips.length} on)` : ""}
        </button>
      ) : null}

      <MinecraftTooltip anchor={tooltipAnchor} getCounts={getTooltipCounts} />

      {selectedMod ? (
        <ModDetailDrawer
          mod={selectedMod}
          hasGuide={!missingGuides.includes(selectedMod.file)}
          meta={cardMetaMap.get(selectedMod.file) ?? null}
          originRect={drawerOriginRect}
          returnFocusEl={drawerReturnFocusEl}
          breadcrumb={drawerTrail}
          onBreadcrumbClick={(crumb, idx) => {
            setDrawerTrail((prev) => prev.slice(0, idx + 1));
            setSelectedModFile(crumb.file);
          }}
          onClose={() => {
            closeDrawer();
            if (window.history.state?.sheet) window.history.back();
            else writeUrl("", "replaceState");
          }}
          tagVocabulary={tagVocabulary}
          connections={selectedModConnections}
          data={linkData}
          islands={islands}
          onSelectMod={(rel) => openMod(rel, null, null, true)}
          onShowLinks={() => showLinks(selectedMod)}
          onTagClick={(tag) => {
            if (!selectedTags.includes(tag)) toggleTag(tag);
            closeDrawer();
          }}
          onCategoryClick={(slug) => {
            closeDrawer();
            landOn(slug);
          }}
          onPrev={step(-1)}
          onNext={step(1)}
          positionLabel={selectedIndex >= 0 ? `${selectedIndex + 1} of ${filtered.length}` : undefined}
        />
      ) : null}

      {mobileFiltersOpen ? (
        <MobileFilterSheet
          open
          onOpenChange={setMobileFiltersOpen}
          resultCount={filtered.length}
          onReset={resetFilters}
          returnFocusRef={filtersButtonRef}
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
          tagCounts={allTagCounts}
          tagVocabulary={tagVocabulary}
          onSelectMod={(mod, opener) => openMod(mod, null, opener)}
          onSelectCategory={landOn}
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
