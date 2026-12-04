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
  home: {
    hero: {
      kicker: string;
      headline: string;
      pitch: string;
      primaryCta: string;
      primarySub: string;
      secondaryCta: string;
      secondarySub: string;
      serverCta: string;
      serverSub: string;
      discordCta: string;
      discordSub: string;
      trailerLabel: string;
      mediaCaption: string;
    };
    twoPaths: {
      kicker: string;
      title: string;
      intro: string;
    };
    pillars: {
      kicker: string;
      title: string;
      intro: string;
    };
    progression: {
      kicker: string;
      title: string;
      intro: string;
      spoilerPrompt: string;
      spoilerHide: string;
    };
    gettingStarted: {
      kicker: string;
      title: string;
      intro: string;
    };
    whatsNew: {
      kicker: string;
      title: string;
      intro: string;
      diffCta: string;
    };
    explore: {
      kicker: string;
      title: string;
      intro: string;
      catalogCta: string;
    };
    faq: {
      kicker: string;
      title: string;
      creditsTitle: string;
    };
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
    home: {
      hero: {
        kicker: "SPEC-03 // COLLIDED REALITY CAMPAIGN",
        headline: "Steel, Ballistics & Heavy Industry",
        pitch:
          "Twenty fractured dimensions slammed onto one ruined anchor world. Build rotary factories, chamber modern firearms, wire digital logistics, and engineer an Ark that breaks out of orbit.",
        primaryCta: "Install & Launch",
        primarySub: "Download & Java 21",
        secondaryCta: "Inspect Mod Spec",
        secondarySub: "Browse 623 mods",
        serverCta: "Server Spec",
        serverSub: "Multiplayer · Coming soon",
        discordCta: "Comms Relay",
        discordSub: "Discord · Coming soon",
        trailerLabel: "Gameplay Trailer Reel",
        mediaCaption: "FIG 01 // Bastion Zero perimeter — rifles beside shattered stone.",
      },
      twoPaths: {
        kicker: "01 // DUAL DOCTRINES",
        title: "Choose Your Operating Lens",
        intro:
          "Lead and Leylines fuse hardened industry with forbidden arcana in one shared campaign. Toggle doctrine below to re-key the entire site's typography, instruments, and schematic language.",
      },
      pillars: {
        kicker: "02 // CORE CAPABILITIES",
        title: "Six Engineered Systems",
        intro:
          "Every subsystem interlocks under progression gates — no isolated sandbox islands, no free creative shortcuts before the Ark.",
      },
      progression: {
        kicker: "03 // TIERS 0–9 ROADMAP",
        title: "Keeper-Gated Progression",
        intro:
          "Ten linear tiers anchored to Armageddon Keepers, NeoForge dimension locks, and bespoke KubeJS cross-mod catalysts.",
        spoilerPrompt: "Reveal Classified Acts II–III",
        spoilerHide: "Seal Classified Acts",
      },
      gettingStarted: {
        kicker: "04 // LAUNCHER & JVM SPEC",
        title: "Getting Started",
        intro:
          "Verified memory ceilings from local Prism and dedicated server runs, exact Java 21 G1GC flags, and reproducible launcher setup.",
      },
      whatsNew: {
        kicker: "05 // RELEASE TELEMETRY",
        title: "What Shipped in v0.3.0",
        intro:
          "Fractured Realities campaign infrastructure, Deeper & Darker and Eternal Starlight realms, 20 FTB Quest chapters, and 60 mod updates.",
        diffCta: "Inspect Full Release Diff",
      },
      explore: {
        kicker: "06 // DEPENDENCY SCHEMATIC",
        title: "Wireframe of 623 Installed Modules",
        intro:
          "Inspect core engineering trees, library roots, and cross-mod adapters before diving into the full searchable manifest.",
        catalogCta: "Open Full 623-Mod Spec",
      },
      faq: {
        kicker: "07 // FIELD NOTES & CREDITS",
        title: "Operational FAQ",
        creditsTitle: "Engineering & Pack Credits",
      },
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
    home: {
      hero: {
        kicker: "CODEX III · FRACTURED REALITIES",
        headline: "Spellcraft, Relics & Twenty Torn Realms",
        pitch:
          "A runaway convergence slammed steel cities against twilit forests, brimstone depths, and starlit voids. Weave glyphs, bind Keepers into Fracture Seals, and survive the sky.",
        primaryCta: "Begin Your Campaign",
        primarySub: "Install & play guide",
        secondaryCta: "Open Mod Compendium",
        secondarySub: "Browse 623 mods",
        serverCta: "Gather at the Hub",
        serverSub: "Multiplayer · Coming soon",
        discordCta: "Seek the Conclave",
        discordSub: "Discord · Coming soon",
        trailerLabel: "Campaign Vision Reel",
        mediaCaption: "Plate I · Auroras fracture above the overgrown Bastion causeway.",
      },
      twoPaths: {
        kicker: "Chapter I · Two Forces at Odds",
        title: "Walk Either Road—or Fuse Both",
        intro:
          "Between clockwork artillery and luminous sorcery lies the survival of Bastion Zero. Turn the astrolabe below to experience this chronicle in either world's tongue.",
      },
      pillars: {
        kicker: "Chapter II · Pillars of the World",
        title: "Six Crafts Woven Together",
        intro:
          "Alchemy feeds steel, steel powers digital looms, and Keeper trophies unlock the veil between haunted dimensions.",
      },
      progression: {
        kicker: "Chapter III · The Three Acts",
        title: "From Ruins to the Chronos Ark",
        intro:
          "Ascend ten Keeper-sealed tiers—from Bastion Zero's fallen streets through the Anchor Collapse toward dominion over the cosmos.",
        spoilerPrompt: "Unveil Hidden Acts II & III",
        spoilerHide: "Re-veil Endgame Lore",
      },
      gettingStarted: {
        kicker: "Chapter IV · Preparing the Vessel",
        title: "Summoning the Pack",
        intro:
          "Tune Java 21 memory headroom cleanly, bind the pack's G1GC chant, and choose a modern NeoForge launcher.",
      },
      whatsNew: {
        kicker: "Chapter V · Latest Annals",
        title: "Tides of v0.3.0",
        intro:
          "The Otherside and Starlight Frontier open their gates alongside Cataclysm's vaults, Fractured Realities quests, and Apotheosis Keeper trials.",
        diffCta: "Read Full Version Chronicle",
      },
      explore: {
        kicker: "Chapter VI · Astral Constellations",
        title: "Chart of 623 Bound Tomes & Relics",
        intro:
          "Trace how spell schools, boss realms, and ancient tinkerings orbit their core libraries across the pack star chart.",
        catalogCta: "Browse Full 623-Mod Compendium",
      },
      faq: {
        kicker: "Chapter VII · Wayfarer Notes",
        title: "Common Questions & Lineage",
        creditsTitle: "Keepers & Builders",
      },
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
