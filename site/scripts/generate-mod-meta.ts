import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { parseDependencyEdges } from "../src/lib/dependencies.ts";
import type { CatalogPayload, EnrichedMod } from "../src/lib/types.ts";

type ModRole = "core" | "library" | "addon" | "client";
type LeylineSchool = "Arcana" | "Craft" | "Realms" | "Relics" | "Wild";

export type GeneratedModMetaEntry = {
  index: number;
  role: ModRole;
  side: string;
  category: string;
  school: LeylineSchool;
  dependsOn: string[];
  dependents: string[];
  parent: string | null;
  version: string;
  seed: number;
};

function resolveRepoRoot(): string {
  const candidates = [process.cwd(), path.resolve(process.cwd(), "..")];
  for (const dir of candidates) {
    if (existsSync(path.join(dir, "docs", "installed", "catalog.json"))) {
      return dir;
    }
  }
  throw new Error("Could not locate repo root containing docs/installed/catalog.json");
}

function hashFile(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function extractModVersion(filename: string): string {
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
  if (fallback?.[1] && fallback[1] !== "1.21.1") {
    return fallback[1].slice(0, 18);
  }
  return "unversioned";
}

function baseSchoolForCategory(category: string): LeylineSchool {
  if (["magic", "ftb", "info", "rendering", "client", "libraries"].includes(category)) {
    return "Arcana";
  }
  if (
    [
      "create",
      "automation",
      "mekanism",
      "applied-energistics",
      "refined-storage",
      "storage",
      "transport",
      "resources",
      "building",
      "performance",
      "stability",
    ].includes(category)
  ) {
    return "Craft";
  }
  if (["biomes", "structures", "nether", "end", "exploration"].includes(category)) {
    return "Realms";
  }
  if (["bosses", "combat", "weapons", "gameplay"].includes(category)) {
    return "Relics";
  }
  if (["farming", "food", "seasons", "mobs"].includes(category)) {
    return "Wild";
  }
  return "Arcana";
}

function classifyRole(mod: CatalogPayload["mods"][number]): ModRole {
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
    return "client";
  }
  if (tags.has("addon") || tags.has("compat")) {
    return "addon";
  }
  return "core";
}

// Ecosystem parent file lookup ONLY for real hubs installed in catalog.json
const ECOSYSTEM_HUB_HINTS: Array<{ match: (m: CatalogPayload["mods"][number]) => boolean; target: string }> = [
  { match: (m) => m.category === "create" || m.group === "Create", target: "create.pw.toml" },
  { match: (m) => m.category === "applied-energistics" || m.group === "Applied Energistics", target: "applied-energistics-2.pw.toml" },
  { match: (m) => m.category === "mekanism" || m.group === "Mekanism", target: "mekanism.pw.toml" },
  { match: (m) => m.category === "refined-storage" || m.group === "Refined Storage", target: "refined-storage.pw.toml" },
  { match: (m) => m.manual_tags.includes("tacz") || m.group.includes("TaCZ"), target: "timeless-and-classics-zero.pw.toml" },
  { match: (m) => m.manual_tags.includes("jei") || m.name.toLowerCase().includes("jei"), target: "jei.pw.toml" },
  { match: (m) => m.manual_tags.includes("emi"), target: "emi.pw.toml" },
  { match: (m) => m.manual_tags.includes("epic-fight") || m.name.toLowerCase().includes("epic fight"), target: "epic-fight-mod.pw.toml" },
  { match: (m) => m.group === "Modern Industrialization", target: "modern-industrialization.pw.toml" },
  { match: (m) => m.group === "Ars Nouveau", target: "ars-nouveau.pw.toml" },
  { match: (m) => m.group === "Iron's Spells", target: "irons-spells-n-spellbooks.pw.toml" },
  { match: (m) => m.group === "Twilight Forest" || m.name.toLowerCase().includes("twilight forest") || m.file === "twilight-endgame.pw.toml", target: "the-twilight-forest.pw.toml" },
  { match: (m) => m.manual_tags.includes("sophisticated"), target: "sophisticated-backpacks.pw.toml" },
  { match: (m) => m.group === "Farmer's Delight", target: "farmers-delight.pw.toml" },
  { match: (m) => m.group === "FTB", target: "ftb-library.pw.toml" },
  { match: (m) => m.name.toLowerCase().includes("jade"), target: "jade.pw.toml" },
  { match: (m) => m.name.toLowerCase().includes("parcool"), target: "parcool.pw.toml" },
  { match: (m) => m.name.toLowerCase().includes("loot integrations"), target: "loot-integrations.pw.toml" },
  { match: (m) => m.name.toLowerCase().includes("when dungeons arise"), target: "when-dungeons-arise.pw.toml" },
  { match: (m) => m.name.toLowerCase().includes("born in chaos"), target: "born-in-chaos.pw.toml" },
];

function main() {
  const root = resolveRepoRoot();
  const catalogPath = path.join(root, "docs", "installed", "catalog.json");
  const indexTomlPath = path.join(root, "pack", "index.toml");

  const catalog = JSON.parse(readFileSync(catalogPath, "utf8")) as CatalogPayload;
  const indexToml = readFileSync(indexTomlPath, "utf8");

  const manifestOrder: string[] = [];
  const regex = /file\s*=\s*"mods\/([^"]+\.pw\.toml)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(indexToml)) !== null) {
    if (match[1]) manifestOrder.push(match[1]);
  }

  const byFile = new Map(catalog.mods.map((m) => [m.file, m]));
  const indexMap = new Map<string, number>();
  let nextIdx = 1;
  for (const file of manifestOrder) {
    if (byFile.has(file) && !indexMap.has(file)) {
      indexMap.set(file, nextIdx++);
    }
  }
  // Append non-mod assets (resourcepacks, tacz, pointblank) in deterministic order
  const remaining = catalog.mods
    .filter((m) => !indexMap.has(m.file))
    .sort((a, b) => a.file.localeCompare(b.file));
  for (const item of remaining) {
    indexMap.set(item.file, nextIdx++);
  }

  const enrichedLike: EnrichedMod[] = catalog.mods.map((m) => ({
    ...m,
    iconUrl: null,
    summary: null,
    storeUrl: null,
  }));
  const edges = parseDependencyEdges(enrichedLike);
  const upstream = new Map<string, Set<string>>();
  const downstream = new Map<string, Set<string>>();
  for (const m of catalog.mods) {
    upstream.set(m.file, new Set());
    downstream.set(m.file, new Set());
  }
  for (const edge of edges) {
    upstream.get(edge.source)?.add(edge.target);
    downstream.get(edge.target)?.add(edge.source);
  }

  const preliminaryRole = new Map<string, ModRole>();
  const preliminaryParent = new Map<string, string | null>();
  for (const mod of catalog.mods) {
    const role = classifyRole(mod);
    preliminaryRole.set(mod.file, role);
    if (role === "addon") {
      const deps = Array.from(upstream.get(mod.file) ?? []);
      const nonLibParent = deps.find((d) => {
        const depMod = byFile.get(d);
        return depMod && classifyRole(depMod) !== "library";
      });
      let resolvedParent = nonLibParent ?? deps[0] ?? null;
      if (!resolvedParent) {
        const hint = ECOSYSTEM_HUB_HINTS.find(
          (h) => h.target !== mod.file && byFile.has(h.target) && h.match(mod),
        );
        if (hint) resolvedParent = hint.target;
      }
      preliminaryParent.set(mod.file, resolvedParent);
    } else {
      preliminaryParent.set(mod.file, null);
    }
  }

  // Assign base schools first, then refine library schools from dominant dependent school (never Wild for libraries).
  const initialSchool = new Map<string, LeylineSchool>();
  for (const mod of catalog.mods) {
    initialSchool.set(mod.file, baseSchoolForCategory(mod.category));
  }

  const orderedEntries: Array<[string, GeneratedModMetaEntry]> = [];
  for (const mod of catalog.mods.slice().sort((a, b) => (indexMap.get(a.file) ?? 0) - (indexMap.get(b.file) ?? 0))) {
    const role = preliminaryRole.get(mod.file)!;
    const deps = Array.from(upstream.get(mod.file) ?? []).sort();
    const dependents = Array.from(downstream.get(mod.file) ?? []).sort();
    const parent = preliminaryParent.get(mod.file) ?? null;

    let school: LeylineSchool = initialSchool.get(mod.file)!;
    if (role === "library") {
      const counts = new Map<LeylineSchool, number>();
      for (const depFile of dependents) {
        const depSchool = initialSchool.get(depFile);
        if (depSchool && preliminaryRole.get(depFile) !== "library") {
          counts.set(depSchool, (counts.get(depSchool) ?? 0) + 1);
        }
      }
      let bestSchool: LeylineSchool = "Arcana";
      let bestCount = 0;
      for (const [candidate, count] of counts.entries()) {
        if (candidate === "Wild") continue;
        if (count > bestCount) {
          bestCount = count;
          bestSchool = candidate;
        }
      }
      school = bestSchool;
    } else if (role === "addon" && parent && ["libraries", "info", "client"].includes(mod.category)) {
      school = initialSchool.get(parent) ?? school;
    }

    orderedEntries.push([
      mod.file,
      {
        index: indexMap.get(mod.file)!,
        role,
        side: mod.side,
        category: mod.category,
        school,
        dependsOn: deps,
        dependents,
        parent,
        version: extractModVersion(mod.filename),
        seed: hashFile(mod.file),
      },
    ]);
  }

  const outPath = path.join(root, "site", "src", "data", "mod-meta.ts");
  const lines = [
    "// Auto-generated by site/scripts/generate-mod-meta.ts from docs/installed/catalog.json & pack/index.toml.",
    "// Run `cd site && bun run gen:mod-meta` after catalog updates. Never edit manually.",
    "",
    'export type GeneratedModRole = "core" | "library" | "addon" | "client";',
    'export type GeneratedLeylineSchool = "Arcana" | "Craft" | "Realms" | "Relics" | "Wild";',
    "",
    "export type GeneratedModMeta = {",
    "  index: number;",
    "  role: GeneratedModRole;",
    "  side: string;",
    "  category: string;",
    "  school: GeneratedLeylineSchool;",
    "  dependsOn: readonly string[];",
    "  dependents: readonly string[];",
    "  parent: string | null;",
    "  version: string;",
    "  seed: number;",
    "};",
    "",
    `export const MOD_META_TOTAL = ${orderedEntries.length};`,
    "",
    "export const MOD_META_BY_FILE: Record<string, GeneratedModMeta> = {",
  ];

  for (const [file, meta] of orderedEntries) {
    lines.push(`  ${JSON.stringify(file)}: ${JSON.stringify(meta)},`);
  }
  lines.push("};", "");

  writeFileSync(outPath, lines.join("\n"), "utf8");
  console.log(`Wrote ${orderedEntries.length} mod entries to ${path.relative(root, outPath)}`);
}

main();
