import type { DualityMode } from "@/lib/preferences";

/** Jersey for Lead, Jacquard for Leylines. Both are pixel display faces: use them at 28px and up. */
export const FACES = {
  lead: ["Jersey", "/fonts/jersey-25-latin.woff2"],
  leyline: ["Jacquard", "/fonts/jacquard-24-latin.woff2"],
} as const;

const css = ([family, url]: readonly [string, string]) =>
  `@font-face{font-family:"${family}";font-display:swap;src:url("${url}") format("woff2")}`;

export const LEAD_FONT_CSS = css(FACES.lead);
export const LEYLINE_FONT_CSS = `${css(FACES.leyline)}
@font-face{font-family:"SGA-Subset";font-display:swap;src:url("/fonts/sga-subset.ttf") format("truetype")}`;
export const fontUrl = (mode: DualityMode) => FACES[mode][1];
