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
