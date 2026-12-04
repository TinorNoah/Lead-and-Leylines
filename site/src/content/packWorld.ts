import type { DualityMode } from "@/lib/preferences";

export type FracturedRealmNode = {
  id: string;
  dimensionId: string;
  name: string;
  tier: string;
  act: "Act I" | "Act II" | "Act III";
  keeperGate: string;
  leadSector: string;
  gridCoord: string;
  summary: string;
  x: number; // 0..100 spiral star chart X
  y: number; // 0..100 spiral star chart Y
  tx: number; // 0..100 tactical sector grid X
  ty: number; // 0..100 tactical sector grid Y
  spoiler?: boolean;
};

function spiralPoint(index: number, total: number): { x: number; y: number } {
  // Smooth golden-spiral outward path from Bastion Zero (center) to orbital moons (rim)
  const t = index / Math.max(1, total - 1);
  const angle = -Math.PI * 0.4 + t * Math.PI * 3.1;
  const radius = 8 + t * 35;
  return {
    x: Math.round((50 + radius * Math.cos(angle)) * 100) / 100,
    y: Math.round((50 + radius * Math.sin(angle)) * 100) / 100,
  };
}

const RAW_REALMS: Array<Omit<FracturedRealmNode, "x" | "y" | "tx" | "ty" | "gridCoord">> = [
  {
    id: "overworld",
    dimensionId: "minecraft:overworld",
    name: "Bastion Zero (Overworld)",
    tier: "Tier 0",
    act: "Act I",
    keeperGate: "Unlocked Day 1 · Safe zone within 96m",
    leadSector: "SECTOR A-00",
    summary: "Rare Lost Cities ruins, Towns & Towers, Create starter shafts, and four Easy NPC hub liaisons.",
  },
  {
    id: "lostcity",
    dimensionId: "lostcities:lostcity",
    name: "The Lost Metropolis",
    tier: "Tier 1",
    act: "Act I",
    keeperGate: "Defeat The Iron Colossus",
    leadSector: "SECTOR A-01",
    summary: "Dense sunken skyscrapers, TaCZ gun benches, MI Steam Foundries, and Marvel Suit Table.",
  },
  {
    id: "twilight",
    dimensionId: "twilightforest:twilight_forest",
    name: "The Twilight Forest",
    tier: "Tier 2",
    act: "Act I",
    keeperGate: "Defeat Arion of the Canopy",
    leadSector: "SECTOR B-02",
    summary: "Eternal twilight canopies, Twilight Endgame's Final Castle, dragons, and Ars Nouveau source rituals.",
  },
  {
    id: "nether",
    dimensionId: "minecraft:the_nether",
    name: "The Nether",
    tier: "Tier 3",
    act: "Act I",
    keeperGate: "Defeat Eldorath",
    leadSector: "SECTOR C-03",
    summary: "BetterNether & Incendium brimstone vaults, crude oil pockets, and Collision #1 Nether Breach.",
  },
  {
    id: "demon-dungeon",
    dimensionId: "neovitae:dungeon",
    name: "Neo Vitae Demon Dungeon",
    tier: "Tier 3",
    act: "Act I",
    keeperGate: "Defeat Eldorath",
    leadSector: "SECTOR C-04",
    summary: "Labyrinthine blood-ritual vaults powering Tier 3 fiery reagents and crimson catalysts.",
  },
  {
    id: "deeper-down",
    dimensionId: "spectrum:deeper_down",
    name: "Spectrum Deeper Down",
    tier: "Tier 4",
    act: "Act I",
    keeperGate: "Defeat Zoranth",
    leadSector: "SECTOR D-05",
    summary: "Subterranean chromatic veins, onyx shards, and AE2 / Refined Storage controller progression.",
  },
  {
    id: "otherside",
    dimensionId: "deeperdarker:otherside",
    name: "The Otherside (Deep Dark)",
    tier: "Tier 4",
    act: "Act I",
    keeperGate: "Defeat Zoranth",
    leadSector: "SECTOR D-06",
    summary: "Deeper and Darker's sculk abyss, Reinforced Echo Shards, and Qliphoth Awakening gates.",
  },
  {
    id: "the-end",
    dimensionId: "minecraft:the_end",
    name: "The End (Collapsed Horizon)",
    tier: "Tiers 4–5",
    act: "Act I",
    keeperGate: "Elvenite Paladin → Vaedric",
    leadSector: "SECTOR E-07",
    summary: "BetterEnd, Nullscape, Mekanism Polonium lines, SKY ACES F-22 hangars, and the Anchor Twist.",
  },
  {
    id: "starlight",
    dimensionId: "eternal_starlight:starlight",
    name: "Eternal Starlight",
    tier: "Tier 6",
    act: "Act II",
    keeperGate: "Defeat The Calamities",
    leadSector: "CLASSIFIED F-08",
    summary: "Alien starlit wilderness unlocked after Act I failure; Aethersent alloys & Time Wand.",
    spoiler: true,
  },
  {
    id: "conservatory",
    dimensionId: "spectrum:the_conservatory",
    name: "Spectrum Conservatory",
    tier: "Tier 7",
    act: "Act II",
    keeperGate: "Defeat Sanghor",
    leadSector: "CLASSIFIED F-09",
    summary: "Endgame chromatic sanctuary feeding Seals X–XII and Sovereign's Crown.",
    spoiler: true,
  },
  {
    id: "hbm-orbit",
    dimensionId: "reinhardtshbm:orbit",
    name: "Earth Orbit Station",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-10",
    summary: "Zero-gravity orbital staging frame for deep-space rocket launches and Singulo relays.",
    spoiler: true,
  },
  {
    id: "hbm-mun",
    dimensionId: "reinhardtshbm:mun",
    name: "Mun",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-11",
    summary: "Tidal cratered moon rich in Helium-3 veins and starter orbital alloy regolith.",
    spoiler: true,
  },
  {
    id: "hbm-minmus",
    dimensionId: "reinhardtshbm:minmus",
    name: "Minmus",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-12",
    summary: "Crystalline brine flats supplying cryogenic propellants and light vacuum frames.",
    spoiler: true,
  },
  {
    id: "hbm-duna",
    dimensionId: "reinhardtshbm:duna",
    name: "Duna",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-13",
    summary: "Rust-storm desert world yielding Desh ingots and mid-orbit Ark thruster cores.",
    spoiler: true,
  },
  {
    id: "hbm-ike",
    dimensionId: "reinhardtshbm:ike",
    name: "Ike",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-14",
    summary: "Tidal shepherd moon in Duna orbit rich in dense heavy-metal isotopes.",
    spoiler: true,
  },
  {
    id: "hbm-dres",
    dimensionId: "reinhardtshbm:dres",
    name: "Dres",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-15",
    summary: "Deep belt dwarf body harvested for precision Schrabidium and neutron reflectors.",
    spoiler: true,
  },
  {
    id: "hbm-eve",
    dimensionId: "reinhardtshbm:eve",
    name: "Eve",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-16",
    summary: "High-gravity purple super-world with dense atmospheric pressure cores.",
    spoiler: true,
  },
  {
    id: "hbm-laythe",
    dimensionId: "reinhardtshbm:laythe",
    name: "Laythe",
    tier: "Tier 8",
    act: "Act III",
    keeperGate: "Forge Sovereign's Crown",
    leadSector: "ORBITAL G-17",
    summary: "Tidal oceanic moon housing Ark cooling condensers and synthetic fusion isotopes.",
    spoiler: true,
  },
  {
    id: "hbm-moho",
    dimensionId: "reinhardtshbm:moho",
    name: "Moho",
    tier: "Tier 9",
    act: "Act III",
    keeperGate: "Zero-Point Purge Preparation",
    leadSector: "ORBITAL G-18",
    summary: "Scorched inner-orbit forge sphere radiating solar plasma for Ark subsystems.",
    spoiler: true,
  },
  {
    id: "hbm-tekto",
    dimensionId: "reinhardtshbm:tekto",
    name: "Tekto",
    tier: "Tier 9",
    act: "Act III",
    keeperGate: "Zero-Point Purge Preparation",
    leadSector: "ORBITAL G-19",
    summary: "Polymer-haze outer moon supplying exotic solvents and Singulo containment lattices.",
    spoiler: true,
  },
  {
    id: "hbm-thatmo",
    dimensionId: "reinhardtshbm:thatmo",
    name: "Thatmo",
    tier: "Tier 9",
    act: "Act III",
    keeperGate: "Omniversal Recompiler Core",
    leadSector: "ORBITAL G-20",
    summary: "Frozen outermost frontier anchoring the final Ark navigation assembly.",
    spoiler: true,
  },
];

const COLS_7 = ["A", "B", "C", "D", "E", "F", "G"] as const;

export const FRACTURED_REALMS: FracturedRealmNode[] = RAW_REALMS.map((realm, idx) => {
  const sp = spiralPoint(idx, RAW_REALMS.length);
  const col = idx % 7;
  const row = Math.floor(idx / 7);
  return {
    ...realm,
    gridCoord: `${COLS_7[col]!}-${row + 1}`,
    tx: Math.round((11 + col * 13) * 100) / 100,
    ty: Math.round((22 + row * 28) * 100) / 100,
    x: sp.x,
    y: sp.y,
  };
});

export type KeeperBestiaryEntry = {
  id: string;
  name: string;
  tier: string;
  realm: string;
  advancementId: string;
  threatClass: string;
  arcanaTitle: string;
  lore: string;
  spoiler?: boolean;
};

export const KEEPER_BESTIARY: KeeperBestiaryEntry[] = [
  {
    id: "iron-colossus",
    name: "The Iron Colossus",
    tier: "Tier 1",
    realm: "Lost Metropolis Gate",
    advancementId: "armageddon_mod:the_iron_keeper",
    threatClass: "THREAT I // ARMOR SIEGE",
    arcanaTitle: "I · The Bound Forgemaster",
    lore: "Stationed over Bastion Zero's ruined highway piers, jamming pre-fracture smelters until shattered with brass-forged firepower.",
  },
  {
    id: "goblin-lord",
    name: "The Goblin Lord",
    tier: "Tier 1",
    realm: "Terra-Prime Outposts",
    advancementId: "armageddon_mod:the_gold_keeper",
    threatClass: "THREAT II // HOARD COMMANDER",
    arcanaTitle: "II · The Gilded Sovereign",
    lore: "Hoards early relic alloy and gates Apotheosis Frontier progression across Overworld ruins.",
  },
  {
    id: "arion",
    name: "Arion",
    tier: "Tier 2",
    realm: "Twilight Forest Gate",
    advancementId: "armageddon_mod:the_emerald_keeper",
    threatClass: "THREAT III // CANOPY WARDEN",
    arcanaTitle: "III · Knight of Verdant Veils",
    lore: "Guardian anchoring Twilight Forest roots beside Wilden groves; yields the Relic needed for Emerald-tier arms.",
  },
  {
    id: "eldorath",
    name: "Eldorath",
    tier: "Tier 3",
    realm: "Nether & Demon Dungeon Gate",
    advancementId: "armageddon_mod:overworld_conqueror",
    threatClass: "THREAT IV // CRUCIBLE TRIGGER",
    arcanaTitle: "IV · Warden of the Breach",
    lore: "Defeating Eldorath unseals brimstone depths, activates Apothic Ascent, and triggers Live Collision #1.",
  },
  {
    id: "zoranth",
    name: "Zoranth",
    tier: "Tier 4",
    realm: "Otherside & Deeper Down",
    advancementId: "armageddon_mod:the_netherite_keeper",
    threatClass: "THREAT V // ABYSSAL SENTINEL",
    arcanaTitle: "V · Sovereign of Deep Sculk",
    lore: "Pins the chromatic abyss and guards Reinforced Echo Shards needed for AE2/RS digital cores.",
  },
  {
    id: "elvenite-paladin",
    name: "Elvenite Paladin",
    tier: "Tier 4",
    realm: "The End Portal Gate",
    advancementId: "armageddon_mod:the_elvenite_keeper",
    threatClass: "THREAT VI // CITADEL GUARD",
    arcanaTitle: "VI · The Light-Sworn Spear",
    lore: "Final sentinel before the Collapsed End Horizon; required for Apothic Summit and Empowered Eyes of Fracture.",
  },
  {
    id: "vaedric",
    name: "Vaedric",
    tier: "Tier 5",
    realm: "The End & Astral Horizon",
    advancementId: "armageddon_mod:the_voiderite_keeper",
    threatClass: "THREAT VII // VOID DUELIST",
    arcanaTitle: "VII · Fallen Wanderer",
    lore: "Guards Voiderite gear tiers and the Key of Doom recipe before the Six Keystones overload the Anchor.",
  },
  {
    id: "calamities",
    name: "The Calamities",
    tier: "Tier 6",
    realm: "Eternal Starlight Gate",
    advancementId: "armageddon_mod:the_cataclysm_keeper",
    threatClass: "CLASSIFIED // HARDMODE VIII",
    arcanaTitle: "VIII · Starlight Harbingers",
    lore: "Unleashed after Act I Anchor Collapse; guards Eternal Starlight, Time Wands, and Seals I–IX.",
    spoiler: true,
  },
  {
    id: "sanghor",
    name: "Sanghor",
    tier: "Tier 7",
    realm: "Spectrum Conservatory",
    advancementId: "armageddon_mod:the_blood_keeper",
    threatClass: "CLASSIFIED // APEX BLOOD IX",
    arcanaTitle: "IX · Lord of Scarlet Rings",
    lore: "Holds Bloody Ingots and the Conservatory veil required to awaken Sovereign's Crown.",
    spoiler: true,
  },
  {
    id: "nyxaris-zenith",
    name: "Zoranth Zenith & Nyxaris",
    tier: "Tiers 7–9",
    realm: "Gauntlet of Rupture → Ark",
    advancementId: "lead_leylines:act3_omniversal_victory",
    threatClass: "CLASSIFIED // OMEGA X",
    arcanaTitle: "X · The Crown & The Purge",
    lore: "Final dominion bosses barring Zero-Point Purge and the Omniversal Recompiler Core.",
    spoiler: true,
  },
];

export type QuizQuestion = {
  id: string;
  leadPrompt: string;
  leylinePrompt: string;
  leadChoice: { title: string; detail: string };
  leylineChoice: { title: string; detail: string };
};

export const DOCTRINE_QUIZ: QuizQuestion[] = [
  {
    id: "base",
    leadPrompt: "01 // SELECT PRIMARY OPERATIONS BASE",
    leylinePrompt: "I · Choose Your Sanctuary",
    leadChoice: {
      title: "Humming Brass Foundry & Gun Bunker",
      detail: "Create shafts spinning beside MI blast furnaces and ammo benches.",
    },
    leylineChoice: {
      title: "Lantern-Lit Ruined Observatory",
      detail: "Source pedestals, enchanted libraries, and twilight portals.",
    },
  },
  {
    id: "weapon",
    leadPrompt: "02 // SELECT STANDARD ISSUE ENGAGEMENT",
    leylinePrompt: "II · How Do You Face Keepers?",
    leadChoice: {
      title: "Ballistics & Precision Iron",
      detail: "TaCZ rifles, Point Blank Optics, and Epic Fight poise counters.",
    },
    leylineChoice: {
      title: "Inscribed Spells & Apothic Blades",
      detail: "Ars glyphs, Iron's Spells scrolls, and socketed relic swords.",
    },
  },
  {
    id: "logistics",
    leadPrompt: "03 // SELECT MATERIAL ROUTING TOPOLOGY",
    leylinePrompt: "III · How Shall Loot Flow?",
    leadChoice: {
      title: "Digital AE2 Cables & Automated Ore Drills",
      detail: "Deterministic ME autocrafting networks and turbine grids.",
    },
    leylineChoice: {
      title: "Bound Vaults & Chromatic Mirrors",
      detail: "Sophisticated backpacks, Starbuncles, and Fluix matrix shrines.",
    },
  },
];

export const QUIZ_RECOMMENDATIONS: Record<
  DualityMode,
  {
    headline: string;
    summary: string;
    firstQuestChapter: string;
    starterModFiles: string[];
  }
> = {
  lead: {
    headline: "Lead Doctrine Recommended",
    summary:
      "Start at Bastion Zero with rotary Create kinetics, steam metallurgy in Modern Industrialization, and TaCZ firearms before scaling into AE2 & SKY ACES.",
    firstQuestChapter: "Act I: Fallen Metropolis & Steam Age (`getting_started` -> `steam_age`)",
    starterModFiles: [
      "create.pw.toml",
      "modern-industrialization.pw.toml",
      "timeless-and-classics-zero.pw.toml",
      "applied-energistics-2.pw.toml",
      "mekanism.pw.toml",
    ],
  },
  leyline: {
    headline: "Leyline Codex Recommended",
    summary:
      "Awaken arcane glyphs in Ars Nouveau, gather Iron's Spells grimoires, break into The Twilight Forest through Arion, and master Spectrum & Apotheosis.",
    firstQuestChapter: "Act I: The Verdant Veil & Arcane Schools (`act1_verdant_veil` -> `magic_arcane_schools`)",
    starterModFiles: [
      "ars-nouveau.pw.toml",
      "irons-spells-n-spellbooks.pw.toml",
      "apotheosis.pw.toml",
      "the-twilight-forest.pw.toml",
      "spectrum.pw.toml",
    ],
  },
};

export type ChangelogReleaseEntry = {
  version: string;
  date: string;
  headline: string;
  added: string[];
  changed: string[];
  fixed: string[];
  removed: string[];
};

export const CHANGELOG_ENTRIES: ChangelogReleaseEntry[] = [
  {
    version: "0.3.0",
    date: "2026-11-30",
    headline: "Fractured Realities & Three-Act Campaign Arrival",
    added: [
      "Deeper and Darker (The Otherside), Eternal Starlight, L_Ender's Cataclysm, Towns & Towers, Easy NPC, Marvel Superheroes, and In Control! spawn tuning.",
      "Full 9-group Fractured Realities FTB Quests campaign (20 chapters, 177 quests), 29 KubeJS progression/lore items, and Lost Cities rarecities profile.",
      "Apotheosis Keeper-gated World Tiers (Frontier -> Pinnacle) and Useful Mods constellation chapter.",
    ],
    changed: ["Updated 60 mods to latest CurseForge releases while preserving pinned compatibility versions."],
    fixed: [
      "Upgraded [TaCZ] Refit to v0.06.1-HOTFIX, repaired Target Dummy textures, and shipped leylines_patches 0.2.5 (Sodium 0.8.14 bridge).",
      "Cleaned broken block tags in minecraft:needs_stone_tool and smartstock:farmer_harvestable.",
    ],
    removed: [],
  },
  {
    version: "0.2.10",
    date: "2026-11-27",
    headline: "Twilight Endgame & Singulo Factory Monitors",
    added: ["Twilight Endgame featuring Ruler of the Land at the Twilight Forest Final Castle."],
    changed: ["Updated Singulo from 0.20.0 to 0.21.1 with Jade/WTHIT machine support and JEI null-recipe resilience."],
    fixed: [],
    removed: [],
  },
  {
    version: "0.2.9",
    date: "2026-11-21",
    headline: "Protocol Fixes & Apothic Gem Determinism",
    added: [],
    changed: [],
    fixed: [
      "Fixed first-join Network Protocol Error, Jade MI machine tooltips, and Create Connected rejoin persistence (leylines_patches 0.2.4).",
      "Locked Iron's Apothic staff/gun gem stats against random collision with Fallen Gems & Affixes.",
      "Fixed blank guide book icons in Animal Pens, BetterNether, Industrial Foregoing, Iron's Spells, and Twilight Delight.",
    ],
    removed: [],
  },
  {
    version: "0.2.8",
    date: "2026-11-20",
    headline: "CelesTech Arrival & NeoForge 21.1.267",
    added: ["CelesTech alpha: star-harvesting tech tree, asteroid mining rockets, implants, and Overworld ores."],
    changed: [
      "Moved loader to NeoForge 21.1.267, updated MI to 2.5.13, BK's Armaments/Poise/Weapon Skills, and leylines_patches 0.2.3.",
    ],
    fixed: ["Resolved client load crash triggered by Sophisticated Tactical Backpacks' TaCZ HUD hook."],
    removed: [],
  },
  {
    version: "0.2.7",
    date: "2026-11-14",
    headline: "Player Animation Alignment",
    added: ["Player Animation Library 1.1.6 for Hephaestus Tools 1.0.12 compatibility."],
    changed: [],
    fixed: [],
    removed: ["Ice and Fire CE x Epic Fight Armor Compat (incompatible with Ice and Fire CE 2.2+)."],
  },
];
