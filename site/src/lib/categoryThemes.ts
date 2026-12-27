export type CategoryTheme = {
  accent: string;
  secondary: string;
};

const CATEGORY_COLORS: Record<string, CategoryTheme> = {
  nether: {
    accent: "#e86428",
    secondary: "#f5b041",
  },
  end: {
    accent: "#a855f7",
    secondary: "#38bdf8",
  },
  magic: {
    accent: "#7c5cff",
    secondary: "#22d3ee",
  },
  weapons: {
    accent: "#c9962b",
    secondary: "#e2b540",
  },
  combat: {
    accent: "#c45339",
    secondary: "#d4a84f",
  },
  bosses: {
    accent: "#c45339",
    secondary: "#e2b540",
  },
  create: {
    accent: "#b88228",
    secondary: "#e2b540",
  },
  automation: {
    accent: "#a87b1e",
    secondary: "#007190",
  },
  mekanism: {
    accent: "#007190",
    secondary: "#d4a84f",
  },
  "applied-energistics": {
    accent: "#6c46c9",
    secondary: "#39a4c2",
  },
  "refined-storage": {
    accent: "#007190",
    secondary: "#39a4c2",
  },
  transport: {
    accent: "#a87b1e",
    secondary: "#34454c",
  },
  biomes: {
    accent: "#3b6e3a",
    secondary: "#64ad62",
  },
  farming: {
    accent: "#3b6e3a",
    secondary: "#e2b540",
  },
  food: {
    accent: "#c45339",
    secondary: "#e2b540",
  },
  seasons: {
    accent: "#64ad62",
    secondary: "#e2b540",
  },
  structures: {
    accent: "#9c6808",
    secondary: "#34454c",
  },
  exploration: {
    accent: "#007190",
    secondary: "#e2b540",
  },
  mobs: {
    accent: "#c45339",
    secondary: "#9c6808",
  },
  storage: {
    accent: "#a87b1e",
    secondary: "#34454c",
  },
  resources: {
    accent: "#9c6808",
    secondary: "#39a4c2",
  },
  building: {
    accent: "#34454c",
    secondary: "#a87b1e",
  },
  ftb: {
    accent: "#007190",
    secondary: "#e2b540",
  },
  gameplay: {
    accent: "#3b6e3a",
    secondary: "#007190",
  },
  info: {
    accent: "#007190",
    secondary: "#6c46c9",
  },
  rendering: {
    accent: "#39a4c2",
    secondary: "#a78bfa",
  },
  client: {
    accent: "#007190",
    secondary: "#39a4c2",
  },
  performance: {
    accent: "#3b6e3a",
    secondary: "#39a4c2",
  },
  stability: {
    accent: "#34454c",
    secondary: "#64ad62",
  },
  libraries: {
    accent: "#4d646e",
    secondary: "#a87b1e",
  },
};

export function getCategoryTheme(slug: string): CategoryTheme {
  return CATEGORY_COLORS[slug] ?? { accent: "#d6a642", secondary: "#5ec2a6" };
}
