const SGA_MAP: Record<string, string> = {
  a: "ᔑ",
  b: "ʖ",
  c: "ᓵ",
  d: "↸",
  e: "ᒷ",
  f: "⎓",
  g: "⊣",
  h: "⍑",
  i: "╎",
  j: "⋮",
  k: "ꖌ",
  l: "ꖎ",
  m: "ᒲ",
  n: "リ",
  o: "𝙹",
  p: "¡",
  q: "ᑑ",
  r: "∷",
  s: "ᓭ",
  t: "ℸ",
  u: "⚍",
  v: "⍊",
  w: "∴",
  x: "✕",
  y: "‖",
  z: "⨅",
};

const SGA_GLYPHS = Object.values(SGA_MAP);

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
 * Deterministic left-to-right Standard Galactic Alphabet scramble frame.
 * At progress <= 0, alphanumeric characters show SGA runes; at progress >= 1,
 * returns the exact target string.
 */
export function scrambleFrame(target: string, progress: number, tick: number): string {
  if (progress >= 1) return target;
  const clamped = Math.max(0, Math.min(1, progress));
  const chars = [...target];
  const resolvedCount = Math.floor(clamped * chars.length);

  return chars
    .map((ch, idx) => {
      if (/\s/.test(ch)) return ch;
      if (idx < resolvedCount) return ch;
      if (clamped <= 0) {
        return SGA_MAP[ch.toLowerCase()] ?? ch;
      }
      const glyphIndex = Math.abs(idx * 7 + tick * 3 + ch.charCodeAt(0)) % SGA_GLYPHS.length;
      return SGA_GLYPHS[glyphIndex]!;
    })
    .join("");
}
