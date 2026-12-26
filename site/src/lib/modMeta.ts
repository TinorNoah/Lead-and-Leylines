import { parseDependencyEdges } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";

export type ModCardMeta = {
  version: string;
  isFeaturedPillar: boolean;
  dependsOn: readonly string[];
  dependents: readonly string[];
};

export const FEATURED_PILLAR_FILES = new Set<string>([
  "create.pw.toml",
  "applied-energistics-2.pw.toml",
  "mekanism.pw.toml",
  "timeless-and-classics-zero.pw.toml",
  "ars-nouveau.pw.toml",
  "irons-spells-n-spellbooks.pw.toml",
  "apotheosis.pw.toml",
  "epic-fight-mod.pw.toml",
]);

export function parseModVersion(filename: string): string {
  const base = filename.replace(/\.(jar|zip)$/i, "");
  const withoutMc = base
    .replace(/(?:^|[+_.-])(?:neo)?forge(?=$|[+_.-])/gi, "")
    .replace(/(?:^|[+_.-])(?:mc)?1\.21(?:\.1)?(?=$|[+_.-])/gi, "");

  const semverMatch = withoutMc.match(/v?(\d+\.\d+(?:\.\d+){0,3}(?:[-+_a-zA-Z0-9]*)?)/);
  if (semverMatch?.[1]) {
    return semverMatch[1].replace(/^-+|-+$/g, "").slice(0, 18);
  }
  const tagMatch = withoutMc.match(/(?:^|[-_])(R\d{6,10}|v\d+|b?\d{2,5})$/i);
  if (tagMatch?.[1]) {
    return tagMatch[1].slice(0, 18);
  }
  const fallback = base.match(/v?(\d+\.\d+(?:\.\d+){0,2})/);
  return fallback?.[1] && fallback[1] !== "1.21.1" ? fallback[1].slice(0, 18) : "unversioned";
}

/** Version, links and "is a main mod" for every mod, by packwiz file name. */
export function buildModCardMetaMap(mods: EnrichedMod[]): Map<string, ModCardMeta> {
  const dependsOn = new Map<string, string[]>();
  const dependents = new Map<string, string[]>();
  for (const { source, target } of parseDependencyEdges(mods)) {
    dependsOn.set(source, [...(dependsOn.get(source) ?? []), target]);
    dependents.set(target, [...(dependents.get(target) ?? []), source]);
  }
  return new Map(
    mods.map((mod) => [
      mod.file,
      {
        version: parseModVersion(mod.filename),
        isFeaturedPillar: FEATURED_PILLAR_FILES.has(mod.file),
        dependsOn: dependsOn.get(mod.file) ?? [],
        dependents: dependents.get(mod.file) ?? [],
      },
    ]),
  );
}

/** The main mod whose tree a mod is shown on: its own, or else that of the mod it is named after, or the biggest it needs. */
export function treeOf(mod: EnrichedMod, mods: ReadonlyMap<string, EnrichedMod>, links: ReadonlyMap<string, { dependsOn: readonly string[]; dependents: readonly string[] }>) {
  const { dependents, dependsOn } = links.get(mod.file)!;
  if (dependents.length) return mod;
  const size = (m: EnrichedMod) => links.get(m.file)!.dependents.length + (mod.name.toLowerCase().includes(displayName(m.name).toLowerCase()) ? 1000 : 0);
  return dependsOn.map((file) => mods.get(file)!).sort((a, b) => size(b) - size(a))[0];
}
