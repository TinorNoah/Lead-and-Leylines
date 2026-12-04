import type { DualityMode, SiteTheme } from "@/lib/preferences";

export type GraphTokens = {
  link: string;
  highlight: string;
  pulse: string;
  halo: string;
  ring: string;
  surface: string;
  dim: string;
};

const FALLBACK_TOKENS: Record<string, GraphTokens> = {
  "lead-light": {
    link: "#34454c",
    highlight: "#b83c09",
    pulse: "#855809",
    halo: "#14191e",
    ring: "#f5f3ec",
    surface: "#f5f3ec",
    dim: "#c6c3b6",
  },
  "lead-dark": {
    link: "#d6a642",
    highlight: "#ff8447",
    pulse: "#f0c45d",
    halo: "#f0c45d",
    ring: "#181d21",
    surface: "#181d21",
    dim: "#2a323c",
  },
  "leyline-light": {
    link: "#48279e",
    highlight: "#0c6e67",
    pulse: "#5a36b8",
    halo: "#1e192b",
    ring: "#faf7f0",
    surface: "#faf7f0",
    dim: "#d3cab9",
  },
  "leyline-dark": {
    link: "#a685ff",
    highlight: "#4fdcc7",
    pulse: "#e7c774",
    halo: "#e7c774",
    ring: "#141226",
    surface: "#141226",
    dim: "#2d2850",
  },
};

export function readGraphTokens(mode: DualityMode, siteTheme: SiteTheme): GraphTokens {
  const fallback = FALLBACK_TOKENS[`${mode}-${siteTheme}`] ?? FALLBACK_TOKENS["lead-dark"]!;
  if (typeof window === "undefined") return fallback;

  const cs = getComputedStyle(document.documentElement);
  const pick = (name: string, fb: string) => cs.getPropertyValue(name).trim() || fb;

  return {
    link: pick("--graph-link", fallback.link),
    highlight: pick("--graph-highlight", fallback.highlight),
    pulse: pick("--graph-pulse", fallback.pulse),
    halo: pick("--graph-halo", fallback.halo),
    ring: pick("--graph-ring", fallback.ring),
    surface: pick("--graph-surface", fallback.surface),
    dim: pick("--graph-dim", fallback.dim),
  };
}
