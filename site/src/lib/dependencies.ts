import modLinks from "@/data/mod-links.json";
import type { EnrichedMod } from "@/lib/types";

export type DependencyEdge = { source: string; target: string };

/** Links each mod declares as required, limited to the mods given. Data: scripts/site_mod_links.py. */
export function parseDependencyEdges(mods: EnrichedMod[]): DependencyEdge[] {
  const files = new Set(mods.map((m) => m.file));
  return mods.flatMap(({ file }) =>
    ((modLinks as Record<string, string[]>)[file] ?? []).filter((target) => files.has(target)).map((target) => ({ source: file, target })),
  );
}
