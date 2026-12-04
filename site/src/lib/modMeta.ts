import { MOD_META_BY_FILE, MOD_META_TOTAL, type GeneratedLeylineSchool, type GeneratedModRole } from "@/data/mod-meta";
import type { LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";

export type ModRole = GeneratedModRole;
export type LeylineSchool = GeneratedLeylineSchool;
export type LeadHousingKind =
  | "tech"
  | "weapons"
  | "storage"
  | "farming"
  | "client"
  | "library"
  | "forge";

export type ModCardMeta = {
  index: number;
  total: number;
  partNumber: string;
  romanNumeral: string;
  romanTooltip: string;
  version: string;
  role: ModRole;
  side: string;
  category: string;
  school: LeylineSchool;
  housing: LeadHousingKind;
  seed: number;
  isFeaturedPillar: boolean;
  dependsOn: readonly string[];
  dependents: readonly string[];
  dependsOnNames: string[];
  dependentNames: string[];
  dependencyCount: number;
  dependentCount: number;
  parentFile: string | null;
  parentName: string | null;
  formulaShort: string;
  formulaFull: string;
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

export const FEATURED_PILLAR_LIST: readonly string[] = [
  "create.pw.toml",
  "applied-energistics-2.pw.toml",
  "mekanism.pw.toml",
  "timeless-and-classics-zero.pw.toml",
  "ars-nouveau.pw.toml",
  "irons-spells-n-spellbooks.pw.toml",
  "apotheosis.pw.toml",
  "epic-fight-mod.pw.toml",
];

const ROMAN_VALUES: Array<[number, string]> = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function toRoman(n: number): string {
  const safe = Math.max(1, Math.min(3999, Math.floor(n)));
  let remaining = safe;
  let out = "";
  for (const [val, sym] of ROMAN_VALUES) {
    while (remaining >= val) {
      out += sym;
      remaining -= val;
    }
  }
  return out;
}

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

function hashFile(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function classifyHousing(
  category: string,
  role: ModRole,
  side: string,
): LeadHousingKind {
  if (role === "library" || category === "libraries") return "library";
  if (role === "client" || side === "client" || category === "client" || category === "rendering") {
    return "client";
  }
  if (category === "weapons") return "weapons";
  if (["applied-energistics", "refined-storage", "storage"].includes(category)) return "storage";
  if (["farming", "food", "seasons"].includes(category)) return "farming";
  if (["magic", "combat", "bosses", "nether", "end", "exploration", "biomes", "structures", "mobs", "gameplay"].includes(category)) {
    return "forge";
  }
  return "tech";
}

export function schoolTokenVar(school: LeylineSchool): string {
  switch (school) {
    case "Arcana":
      return "var(--school-arcana)";
    case "Craft":
      return "var(--school-craft)";
    case "Realms":
      return "var(--school-realms)";
    case "Relics":
      return "var(--school-relics)";
    case "Wild":
      return "var(--school-wild)";
    case "Lore":
      return "var(--school-lore)";
  }
}

function shortenTerm(text: string, max = 14): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function buildArcaneFormula(
  name: string,
  school: LeylineSchool,
  dependsOnNames: string[],
  dependentNames: string[],
): { short: string; full: string } {
  const shortName = displayName(name);
  const leftShort =
    dependsOnNames.length === 0
      ? school
      : dependsOnNames.length === 1
        ? shortenTerm(dependsOnNames[0]!, 14)
        : dependsOnNames.length === 2
          ? `${shortenTerm(dependsOnNames[0]!, 10)} ✦ ${shortenTerm(dependsOnNames[1]!, 10)}`
          : `${shortenTerm(dependsOnNames[0]!, 10)} ✦ ${shortenTerm(dependsOnNames[1]!, 9)} +${dependsOnNames.length - 2}`;

  const rightShort =
    dependentNames.length === 0
      ? "Standalone"
      : dependentNames.length === 1
        ? shortenTerm(dependentNames[0]!, 14)
        : `${dependentNames.length} addons`;

  const leftFull = dependsOnNames.length > 0 ? dependsOnNames.join(" ✦ ") : `${school} Origin`;
  const rightFull = dependentNames.length > 0 ? dependentNames.join(" · ") : "Standalone Focus";

  return {
    short: `${leftShort} ⟶ ${shortenTerm(shortName, 16)} ⟶ ${rightShort}`,
    full: `${leftFull} ⟶ ${shortName} ⟶ ${rightFull}`,
  };
}

/** Build deterministic per-mod Pass 4 metadata backed by static manifest table + live graph links. */
export function buildModCardMetaMap(
  mods: EnrichedMod[],
  graph?: LeylineGraph,
): Map<string, ModCardMeta> {
  const byFile = new Map(mods.map((m) => [m.file, m]));
  const total = Math.max(MOD_META_TOTAL, mods.length);

  const out = new Map<string, ModCardMeta>();
  mods.forEach((mod, fallbackIdx) => {
    const pre = MOD_META_BY_FILE[mod.file];
    const index = pre?.index ?? fallbackIdx + 1;
    const seed = pre?.seed ?? hashFile(mod.file);

    const role: ModRole =
      pre?.role ??
      (mod.category === "libraries" || mod.manual_tags.includes("library")
        ? "library"
        : mod.side === "client" || mod.category === "client"
          ? "client"
          : mod.manual_tags.includes("addon") || mod.manual_tags.includes("compat")
            ? "addon"
            : "core");

    const school: LeylineSchool =
      pre?.school ?? (role === "library" ? "Lore" : "Arcana");

    // Merge precomputed links with live graph links (deduped) so synthetic test lists also get exact edges.
    const liveUp = graph?.upstream.get(mod.file) ?? [];
    const liveDown = graph?.downstream.get(mod.file) ?? [];
    const dependsOn =
      liveUp.length > 0 || !pre ? liveUp : pre.dependsOn.filter((id) => byFile.has(id));
    const dependents =
      liveDown.length > 0 || !pre ? liveDown : pre.dependents.filter((id) => byFile.has(id));

    const parentFile =
      role === "addon"
        ? pre?.parent && byFile.has(pre.parent)
          ? pre.parent
          : dependsOn[0] ?? null
        : null;
    const parentMod = parentFile ? byFile.get(parentFile) : undefined;
    const parentName = parentMod ? displayName(parentMod.name) : null;

    const dependsOnNames = dependsOn.map((id) => {
      const target = byFile.get(id);
      return target ? displayName(target.name) : id.replace(/\.pw\.toml$/, "");
    });
    const dependentNames = dependents.map((id) => {
      const target = byFile.get(id);
      return target ? displayName(target.name) : id.replace(/\.pw\.toml$/, "");
    });

    const formula = buildArcaneFormula(mod.name, school, dependsOnNames, dependentNames);

    out.set(mod.file, {
      index,
      total,
      partNumber: `#${String(index).padStart(3, "0")}`,
      romanNumeral: toRoman(index),
      romanTooltip: `Tome ${index} of ${total}`,
      version: pre?.version ?? parseModVersion(mod.filename),
      role,
      side: mod.side,
      category: mod.category,
      school,
      housing: classifyHousing(mod.category, role, mod.side),
      seed,
      isFeaturedPillar: FEATURED_PILLAR_FILES.has(mod.file),
      dependsOn,
      dependents,
      dependsOnNames,
      dependentNames,
      dependencyCount: dependsOn.length,
      dependentCount: dependents.length,
      parentFile,
      parentName,
      formulaShort: formula.short,
      formulaFull: formula.full,
    });
  });

  return out;
}
