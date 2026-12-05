// Hand-drawn minimalist geometric rune paths (0..10 box) inspired by Standard Galactic block cipher strokes.
// Self-contained vector paths require zero external fonts and render sharply at any SVG size.

export const SGA_GLYPH_PATHS: Record<string, string> = {
  A: "M2 2 H8 M2 8 H8 M5 2 V8",
  B: "M2 2 V8 H8 M2 5 H6",
  C: "M8 2 H3 V8 H8",
  D: "M2 2 H7 V8 M2 5 H5",
  E: "M2 2 V8 M5 2 V6 M8 2 V8",
  F: "M2 2 H8 M2 2 V8 M5 5 H8",
  G: "M8 2 H2 V8 H8 V5 H5",
  H: "M2 2 V8 M8 2 V8 M2 5 H8",
  I: "M3 2 H7 M5 2 V8 M3 8 H7",
  J: "M2 8 H7 V2 M2 5 H4",
  K: "M2 2 V8 M8 2 L4 5 L8 8",
  L: "M2 2 V8 H8",
  M: "M2 8 V2 L5 5 L8 2 V8",
  N: "M2 8 V2 L8 8 V2",
  O: "M3 2 H7 V8 H3 Z",
  P: "M2 8 V2 H7 V5 H2",
  Q: "M2 2 H8 V8 H2 Z M6 6 L9 9",
  R: "M2 8 V2 H7 V5 H2 M5 5 L8 8",
  S: "M8 2 H2 V5 H8 V8 H2",
  T: "M2 2 H8 M5 2 V8 M3 5 H7",
  U: "M2 2 V8 H8 V2",
  V: "M2 2 L5 8 L8 2",
  W: "M2 2 L3.5 8 L5 4.5 L6.5 8 L8 2",
  X: "M2 2 L8 8 M8 2 L2 8",
  Y: "M2 2 L5 5 V8 M8 2 L5 5",
  Z: "M2 2 H8 L2 8 H8",
};

export type SgaGlyph = {
  char: string;
  path: string;
};

/** Extract deterministic geometric rune vectors spelling out a mod's name. */
export function getSgaRunesForText(name: string, maxGlyphs = 12): SgaGlyph[] {
  const letters = name
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .slice(0, maxGlyphs);

  const source = letters.length > 0 ? letters : "ARCANA";
  return [...source].map((char) => ({
    char,
    path: SGA_GLYPH_PATHS[char] ?? SGA_GLYPH_PATHS.A!,
  }));
}
