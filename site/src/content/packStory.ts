import { PILLAR_MEDIA_SLOTS } from "@/lib/mediaSlots";

export type HeroStat = {
  id: string;
  leadLabel: string;
  leylineLabel: string;
  value: string;
  detail: string;
};

export type PillarItem = {
  id: string;
  indexLead: string;
  indexLeyline: string;
  categorySlug: string;
  leadTitle: string;
  leylineTitle: string;
  leadSummary: string;
  leylineSummary: string;
  highlightTags: string[];
  modFiles: string[];
  screenshotSlot: string;
  screenshotAlt: string;
};

export type ProgressionStage = {
  id: string;
  tiers: string;
  actLabel: string;
  leadTitle: string;
  leylineTitle: string;
  keepers: string[];
  dimensions: string[];
  systems: string[];
  capstone: string;
  spoiler?: boolean;
};

export type LauncherGuide = {
  id: "atlauncher" | "prism" | "curseforge";
  name: string;
  badge: string;
  statusNote: string;
  steps: string[];
};

export type FaqEntry = {
  q: string;
  a: string;
};

export const CAMPAIGN_METRICS = {
  chapters: 20,
  quests: 177,
  chapterGroups: 9,
  tiers: 10,
  dimensionsCount: "20+",
  paths: 2,
  ramStandard: "8–9 GB",
  ramHigh: "10–12 GB",
  javaVersion: "Java 21",
  customKubejsItems: 29,
  loreLogs: 8,
};

export const PILLARS: PillarItem[] = [
  {
    id: "automation",
    indexLead: "SYS-01",
    indexLeyline: "I",
    categorySlug: "create",
    leadTitle: "Rotary & Mega-Factory Automation",
    leylineTitle: "Clockwork & Steel Alchemies",
    leadSummary:
      "Start with Create kinetic shafts, belts, and trains, then scale into Modern Industrialization Steam/Electric/Oil lines, Mekanism fission, and Oritech animated multiblocks.",
    leylineSummary:
      "Brass gears spin beside pressurized foundries while steam, crude oil, and nuclear reactions forge materials too dense for bare hands.",
    highlightTags: ["Create + Trains", "Modern Industrialization", "Mekanism & Oritech"],
    modFiles: [
      "create.pw.toml",
      "modern-industrialization.pw.toml",
      "mekanism.pw.toml",
      "oritech.pw.toml",
    ],
    // Drop-in capture slot: /public/screens/pillar-automation.webp
    screenshotSlot: PILLAR_MEDIA_SLOTS.automation,
    screenshotAlt: "Monumental clockwork and steam factory hall with brass gears, copper conveyor belts, and pressurized turbines.",
  },
  {
    id: "firearms",
    indexLead: "SYS-02",
    indexLeyline: "II",
    categorySlug: "weapons",
    leadTitle: "Ballistic Firearms & Combat Vehicles",
    leylineTitle: "Powder, Lead & Warbirds",
    leadSummary:
      "Chamber tactical rifles in Timeless and Classics Zero (1.2.0 official), craft sci-fi arms in Vic's Point Blank, and field tanks or fighter jets through Superb Warfare and SKY ACES.",
    leylineSummary:
      "Where wards fail, precision rifles, enchanted gunsmithing, and sky-borne warcraft carve safe roads through cursed frontier ruins.",
    highlightTags: ["TaCZ 1.2.0", "Vic's Point Blank", "Superb Warfare & SKY ACES"],
    modFiles: [
      "timeless-and-classics-zero.pw.toml",
      "vics-point-blank.pw.toml",
      "superb-warfare.pw.toml",
      "sky-aces.pw.toml",
    ],
    // Drop-in capture slot: /public/screens/pillar-firearms.webp
    screenshotSlot: PILLAR_MEDIA_SLOTS.firearms,
    screenshotAlt: "Concrete military armory workbench with tactical rifles and optics looking out at a fighter aircraft silhouette.",
  },
  {
    id: "combat",
    indexLead: "SYS-03",
    indexLeyline: "III",
    categorySlug: "combat",
    leadTitle: "Kinetic Melee & Keeper Bosses",
    leylineTitle: "Blade Poise & Ancient Wardens",
    leadSummary:
      "Overhauled directional combat powered by Epic Fight, BK's Armaments, ParCool movement, Simply Swords, L_Ender's Cataclysm dungeons, and Armageddon Keeper gates.",
    leylineSummary:
      "Stances, dodges, and runic greatswords decide survival against Armageddon's Keepers, wandering dragons, and sunken leviathans.",
    highlightTags: ["Epic Fight + ParCool", "L_Ender's Cataclysm", "Armageddon Keepers"],
    modFiles: [
      "epic-fight-mod.pw.toml",
      "simply-swords.pw.toml",
      "lendercataclysm.pw.toml",
      "armageddon.pw.toml",
    ],
    // Drop-in capture slot: /public/screens/pillar-combat.webp
    screenshotSlot: PILLAR_MEDIA_SLOTS.combat,
    screenshotAlt: "Cloaked swordsman mid-dodge battling a towering armored obsidian colossus inside a ruined basalt arena.",
  },
  {
    id: "magic",
    indexLead: "SYS-04",
    indexLeyline: "IV",
    categorySlug: "magic",
    leadTitle: "Multi-School Arcana & Affix Forging",
    leylineTitle: "Spellcraft, Blood & Apothic Lore",
    leadSummary:
      "Combine Ars Nouveau programmable glyphs, Iron's Spells 'n Spellbooks grimoires, Neo Vitae blood rituals, Spectrum light manipulation, and Keeper-gated Apotheosis World Tiers.",
    leylineSummary:
      "Inscribe living spells, distill nocturnal pigments in Spectrum, socket apothic gems into staffs and guns alike, and survive the Summit.",
    highlightTags: ["Ars Nouveau", "Iron's Spells", "Apotheosis & Spectrum"],
    modFiles: [
      "ars-nouveau.pw.toml",
      "irons-spells-n-spellbooks.pw.toml",
      "apotheosis.pw.toml",
      "spectrum.pw.toml",
    ],
    // Drop-in capture slot: /public/screens/pillar-magic.webp
    screenshotSlot: PILLAR_MEDIA_SLOTS.magic,
    screenshotAlt: "Levitating open grimoire radiating concentric violet spell rings and aurora energy ribbons inside an ancient stone sanctum.",
  },
  {
    id: "storage",
    indexLead: "SYS-05",
    indexLeyline: "V",
    categorySlug: "applied-energistics",
    leadTitle: "Digital Storage & Logistics Fabrics",
    leylineTitle: "Pattern Looms & Bound Vaults",
    leadSummary:
      "Both Applied Energistics 2 and Refined Storage anchor mid-game autocrafting, bridged by Sophisticated Backpacks/Storage, XNet channel fabrics, and Modular Routers.",
    leylineSummary:
      "Carry linked vaults across realities with Sophisticated Backpacks before crystallizing every alloy into Fluix networks and cross-realm drives.",
    highlightTags: ["AE2 + MEGA Cells", "Refined Storage", "XNet & Sophisticated"],
    modFiles: [
      "applied-energistics-2.pw.toml",
      "refined-storage.pw.toml",
      "sophisticated-backpacks.pw.toml",
      "xnet.pw.toml",
    ],
    // Drop-in capture slot: /public/screens/pillar-storage.webp
    screenshotSlot: PILLAR_MEDIA_SLOTS.storage,
    screenshotAlt: "Subterranean digital storage nexus lined with glowing cyan and fluix-violet crystal server drives.",
  },
  {
    id: "farming",
    indexLead: "SYS-06",
    indexLeyline: "VI",
    categorySlug: "farming",
    leadTitle: "Solar-Term Seasons & Culinary Rigs",
    leylineTitle: "Changing Winds, Crops & Hearths",
    leadSummary:
      "Twenty-four Ecliptic Seasons shift weather and crop growth across Terrestria-rich Overworld biomes, paired with Farmer's Delight, Pam's HarvestCraft 2, and Create kitchens.",
    leylineSummary:
      "Frost creeps across Bastion Zero by solar term while steaming hearths, fruit orchards, and spiced feasts bolster expedition stamina.",
    highlightTags: ["Ecliptic Seasons", "Farmer's Delight", "Pam's HarvestCraft 2"],
    modFiles: [
      "ecliptic-seasons.pw.toml",
      "farmers-delight.pw.toml",
      "pams-harvestcraft-2-crops.pw.toml",
      "oh-the-biomes-weve-gone.pw.toml",
    ],
    // Drop-in capture slot: /public/screens/pillar-farming.webp
    screenshotSlot: PILLAR_MEDIA_SLOTS.farming,
    screenshotAlt: "Lantern-lit timber homestead beside golden autumn wheat terraces, orchards, raised planters, and snow-dusted peaks.",
  },
];

export const PROGRESSION_STAGES: ProgressionStage[] = [
  {
    id: "early",
    tiers: "Tiers 0–1",
    actLabel: "Act I · Bastion Zero & Terra-Prime",
    leadTitle: "Bootstrap Steam, Foundries & Tactical Sidearms",
    leylineTitle: "Wake in Bastion Zero Among Ruined Highways",
    keepers: ["The Iron Colossus", "The Goblin Lord"],
    dimensions: ["Overworld (Rare Lost Cities)", "The Lost Cities (Metropolis)"],
    systems: ["Create Brass", "MI Steam Age", "TaCZ Workbench", "Apotheosis Frontier"],
    capstone: "Forge Keystone I: Bastion Core & cross into the Lost Metropolis.",
  },
  {
    id: "mid",
    tiers: "Tiers 2–3",
    actLabel: "Act I · Verdant Veil & Scorched Crucible",
    leadTitle: "Crude Oil Refining, Source Conduits & Nether Drills",
    leylineTitle: "Enter Twilight Canopies, Brimstone Seas & Blood Altars",
    keepers: ["Arion", "Eldorath (Collision #1 Trigger)"],
    dimensions: ["The Twilight Forest", "The Nether", "Neo Vitae Demon Dungeon"],
    systems: ["MI Oil Age", "Ars Nouveau", "Iron's Spells", "Apotheosis Ascent"],
    capstone: "Seal Keystones II & III while surviving Collision #1's Nether Breach.",
  },
  {
    id: "late",
    tiers: "Tiers 4–5",
    actLabel: "Act I Finale · Chromatic Abyss & Astral Shatter",
    leadTitle: "ME Controllers, Polonium Reactors, Heavy Aircraft & the Breach",
    leylineTitle: "Pierce Sculk Depths, BetterEnd & the Convergence Twist",
    keepers: ["Zoranth", "Elvenite Paladin", "Vaedric", "Bringer of Doom"],
    dimensions: ["Spectrum Deeper Down", "The Otherside (Deep Dark)", "The End (Collapsed Horizon)"],
    systems: ["AE2 / Refined Storage", "Mekanism & Oritech", "Point Blank & SKY ACES", "Apotheosis Summit -> Pinnacle"],
    capstone:
      "Assemble all 6 Reality Keystones into the Leyline Anchor Core — triggering the Anchor Collapse twist.",
  },
  {
    id: "endgame",
    tiers: "Tiers 6–9",
    actLabel: "Acts II–III · Dominion & The Chronos-Singularity Ark",
    leadTitle: "Hardmode Keepers, HBM 11-Planet Rocketry & Quantum Singularity",
    leylineTitle: "Rule Eternal Starlight, Awaken the Crown & Recompile the Cosmos",
    keepers: ["The Calamities", "Sanghor", "Zoranth Zenith", "Nyxaris", "Ergosphere Leviathan"],
    dimensions: ["Eternal Starlight", "Spectrum Conservatory", "11 Reinhardt's HBM Planetary Bodies"],
    systems: [
      "12 Fracture Seals",
      "Sovereign's Crown",
      "Singulo Black Hole",
      "4 Ark Subsystems -> Omniversal Core",
    ],
    capstone: "Survive Zero-Point Purge, claim the Omniversal Core, and unlock post-game Replication.",
    spoiler: true,
  },
];

export const JVM_ARGS_SNIPPET = `-XX:+UseG1GC
-XX:+ParallelRefProcEnabled
-XX:MaxGCPauseMillis=200
-XX:+UnlockExperimentalVMOptions
-XX:+DisableExplicitGC
-XX:+AlwaysPreTouch
-XX:G1NewSizePercent=30
-XX:G1MaxNewSizePercent=40
-XX:G1HeapRegionSize=8M
-XX:G1ReservePercent=20
-XX:G1HeapWastePercent=5
-XX:G1MixedGCCountTarget=4
-XX:InitiatingHeapOccupancyPercent=15
-XX:G1MixedGCLiveThresholdPercent=90
-XX:G1RSetUpdatingPauseTimePercent=5
-XX:SurvivorRatio=32
-XX:+PerfDisableSharedMem
-XX:MaxTenuringThreshold=1
-Dfml.loginTimeout=150
-Dfml.readTimeout=150`;

export const LAUNCHER_GUIDES: LauncherGuide[] = [
  {
    id: "atlauncher",
    name: "ATLauncher / .mrpack",
    badge: "Primary Pack Release",
    statusNote: "Recommended for players on v0.3.0 alpha builds.",
    steps: [
      "Download the latest `.mrpack` or `.zip` asset from the GitHub Releases page.",
      "Open ATLauncher -> Instances -> Import -> Browse -> select the downloaded archive and install on Java 21.",
      "In Instance Settings -> Java/Parameters, paste the pack's G1GC arguments below (including 5x join timeout flags) and set 8–9 GB RAM (or 10–12 GB on 24 GB+ rigs).",
    ],
  },
  {
    id: "prism",
    name: "Prism Launcher (packwiz)",
    badge: "Contributors & Live Sync",
    statusNote: "Matches CONTRIBUTING.md developer & tester loop.",
    steps: [
      "Create a fresh Minecraft NeoForge instance matching the exact loader version shown above (Java 21; do not reuse old 1.20.1 Forge instances).",
      "Download `packwiz-installer-bootstrap.jar` into the instance `.minecraft` directory.",
      "Set Pre-Launch command to `$INST_JAVA -jar packwiz-installer-bootstrap.jar http://localhost:8080/pack.toml` (with `packwiz serve` running in `pack/`), or run `python scripts/update_prism.py`.",
    ],
  },
  {
    id: "curseforge",
    name: "CurseForge App",
    badge: "Coming Soon",
    statusNote: "Public CurseForge project listing is coming soon (currently distributed via GitHub Releases).",
    steps: [
      "A public CurseForge one-click install listing will appear here once store publishing opens.",
      "Until then, import the GitHub Release `.zip` or `.mrpack` via ATLauncher or Prism Launcher with Java 21.",
    ],
  },
];

export const WHATS_NEW_V030 = {
  version: "0.3.0",
  date: "2026-11-30",
  headline: "Fractured Realities & Three-Act Campaign Arrival",
  summary:
    "v0.3.0 introduces the full 9-group FTB Quests campaign, Deeper & Darker and Eternal Starlight realms, L_Ender's Cataclysm bosses, 29 custom KubeJS progression artifacts, Keeper-gated Apotheosis World Tiers, and 60 updated mods.",
  highlights: [
    "Added Deeper and Darker (The Otherside), Eternal Starlight (Starlight), L_Ender's Cataclysm, Towns & Towers, Medieval Buildings, Easy NPC hub liaisons, Marvel Superheroes, and In Control! spawn tuning.",
    "Implemented all 29 KubeJS progression items (6 Reality Keystones, 12 Fracture Seals, 4 Ark Subsystems, Sovereign's Crown, Omniversal Core, and 8 collectible Lore Datapads/Tablets).",
    "Built 20 FTB Quests chapters (177 quests) with progressive spoiler hiding for Act II (Dominion) and Act III (The Ark), plus Useful Mods constellation.",
    "Updated 60 mods, upgraded TaCZ Refit (`v0.06.1-HOTFIX`), repaired Target Dummy textures, and shipped Lead and Leylines Patches 0.2.5.",
  ],
};

export const FAQ_ITEMS: FaqEntry[] = [
  {
    q: "How much RAM should I allocate, and why shouldn't I set 12 GB on a 16 GB PC?",
    a: "Allocate 8–9 GB on 16 GB machines, and 10–12 GB on 24–32 GB+ systems or when enabling shaders. The JVM needs ~2 GB of native memory outside the heap plus GPU texture atlases; allocating 12 GB on a 16 GB machine (especially macOS unified memory) triggers OS swap stalls and OOM kills.",
  },
  {
    q: "Can I update an existing v0.2.x world to v0.3.0?",
    a: "A fresh world is strongly recommended for v0.3.0: Overworld generation now blends Lost Cities (`rarecities`) alongside Deeper & Darker, Eternal Starlight, Towns & Towers, and spawn safe-zone rules around Bastion Zero.",
  },
  {
    q: "Can I focus mostly on tech (Lead) or magic (Leylines)?",
    a: "Early and mid-game give you wide latitude—you can lean into Create/MI/TaCZ factories or Ars/Iron's Spells rituals—before all paths interlock in Act I's six Reality Keystones and Act III's Chronos Ark.",
  },
  {
    q: "Why am I blocked from entering the Nether or Twilight Forest?",
    a: "Twenty dimensions are cleanly gated by Armageddon's Keeper advancement chain (such as Arion for Twilight Forest and Eldorath for the Nether) synced across co-op teams so exploration stays paced with your gear tier.",
  },
  {
    q: "Where do multiplayer teams get the public server IP and Discord link?",
    a: "Community Discord invite and public server hosting are coming soon. Self-hosted dedicated server configs ship directly in the repository's `server/run.sh` overlay and GitHub Release server zips.",
  },
  {
    q: "Why does the modpack carry its own compatibility mod (`leylines_patches`)?",
    a: "Lead and Leylines Patches fixes cross-mod edge cases directly in NeoForge mixins—including Jade/Mekanism network protocol sync, Modern Industrialization drills beside Epic Fight Weapons of Miracles, Singulo recipe guards, and Sodium shader bridges.",
  },
];

export const PACK_CREDITS = [
  {
    role: "Creator & Pack Architect",
    name: "TinorNoah",
    detail: "Modpack curation, KubeJS progression scripting, questlines, balance configs & leylines_patches.",
    link: "https://github.com/TinorNoah/Lead-and-Leylines",
  },
  {
    role: "Compatibility Mod",
    name: "Lead & Leylines Patches",
    detail: "First-party NeoForge 1.21.1 mixin patch mod keeping MI, EI, TaCZ, Singulo, and Sodium aligned.",
    link: "https://github.com/TinorNoah/Lead-and-Leylines-Patches",
  },
  {
    role: "Pack License & Distribution",
    name: "MIT Pack Definition + 623 Open/CurseForge/Modrinth Mods",
    detail: "Packwiz manifests, configs, and scripts are MIT-licensed; mod jars remain property of their respective authors.",
    link: "https://github.com/TinorNoah/Lead-and-Leylines/blob/main/LICENSE",
  },
];
