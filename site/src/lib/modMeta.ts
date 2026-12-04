import type { LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";

export type ModRole = "core" | "library" | "addon" | "client-tweak";
export type LeylineSchool = "Arcana" | "Realms" | "Relics" | "Craft" | "Wild";

export type ModCardMeta = {
  partNumber: string;
  romanNumeral: string;
  version: string;
  role: ModRole;
  isFeaturedLegendary: boolean;
  dependencyCount: number;
  dependentCount: number;
  parentModName: string | null;
  schoolSigil: LeylineSchool;
  categoryMetric: {
    kind: "weapons" | "tech" | "storage" | "magic" | "general";
    label: string;
    ticks: number;
  };
  barcodeWidths: number[];
};

export const FEATURED_LEGENDARY_FILES = new Set<string>([
  "create.pw.toml",
  "applied-energistics-2.pw.toml",
  "mekanism.pw.toml",
  "timeless-and-classics-zero.pw.toml",
  "ars-nouveau.pw.toml",
  "irons-spells-n-spellbooks.pw.toml",
  "apotheosis.pw.toml",
  "epic-fight-mod.pw.toml",
]);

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
  // Strip loader/mc tokens so mod semver wins (e.g. create-1.21.1-6.0.10.jar -> 6.0.10).
  const withoutMc = base
    .replace(/(?:^|[+_.-])(?:neo)?forge(?=$|[+_.-])/gi, "")
    .replace(/(?:^|[+_.-])(?:mc)?1\.21(?:\.1)?(?=$|[+_.-])/gi, "");

  const match = withoutMc.match(/v?(\d+\.\d+(?:\.\d+){0,3}(?:[-+_a-zA-Z0-9]*)?)/);
  if (match && match[1]) {
    return match[1].replace(/^-+|-+$/g, "").slice(0, 18);
  }
  const fallback = base.match(/v?(\d+\.\d+(?:\.\d+){0,2})/);
  return fallback?.[1] ? fallback[1].slice(0, 18) : "1.21.1";
}

function hashFile(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function classifyRole(mod: EnrichedMod, dependentCount: number): ModRole {
  const tags = new Set(mod.manual_tags.map((t) => t.toLowerCase()));
  if (mod.category === "libraries" || tags.has("library")) {
    return "library";
  }
  if (
    mod.side === "client" ||
    mod.category === "client" ||
    tags.has("client-qol") ||
    tags.has("client")
  ) {
    return "client-tweak";
  }
  if (tags.has("addon") || tags.has("compat")) {
    return "addon";
  }
  if (dependentCount >= 4 && mod.blurb.toLowerCase().includes("library")) {
    return "library";
  }
  return "core";
}

function classifySchool(category: string): LeylineSchool {
  if (category === "magic") return "Arcana";
  if (["biomes", "structures", "nether", "end", "exploration"].includes(category)) return "Realms";
  if (["bosses", "combat", "weapons", "gameplay"].includes(category)) return "Relics";
  if (["create", "automation", "mekanism", "applied-energistics", "refined-storage", "transport", "storage", "resources", "building"].includes(category)) {
    return "Craft";
  }
  return "Wild";
}

function buildCategoryMetric(
  mod: EnrichedMod,
  dependentCount: number,
  hash: number,
): ModCardMeta["categoryMetric"] {
  const cat = mod.category;
  if (cat === "weapons" || cat === "combat") {
    return {
      kind: "weapons",
      label: cat === "weapons" ? `CAL // ${6 + (hash % 6)}R` : `EDGE // ST-${1 + (hash % 4)}`,
      ticks: 2 + (hash % 4),
    };
  }
  if (cat === "magic") {
    return {
      kind: "magic",
      label: `SRC // ${40 + (hash % 55)}%`,
      ticks: 2 + (hash % 4),
    };
  }
  if (cat === "applied-energistics" || cat === "refined-storage" || cat === "storage") {
    return {
      kind: "storage",
      label: `CH // ${8 + (dependentCount * 4 + (hash % 16))}`,
      ticks: 3,
    };
  }
  if (cat === "create" || cat === "automation" || cat === "mekanism" || cat === "transport") {
    const val = cat === "create" ? `${64 + (hash % 4) * 64} RPM` : `${40 + (hash % 60)} kFE`;
    return {
      kind: "tech",
      label: val,
      ticks: 3,
    };
  }
  return {
    kind: "general",
    label: `CAT // ${mod.category.slice(0, 6).toUpperCase()}`,
    ticks: 1 + (hash % 3),
  };
}

export function buildModCardMetaMap(
  mods: EnrichedMod[],
  graph?: LeylineGraph,
): Map<string, ModCardMeta> {
  const byFile = new Map(mods.map((m) => [m.file, m]));
  const sortedFiles = [...mods].map((m) => m.file).sort((a, b) => a.localeCompare(b));
  const indexByFile = new Map(sortedFiles.map((f, idx) => [f, idx + 1]));

  const out = new Map<string, ModCardMeta>();
  for (const mod of mods) {
    const seq = indexByFile.get(mod.file) ?? 1;
    const h = hashFile(mod.file);
    const upstreamIds = graph?.upstream.get(mod.file) ?? [];
    const downstreamIds = graph?.downstream.get(mod.file) ?? [];
    const role = classifyRole(mod, downstreamIds.length);

    let parentModName: string | null = null;
    if (role === "addon") {
      const parentId = upstreamIds[0];
      const parentMod = parentId ? byFile.get(parentId) : undefined;
      if (parentMod) {
        parentModName = displayName(parentMod.name);
      } else if (mod.group && mod.group.toLowerCase() !== mod.category_title.toLowerCase()) {
        parentModName = mod.group;
      }
    }

    const barcodeWidths = Array.from({ length: 14 }, (_, i) => ((h >> (i % 16)) & 3) + 1);

    out.set(mod.file, {
      partNumber: `MOD-${String(seq).padStart(4, "0")}`,
      romanNumeral: toRoman(((seq - 1) % 78) + 1),
      version: parseModVersion(mod.filename),
      role,
      isFeaturedLegendary: FEATURED_LEGENDARY_FILES.has(mod.file),
      dependencyCount: upstreamIds.length,
      dependentCount: downstreamIds.length,
      parentModName,
      schoolSigil: classifySchool(mod.category),
      categoryMetric: buildCategoryMetric(mod, downstreamIds.length, h),
      barcodeWidths,
    });
  }

  return out;
}
