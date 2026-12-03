export type ParticlePreset =
  | "nether-embers"
  | "end-particles"
  | "magic-runes"
  | "weapons-casings"
  | "create-cogs"
  | "archive-motes";

export type CategoryTheme = {
  preset: ParticlePreset;
  label: string;
  accent: string;
  secondary: string;
};

const PRESET_MAP: Record<string, CategoryTheme> = {
  nether: {
    preset: "nether-embers",
    label: "Nether Embers",
    accent: "#e86428",
    secondary: "#f5b041",
  },
  end: {
    preset: "end-particles",
    label: "End Void Motes",
    accent: "#a855f7",
    secondary: "#38bdf8",
  },
  magic: {
    preset: "magic-runes",
    label: "Arcane Runes",
    accent: "#7c5cff",
    secondary: "#22d3ee",
  },
  weapons: {
    preset: "weapons-casings",
    label: "Brass Casings",
    accent: "#c9962b",
    secondary: "#e2b540",
  },
  combat: {
    preset: "weapons-casings",
    label: "Steel & Brass",
    accent: "#c45339",
    secondary: "#d4a84f",
  },
  bosses: {
    preset: "weapons-casings",
    label: "Boss Relics",
    accent: "#c45339",
    secondary: "#e2b540",
  },
  create: {
    preset: "create-cogs",
    label: "Kinetic Cogs",
    accent: "#b88228",
    secondary: "#e2b540",
  },
  automation: {
    preset: "create-cogs",
    label: "Industrial Gears",
    accent: "#a87b1e",
    secondary: "#007190",
  },
  mekanism: {
    preset: "create-cogs",
    label: "Turbine Cores",
    accent: "#007190",
    secondary: "#d4a84f",
  },
  "applied-energistics": {
    preset: "magic-runes",
    label: "ME Fluix Crystals",
    accent: "#6c46c9",
    secondary: "#39a4c2",
  },
  "refined-storage": {
    preset: "create-cogs",
    label: "Grid Conduits",
    accent: "#007190",
    secondary: "#39a4c2",
  },
  transport: {
    preset: "create-cogs",
    label: "Brass Conduits",
    accent: "#a87b1e",
    secondary: "#34454c",
  },
  biomes: {
    preset: "archive-motes",
    label: "Verdant Spores",
    accent: "#3b6e3a",
    secondary: "#64ad62",
  },
  farming: {
    preset: "archive-motes",
    label: "Harvest Pollen",
    accent: "#3b6e3a",
    secondary: "#e2b540",
  },
  food: {
    preset: "archive-motes",
    label: "Hearth Sparks",
    accent: "#c45339",
    secondary: "#e2b540",
  },
  seasons: {
    preset: "archive-motes",
    label: "Seasonal Drift",
    accent: "#64ad62",
    secondary: "#e2b540",
  },
  structures: {
    preset: "archive-motes",
    label: "Survey Markers",
    accent: "#9c6808",
    secondary: "#34454c",
  },
  exploration: {
    preset: "archive-motes",
    label: "Compass Motes",
    accent: "#007190",
    secondary: "#e2b540",
  },
  mobs: {
    preset: "nether-embers",
    label: "Bestiary Sparks",
    accent: "#c45339",
    secondary: "#9c6808",
  },
  storage: {
    preset: "create-cogs",
    label: "Vault Locks",
    accent: "#a87b1e",
    secondary: "#34454c",
  },
  resources: {
    preset: "create-cogs",
    label: "Ore Shards",
    accent: "#9c6808",
    secondary: "#39a4c2",
  },
  building: {
    preset: "archive-motes",
    label: "Drafting Dust",
    accent: "#34454c",
    secondary: "#a87b1e",
  },
  ftb: {
    preset: "magic-runes",
    label: "Quest Sigils",
    accent: "#007190",
    secondary: "#e2b540",
  },
  gameplay: {
    preset: "archive-motes",
    label: "Tome Motes",
    accent: "#3b6e3a",
    secondary: "#007190",
  },
  info: {
    preset: "archive-motes",
    label: "Index Glyphs",
    accent: "#007190",
    secondary: "#6c46c9",
  },
  rendering: {
    preset: "end-particles",
    label: "Prism Motes",
    accent: "#39a4c2",
    secondary: "#a78bfa",
  },
  client: {
    preset: "archive-motes",
    label: "Client Sparkles",
    accent: "#007190",
    secondary: "#39a4c2",
  },
  performance: {
    preset: "create-cogs",
    label: "Clockwork Ticks",
    accent: "#3b6e3a",
    secondary: "#39a4c2",
  },
  stability: {
    preset: "create-cogs",
    label: "Anchor Bolts",
    accent: "#34454c",
    secondary: "#64ad62",
  },
  libraries: {
    preset: "archive-motes",
    label: "Archive Threads",
    accent: "#4d646e",
    secondary: "#a87b1e",
  },
};

export function getCategoryTheme(
  slug: string,
  mode: "lead" | "leyline" = "lead",
): CategoryTheme {
  if (slug && PRESET_MAP[slug]) {
    return PRESET_MAP[slug]!;
  }
  return mode === "leyline"
    ? {
        preset: "archive-motes",
        label: "Leyline Motes",
        accent: "#7c5cff",
        secondary: "#22d3ee",
      }
    : {
        preset: "archive-motes",
        label: "Brass Filings",
        accent: "#a87b1e",
        secondary: "#007190",
      };
}
