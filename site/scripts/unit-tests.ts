import assert from "node:assert/strict";
import { createHmac } from "node:crypto";

import {
  CURSEFORGE_CHUNK_SIZE,
  MODRINTH_CHUNK_SIZE,
  chunkIds,
  curseforgeRequestBodies,
  modrinthRequestUrls,
  toCurseForgeModIds,
} from "../src/lib/chunks.ts";
import { CURATED_MOD_DESCRIPTIONS } from "../src/content/modDescriptions.ts";
import { HOME_MODE_CONTENT } from "../src/content/homeModes.ts";
import { MODE_CONTENT } from "../src/content/modes.ts";
import {
  CAMPAIGN_METRICS,
  FAQ_ITEMS,
  LAUNCHER_GUIDES,
  PILLARS,
  PROGRESSION_STAGES,
} from "../src/content/packStory.ts";
import {
  CHANGELOG_ENTRIES,
  DOCTRINE_QUIZ,
  FRACTURED_REALMS,
  KEEPER_BESTIARY,
} from "../src/content/packWorld.ts";
import { HERO_MEDIA_SLOTS, PILLAR_MEDIA_SLOTS } from "../src/lib/mediaSlots.ts";
import {
  buildArcaneFormula,
  buildModCardMetaMap,
  FEATURED_PILLAR_FILES,
  parseModVersion,
  toRoman,
} from "../src/lib/modMeta.ts";
import { RUNESTONE_TEMPLATES, SLAB_CLIP_PATHS } from "../src/data/runestone-templates.ts";
import { MOD_META_BY_FILE, MOD_META_TOTAL } from "../src/data/mod-meta.ts";
import { getCategoryTheme, getGraphNodeHex } from "../src/lib/categoryThemes.ts";
import { computeLeylineGraph, getDependencyChain, parseDependencyEdges } from "../src/lib/dependencies.ts";
import { displayName } from "../src/lib/format.ts";
import { missingFetchableMods } from "../src/lib/metadata.ts";
import { isPackReleaseTag, pickReleaseChannels } from "../src/lib/release.ts";
import { computeRangeDiff, diffModCatalogs, type ReleaseHistoryEntry } from "../src/lib/releaseDiff.ts";
import { buildSearchIndex, queryMods } from "../src/lib/search.ts";
import { scrambleFrame, toSgaRunes } from "../src/lib/sga.ts";
import {
  enrichSnapshotIfMissingMetadata,
  shouldRefreshCatalogForRelease,
} from "../src/lib/source.ts";
import type { EnrichedMod, ReleaseCacheSnapshot } from "../src/lib/types.ts";
import { extractReleaseTag, verifyGitHubSignature } from "../src/lib/webhook.ts";

function testChunks() {
  const modrinth = Array.from({ length: 250 }, (_, i) => `id-${i}`);
  const modrinthChunks = chunkIds(modrinth, MODRINTH_CHUNK_SIZE);
  assert.equal(modrinthChunks.length, 3);
  assert.equal(modrinthChunks[0]?.length, 100);
  assert.equal(modrinthChunks[2]?.length, 50);
  assert.equal(modrinthRequestUrls(modrinth).length, 3);

  const curseIds = Array.from({ length: 1500 }, (_, i) => i + 1);
  const bodies = curseforgeRequestBodies(curseIds);
  assert.equal(bodies.length, 2);
  assert.equal(bodies[0]?.modIds.length, CURSEFORGE_CHUNK_SIZE);
  assert.equal(bodies[1]?.modIds.length, 500);
  assert.ok(bodies.every((body) => body.modIds.every((id) => typeof id === "number")));

  assert.deepEqual(toCurseForgeModIds(["12", 34, "nope", 0, -1, 56.7]), [12, 34]);
}

function testWebhook() {
  const secret = "test-secret";
  const body = JSON.stringify({
    action: "prereleased",
    release: {
      tag_name: "v0.2.11",
      draft: false,
      prerelease: true,
    },
  });
  const signature = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  assert.equal(verifyGitHubSignature(body, signature, secret), true);
  assert.equal(verifyGitHubSignature(body, "sha256=deadbeef", secret), false);
  assert.equal(verifyGitHubSignature(body, "sha256=ab", secret), false);
  assert.equal(verifyGitHubSignature(body, null, secret), false);

  assert.equal(extractReleaseTag(JSON.parse(body)), "v0.2.11");
  assert.equal(
    extractReleaseTag({
      action: "published",
      release: { tag_name: "v0.2.12", draft: false },
    }),
    "v0.2.12",
  );
  assert.equal(
    extractReleaseTag({
      action: "published",
      release: { tag_name: "v0.2.12", draft: true },
    }),
    null,
  );
  assert.equal(
    extractReleaseTag({
      action: "created",
      release: { tag_name: "v0.2.12", draft: false },
    }),
    null,
  );
  assert.equal(
    extractReleaseTag({
      action: "published",
      release: { tag_name: "patches-v0.1.0", draft: false },
    }),
    null,
  );
}

function testPackReleaseTags() {
  assert.equal(isPackReleaseTag("v0.1.19"), true);
  assert.equal(isPackReleaseTag("patches-v0.1.0"), false);
  assert.equal(isPackReleaseTag("v0.1.0-rc.1"), false);
  assert.equal(isPackReleaseTag("patches-v0.1.0-beta"), false);
}

function testPickReleaseChannels() {
  const { channels, latestTag } = pickReleaseChannels([
    {
      tag_name: "patches-v0.3.0",
      html_url: "https://example.com/patches",
      prerelease: true,
      draft: false,
    },
    {
      tag_name: "v0.2.11",
      html_url: "https://example.com/v0.2.11",
      prerelease: true,
      draft: false,
    },
    {
      tag_name: "v0.2.10",
      html_url: "https://example.com/v0.2.10",
      prerelease: false,
      draft: false,
    },
  ]);

  assert.equal(latestTag, "v0.2.11");
  assert.equal(channels.prerelease?.tag, "v0.2.11");
  assert.equal(channels.official?.tag, "v0.2.10");
}

function testReleaseCacheBehavior() {
  assert.equal(shouldRefreshCatalogForRelease("v0.2.10", "v0.2.10"), false);
  assert.equal(shouldRefreshCatalogForRelease("v0.2.10", null), false);
  assert.equal(shouldRefreshCatalogForRelease("v0.2.10", "v0.2.11"), true);
  assert.equal(shouldRefreshCatalogForRelease(null, "v0.2.10"), true);

  const sampleMods = [
    {
      file: "a.pw.toml",
      name: "Mod A",
      filename: "a.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 123,
      blurb: "",
      tags: [],
      manual_tags: [],
      category: "tech",
      category_title: "Tech",
      group: "Tech",
    },
    {
      file: "b.pw.toml",
      name: "Mod B",
      filename: "b.jar",
      side: "client",
      folder: "mods",
      kind: "mod",
      source: "modrinth",
      project_id: "abc",
      blurb: "",
      tags: [],
      manual_tags: [],
      category: "client",
      category_title: "Client",
      group: "Client",
    },
  ];
  assert.equal(missingFetchableMods(sampleMods, {}, false).length, 1);
  assert.equal(missingFetchableMods(sampleMods, {}, true).length, 2);
}

function testSearchIndex() {
  const mods: EnrichedMod[] = [
    {
      file: "ae2.pw.toml",
      name: "Applied Energistics 2",
      filename: "appliedenergistics2-19.2.0.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 223794,
      blurb: "Digital ME storage network and autocrafting.",
      tags: ["storage", "ae2", "tech", "both"],
      manual_tags: ["storage", "ae2", "tech"],
      category: "applied-energistics",
      category_title: "Applied Energistics",
      group: "Core",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
    {
      file: "create.pw.toml",
      name: "Create",
      filename: "create-1.21.1.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "modrinth",
      project_id: "LNytGkhc",
      blurb: "Kinetic contraptions and rotational machinery.",
      tags: ["tech", "create", "both"],
      manual_tags: ["tech", "create"],
      category: "create",
      category_title: "Create",
      group: "Core",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
    {
      file: "iris.pw.toml",
      name: "Iris Shaders",
      filename: "iris-neoforge.jar",
      side: "client",
      folder: "mods",
      kind: "mod",
      source: "modrinth",
      project_id: "YL57xq9U",
      blurb: "Modern shader loader compatible with Sodium.",
      tags: ["shaders", "rendering", "client"],
      manual_tags: ["shaders", "rendering"],
      category: "rendering",
      category_title: "Rendering",
      group: "Shaders",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
  ];

  const downstreamCounts = new Map<string, number>([
    ["ae2.pw.toml", 8],
    ["create.pw.toml", 15],
  ]);
  const index = buildSearchIndex(mods, downstreamCounts);

  // Featured sort orders by downstream dependent count descending
  const featuredAll = queryMods(index, {
    query: "",
    category: "",
    side: "",
    tags: [],
    sort: "featured",
  });
  assert.equal(featuredAll.mods[0]?.name, "Create");

  // Multi-word query + ranking
  const digitalAe = queryMods(index, {
    query: "digital storage",
    category: "",
    side: "",
    tags: [],
    sort: "featured",
  });
  assert.equal(digitalAe.mods.length, 1);
  assert.equal(digitalAe.mods[0]?.name, "Applied Energistics 2");

  // Subsequence shorthand fallback
  const shorthand = queryMods(index, {
    query: "ae2",
    category: "",
    side: "",
    tags: [],
    sort: "featured",
  });
  assert.equal(shorthand.mods[0]?.name, "Applied Energistics 2");

  // Contextual category & side counts
  const techFiltered = queryMods(index, {
    query: "",
    category: "create",
    side: "",
    tags: ["tech"],
    sort: "name",
  });
  assert.equal(techFiltered.mods.length, 1);
  assert.equal(techFiltered.categoryCounts.get("applied-energistics"), 1);
  assert.equal(techFiltered.categoryCounts.get("create"), 1);
  assert.equal(techFiltered.sideCounts.both, 1);
  assert.equal(techFiltered.sideCounts.client, 0);
}

function testSgaScramble() {
  const runes = toSgaRunes("Lead");
  assert.equal(runes, "LEAD");
  assert.equal(scrambleFrame("Create", 0, 0, "lead").length, 6);
  assert.equal(scrambleFrame("Create", 0, 0, "leyline").length, 6);
  assert.equal(scrambleFrame("Create", 1, 99, "lead"), "Create");
  const midLead = scrambleFrame("Create", 0.5, 4, "lead");
  assert.equal(midLead.slice(0, 3), "Cre");
  assert.equal(midLead.length, 6);
  // Spaces & punctuation are preserved deterministically without broken glyphs
  assert.equal(scrambleFrame("Lead & Leylines", 0, 1, "leyline")[5], "&");
}

function testCategoryThemes() {
  assert.equal(getCategoryTheme("nether").preset, "nether-embers");
  assert.equal(getCategoryTheme("end").preset, "end-particles");
  assert.equal(getCategoryTheme("magic").preset, "magic-runes");
  assert.equal(getCategoryTheme("weapons").preset, "weapons-casings");
  assert.equal(getCategoryTheme("create").preset, "create-cogs");
  assert.equal(getCategoryTheme("", "lead").preset, "archive-motes");
  assert.equal(getCategoryTheme("", "leyline").preset, "archive-motes");

  const hexLuminance = (hex: string) => {
    const r = Number.parseInt(hex.slice(1, 3), 16) / 255;
    const g = Number.parseInt(hex.slice(3, 5), 16) / 255;
    const b = Number.parseInt(hex.slice(5, 7), 16) / 255;
    return (Math.max(r, g, b) + Math.min(r, g, b)) / 2;
  };

  for (const slug of ["stability", "biomes", "magic", "weapons", "create", "mekanism", ""]) {
    const darkHex = getGraphNodeHex(slug, "lead", "dark");
    const lightHex = getGraphNodeHex(slug, "leyline", "light");
    assert.match(darkHex, /^#[0-9a-f]{6}$/);
    assert.match(lightHex, /^#[0-9a-f]{6}$/);
    const darkL = hexLuminance(darkHex);
    const lightL = hexLuminance(lightHex);
    assert.ok(darkL >= 0.54 && darkL <= 0.74, `unexpected dark lightness ${darkL} for ${slug}`);
    assert.ok(lightL >= 0.28 && lightL <= 0.5, `unexpected light lightness ${lightL} for ${slug}`);
  }

  // Distinct subtitles per mode across all 30 categories and zero mode-copy leakage.
  const leadSubs = MODE_CONTENT.lead.categorySubtitles;
  const leySubs = MODE_CONTENT.leyline.categorySubtitles;
  assert.equal(Object.keys(leadSubs).length, 31);
  assert.equal(Object.keys(leySubs).length, 31);
  for (const slug of Object.keys(leadSubs)) {
    assert.notEqual(leadSubs[slug], leySubs[slug], `subtitle must differ for ${slug}`);
    assert.ok(!/leyline|grimoire/i.test(leadSubs[slug]!), `leaked leyline copy in Lead subtitle: ${leadSubs[slug]}`);
    assert.ok(!/brass|ordnance|blueprint/i.test(leySubs[slug]!), `leaked lead copy in Leyline subtitle: ${leySubs[slug]}`);
  }
  assert.notEqual(MODE_CONTENT.lead.modsPage.drawerConnectionsTitle, MODE_CONTENT.leyline.modsPage.drawerConnectionsTitle);
  assert.ok(!/leyline/i.test(MODE_CONTENT.lead.modsPage.drawerConnectionsTitle));

  // Verify >= 40 curated player-facing descriptions & complete pack story sections.
  assert.ok(Object.keys(CURATED_MOD_DESCRIPTIONS).length >= 50);
  assert.equal(CAMPAIGN_METRICS.chapters, 20);
  assert.equal(CAMPAIGN_METRICS.quests, 177);
  assert.equal(PILLARS.length, 6);
  assert.equal(PROGRESSION_STAGES.length, 4);
}

function testDependencyGraph() {
  const mods: EnrichedMod[] = [
    {
      file: "ae2.pw.toml",
      name: "Applied Energistics 2",
      filename: "ae2.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 1,
      blurb: "Digital ME storage network.",
      tags: ["ae2"],
      manual_tags: ["ae2"],
      category: "applied-energistics",
      category_title: "Applied Energistics",
      group: "Core",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
    {
      file: "applied-flux.pw.toml",
      name: "Applied Flux",
      filename: "appflux.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 2,
      blurb: "FE energy cells for AE2 networks.",
      tags: ["ae2"],
      manual_tags: ["ae2"],
      category: "applied-energistics",
      category_title: "Applied Energistics",
      group: "Addons",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
    {
      file: "glodium.pw.toml",
      name: "Glodium",
      filename: "glodium.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 3,
      blurb: "Library Applied Flux needs.",
      tags: ["library"],
      manual_tags: ["library"],
      category: "libraries",
      category_title: "Libraries",
      group: "Core",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
  ];

  const edges = parseDependencyEdges(mods);
  assert.ok(edges.some((e) => e.source === "applied-flux.pw.toml" && e.target === "ae2.pw.toml"));
  assert.ok(edges.some((e) => e.source === "applied-flux.pw.toml" && e.target === "glodium.pw.toml" && e.kind === "library"));

  const graph = computeLeylineGraph(mods);
  assert.equal(graph.nodes.length, 3);
  assert.ok(graph.boundingRadius > 0);
  assert.ok(graph.topHubIds.length > 0 && graph.topHubIds.length <= 14);
  for (const node of graph.nodes) {
    assert.ok(Number.isFinite(node.x) && Number.isFinite(node.y) && Number.isFinite(node.z));
    assert.ok(node.downstreamCount >= 0);
  }
  const ae2Node = graph.nodes.find((n) => n.id === "ae2.pw.toml");
  assert.equal(ae2Node?.downstreamCount, 1);
  const chain = getDependencyChain("applied-flux.pw.toml", graph, 2);
  assert.ok(chain.nodeIds.has("ae2.pw.toml"));
  assert.ok(chain.nodeIds.has("glodium.pw.toml"));

  // Regression: "AE2 addons" in Kotlin blurb must NOT create AE2 -> Kotlin edge,
  // and generic category groups like "Client" must not make "Client Tweaks" a flagship hub.
  const regressionMods: EnrichedMod[] = [
    mods[0]!,
    {
      file: "kotlin.pw.toml",
      name: "Kotlin for Forge",
      filename: "kotlin.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 4,
      blurb: "Kotlin runtime. AE2 addons and Fzzy Config need it.",
      tags: ["library"],
      manual_tags: ["library"],
      category: "libraries",
      category_title: "Libraries",
      group: "Shared libraries",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
    {
      file: "clienttweaks.pw.toml",
      name: "Client Tweaks",
      filename: "ct.jar",
      side: "client",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 5,
      blurb: "Helpful client tweaks.",
      tags: ["client"],
      manual_tags: ["client"],
      category: "client",
      category_title: "Client",
      group: "Client",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
    {
      file: "mouse-tweaks.pw.toml",
      name: "Mouse Tweaks",
      filename: "mt.jar",
      side: "client",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 6,
      blurb: "Wheel item scrolling.",
      tags: ["client"],
      manual_tags: ["client"],
      category: "client",
      category_title: "Client",
      group: "Client",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
  ];
  const regEdges = parseDependencyEdges(regressionMods);
  assert.ok(!regEdges.some((e) => e.source === "ae2.pw.toml" && e.target === "kotlin.pw.toml"));
  assert.ok(!regEdges.some((e) => e.source === "mouse-tweaks.pw.toml" && e.target === "clienttweaks.pw.toml"));
}

function testReleaseDiff() {
  const m1 = { file: "a.pw.toml", name: "Alpha", category: "tech", category_title: "Tech", side: "both" };
  const m2 = { file: "b.pw.toml", name: "Beta", category: "magic", category_title: "Magic", side: "both" };
  const m3 = { file: "c.pw.toml", name: "Gamma", category: "client", category_title: "Client", side: "client" };

  const d1 = diffModCatalogs([m1], [m1, m2]);
  assert.equal(d1.added.length, 1);
  assert.equal(d1.added[0]?.file, "b.pw.toml");
  assert.equal(d1.removed.length, 0);
  assert.equal(d1.netDelta, 1);

  const entries: ReleaseHistoryEntry[] = [
    { tag: "v0.1.0", version: "0.1.0", date: "2026-10-01", url: "#", modCount: 1, added: [], removed: [] },
    { tag: "v0.2.0", version: "0.2.0", date: "2026-10-10", url: "#", modCount: 2, added: [m2], removed: [] },
    { tag: "v0.3.0", version: "0.3.0", date: "2026-10-20", url: "#", modCount: 2, added: [m3], removed: [m2] },
  ];

  // m2 was added in v0.2.0 and removed in v0.3.0 -> net diff v0.1.0 -> v0.3.0 is only +m3.
  const range = computeRangeDiff(entries, "v0.1.0", "v0.3.0");
  assert.ok(range);
  assert.deepEqual(range.added.map((m) => m.file), ["c.pw.toml"]);
  assert.deepEqual(range.removed, []);
  assert.equal(range.netDelta, 1);
}

async function testSnapshotReEnrichment() {
  const { resetMetaStateForTests } = await import("../src/lib/metadata.ts");
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ll-meta-test-"));
  const prevDataDir = process.env.DATA_DIR;
  process.env.DATA_DIR = tmpDir;
  resetMetaStateForTests();

  fs.writeFileSync(
    path.join(tmpDir, "meta-cache.json"),
    JSON.stringify({
      updatedAt: "2026-12-03T00:00:00Z",
      entries: {
        "curseforge:223794": {
          iconUrl: "https://media.forgecdn.net/avatars/ae2.png",
          summary: "ME storage.",
          url: "https://www.curseforge.com/minecraft/mc-mods/applied-energistics-2",
        },
      },
    }),
  );

  const staleSnapshot: ReleaseCacheSnapshot = {
    releaseTag: "v0.3.0",
    channels: { official: null, prerelease: null },
    pack: { name: "Lead and Leylines", version: "0.3.0", minecraft: "1.21.1", loader: "neoforge", loader_version: "21.1.219" },
    tags: {},
    categories: [],
    mods: [
      {
        file: "ae2.pw.toml",
        name: "Applied Energistics 2",
        filename: "ae2.jar",
        side: "both",
        folder: "mods",
        kind: "mod",
        source: "curseforge",
        project_id: 223794,
        blurb: "Digital ME storage.",
        tags: [],
        manual_tags: [],
        category: "applied-energistics",
        category_title: "Applied Energistics",
        group: "Core",
        iconUrl: null,
        summary: null,
        storeUrl: null,
      },
    ],
    source: "cache",
    fetchedAt: "2026-12-03T00:00:00Z",
    releasesEtag: null,
  };

  try {
    const healed = await enrichSnapshotIfMissingMetadata(staleSnapshot, { persist: false });
    assert.equal(healed.mods[0]?.iconUrl, "https://media.forgecdn.net/avatars/ae2.png");
    assert.equal(healed.mods[0]?.summary, "ME storage.");
  } finally {
    resetMetaStateForTests();
    if (prevDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = prevDataDir;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function testDisplayName() {
  assert.equal(displayName("[EMF] Entity Model Features [Fabric & Forge]"), "Entity Model Features");
  assert.equal(displayName("[ETF] Entity Texture Features - [Fabric & Forge]"), "Entity Texture Features");
  assert.equal(displayName("[JET] Just Enough TaCZ"), "Just Enough TaCZ");
  assert.equal(displayName("[NEOFORGE] Epic Fight Client Tweaks"), "Epic Fight Client Tweaks");
  assert.equal(displayName("[LC²H] | Lost Cities: Multithreaded"), "Lost Cities: Multithreaded");
  assert.equal(displayName("YUNG's Better Dungeons (NeoForge) [1.20.4 - 1.21.1 ONLY]"), "YUNG's Better Dungeons");
  assert.equal(displayName("FerriteCore ((Neo)Forge)"), "FerriteCore");
  assert.equal(displayName("Aquamirae 🧩 (Neo)Forge"), "Aquamirae");
  assert.equal(displayName("Awesome Dungeon The End edition - Neoforge"), "Awesome Dungeon The End edition");
  assert.equal(displayName("[SBW] Superb Warfare"), "Superb Warfare");
  assert.equal(displayName("[TaCZ] Timeless and Classics Zero Guns"), "Timeless and Classics Zero Guns");
  assert.equal(displayName("[TaCZ] CS+"), "[TaCZ] CS+");
  assert.equal(displayName("[TaCZ] [SBW] Tactical Breaching"), "[TaCZ] [SBW] Tactical Breaching");
  assert.equal(displayName("Kotlin for Forge"), "Kotlin for Forge");
  assert.equal(displayName("Hephaestus Forge"), "Hephaestus Forge");
  assert.equal(displayName("Just Enough Items (JEI)"), "Just Enough Items (JEI)");
  assert.equal(displayName("Pam's HarvestCraft 2 - Crops"), "Pam's HarvestCraft 2 - Crops");
}

function testPass2ContentAndSlots() {
  for (const key of ["lead", "leyline"] as const) {
    const m = MODE_CONTENT[key];
    const h = HOME_MODE_CONTENT[key];
    assert.ok(m.header.navModsSub.length > 0);
    assert.ok(m.header.navInstallSub.length > 0);
    assert.ok(m.header.navReleasesSub.length > 0);
    assert.ok(h.hero.primarySub.length > 0);
    assert.ok(h.hero.secondarySub.length > 0);
    assert.ok(h.hero.serverSub.length > 0);
    assert.ok(h.hero.discordSub.length > 0);
    assert.ok(m.modsPage.graphAriaKind.length > 0);
  }

  for (const slot of [...Object.values(HERO_MEDIA_SLOTS), ...Object.values(PILLAR_MEDIA_SLOTS)]) {
    assert.ok(slot.startsWith("/screens/") && slot.endsWith(".webp"));
  }

  for (const pillar of PILLARS) {
    assert.ok(!pillar.leadSummary.includes("[TODO"));
    assert.ok(!pillar.leylineSummary.includes("[TODO"));
  }
  for (const guide of LAUNCHER_GUIDES) {
    assert.ok(!guide.badge.includes("[TODO"));
    for (const s of guide.steps) {
      assert.ok(!s.includes("[TODO"));
    }
  }
  for (const faq of FAQ_ITEMS) {
    assert.ok(!faq.a.includes("[TODO"));
  }
  assert.ok(CAMPAIGN_METRICS.tiers === 10 && PROGRESSION_STAGES.length === 4);
}

function testPass3And4MetadataAndWorld() {
  assert.equal(parseModVersion("create-1.21.1-6.0.10.jar"), "6.0.10");
  assert.equal(parseModVersion("Mekanism-1.21.1-10.7.19.85.jar"), "10.7.19.85");
  assert.equal(parseModVersion("efct-1.0.7.jar"), "1.0.7");
  assert.equal(parseModVersion("reinhardtshbm-R26112201.jar"), "R26112201");
  assert.equal(toRoman(1), "I");
  assert.equal(toRoman(14), "XIV");
  assert.equal(toRoman(623), "DCXXIII");
  assert.equal(FEATURED_PILLAR_FILES.size, 8);
  assert.equal(MOD_META_TOTAL, 623);

  // Verify every library in MOD_META_BY_FILE maps to the Lore school and every index is unique.
  const seenIdx = new Set<number>();
  for (const [file, entry] of Object.entries(MOD_META_BY_FILE)) {
    assert.ok(!seenIdx.has(entry.index), `Duplicate index ${entry.index} on ${file}`);
    seenIdx.add(entry.index);
    if (entry.role === "library") {
      assert.equal(entry.school, "Lore", `Library ${file} must map to Lore`);
    }
  }

  const sampleMods: EnrichedMod[] = [
    {
      file: "create.pw.toml",
      name: "Create",
      filename: "create-1.21.1-6.0.10.jar",
      side: "both",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 328085,
      blurb: "Kinetic contraptions.",
      tags: ["core", "tech", "create"],
      manual_tags: ["core", "tech", "create"],
      category: "create",
      category_title: "Create",
      group: "Create",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
    {
      file: "create-better-fps.pw.toml",
      name: "Create Better FPS",
      filename: "createbetterfps-1.21.1-1.1.5.jar",
      side: "client",
      folder: "mods",
      kind: "mod",
      source: "curseforge",
      project_id: 999,
      blurb: "Optimizer.",
      tags: ["client-qol"],
      manual_tags: ["client-qol"],
      category: "create",
      category_title: "Create",
      group: "Create",
      iconUrl: null,
      summary: null,
      storeUrl: null,
    },
  ];
  const graph = computeLeylineGraph(sampleMods);
  const metaMap = buildModCardMetaMap(sampleMods, graph);
  const createMeta = metaMap.get("create.pw.toml");
  const fpsMeta = metaMap.get("create-better-fps.pw.toml");
  assert.ok(createMeta?.isFeaturedPillar);
  assert.equal(createMeta?.role, "core");
  assert.equal(createMeta?.housing, "tech");
  assert.equal(createMeta?.school, "Craft");
  assert.equal(createMeta?.version, "6.0.10");
  assert.equal(fpsMeta?.role, "client");
  assert.equal(fpsMeta?.housing, "client");

  assert.equal(FRACTURED_REALMS.length, 21);
  assert.ok(KEEPER_BESTIARY.length >= 10);
  assert.equal(DOCTRINE_QUIZ.length, 3);
  assert.equal(CHANGELOG_ENTRIES.length, 5);
}

function testPass6FormulaAndRunestoneV2() {
  // Formula footer never shows school as a fake dependency
  assert.equal(buildArcaneFormula([], []).short, "Standalone");
  assert.equal(buildArcaneFormula([], ["Addon A"]).short, "Foundation · 1 addon");
  assert.equal(
    buildArcaneFormula([], ["A", "B", "C"]).short,
    "Foundation · 3 addons",
  );
  assert.equal(
    buildArcaneFormula(["Create", "GeckoLib"], []).short,
    "Requires Create +1",
  );
  assert.equal(
    buildArcaneFormula(["Mekanism", "Curios"], ["A", "B", "C", "D"]).short,
    "Mekanism +1 · 4 addons",
  );

  // Runestone v2: 24 templates (4 per school x 6), 4 chipped-corner clip paths, zero orthogonal 90-degree routing
  assert.equal(RUNESTONE_TEMPLATES.length, 24);
  assert.equal(SLAB_CLIP_PATHS.length, 4);

  const bySchool = new Map<string, number>();
  for (const tpl of RUNESTONE_TEMPLATES) {
    bySchool.set(tpl.school, (bySchool.get(tpl.school) ?? 0) + 1);
    assert.ok(tpl.inPorts.length === 4 && tpl.outPorts.length === 4);
    const edges = new Set([...tpl.inPorts, ...tpl.outPorts].map((p) => p.edge));
    assert.ok(edges.size >= 3, `${tpl.id} must place ports across perimeter edges`);

    for (const d of [tpl.staticDecorD, ...tpl.flowGrooves.map((g) => g.d)]) {
      assert.ok(!/\b[HV]\b/.test(d), `Orthogonal H/V command not allowed in Leylines: ${tpl.id}`);
      const pts: Array<[number, number]> = [];
      for (const m of d.matchAll(/([ML])\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)) {
        pts.push([Number(m[2]), Number(m[3])]);
      }
      for (let i = 2; i < pts.length; i += 1) {
        const dx1 = pts[i - 1]![0] - pts[i - 2]![0];
        const dy1 = pts[i - 1]![1] - pts[i - 2]![1];
        const dx2 = pts[i]![0] - pts[i - 1]![0];
        const dy2 = pts[i]![1] - pts[i - 1]![1];
        const len1 = Math.hypot(dx1, dy1);
        const len2 = Math.hypot(dx2, dy2);
        if (len1 > 1 && len2 > 1) {
          const dot = (dx1 * dx2 + dy1 * dy2) / (len1 * len2);
          assert.ok(
            Math.abs(dot) > 0.05,
            `Orthogonal 90-deg turn detected in ${tpl.id}: ${d}`,
          );
        }
      }
    }
  }
  assert.equal(bySchool.size, 6);
  for (const count of bySchool.values()) {
    assert.equal(count, 4);
  }
}

testChunks();
testWebhook();
testPackReleaseTags();
testPickReleaseChannels();
testReleaseCacheBehavior();
testSearchIndex();
testSgaScramble();
testCategoryThemes();
testDependencyGraph();
testReleaseDiff();
testDisplayName();
testPass2ContentAndSlots();
testPass3And4MetadataAndWorld();
testPass6FormulaAndRunestoneV2();
await testSnapshotReEnrichment();
console.log("unit tests passed");
