"use client";

import { LayoutGrid, List, Rows3, Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";

import { FilterSidebar } from "@/components/FilterSidebar";
import { MobileFilterSheet } from "@/components/MobileFilterSheet";
import { ModCard } from "@/components/ModCard";
import { ModDetailDrawer } from "@/components/ModDetailDrawer";
import { ModList } from "@/components/ModList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildSearchIndex, queryMods, type SortMode } from "@/lib/search";
import type { CategorySummary, EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mods: EnrichedMod[];
  categories: CategorySummary[];
  tagVocabulary: Record<string, string>;
  releaseTag: string;
  source: string;
};

type ViewMode = "cards" | "list" | "grouped";

const URL_SYNC_DEBOUNCE_MS = 150;
const PAGE_STEP: Record<ViewMode, number> = {
  cards: 48,
  list: 60,
  grouped: 5,
};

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

function parseSort(value: string | null): SortMode {
  if (value === "name" || value === "category" || value === "side" || value === "relevance") {
    return value;
  }
  return "relevance";
}

function renderCategoryIntro(
  intro: string,
  validSlugs: Set<string>,
  onSelectCategory: (slug: string) => void,
) {
  const parts = intro.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!match) return <span key={index}>{part}</span>;
    const label = match[1]!;
    const targetSlug = match[2]!.replace(/\.md$/i, "");
    if (!validSlugs.has(targetSlug)) {
      return <span key={index}>{label}</span>;
    }
    return (
      <button
        key={index}
        type="button"
        onClick={() => onSelectCategory(targetSlug)}
        className="text-antwerp underline decoration-antwerp/40 underline-offset-2 hover:decoration-antwerp"
      >
        {label}
      </button>
    );
  });
}

export function CatalogBrowser({ mods, categories, tagVocabulary, releaseTag, source }: Props) {
  const initialSearchParams = useSearchParams();

  const [query, setQuery] = useState(() => initialSearchParams.get("q") ?? "");
  const [selectedCategory, setSelectedCategory] = useState(
    () => initialSearchParams.get("category") ?? "",
  );
  const [selectedSide, setSelectedSide] = useState(() => initialSearchParams.get("side") ?? "");
  const [selectedTags, setSelectedTags] = useState(() =>
    parseList(initialSearchParams.get("tags")),
  );
  const [explicitView, setExplicitView] = useState<ViewMode | null>(() =>
    parseViewOrNull(initialSearchParams.get("view")),
  );
  const savedView = useSyncExternalStore(
    subscribeViewPref,
    getViewPrefSnapshot,
    getServerViewPrefSnapshot,
  );
  const view: ViewMode = explicitView ?? savedView ?? "cards";

  const [sort, setSort] = useState<SortMode>(() => parseSort(initialSearchParams.get("sort")));
  const [selectedModFile, setSelectedModFile] = useState(
    () => initialSearchParams.get("mod") ?? "",
  );

  const [tagQuery, setTagQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [pagination, setPagination] = useState<{ key: string; extra: number }>({
    key: "",
    extra: 0,
  });

  const searchRef = useRef<HTMLInputElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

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

  // Keyboard shortcuts: Cmd/Ctrl+K or '/' focuses search.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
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
      for (const tag of mod.tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [mods]);

  const grouped = useMemo(() => {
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

  const totalItemsInView = view === "grouped" ? grouped.length : filtered.length;
  const tagsKey = selectedTags.join(",");
  const filterKey = `${view}|${query}|${selectedCategory}|${selectedSide}|${tagsKey}|${sort}`;
  const activeExtra = pagination.key === filterKey ? pagination.extra : 0;
  const clampedVisible = Math.min(PAGE_STEP[view] + activeExtra, totalItemsInView);

  const loadMore = useCallback(() => {
    setPagination((prev) => ({
      key: filterKey,
      extra: (prev.key === filterKey ? prev.extra : 0) + PAGE_STEP[view],
    }));
  }, [filterKey, view]);

  // Progressive infinite window expansion on scroll.
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || clampedVisible >= totalItemsInView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMore();
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [clampedVisible, totalItemsInView, loadMore]);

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

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  }, []);

  const openMod = useCallback((mod: EnrichedMod) => {
    setSelectedModFile(mod.file);
  }, []);

  const handleViewChange = useCallback((next: ViewMode) => {
    setExplicitView(next);
    try {
      localStorage.setItem("ll-view", next);
      window.dispatchEvent(new Event("ll-view-change"));
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const resetFilters = useCallback(() => {
    setQuery("");
    setTagQuery("");
    setSelectedCategory("");
    setSelectedSide("");
    setSelectedTags([]);
  }, []);

  const visibleMods = useMemo(
    () => (view === "grouped" ? filtered : filtered.slice(0, clampedVisible)),
    [filtered, view, clampedVisible],
  );

  const visibleGroups = useMemo(
    () => (view === "grouped" ? grouped.slice(0, clampedVisible) : []),
    [grouped, view, clampedVisible],
  );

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

  const filterProps = {
    categories,
    categoryCounts: queryResult.categoryCounts,
    totalModCount: mods.length,
    selectedCategory,
    selectedSide,
    selectedTags,
    tagCounts,
    tagVocabulary,
    tagQuery,
    onTagQueryChange: setTagQuery,
    onCategory: setSelectedCategory,
    onSide: setSelectedSide,
    onToggleTag: toggleTag,
    onClearTags: () => setSelectedTags([]),
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
      {/* Sticky toolbar */}
      <div className="sticky top-0 z-20 -mx-4 border-b border-rule bg-background px-4 py-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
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
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search mods, tags, descriptions, jar names…"
              className="h-10 pl-9 pr-24"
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
                <kbd className="hidden rounded-sm border border-rule bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
                  /
                </kbd>
              )}
              <span className="font-mono text-xs text-muted">
                {filtered.length}/{mods.length}
              </span>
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
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSelectedSide(value)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                      active
                        ? "bg-antwerp text-white"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    <span>{label}</span>
                    <span className={cn("font-mono text-[10px]", active ? "opacity-85" : "opacity-65")}>
                      {count ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor="sort-select">
                Sort mods
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortMode)}
                className="h-8 rounded-sm border border-rule bg-surface px-2.5 text-xs font-medium text-foreground outline-none focus:border-antwerp"
              >
                <option value="relevance">{query.trim() ? "Sort: Relevance" : "Sort: A–Z"}</option>
                <option value="name">Sort: Name A–Z</option>
                <option value="category">Sort: Category</option>
                <option value="side">Sort: Side</option>
              </select>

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
                  <span className="rounded-sm bg-antwerp px-1.5 py-0.2 font-mono text-[10px] text-white">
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
                ).map(([mode, Icon, label]) => (
                  <button
                    key={mode}
                    type="button"
                    title={label}
                    onClick={() => handleViewChange(mode)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                      view === mode
                        ? "bg-antwerp text-white"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile quick-scroll category strip */}
        <div className="mt-2.5 flex w-full max-w-full min-w-0 gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] lg:hidden">
          <button
            type="button"
            onClick={() => setSelectedCategory("")}
            className={cn(
              "shrink-0 rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors",
              !selectedCategory
                ? "border-antwerp bg-antwerp text-white"
                : "border-rule bg-surface text-muted",
            )}
          >
            All categories
          </button>
          {categories.map((category) => {
            const count = queryResult.categoryCounts.get(category.slug) ?? 0;
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => setSelectedCategory(active ? "" : category.slug)}
                className={cn(
                  "shrink-0 rounded-sm border px-2.5 py-1 text-xs transition-colors",
                  active
                    ? "border-antwerp bg-antwerp text-white font-medium"
                    : count === 0
                      ? "border-rule bg-surface text-muted/50"
                      : "border-rule bg-surface text-foreground",
                )}
              >
                {category.title}{" "}
                <span className="font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main layout */}
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <FilterSidebar {...filterProps} />
        </div>

        <section className="min-w-0 space-y-4">
          {activeFilterCount > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5 rounded-sm border border-rule bg-surface px-3 py-2 text-xs">
              <span className="font-mono text-muted">Active:</span>
              {selectedCategory ? (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className="inline-flex items-center gap-1 rounded-sm border border-antwerp/40 bg-antwerp-soft px-2 py-0.5 font-medium text-antwerp"
                >
                  <span>Category: {activeCategoryTitle}</span>
                  <X className="h-3 w-3" />
                </button>
              ) : null}
              {selectedSide ? (
                <button
                  type="button"
                  onClick={() => setSelectedSide("")}
                  className="inline-flex items-center gap-1 rounded-sm border border-antwerp/40 bg-antwerp-soft px-2 py-0.5 font-medium text-antwerp capitalize"
                >
                  <span>Side: {selectedSide}</span>
                  <X className="h-3 w-3" />
                </button>
              ) : null}
              {selectedTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className="inline-flex items-center gap-1 rounded-sm border border-antwerp/40 bg-antwerp-soft px-2 py-0.5 font-mono text-antwerp"
                >
                  <span>#{tag}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              {query.trim() ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="inline-flex items-center gap-1 rounded-sm border border-rule bg-background px-2 py-0.5 text-foreground"
                >
                  <span>&ldquo;{query.trim()}&rdquo;</span>
                  <X className="h-3 w-3" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto font-mono text-vermilion hover:underline"
              >
                Clear all
              </button>
            </div>
          ) : null}

          {view === "cards" && visibleMods.length > 0 ? (
            <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {visibleMods.map((mod) => (
                <ModCard
                  key={mod.file}
                  mod={mod}
                  selected={selectedModFile === mod.file}
                  onOpen={openMod}
                  onTagClick={toggleTag}
                />
              ))}
            </div>
          ) : null}

          {view === "list" && visibleMods.length > 0 ? (
            <ModList
              mods={visibleMods}
              selectedFile={selectedModFile}
              onOpen={openMod}
              onTagClick={toggleTag}
            />
          ) : null}

          {view === "grouped" && visibleGroups.length > 0 ? (
            <div className="space-y-10">
              {visibleGroups.map(({ category, groups }) => (
                <section key={category.slug} className="space-y-5">
                  <div className="border-b border-rule pb-2">
                    <h2 className="font-display text-2xl font-medium text-foreground">
                      {category.title}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {renderCategoryIntro(category.intro, validCategorySlugs, setSelectedCategory)}
                    </p>
                  </div>
                  {groups.map((group) => (
                    <div key={`${category.slug}-${group.name}`} className="space-y-2.5">
                      <div className="flex items-baseline justify-between">
                        <h3 className="text-sm font-semibold text-foreground">{group.name}</h3>
                        <span className="font-mono text-xs text-muted">
                          {group.mods.length}
                        </span>
                      </div>
                      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {group.mods.map((mod) => (
                          <ModCard
                            key={mod.file}
                            mod={mod}
                            selected={selectedModFile === mod.file}
                            onOpen={openMod}
                            onTagClick={toggleTag}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          ) : null}

          {filtered.length === 0 ? (
            <div className="rounded-sm border border-dashed border-rule-strong bg-surface p-10 text-center">
              <p className="font-display text-lg text-foreground">No mods match these filters</p>
              <p className="mt-1 text-sm text-muted">
                Try clearing a category, side, or tag filter.
              </p>
              <Button variant="outline" size="sm" className="mt-4" onClick={resetFilters}>
                Reset filters
              </Button>
            </div>
          ) : null}

          {clampedVisible < totalItemsInView ? (
            <div ref={sentinelRef} className="flex items-center justify-center py-4">
              <Button type="button" variant="outline" size="sm" onClick={loadMore}>
                Show more ({clampedVisible} of {totalItemsInView})
              </Button>
            </div>
          ) : null}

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

      <ModDetailDrawer
        mod={selectedMod}
        open={Boolean(selectedMod)}
        onOpenChange={(open) => {
          if (!open) setSelectedModFile("");
        }}
        tagVocabulary={tagVocabulary}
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
    </div>
  );
}
