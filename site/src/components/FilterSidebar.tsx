"use client";

import { TagChip } from "@/components/TagChip";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

type Props = {
  selectedSide: string;
  sideCounts?: Record<string, number>;
  selectedTags: string[];
  tagCounts: Array<[string, number]>;
  tagVocabulary: Record<string, string>;
  tagQuery: string;
  onTagQueryChange: (value: string) => void;
  onSide: (side: string) => void;
  onToggleTag: (tag: string) => void;
  onClearTags: () => void;
  className?: string;
  showSideFilter?: boolean;
};

export function FilterSidebar({
  selectedSide,
  sideCounts,
  selectedTags,
  tagCounts,
  tagVocabulary,
  tagQuery,
  onTagQueryChange,
  onSide,
  onToggleTag,
  onClearTags,
  className,
  showSideFilter = false,
}: Props) {
  const normalizedTagQuery = tagQuery.trim().toLowerCase();
  const filteredTags = normalizedTagQuery
    ? tagCounts.filter(([tag]) => tag.toLowerCase().includes(normalizedTagQuery))
    : tagCounts;

  return (
    <aside
      aria-label="Tag filters"
      className={cn(
        "flex h-fit flex-col gap-5 rounded-sm border border-rule bg-surface p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-width:thin]",
        className,
      )}
    >
      {showSideFilter ? (
        <div>
          <h2 className="mb-2 text-xs font-semibold text-foreground">Side</h2>
          <ToggleGroup
            type="single"
            value={selectedSide || "any"}
            onValueChange={(value) => {
              if (!value || value === "any") {
                onSide("");
                return;
              }
              const count = sideCounts?.[value] ?? 0;
              if (count > 0) onSide(value);
            }}
            className="flex flex-wrap gap-1 rounded-sm border border-rule bg-background p-1"
          >
            {(["any", "both", "client", "server"] as const).map((side) => {
              const count = sideCounts?.[side === "any" ? "all" : side];
              const isSelected = (selectedSide || "any") === side;
              if (side !== "any" && sideCounts !== undefined && count === 0 && !isSelected) {
                return null;
              }
              return (
                <ToggleGroupItem key={side} value={side} className="text-[13px] capitalize">
                  {side === "any" ? "All" : side}
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>
        </div>
      ) : null}

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground">Tags</h2>
          {selectedTags.length > 0 ? (
            <button
              type="button"
              className="text-xs font-medium text-muted hover:text-foreground hover:underline"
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
          className="mb-2.5 h-8 text-[13px]"
        />
        <div className="flex max-h-[min(56vh,30rem)] flex-wrap content-start gap-1.5 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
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
