import { MODE_CONTENT } from "@/content/modes";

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
  const modeSubtitles = MODE_CONTENT[mode]?.categorySubtitles ?? MODE_CONTENT.lead.categorySubtitles;
  if (slug && PRESET_MAP[slug]) {
    const base = PRESET_MAP[slug]!;
    return {
      ...base,
      label: modeSubtitles[slug] ?? base.label,
    };
  }
  return mode === "leyline"
    ? {
        preset: "archive-motes",
        label: modeSubtitles[""] ?? "Astral Concordance",
        accent: "#a685ff",
        secondary: "#4fdcc7",
      }
    : {
        preset: "archive-motes",
        label: modeSubtitles[""] ?? "Full Manifest Spec",
        accent: "#d6a642",
        secondary: "#5ec2a6",
      };
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h / 6, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
  const hue2rgb = (p: number, q: number, t: number) => {
    let u = t;
    if (u < 0) u += 1;
    if (u > 1) u -= 1;
    if (u < 1 / 6) return p + (q - p) * 6 * u;
    if (u < 1 / 2) return q;
    if (u < 2 / 3) return p + (q - p) * (2 / 3 - u) * 6;
    return p;
  };
  let r: number;
  let g: number;
  let b: number;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  const toByte = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0");
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
}

/**
 * Derive a high-contrast category color for dependency graph nodes so dark slate/green
 * categories stay visible on dark surfaces and bright tones stay crisp on Paper.
 */
export function getGraphNodeHex(
  slug: string,
  mode: "lead" | "leyline",
  siteTheme: "light" | "dark",
): string {
  const raw = getCategoryTheme(slug, mode).accent.replace("#", "");
  if (raw.length !== 6) {
    return siteTheme === "dark" ? "#d4a84f" : "#7a540b";
  }
  const r = Number.parseInt(raw.slice(0, 2), 16) / 255;
  const g = Number.parseInt(raw.slice(2, 4), 16) / 255;
  const b = Number.parseInt(raw.slice(4, 6), 16) / 255;
  const [h, s, l] = rgbToHsl(r, g, b);

  const clampedS = s > 0 ? Math.max(0.38, Math.min(0.88, s)) : 0;
  const clampedL =
    siteTheme === "dark"
      ? Math.max(0.56, Math.min(0.72, l))
      : Math.max(0.3, Math.min(0.48, l));
  return hslToHex(h, clampedS, clampedL);
}
