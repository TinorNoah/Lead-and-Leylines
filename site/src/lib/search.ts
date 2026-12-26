import type { EnrichedMod } from "./types";

export type SortMode = "featured" | "name" | "category" | "side";

export type IndexedMod = {
  mod: EnrichedMod;
  nameLower: string;
  nameTokens: string[];
  categoryLower: string;
  groupLower: string;
  blurbLower: string;
  summaryLower: string;
  filenameLower: string;
  tagsSet: Set<string>;
  tagsJoined: string;
  featuredScore: number;
};

export type SearchIndex = {
  entries: IndexedMod[];
  mods: EnrichedMod[];
};

export type QueryOptions = {
  query: string;
  category: string;
  side: string;
  tags: string[];
  sort: SortMode;
};

export type QueryResult = {
  mods: EnrichedMod[];
  categoryCounts: Map<string, number>;
  sideCounts: Record<string, number>;
};

export function buildSearchIndex(
  mods: EnrichedMod[],
  downstreamCounts?: Map<string, number>,
): SearchIndex {
  const entries: IndexedMod[] = mods.map((mod) => {
    const nameLower = mod.name.toLowerCase();
    const depCount = downstreamCounts?.get(mod.file) ?? 0;
    const isCore = mod.manual_tags.includes("core") || mod.tags.includes("core");
    const featuredScore =
      // Libraries are needed by many mods but nobody comes looking for them.
      (mod.category === "libraries" || mod.manual_tags.includes("library") ? 0 : depCount * 10) +
      (isCore ? 25 : 0) +
      (mod.iconUrl ? 2 : 0);

    return {
      mod,
      nameLower,
      nameTokens: nameLower.split(/[\s\-_[\]()]+/).filter(Boolean),
      categoryLower: mod.category_title.toLowerCase(),
      groupLower: mod.group.toLowerCase(),
      blurbLower: mod.blurb.toLowerCase(),
      summaryLower: (mod.summary ?? "").toLowerCase(),
      filenameLower: mod.filename.toLowerCase(),
      tagsSet: new Set(mod.tags),
      tagsJoined: mod.tags.join(" ").toLowerCase(),
      featuredScore,
    };
  });
  return { entries, mods };
}

function isSubsequence(needle: string, haystack: string): boolean {
  let ni = 0;
  for (let hi = 0; hi < haystack.length && ni < needle.length; hi += 1) {
    if (haystack[hi] === needle[ni]) ni += 1;
  }
  return ni === needle.length;
}

function scoreEntry(entry: IndexedMod, tokens: string[], fullQuery: string): number {
  if (tokens.length === 0) return 0;

  let total = 0;
  for (const token of tokens) {
    let best = 0;
    if (entry.nameLower === token) best = 120;
    else if (entry.nameLower.startsWith(token)) best = 95;
    else if (entry.nameTokens.some((part) => part.startsWith(token))) best = 82;
    else if (entry.nameLower.includes(token)) best = 65;
    else if (entry.tagsSet.has(token)) best = 58;
    else if (entry.tagsJoined.includes(token)) best = 46;
    else if (entry.categoryLower.includes(token) || entry.groupLower.includes(token)) best = 38;
    else if (entry.blurbLower.includes(token)) best = 28;
    else if (entry.summaryLower.includes(token)) best = 20;
    else if (entry.filenameLower.includes(token)) best = 14;

    if (best === 0) return 0;
    total += best;
  }

  if (tokens.length > 1 && entry.nameLower.includes(fullQuery)) {
    total += 40;
  }
  return total;
}

export function queryMods(index: SearchIndex, options: QueryOptions): QueryResult {
  const trimmed = options.query.trim().toLowerCase();
  const tokens = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];

  type ScoredEntry = { entry: IndexedMod; score: number };
  let candidates: ScoredEntry[];

  if (tokens.length === 0) {
    candidates = index.entries.map((entry) => ({ entry, score: 0 }));
  } else {
    candidates = [];
    for (const entry of index.entries) {
      const score = scoreEntry(entry, tokens, trimmed);
      if (score > 0) {
        candidates.push({ entry, score });
      }
    }
    // Subsequence shorthand fallback (e.g. "ae2", "tacz") when strict token match returns nothing.
    if (candidates.length === 0 && tokens.length === 1 && tokens[0]!.length >= 2) {
      const needle = tokens[0]!;
      for (const entry of index.entries) {
        if (isSubsequence(needle, entry.nameLower)) {
          candidates.push({ entry, score: 10 });
        }
      }
    }
  }

  const requiredTags = options.tags;
  const tagMatched =
    requiredTags.length === 0
      ? candidates
      : candidates.filter(({ entry }) => requiredTags.every((tag) => entry.tagsSet.has(tag)));

  const categoryCounts = new Map<string, number>();
  const sideCounts: Record<string, number> = { all: 0, both: 0, client: 0, server: 0 };

  for (const { entry } of tagMatched) {
    const mod = entry.mod;
    if (!options.side || mod.side === options.side) {
      categoryCounts.set(mod.category, (categoryCounts.get(mod.category) ?? 0) + 1);
    }
    if (!options.category || mod.category === options.category) {
      sideCounts.all += 1;
      if (mod.side === "both" || mod.side === "client" || mod.side === "server") {
        sideCounts[mod.side] = (sideCounts[mod.side] ?? 0) + 1;
      }
    }
  }

  const finalScored = tagMatched.filter(({ entry }) => {
    if (options.category && entry.mod.category !== options.category) return false;
    if (options.side && entry.mod.side !== options.side) return false;
    return true;
  });

  finalScored.sort((a, b) => {
    if (tokens.length > 0) {
      if (b.score !== a.score) return b.score - a.score;
      if (b.entry.featuredScore !== a.entry.featuredScore) {
        return b.entry.featuredScore - a.entry.featuredScore;
      }
      return a.entry.mod.name.localeCompare(b.entry.mod.name);
    }
    if (options.sort === "featured") {
      if (b.entry.featuredScore !== a.entry.featuredScore) {
        return b.entry.featuredScore - a.entry.featuredScore;
      }
      return a.entry.mod.name.localeCompare(b.entry.mod.name);
    }
    if (options.sort === "category") {
      const cat = a.entry.mod.category_title.localeCompare(b.entry.mod.category_title);
      if (cat !== 0) return cat;
      return a.entry.mod.name.localeCompare(b.entry.mod.name);
    }
    if (options.sort === "side") {
      const side = a.entry.mod.side.localeCompare(b.entry.mod.side);
      if (side !== 0) return side;
      return a.entry.mod.name.localeCompare(b.entry.mod.name);
    }
    return a.entry.mod.name.localeCompare(b.entry.mod.name);
  });

  return {
    mods: finalScored.map(({ entry }) => entry.mod),
    categoryCounts,
    sideCounts,
  };
}
