import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { CURATED_MOD_DESCRIPTIONS } from "../src/content/modDescriptions.ts";
import { MOD_META_BY_FILE, MOD_META_TOTAL } from "../src/data/mod-meta.ts";
import type { CatalogPayload } from "../src/lib/types.ts";

function resolveRepoRoot(): string {
  const candidates = [process.cwd(), path.resolve(process.cwd(), "..")];
  for (const dir of candidates) {
    if (existsSync(path.join(dir, "docs", "installed", "catalog.json"))) {
      return dir;
    }
  }
  throw new Error("Could not locate repo root containing docs/installed/catalog.json");
}

const root = resolveRepoRoot();
const catalog = JSON.parse(
  readFileSync(path.join(root, "docs", "installed", "catalog.json"), "utf8"),
) as CatalogPayload;

const missingFromMeta: string[] = [];
const unversionedMods: Array<{ file: string; filename: string }> = [];
const addonsWithoutParent: Array<{ file: string; name: string; category: string }> = [];
const libraryNotLore: string[] = [];
const terseBlurbs: Array<{ file: string; blurb: string }> = [];
const seenIndexes = new Map<number, string>();
const duplicateIndexes: number[] = [];
const seenSeeds = new Map<number, string>();
const duplicateSeeds: number[] = [];

const roleCounts = new Map<string, number>();
const schoolCounts = new Map<string, number>();

for (const mod of catalog.mods) {
  const meta = MOD_META_BY_FILE[mod.file];
  if (!meta) {
    missingFromMeta.push(mod.file);
    continue;
  }

  roleCounts.set(meta.role, (roleCounts.get(meta.role) ?? 0) + 1);
  schoolCounts.set(meta.school, (schoolCounts.get(meta.school) ?? 0) + 1);

  if (seenIndexes.has(meta.index)) {
    duplicateIndexes.push(meta.index);
  }
  seenIndexes.set(meta.index, mod.file);

  if (seenSeeds.has(meta.seed)) {
    duplicateSeeds.push(meta.seed);
  }
  seenSeeds.set(meta.seed, mod.file);

  if (meta.version === "unversioned") {
    unversionedMods.push({ file: mod.file, filename: mod.filename });
  }
  if (meta.role === "addon" && !meta.parent) {
    addonsWithoutParent.push({ file: mod.file, name: mod.name, category: mod.category });
  }
  if (meta.role === "library" && meta.school !== "Lore") {
    libraryNotLore.push(mod.file);
  }

  const effectiveDesc = CURATED_MOD_DESCRIPTIONS[mod.file] ?? mod.blurb;
  if (!effectiveDesc || effectiveDesc.trim().length < 24) {
    terseBlurbs.push({ file: mod.file, blurb: effectiveDesc });
  }
}

console.log("=== Pass 5 mod-meta Audit Report ===");
console.log(`Catalog entries: ${catalog.mods.length} | Generated entries: ${MOD_META_TOTAL}`);
console.log("Role breakdown:", Object.fromEntries(roleCounts.entries()));
console.log("School breakdown:", Object.fromEntries(schoolCounts.entries()));
console.log(`Missing from MOD_META_BY_FILE: ${missingFromMeta.length}`);
console.log(`Duplicate indexes: ${duplicateIndexes.length} | Duplicate seeds: ${duplicateSeeds.length}`);
console.log(`Libraries not mapped to Lore: ${libraryNotLore.length}`);
console.log(`Unversioned filenames: ${unversionedMods.length}`);
for (const u of unversionedMods) {
  console.log(`  - [unversioned] ${u.file} (${u.filename})`);
}
console.log(`Addons without resolved parent: ${addonsWithoutParent.length}`);
for (const a of addonsWithoutParent.slice(0, 12)) {
  console.log(`  - [addon no parent] ${a.file} (${a.name}, ${a.category})`);
}
if (addonsWithoutParent.length > 12) {
  console.log(`  ... +${addonsWithoutParent.length - 12} more addons without explicit dependency/hub match`);
}
console.log(`Short/terse descriptions (<24 chars): ${terseBlurbs.length}`);
for (const t of terseBlurbs.slice(0, 10)) {
  console.log(`  - [short desc] ${t.file}: ${JSON.stringify(t.blurb)}`);
}
