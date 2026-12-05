import type { DualityMode } from "@/lib/preferences";

export type ModeHomeCopy = {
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

export const HOME_MODE_CONTENT: Record<DualityMode, ModeHomeCopy> = {
  lead: {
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
  leyline: {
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
};

export function getHomeModeContent(mode: DualityMode): ModeHomeCopy {
  return HOME_MODE_CONTENT[mode] ?? HOME_MODE_CONTENT.lead;
}
