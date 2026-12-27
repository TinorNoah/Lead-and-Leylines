import type { DualityMode } from "./preferences";
import type { EnrichedMod } from "./types";

/** Which body a category gets on each side. One make per category, so a category reads as a set. */
const MACHINE: Record<string, string> = {
  "applied-energistics": "steel", automation: "steel", resources: "steel", libraries: "steel", stability: "steel",
  create: "brass", storage: "brass", building: "brass", structures: "brass", food: "brass", exploration: "brass",
  mekanism: "teal", client: "teal", rendering: "teal", performance: "teal", info: "teal", gameplay: "teal",
  transport: "red", weapons: "red", combat: "red", bosses: "red", nether: "red", mobs: "red",
};
const STONE: Record<string, string> = {
  create: "moon", automation: "moon", storage: "moon", transport: "moon", gameplay: "moon", client: "moon", ftb: "moon", building: "moon",
  weapons: "steps", combat: "steps", biomes: "steps", food: "steps", farming: "steps", seasons: "steps", info: "steps", resources: "steps",
  bosses: "horns", mobs: "horns", nether: "horns", end: "horns", mekanism: "horns", structures: "horns", stability: "horns",
};

/** The picture for a mod on each side. The page only loads the ones its style uses. */
export function cardArt(mod: Pick<EnrichedMod, "file" | "category">): Record<"machine" | "stone", string> {
  let seed = 0;
  for (const char of mod.file) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  return {
    machine: `machine-${MACHINE[mod.category] ?? "copper"}-${seed % 3}`,
    stone: `stone-${STONE[mod.category] ?? "spire"}-${(seed >>> 3) % 2}`,
  };
}

/**
 * How many cards fit side by side, and how many pixels one of their blocks takes.
 * Machines are 74 blocks wide and share one rack; stones are 44, or 34 on a phone, with air between.
 */
export function fitCards(mode: DualityMode, width: number): { cols: number; unit: number; slim: boolean } {
  if (mode === "lead") {
    const cols = Math.max(1, Math.floor(width / 344));
    return { cols, unit: Math.min(5.6, width / (74 * cols)), slim: false };
  }
  if (width < 326) return { cols: 1, unit: 5, slim: false };
  if (width < 520) return { cols: 2, unit: Math.min(5, (width - 6) / 68), slim: true };
  return { cols: Math.max(2, Math.floor((width + 26) / 246)), unit: 5, slim: false };
}
