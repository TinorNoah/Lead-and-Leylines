import type { DualityMode } from "@/lib/preferences";

// Clean glyph pools guaranteed to render inside IBM Plex Sans/Mono, Barlow Condensed, and Cormorant Garamond (never missing Unicode blocks).
const LEAD_GLYPHS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "#", "/", "+", "-", "="];
const LEYLINE_GLYPHS = ["✦", "✧", "◇", "◈", "·", "*", "+", "~"];

const SGA_MAP: Record<string, string> = {
  a: "A",
  b: "B",
  c: "C",
  d: "D",
  e: "E",
  f: "F",
  g: "G",
  h: "H",
  i: "I",
  j: "J",
  k: "K",
  l: "L",
  m: "M",
  n: "N",
  o: "O",
  p: "P",
  q: "Q",
  r: "R",
  s: "S",
  t: "T",
  u: "U",
  v: "V",
  w: "W",
  x: "X",
  y: "Y",
  z: "Z",
};

export function toSgaRunes(text: string): string {
  let out = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]!;
    const mapped = SGA_MAP[ch.toLowerCase()];
    out += mapped ?? ch;
  }
  return out;
}

/**
 * Deterministic left-to-right text decode scramble frame using guaranteed in-font glyphs.
 * Never outputs fallback/missing-box characters in either Lead or Leyline typography.
 */
export function scrambleFrame(
  target: string,
  progress: number,
  tick: number,
  mode: DualityMode = "lead",
): string {
  if (progress >= 1) return target;
  const clamped = Math.max(0, Math.min(1, progress));
  const chars = [...target];
  const resolvedCount = Math.floor(clamped * chars.length);
  const pool = mode === "leyline" ? LEYLINE_GLYPHS : LEAD_GLYPHS;

  return chars
    .map((ch, idx) => {
      if (/\s|[·.,:;!?&/-]/.test(ch)) return ch;
      if (idx < resolvedCount) return ch;
      if (clamped <= 0) {
        return pool[idx % pool.length]!;
      }
      const glyphIndex = Math.abs(idx * 7 + tick * 3 + ch.charCodeAt(0)) % pool.length;
      return pool[glyphIndex]!;
    })
    .join("");
}
