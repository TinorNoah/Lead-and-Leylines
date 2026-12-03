"use client";

import { motion } from "motion/react";

import { TagChip } from "@/components/TagChip";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { CategorySummary } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  categories: CategorySummary[];
  categoryCounts: Map<string, number>;
  totalModCount: number;
  selectedCategory: string;
  selectedSide: string;
  selectedTags: string[];
  tagCounts: Array<[string, number]>;
  tagVocabulary: Record<string, string>;
  tagQuery: string;
  onTagQueryChange: (value: string) => void;
  onCategory: (slug: string) => void;
  onSide: (side: string) => void;
  onToggleTag: (tag: string) => void;
  onClearTags: () => void;
  className?: string;
  showSideFilter?: boolean;
  layoutIdPrefix?: string;
};

export function FilterSidebar({
  categories,
  categoryCounts,
  totalModCount,
  selectedCategory,
  selectedSide,
  selectedTags,
  tagCounts,
  tagVocabulary,
  tagQuery,
  onTagQueryChange,
  onCategory,
  onSide,
  onToggleTag,
  onClearTags,
  className,
  showSideFilter = false,
  layoutIdPrefix = "sidebar",
}: Props) {
  const normalizedTagQuery = tagQuery.trim().toLowerCase();
  const filteredTags = normalizedTagQuery
    ? tagCounts.filter(([tag]) => tag.toLowerCase().includes(normalizedTagQuery))
    : tagCounts;

  const contextualAllCount = [...categoryCounts.values()].reduce((sum, n) => sum + n, 0);

  return (
    <aside
      className={cn(
        "flex h-fit flex-col gap-5 rounded-sm border border-rule bg-surface p-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-width:thin]",
        className,
      )}
    >
      {showSideFilter ? (
        <div>
          <div className="mb-2 text-xs font-semibold text-foreground">Side</div>
          <ToggleGroup
            type="single"
            value={selectedSide || "any"}
            onValueChange={(value) => {
              if (!value || value === "any") onSide("");
              else onSide(value);
            }}
            className="grid grid-cols-4 gap-1 rounded-sm border border-rule bg-background p-1"
          >
            {(["any", "both", "client", "server"] as const).map((side) => (
              <ToggleGroupItem key={side} value={side} className="capitalize">
                {side === "any" ? "All" : side}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      ) : null}

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">Categories</span>
          <span className="font-mono text-[11px] text-muted">{categories.length}</span>
        </div>
        <div className="flex max-h-[min(42vh,24rem)] flex-col gap-0.5 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
          <button
            type="button"
            onClick={() => onCategory("")}
            className={cn(
              "relative flex items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-[13px] transition-colors",
              !selectedCategory
                ? "font-medium text-accent-contrast"
                : "text-foreground hover:bg-surface-alt",
            )}
          >
            {!selectedCategory ? (
              <motion.span
                layoutId={`${layoutIdPrefix}-active-cat`}
                className="absolute inset-0 rounded-sm bg-accent"
                transition={{ type: "spring", stiffness: 450, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">All categories</span>
            <span
              className={cn(
                "relative z-10 font-mono text-[11px]",
                !selectedCategory ? "opacity-85" : "text-muted",
              )}
            >
              {contextualAllCount || totalModCount}
            </span>
          </button>
          {categories.map((category) => {
            const count = categoryCounts.get(category.slug) ?? 0;
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => onCategory(active ? "" : category.slug)}
                className={cn(
                  "relative flex items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-[13px] transition-colors",
                  active
                    ? "font-medium text-accent-contrast"
                    : count === 0
                      ? "text-muted/55 hover:bg-surface-alt hover:text-muted"
                      : "text-foreground hover:bg-surface-alt",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId={`${layoutIdPrefix}-active-cat`}
                    className="absolute inset-0 rounded-sm bg-accent"
                    transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10 truncate pr-2">{category.title}</span>
                <span
                  className={cn(
                    "relative z-10 font-mono text-[11px]",
                    active ? "opacity-85" : "text-muted",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">Tags</span>
          {selectedTags.length > 0 ? (
            <button
              type="button"
              className="font-mono text-[11px] text-vermilion hover:underline"
              onClick={onClearTags}
            >
              Clear ({selectedTags.length})
            </button>
          ) : null}
        </div>
        <Input
          value={tagQuery}
          onChange={(event) => onTagQueryChange(event.target.value)}
          placeholder="Filter tags…"
          className="mb-2.5 h-8 text-xs"
        />
        <div className="flex max-h-[min(36vh,20rem)] flex-wrap content-start gap-1.5 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
          {filteredTags.map(([tag, count]) => (
            <TagChip
              key={tag}
              tag={tag}
              count={count}
              active={selectedTags.includes(tag)}
              title={tagVocabulary[tag]}
              onClick={() => onToggleTag(tag)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
