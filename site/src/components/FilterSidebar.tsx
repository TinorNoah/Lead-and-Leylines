"use client";

import { useId, useState } from "react";

import { useModePreference } from "@/lib/preferences";

const SIDES = [
  ["", "Every mod", "all"],
  ["both", "Client and server", "both"],
  ["client", "Client only", "client"],
  ["server", "Server only", "server"],
] as const;

export type FilterProps = {
  selectedSide: string;
  sideCounts: Record<string, number>;
  selectedTags: string[];
  /** Every tag in a steady order, with how many mods are left if it is switched on. */
  tagCounts: Array<[string, number]>;
  tagVocabulary: Record<string, string>;
  onSide: (side: string) => void;
  onToggleTag: (tag: string) => void;
};

export function FilterSidebar({
  selectedSide,
  sideCounts,
  selectedTags,
  tagCounts,
  tagVocabulary,
  onSide,
  onToggleTag,
  sheet = false,
}: FilterProps & { sheet?: boolean }) {
  const id = useId();
  const [mode] = useModePreference();
  const [tagQuery, setTagQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const needle = tagQuery.trim().toLowerCase();
  const matching = tagCounts.filter(([tag]) => tag.toLowerCase().includes(needle));
  // The Lead panel beside the machines is tall enough to scroll through them all.
  const short = mode === "leyline" ? 10 : sheet ? 12 : Infinity;
  const all = Boolean(needle) || showAll;
  const visible = all ? matching : matching.filter(([tag], i) => i < short || selectedTags.includes(tag));
  const sides = SIDES.filter(([value, , key]) => value !== "server" || sideCounts[key] || selectedSide === value);

  return (
    <div className="filters" data-all={(showAll && short < Infinity) || undefined}>
      <div
        role="radiogroup"
        aria-labelledby={`${id}-side`}
        className="filter-where"
        style={{ "--at": sides.findIndex(([value]) => value === selectedSide) } as React.CSSProperties}
      >
        <h2 id={`${id}-side`}>Where it runs</h2>
        <i className="lever" aria-hidden />
        {sides.map(([value, label, key]) => (
          <label key={key} className="filter-side">
            <input type="radio" name={`${id}-side`} checked={selectedSide === value} onChange={() => onSide(value)} />
            <i className="socket" aria-hidden />
            <span>{label}</span>
            <span className="filter-count">{sideCounts[key] ?? 0}</span>
          </label>
        ))}
      </div>

      <div role="group" aria-labelledby={`${id}-tags`} className="filter-tagset">
        <h2 id={`${id}-tags`}>Tags</h2>
        <input
          type="search"
          value={tagQuery}
          onChange={(event) => setTagQuery(event.target.value)}
          placeholder="Find a tag"
          aria-label="Find a tag"
          className="field"
        />
        {!needle && matching.length > short ? (
          <button type="button" className="tool-btn" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show fewer" : `Show all ${matching.length}`}
          </button>
        ) : null}
        <div className="filter-tags">
          {visible.map(([tag, count]) => {
            const on = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={on}
                disabled={!on && count === 0}
                title={tagVocabulary[tag]}
                onClick={() => onToggleTag(tag)}
                className="tag"
              >
                <i aria-hidden />
                <span>{tag}</span> <span className="filter-count">{count}</span>
              </button>
            );
          })}
          {visible.length === 0 ? <p>No tag matches.</p> : null}
        </div>
      </div>
    </div>
  );
}
