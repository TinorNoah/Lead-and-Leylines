export const topics = [
  ["Items and gear", "resources"],
  ["Resources, machines and logistics", "automation"],
  ["Abilities and progression", "magic"],
  ["Creatures and NPCs", "mobs"],
  ["Bosses, raids and events", "bosses"],
  ["Dimensions, biomes and structures", "exploration"],
  ["Weapons and vehicles", "weapons"],
  ["Companions, mounts and golems", "transport"],
  ["Food and farming", "farming"],
  ["Lore and guidance", "info"],
  ["Integrations", "applied-energistics"],
  ["Technical behaviour", "performance"],
  ["Needs a runtime test", "stability"],
];

export function anchor(title: string) {
  return title.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
}

export function referenceUrl(params: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) query.set(key, String(value));
  }
  return query.size ? `/reference?${query}` : "/reference";
}

export function kindLabel(kind: string) {
  const label = kind.replaceAll("-", " ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export const queryLimit = 160;

export const collections = [
  ["dimension", "Dimensions"], ["boss", "Bosses"], ["structure", "Structures"],
  ["weapon", "Weapons"], ["enchantment", "Enchantments"], ["biome", "Biomes"],
  ["spell", "Spells"], ["gun", "Guns"], ["entity", "Mobs"], ["effect", "Effects"],
  ["ritual", "Rituals"], ["gem", "Gems"], ["affix", "Affixes"], ["skill", "Skills"],
  ["item", "Items"], ["block", "Blocks"], ["gateway", "Gateways"],
];

export function collectionQuery(text: string) {
  const term = text.toLowerCase().trim().replace(/^(?:(?:list|show|find)(?: me)? )?(?:all )?(?:the )?/, "")
    .replace(/ in (?:this |the )?(?:mod)?pack$/, "");
  for (const [kind, label] of collections) {
    const plural = label.toLowerCase();
    if (term === kind || term === plural) return { kind, term: "" };
    if (term.endsWith(" " + plural)) return { kind, term: term.slice(0, -plural.length - 1) };
    if (term.startsWith(plural + " in ")) return { kind, term: term.slice(plural.length + 4) };
  }
}

export function recordLabel(id: string) {
  return id.slice(id.indexOf(":") + 1).replace(/[_/]+/g, " ").replace(/\b[a-z]/g, c => c.toUpperCase());
}
