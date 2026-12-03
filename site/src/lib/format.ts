export function monogram(name: string): string {
  const cleaned = name.replace(/[\[\]\|]/g, " ").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
}

export function sideLabel(side: string): string {
  if (side === "client") return "client";
  if (side === "server") return "server";
  return "both";
}

const REDUNDANT_PREFIX_RULES: Array<[RegExp, RegExp]> = [
  [/^\[EMF\]\s*/i, /^Entity Model Features\b/i],
  [/^\[ETF\]\s*/i, /^Entity Texture Features\b/i],
  [/^\[JET\]\s*/i, /^Just Enough TaCZ\b/i],
  [/^\[SBW\]\s*/i, /^Superb Warfare\b/i],
  [/^\[TaCZ\]\s*/i, /^Timeless and Classics Zero\b/i],
];

const LOADER_WORDS =
  "(?:(?:Neo)?Forge|Neoforge|Forge|Fabric|Quilt)(?:\\s*(?:\\/|\\||&|,|\\band\\b)\\s*(?:(?:Neo)?Forge|Neoforge|Forge|Fabric|Quilt|Neo))*";

const BRACKET_SUFFIX_RE = new RegExp(
  `\\s*(?:-|—|–)?\\s*\\[\\s*(?:${LOADER_WORDS}(?:\\s+Edition)?|Neo\\/Forge|Forge\\/Neo\\/Fabric|Mod\\s+Edition|1\\.\\d[0-9.\\s-]*ONLY)\\s*\\]`,
  "gi",
);

const PAREN_SUFFIX_RE = new RegExp(
  `\\s*(?:-|—|–)?\\s*\\(\\s*(?:\\(\\s*Neo\\s*\\)\\s*Forge|${LOADER_WORDS})\\s*\\)`,
  "gi",
);

/**
 * Derive a clean card/list title by stripping redundant loader tags and
 * platform suffixes while keeping short disambiguating prefixes like [TaCZ].
 * The full original mod name stays in tooltips and the detail drawer.
 */
export function displayName(rawName: string): string {
  let out = rawName.trim();
  if (!out) return out;

  // Strip leading loader/status tags like [NEOFORGE], [UNOFFICIAL], [FORGE], [FABRIC]
  out = out.replace(/^(?:\[(?:NEOFORGE|FORGE|FABRIC|UNOFFICIAL)\]\s*)+/i, "");

  // Normalize [TACZ Addons] -> [TaCZ] so gunpack origin remains clear without clunky wording
  out = out.replace(/^\[TACZ\s+Addons\]\s*/i, "[TaCZ] ");

  // Strip code-prefix pipe prefixes like "[LC²H] | " and "[QAPI] | "
  out = out.replace(/^\[[^\]|]{2,10}\]\s*\|\s*/i, "");

  // Strip redundant leading acronym tags when the expanded title immediately follows
  for (const [prefixRe, bodyRe] of REDUNDANT_PREFIX_RULES) {
    if (prefixRe.test(out)) {
      const stripped = out.replace(prefixRe, "");
      if (bodyRe.test(stripped)) {
        out = stripped;
        break;
      }
    }
  }

  // Strip bracketed and parenthesized loader / version / edition tags
  out = out.replace(BRACKET_SUFFIX_RE, "");
  out = out.replace(PAREN_SUFFIX_RE, "");

  // Strip puzzle-piece loader tags & explicit trailing loader markers (preserving "... for Forge")
  out = out.replace(/\s*🧩\s*(?:\(\s*Neo\s*\)\s*Forge|NeoForge|Forge)\b/gi, "");
  out = out.replace(/\s+Unofficial\s+Port\b/gi, "");
  out = out.replace(/\s*\[\s*TaCZ\s*\]\s*$/i, "");
  out = out.replace(/\s*(?:-|–|—)\s*(?:\(\s*Neo\s*\)\s*Forge|NeoForge|Forge!)\s*$/i, "");
  out = out.replace(/\s+(?:Fabric\s*\/\s*Forge|Forge\s*\/\s*NeoForge)\s*$/i, "");

  // Strip loud promotional update suffixes after pipes like "| 6.0 UPDATE!"
  out = out.replace(/\s*\|\s*\d+(?:\.\d+)*\s+UPDATE!?\s*$/i, "");

  // Clean up any dangling separators or extra spaces left behind
  out = out.replace(/\s+(?:-|–|—|\|)\s*$/g, "");
  out = out.replace(/\s{2,}/g, " ").trim();

  return out || rawName.trim();
}
