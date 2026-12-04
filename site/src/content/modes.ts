import type { DualityMode } from "@/lib/preferences";

export type CategorySubtitleMap = Record<string, string>;

export type ModeCopy = {
  mode: DualityMode;
  identity: {
    name: string;
    shortLabel: string;
    badge: string;
    voice: string;
    manifesto: string;
  };
  header: {
    brandSubtitle: string;
    navOverview: string;
    navOverviewSub: string;
    navMods: string;
    navModsSub: string;
    navInstall: string;
    navInstallSub: string;
    navReleases: string;
    navReleasesSub: string;
  };
  modsPage: {
    pageTitle: string;
    pageSubhead: string;
    graphKicker: string;
    graphHeadline: string;
    graphSubhead: string;
    graphCollapsedLabel: string;
    graphAriaKind: string;
    graphHint: string;
    carouselTitle: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyBody: string;
    emptyReset: string;
    drawerConnectionsTitle: string;
    drawerUpstreamLabel: string;
    drawerDownstreamLabel: string;
    featuredModFiles: string[];
  };
  categorySubtitles: CategorySubtitleMap;
};

const LEAD_SUBTITLES: CategorySubtitleMap = {
  "": "Full Manifest Spec",
  weapons: "Small Arms & Ballistics",
  combat: "Close-Quarters Steel",
  bosses: "High-Threat Targets",
  mobs: "Hostile Taxonomy",
  structures: "Surveyed Outposts",
  biomes: "Terrain Sectors",
  nether: "Thermal Crust Zones",
  end: "Outer Void Sectors",
  magic: "Anomalous Reagents",
  food: "Rations & Rigs",
  farming: "Hydroponics & Crops",
  seasons: "Climate Cycles",
  storage: "Bulk Lockers & Vaults",
  "applied-energistics": "ME Bus Arrays",
  "refined-storage": "Disk Backplanes",
  mekanism: "Fission & Turbine Lines",
  create: "Rotary Gearwork",
  automation: "Heavy Factory Lines",
  transport: "Pipe & Cable Conduits",
  resources: "Ore & Foundry Stock",
  building: "Structural Plating",
  exploration: "Recon & Navigation",
  ftb: "Field Protocols & Teams",
  gameplay: "Chassis & Utilities",
  info: "Schematic Overlays",
  rendering: "Viewport Shaders",
  client: "HUD & Input Modules",
  performance: "Tick & Heap Tuning",
  stability: "Crash Guards & Mixins",
  libraries: "Core Runtimes",
};

const LEYLINE_SUBTITLES: CategorySubtitleMap = {
  "": "Astral Concordance",
  weapons: "Runed Arms & Powder",
  combat: "Bladecraft & Stance",
  bosses: "Abyssal Wardens",
  mobs: "Feral & Eldritch Kin",
  structures: "Ancient Sanctums",
  biomes: "Living Tapestries",
  nether: "Brimstone Deep",
  end: "Starlight Void",
  magic: "Spellcraft & Rituals",
  food: "Hearth & Ambrosia",
  farming: "Herbal Groves",
  seasons: "Solstice Winds",
  storage: "Reliquary Vaults",
  "applied-energistics": "Fluix Matrix Looms",
  "refined-storage": "Bound Pattern Stones",
  mekanism: "Alchemical Isotopes",
  create: "Clockwork Automata",
  automation: "Self-Sustaining Looms",
  transport: "Aetheric Currents",
  resources: "Crucible & Ore Veins",
  building: "Hewn Stone & Lanterns",
  exploration: "Charted Horizons",
  ftb: "Compacts & Chronicle",
  gameplay: "Tomes & Talismans",
  info: "Scrying Overlays",
  rendering: "Prism & Lantern Light",
  client: "Scribe Cursors",
  performance: "Smooth Weave",
  stability: "Ward & Seal Patches",
  libraries: "Root Grimoires",
};

export const MODE_CONTENT: Record<DualityMode, ModeCopy> = {
  lead: {
    mode: "lead",
    identity: {
      name: "Lead Doctrine",
      shortLabel: "Lead",
      badge: "FIELD SERVICE MANUAL // REV 0.3.0",
      voice: "Industrial machinery, ballistics, and orbital engineering",
      manifesto:
        "Kinetic shafts drive steel foundries, digital ME networks route every ingot, and machined firearms hold Bastion Zero against twenty hostile realms.",
    },
    header: {
      brandSubtitle: "Campaign & Spec Index",
      navOverview: "Overview",
      navOverviewSub: "Pack story",
      navMods: "Mod Spec",
      navModsSub: "623 mods",
      navInstall: "Deploy",
      navInstallSub: "Install guide",
      navReleases: "Changelog",
      navReleasesSub: "Version diff",
    },
    modsPage: {
      pageTitle: "Installed Mod Spec",
      pageSubhead:
        "Full packwiz manifest, circuit dependencies, and live release diffs.",
      graphKicker: "Circuit Topology Schematic",
      graphHeadline: "Precision Gearwork & Arms",
      graphSubhead:
        "Inspect module links, library roots, and factory ecosystems parsed from the manifest. Hover a node to trace its circuit or click to inspect.",
      graphCollapsedLabel: "Linkage Schematic",
      graphAriaKind: "circuit schematic",
      graphHint: "Drag to orbit · Hover to trace circuit · Click node to inspect",
      carouselTitle: "Subsystem Selector",
      searchPlaceholder: "Search modules, tags, or jar filenames…",
      emptyTitle: "No matching assemblies",
      emptyBody: "Adjust or clear category, side, or tag filters to restore matching modules.",
      emptyReset: "Reset All Filters",
      drawerConnectionsTitle: "Linkage Schematic",
      drawerUpstreamLabel: "Depends On / Adapters",
      drawerDownstreamLabel: "Downstream Modules",
      featuredModFiles: [
        "create.pw.toml",
        "modern-industrialization.pw.toml",
        "applied-energistics-2.pw.toml",
        "timeless-and-classics-zero.pw.toml",
        "mekanism.pw.toml",
        "refined-storage.pw.toml",
      ],
    },
    categorySubtitles: LEAD_SUBTITLES,
  },
  leyline: {
    mode: "leyline",
    identity: {
      name: "Leyline Codex",
      shortLabel: "Leyline",
      badge: "ASTRAL CHRONICLE · EDITION 0.3.0",
      voice: "Spellcraft, cursed realms, and star-charted exploration",
      manifesto:
        "Shattered worlds bleed into Bastion Zero: master source conduits, forbidden blood rituals, and apothic relics to survive the Convergence.",
    },
    header: {
      brandSubtitle: "World Chronicle & Compendium",
      navOverview: "Chronicle",
      navOverviewSub: "Overview",
      navMods: "Compendium",
      navModsSub: "623 mods",
      navInstall: "Summon",
      navInstallSub: "Install guide",
      navReleases: "Annals",
      navReleasesSub: "Releases",
    },
    modsPage: {
      pageTitle: "Mod Compendium",
      pageSubhead:
        "All installed realms, spellcraft, machinery, and release chronicles.",
      graphKicker: "Star Chart & Conduits",
      graphHeadline: "Arcane Conduits & Realms",
      graphSubhead:
        "Follow dependency constellations, core tomes, and addon orbits woven from the pack manifest. Hover any star to illuminate its lineage.",
      graphCollapsedLabel: "Astral Star Chart",
      graphAriaKind: "dependency constellation",
      graphHint: "Drag to turn · Hover star to trace constellation · Click to open tome",
      carouselTitle: "Realm Selector",
      searchPlaceholder: "Seek tomes, tags, enchantments, or jar names…",
      emptyTitle: "The stars yield no match",
      emptyBody: "Release a realm, side, or rune filter to bring hidden works back into view.",
      emptyReset: "Clear All Filters",
      drawerConnectionsTitle: "Leyline Connections",
      drawerUpstreamLabel: "Draws Power From",
      drawerDownstreamLabel: "Addons & Echoes",
      featuredModFiles: [
        "ars-nouveau.pw.toml",
        "irons-spells-n-spellbooks.pw.toml",
        "apotheosis.pw.toml",
        "the-twilight-forest.pw.toml",
        "spectrum.pw.toml",
        "eternal-starlight.pw.toml",
      ],
    },
    categorySubtitles: LEYLINE_SUBTITLES,
  },
};

export function getModeContent(mode: DualityMode): ModeCopy {
  return MODE_CONTENT[mode] ?? MODE_CONTENT.lead;
}
