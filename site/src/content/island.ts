import type { Shot } from "@/island/world";
import type { DualityMode } from "@/lib/preferences";

type Framing = Pick<Shot, "at" | "yaw" | "el" | "size" | "sway">;
type Point = [x: number, height: number, z: number];

export type IslandPlace = {
  title: string;
  text: string;
  shot: Framing;
  /** Where the place's label floats on the overview. */
  pin: Point;
};

export type IslandSystem = { id: string; modFiles: string[] } & Record<DualityMode, IslandPlace>;

/** The six systems, each with a place in the town and one in the night world below it. */
export const ISLAND_SYSTEMS: IslandSystem[] = [
  {
    id: "automation",
    modFiles: ["create.pw.toml", "modern-industrialization.pw.toml", "mekanism.pw.toml", "oritech.pw.toml"],
    lead: {
      title: "Automation",
      text: "Start with a water wheel and a few belts. Work up through steam, electric and oil to nuclear reactors, with trains carrying the goods.",
      shot: { at: [-11, 9, -6], yaw: 5, el: 31, size: 48 },
      pin: [-14, 22, -11],
    },
    leyline: {
      title: "Clockwork",
      text: "Brass gears turn beside the foundries, and pressure does what bare hands can’t. It’s how you make metals nothing else can.",
      shot: { at: [-25, 13, -23], yaw: 118, el: 21, size: 40 },
      pin: [-25, 27, -24],
    },
  },
  {
    id: "firearms",
    modFiles: [
      "timeless-and-classics-zero.pw.toml",
      "vics-point-blank.pw.toml",
      "superb-warfare.pw.toml",
      "fighter-jets-overhaul.pw.toml",
    ],
    lead: {
      title: "Firearms",
      text: "Rifles you build and tune at a gun bench, sci-fi weapons, tanks and fighter jets. The targets don’t mind.",
      shot: { at: [23, 3, 18], yaw: 35, el: 42, size: 34 },
      pin: [23, 9, 18],
    },
    leyline: {
      title: "Powder and lead",
      text: "When wards fail, bring a rifle. You can enchant guns too, and there are dragons to point them at.",
      shot: { at: [28, 7, -20], yaw: -66, el: 24, size: 36 },
      pin: [24, 19, -26],
    },
  },
  {
    id: "combat",
    modFiles: [
      "epic-fight-mod.pw.toml",
      "simply-swords.pw.toml",
      "lendercataclysm.pw.toml",
      "armageddon.pw.toml",
    ],
    lead: {
      title: "Combat",
      text: "Fights have dodges, stances and directional swings. The first big test is the Iron Colossus.",
      shot: { at: [-4, 11, -31], yaw: 184, el: 17, size: 42 },
      pin: [-3, 29, -31],
    },
    leyline: {
      title: "Blades",
      text: "Greatswords, katanas, spears and glaives. Learn the timing before you meet a Keeper, because they already know it.",
      shot: { at: [-23, 11, 21], yaw: 45, el: 21, size: 40 },
      pin: [-23, 28, 21],
    },
  },
  {
    id: "magic",
    modFiles: [
      "ars-nouveau.pw.toml",
      "irons-spells-n-spellbooks.pw.toml",
      "apotheosis.pw.toml",
      "spectrum.pw.toml",
    ],
    lead: {
      title: "Gems and affixes",
      text: "Socket gems into swords, staffs and guns. Apotheosis raises the danger, and the loot, as you beat Keepers.",
      shot: { at: [22, 9, 0], yaw: -36, el: 28, size: 40 },
      pin: [21, 27, 0],
    },
    leyline: {
      title: "Spellcraft",
      text: "Write your own spells one glyph at a time, collect spellbooks, or go further and try blood rituals.",
      shot: { at: [23, 7, 20], yaw: -45, el: 31, size: 38 },
      pin: [23, 17, 20],
    },
  },
  {
    id: "storage",
    modFiles: ["applied-energistics-2.pw.toml", "sophisticated-backpacks.pw.toml", "xnet.pw.toml"],
    lead: {
      title: "Storage",
      text: "Chests first, then backpacks, then one searchable network that crafts what you ask for.",
      shot: { at: [-22, 9, 19], yaw: 42, el: 31, size: 46 },
      pin: [-24, 15, 18],
    },
    leyline: {
      title: "Vaults",
      text: "Carry linked vaults between realms, then let crystal networks keep the lot in order.",
      shot: { at: [29, 11, -3], yaw: -26, el: 24, size: 38 },
      pin: [29, 25, -5],
    },
  },
  {
    id: "farming",
    modFiles: ["farmers-delight.pw.toml", "pams-harvestcraft-2-crops.pw.toml", "ecliptic-seasons.pw.toml"],
    lead: {
      title: "Farming",
      text: "Twenty-four seasonal terms change the weather and what will grow. Cook what you pick, by hand or by machine.",
      shot: { at: [1, 5, 19], yaw: 20, el: 38, size: 38 },
      pin: [7, 21, 13],
    },
    leyline: {
      title: "Harvest and hearth",
      text: "Frost creeps in with the season. Keep the stove lit and pack a good meal before you leave.",
      shot: { at: [1, 5, 22], yaw: -14, el: 33, size: 36 },
      pin: [-5, 8, 24],
    },
  },
];

type Column = "l" | "r";
const pair = (lead: Framing, leyline: Framing, side: Column): Record<"wide" | "phone", [Shot, Shot]> => {
  const wide = (s: Framing): Shot => ({ ...s, cx: side === "l" ? 0.675 : 0.315, cy: 0.53, side });
  const phone = (s: Framing): Shot => {
    const whole = s.size > 100;
    return { ...s, size: s.size * (whole ? 1.06 : 1.12), cx: 0.5, cy: whole ? 0.535 : 0.58, side: null };
  };
  return { wide: [wide(lead), wide(leyline)], phone: [phone(lead), phone(leyline)] };
};

/** Camera framings by section id. The text sits in the opposite column. */
export const ISLAND_SHOTS: Record<string, Record<"wide" | "phone", [Shot, Shot]>> = {
  hero: pair(
    { at: [2, 0, 4], yaw: 27, el: 29, size: 130, sway: 0.13 },
    { at: [2, 9, 2], yaw: -24, el: 24, size: 126, sway: 0.13 },
    "l",
  ),
  map: pair(
    { at: [0, 4, 2], yaw: 8, el: 48, size: 118, sway: 0.05 },
    { at: [0, 6, 2], yaw: 8, el: 44, size: 122, sway: 0.05 },
    "l",
  ),
  ring: pair(
    { at: [57, -9, 0], yaw: -20, el: 13, size: 50, sway: 0.06 },
    { at: [57, -9, 0], yaw: 18, el: 13, size: 50, sway: 0.06 },
    "r",
  ),
  depot: pair(
    { at: [5, 5, 34], yaw: -24, el: 41, size: 30 },
    { at: [4, 6, 35], yaw: -14, el: 27, size: 32 },
    "l",
  ),
  end: pair(
    { at: [0, -2, 0], yaw: -96, el: 24, size: 116, sway: 0.2 },
    { at: [0, 8, 0], yaw: -100, el: 20, size: 122, sway: 0.2 },
    "l",
  ),
  ...Object.fromEntries(ISLAND_SYSTEMS.map((s) => [s.id, pair(s.lead.shot, s.leyline.shot, "l")])),
};

export type IslandRealm = {
  id: string;
  name: string;
  tier: string;
  /** What opens it, as enforced by pack/kubejs/server_scripts/dimension_locks_and_collisions.js. */
  gate: string;
  text: string;
  /** Portrait in /art/keepers, when a Keeper guards the way. */
  keeper?: string;
  /** Late-game realms stay hidden until the visitor asks for them. */
  spoiler?: boolean;
  /** Top, left and right faces of the realm's cube button. */
  cube: [string, string, string];
};

const CROWN = "Forge Sovereign’s Crown";
export const ISLAND_REALMS: IslandRealm[] = [
  {
    id: "overworld",
    tier: "Tier 0",
    name: "Overworld",
    gate: "Open from day one",
    text: "Eight survivors run a research station around a strange stone. At 03:15 a ferry bell rings under the floor. Ask Vance for the night watch.",
    cube: ["#97a04e", "#8a6442", "#6d4e33"],
  },
  {
    id: "twilight",
    tier: "Tier 2",
    name: "The Twilight Forest",
    gate: "Beat Arion",
    text: "Dark canopies, dragons, the Final Castle and Ars Nouveau source rituals.",
    keeper: "arion",
    cube: ["#4a9068", "#2f6d56", "#235244"],
  },
  {
    id: "nether",
    tier: "Tier 3",
    name: "The Nether",
    gate: "Beat Eldorath",
    text: "Hunt fire dragons among the brimstone. Watch for the Gate of Hades over the lava sea if you take Ilse’s Underworld survey.",
    keeper: "eldorath",
    cube: ["#ff8a2a", "#8a3831", "#5f2422"],
  },
  {
    id: "demon-dungeon",
    tier: "Tier 3",
    name: "Neo Vitae Demon Dungeon",
    gate: "Beat Eldorath",
    text: "A labyrinth of blood-ritual vaults.",
    keeper: "eldorath",
    cube: ["#d0303a", "#5a444c", "#3d2d34"],
  },
  {
    id: "deeper-down",
    tier: "Tier 4",
    name: "Spectrum Deeper Down",
    gate: "Beat Zoranth",
    text: "Underground veins of coloured crystal and onyx shards.",
    keeper: "zoranth",
    cube: ["#9fe0ff", "#e0559a", "#4a5262"],
  },
  {
    id: "otherside",
    tier: "Tier 4",
    name: "The Otherside",
    gate: "Beat Zoranth",
    text: "Deeper and Darker’s sculk abyss, home of Reinforced Echo Shards.",
    keeper: "zoranth",
    cube: ["#35d6d0", "#174a55", "#0f3540"],
  },
  {
    id: "the-end",
    tier: "Tier 5",
    name: "The End",
    gate: "Beat the Elvenite Paladin",
    text: "BetterEnd and Nullscape terrain, and the end of the first act.",
    keeper: "elvenite-paladin",
    cube: ["#e8e5b0", "#bdb97e", "#3a2f4c"],
  },
  {
    id: "starlight",
    tier: "Tier 6",
    spoiler: true,
    name: "Eternal Starlight",
    gate: "Beat The Calamities",
    text: "A starlit wilderness that opens in Act II, with Aethersent alloys and the Time Wand.",
    keeper: "calamities",
    cube: ["#d6e8fa", "#6f9fe0", "#3c5a86"],
  },
  {
    id: "conservatory",
    tier: "Tier 7",
    spoiler: true,
    name: "Spectrum Conservatory",
    gate: "Beat Sanghor",
    text: "An endgame sanctuary of colour that feeds Sovereign’s Crown.",
    keeper: "sanghor",
    cube: ["#eee6d0", "#6d9a5a", "#4a7040"],
  },
  {
    id: "hbm-orbit",
    tier: "Tier 8",
    spoiler: true,
    name: "Earth Orbit Station",
    gate: CROWN,
    text: "A zero-gravity platform for launching deep-space rockets.",
    cube: ["#e6e8e6", "#2f5f9a", "#9aa2a6"],
  },
  {
    id: "hbm-mun",
    tier: "Tier 8",
    spoiler: true,
    name: "Mun",
    gate: CROWN,
    text: "A cratered moon rich in helium-3.",
    cube: ["#b6b4ae", "#8f8e8a", "#6b6a67"],
  },
  {
    id: "hbm-minmus",
    tier: "Tier 8",
    spoiler: true,
    name: "Minmus",
    gate: CROWN,
    text: "Crystalline brine flats that supply cryogenic propellants.",
    cube: ["#c4eedd", "#9fd8c4", "#6ea893"],
  },
  {
    id: "hbm-duna",
    tier: "Tier 8",
    spoiler: true,
    name: "Duna",
    gate: CROWN,
    text: "A desert of rust storms, and the source of Desh ingots.",
    cube: ["#cf7142", "#b5532f", "#8a3c20"],
  },
  {
    id: "hbm-ike",
    tier: "Tier 8",
    spoiler: true,
    name: "Ike",
    gate: CROWN,
    text: "Duna’s moon, rich in dense heavy-metal isotopes.",
    cube: ["#8b898a", "#6b6a6c", "#4d4c4e"],
  },
  {
    id: "hbm-dres",
    tier: "Tier 8",
    spoiler: true,
    name: "Dres",
    gate: CROWN,
    text: "A dwarf body in the deep belt, mined for Schrabidium.",
    cube: ["#b4a79b", "#8c7f72", "#695e54"],
  },
  {
    id: "hbm-eve",
    tier: "Tier 8",
    spoiler: true,
    name: "Eve",
    gate: CROWN,
    text: "A purple super-world with high gravity and a dense atmosphere.",
    cube: ["#9478b6", "#5a3f78", "#3d2a5a"],
  },
  {
    id: "hbm-laythe",
    tier: "Tier 8",
    spoiler: true,
    name: "Laythe",
    gate: CROWN,
    text: "An ocean moon with synthetic fusion isotopes.",
    cube: ["#f0f4f2", "#2f6fa8", "#cdbb86"],
  },
  {
    id: "hbm-moho",
    tier: "Tier 9",
    spoiler: true,
    name: "Moho",
    gate: CROWN,
    text: "A scorched world on the innermost orbit.",
    cube: ["#ff8a2a", "#83604a", "#553a2d"],
  },
  {
    id: "hbm-tekto",
    tier: "Tier 9",
    spoiler: true,
    name: "Tekto",
    gate: CROWN,
    text: "An outer moon under polymer haze, with exotic solvents.",
    cube: ["#e6c878", "#c9a04a", "#8a6a28"],
  },
  {
    id: "hbm-thatmo",
    tier: "Tier 9",
    spoiler: true,
    name: "Thatmo",
    gate: CROWN,
    text: "The frozen outer frontier.",
    cube: ["#f2f8fa", "#bfd6de", "#8ba9b4"],
  },
];
