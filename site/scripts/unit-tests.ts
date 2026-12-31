import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";

import {
  CURSEFORGE_CHUNK_SIZE,
  MODRINTH_CHUNK_SIZE,
  chunkIds,
  curseforgeRequestBodies,
  modrinthRequestUrls,
  toCurseForgeModIds,
} from "../src/lib/chunks.ts";
import { CURATED_MOD_DESCRIPTIONS } from "../src/content/modDescriptions.ts";
import { ISLAND_REALMS, ISLAND_SHOTS, ISLAND_SYSTEMS } from "../src/content/island.ts";
import modLinks from "../src/data/mod-links.json";
import { FAQ_ITEMS } from "../src/content/packStory.ts";
import { HERO_MEDIA_SLOTS, PILLAR_MEDIA_SLOTS } from "../src/lib/mediaSlots.ts";
import {
  buildModCardMetaMap,
  FEATURED_PILLAR_FILES,
  parseModVersion,
} from "../src/lib/modMeta.ts";
import { parseDependencyEdges } from "../src/lib/dependencies.ts";
import { cardArt, fitCards } from "../src/lib/cardArt.ts";
import { displayName } from "../src/lib/format.ts";
import { planTree } from "../src/lib/linkTree.ts";
import { missingFetchableMods } from "../src/lib/metadata.ts";
import { isPackReleaseTag, pickReleaseChannels } from "../src/lib/release.ts";
import { computeRangeDiff, diffModCatalogs, type ReleaseHistoryEntry } from "../src/lib/releaseDiff.ts";
import { buildSearchIndex, queryMods } from "../src/lib/search.ts";
import { categoryLinks, clashes, layOutSky, SKY_PHONE, SKY_WIDE } from "../src/lib/skyLayout.ts";
import { scrambleFrame, toSgaRunes } from "../src/lib/sga.ts";
import {
  enrichSnapshotIfMissingMetadata,
  shouldRefreshCatalogForRelease,
} from "../src/lib/source.ts";
import type { EnrichedMod, ReleaseCacheSnapshot } from "../src/lib/types.ts";
import { reference, searchReference } from "../src/lib/reference.server.ts";
import { renderSection } from "../src/lib/referenceMarkdown.ts";
import { GET as searchApi } from "../src/app/api/reference/route.ts";
import { GET as readGuide } from "../src/app/api/reference/[slug]/route.ts";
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
      file: "applied-energistics-2.pw.toml",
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
    ["applied-energistics-2.pw.toml", 8],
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

function testDescriptions() {
  // Verify >= 40 curated player-facing descriptions & complete pack story sections.
  assert.ok(Object.keys(CURATED_MOD_DESCRIPTIONS).length >= 50);
  for (const file of Object.keys(CURATED_MOD_DESCRIPTIONS)) assert.ok(existsSync(`../pack/mods/${file}`), `${file} is described but not in the pack`);
}

function testIslets() {
  const slugs = JSON.parse(readFileSync("../docs/installed/catalog.json", "utf8")).categories.map((c: { slug: string }) => c.slug);
  for (const slug of [...slugs, "all", "void"]) {
    for (const time of ["day", "night"]) {
      for (const file of [`${slug}.webp`, `${slug}-turn.webp`]) {
        assert.ok(existsSync(`public/islets/${time}/${file}`), `no island picture ${time}/${file}: see scripts/render-islets.mjs`);
      }
    }
  }
}

function testDependencyGraph() {
  const mods: EnrichedMod[] = [
    {
      file: "applied-energistics-2.pw.toml",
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
  assert.ok(edges.some((e) => e.source === "applied-flux.pw.toml" && e.target === "applied-energistics-2.pw.toml"));
  assert.ok(edges.some((e) => e.target === "glodium.pw.toml"));
  assert.deepEqual(parseDependencyEdges([mods[1]!]), [], "links only join mods in the given list");

  // Every link must point at a mod that is still in the pack.
  for (const [file, targets] of Object.entries(modLinks as Record<string, string[]>)) {
    for (const f of [file, ...targets]) assert.ok(existsSync(`../pack/mods/${f}`), `${f} is not in the pack: rerun scripts/site_mod_links.py`);
  }
}

/** Every link tree in the pack: each mod that needs the root hangs on it once or is counted, and nothing covers anything else. */
function testLinkTree() {
  const { mods } = JSON.parse(readFileSync("../docs/installed/catalog.json", "utf8")) as { mods: EnrichedMod[] };
  const links = buildModCardMetaMap(mods);
  for (const [root, { dependents }] of links) {
    if (!dependents.length) continue;
    const hot = new Set([dependents.at(-1)!]);
    for (const mode of ["lead", "leyline"] as const) {
      for (const per of [1, 2, 3, 4]) {
        for (const cap of [3, 7, 9, 11, 14, Infinity]) {
          const at = `${root} ${mode} per ${per} cap ${cap}`;
          const { arms, slots, top } = planTree(root, links, { mode, per, cap, hot, rank: () => 0, tight: cap < 12, tag: (pod) => 26 + ((pod.file?.length ?? 0) % 4) * 22 });
          const files = slots.flatMap((s) => s.pod.file ?? []);
          assert.equal(new Set(files).size, files.length, `${at}: a mod twice`);
          assert.equal(files.length + slots.reduce((n, s) => n + (s.pod.more ?? 0), 0), dependents.length, `${at}: mods left out`);
          assert.ok(files.includes(dependents.at(-1)!), `${at}: the wanted mod is hidden`);
          const boxes = slots.map((s) => {
            const y = arms[s.arm]!.y + s.hy + s.rope;
            return { x: s.hx, top: y, bottom: y + s.reach + s.tag, id: s.pod.id };
          });
          for (const [i, a] of boxes.entries()) {
            assert.ok(a.bottom <= 0 && a.top >= top - 1, `${at}: ${a.id} is off the tree`);
            for (const b of boxes.slice(0, i)) assert.ok(Math.abs(a.x - b.x) >= 112 || a.top >= b.bottom || b.top >= a.bottom, `${at}: ${a.id} covers ${b.id}`);
          }
        }
      }
    }
  }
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
        file: "applied-energistics-2.pw.toml",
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
    // Our own copy comes first; a mod we have no copy of uses the store's.
    assert.equal(healed.mods[0]?.iconUrl, "/icons/applied-energistics-2.webp");
    const unknown = { ...staleSnapshot, mods: [{ ...staleSnapshot.mods[0]!, file: "not-in-this-build.pw.toml" }] };
    const remote = await enrichSnapshotIfMissingMetadata(unknown, { persist: false });
    assert.equal(remote.mods[0]?.iconUrl, "https://media.forgecdn.net/avatars/ae2.png");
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

async function testIslandContent() {
  const { diorama } = await import("../src/island/realms.js");
  assert.equal(new Set(ISLAND_REALMS.map((r) => r.id)).size, ISLAND_REALMS.length);
  const models = new Set(ISLAND_REALMS.map((r) => JSON.stringify(diorama(r.id))));
  assert.equal(models.size, ISLAND_REALMS.length, "a realm fell back to another realm's model");
  for (const realm of ISLAND_REALMS) {
    if (realm.keeper) assert.ok(existsSync(`public/art/keepers/${realm.keeper}.png`), realm.keeper);
  }
  // Spoilers come last, so hiding them never shifts the numbering of the rest.
  assert.ok(ISLAND_REALMS.slice(ISLAND_REALMS.findIndex((r) => r.spoiler)).every((r) => r.spoiler));

  // Every mod the page names must still be in the pack.
  for (const file of ISLAND_SYSTEMS.flatMap((s) => s.modFiles)) {
    assert.ok(existsSync(`../pack/mods/${file}`), `${file} is not in the pack`);
  }
  for (const id of ["hero", "map", "ring", "depot", "end", ...ISLAND_SYSTEMS.map((s) => s.id)]) {
    assert.ok(ISLAND_SHOTS[id], `no camera for ${id}`);
  }
}

function testPass2ContentAndSlots() {
  for (const slot of [...Object.values(HERO_MEDIA_SLOTS), ...Object.values(PILLAR_MEDIA_SLOTS)]) {
    assert.ok(slot.startsWith("/screens/") && slot.endsWith(".webp"));
  }

  for (const faq of FAQ_ITEMS) {
    assert.ok(!faq.a.includes("[TODO"));
  }
}

function testPass3And4MetadataAndWorld() {
  assert.equal(parseModVersion("create-1.21.1-6.0.10.jar"), "6.0.10");
  assert.equal(parseModVersion("Mekanism-1.21.1-10.7.19.85.jar"), "10.7.19.85");
  assert.equal(parseModVersion("efct-1.0.7.jar"), "1.0.7");
  assert.equal(parseModVersion("reinhardtshbm-R26112201.jar"), "R26112201");
  assert.equal(FEATURED_PILLAR_FILES.size, 8);
  for (const file of FEATURED_PILLAR_FILES) assert.ok(existsSync(`../pack/mods/${file}`), `${file} is not in the pack`);
}

function testSky() {
  const { categories, mods } = JSON.parse(readFileSync("../docs/installed/catalog.json", "utf8")) as {
    categories: Array<{ slug: string }>;
    mods: Array<{ category: string }>;
  };
  const counts = categories.map((c) => mods.filter((m) => m.category === c.slug).length);
  for (const field of [SKY_WIDE, SKY_PHONE]) {
    // One category more or less must still fit, since the catalog changes without a site release.
    for (const some of [counts, counts.slice(1), [...counts, 12]]) {
      const spots = layOutSky(some, field);
      assert.equal(clashes(spots), 0, "islands cover each other");
      assert.deepEqual(layOutSky(some, field), spots);
      for (const s of spots) assert.ok(s.x > 0 && s.x < field.w && s.y > 0 && s.y < field.h && s.size > 60);
    }
  }
  const home: Record<string, string> = { a: "x", b: "y", c: "y", d: "x" };
  const pairs = categoryLinks([{ source: "a", target: "b" }, { source: "c", target: "d" }, { source: "a", target: "d" }], (f) => home[f]);
  assert.deepEqual(pairs, [["x", "y", 2]]);
}

function testCards() {
  const { mods } = JSON.parse(readFileSync("../docs/installed/catalog.json", "utf8")) as { mods: Array<{ file: string; category: string }> };
  const seen = new Set(mods.flatMap((mod) => {
    const { machine, stone } = cardArt(mod);
    return [machine, `${machine}-on`, stone, `${stone}-on`, `${stone}-s`, `${stone}-s-on`];
  }));
  for (const name of seen) assert.ok(existsSync(`public/props/${name}.webp`), `${name} was never drawn`);
  for (const width of [296, 336, 366, 520, 700, 950, 1110, 1376]) {
    const lead = fitCards("lead", width);
    assert.ok(lead.cols * 74 * lead.unit <= width + 0.01, `machines overflow at ${width}`);
    const ley = fitCards("leyline", width);
    assert.ok(ley.cols * (ley.slim ? 34 : 44) * ley.unit <= width, `stones overflow at ${width}`);
  }
}

async function testReference() {
  const { pages, bySlug } = reference();
  const count = ["entries", "pack"].reduce((n, folder) =>
    n + readdirSync(`../docs/mods/reference/${folder}`).filter(file => file.endsWith(".md")).length, 0);
  assert.equal(bySlug.size, count);
  const search = (query: string) => searchReference(new URLSearchParams(query));
  assert.equal(search("q=AE2").guides[0].slug, "applied-energistics-2");
  assert.equal(search("q=create:precision_mechanism").guides[0].slug, "create");
  assert.equal(search("q=precision+mechanism").records[0].id, "create:precision_mechanism");
  assert.ok(search("q=steam+boiler&topic=resources-machines-and-logistics").guides
    .some(g => g.slug === "modern-industrialization" && g.url.endsWith("#resources-machines-and-logistics")));
  assert.equal(search("kind=pack").total, pages.filter(p => p.meta.kind === "pack").length);
  assert.equal(search("view=ids").total, pages.reduce((n, p) => n + p.records.length, 0));
  for (const kind of ["dimension", "structure", "enchantment", "biome", "spell"]) {
    const list = search("q=list+all+" + kind + "s");
    assert.equal(list.total, pages.reduce((n, p) => n + p.records.filter(r => r.data.kind === kind).length, 0));
    assert.ok(list.total && list.records.every(row => row.kind === kind && row.label));
  }
  const bosses = search("q=Twilight+Forest+bosses");
  assert.ok(bosses.records.every(row => row.slug === "the-twilight-forest"));
  assert.match(bosses.records.find(row => row.id === "twilightforest:hydra")!.encounter, /Hydra Lair/);
  assert.equal(search("kind=boss&q=patakos_bosses:missile").total, 0);
  assert.equal(search("view=guides&q=bosses").view, "guides");
  const project = (query: string) => searchApi(new Request("http://localhost/?" + query));
  const countOnly = await project("kind=weapon&fields=count").json();
  assert.equal(countOnly.total, search("kind=weapon").total);
  assert.deepEqual(Object.keys(countOnly).sort(), ["total", "version", "view"]);
  const names = await project("q=Twilight+Forest+bosses&fields=label&limit=500").json();
  assert.deepEqual(names.rows, bosses.records.map(r => r.label));
  const slim = await project("q=steam+boiler&fields=api,slug&page=2").json();
  const full = search("q=steam+boiler&limit=5&page=2");
  assert.equal(slim.pages, full.pages);
  assert.deepEqual(slim.rows, full.guides.map(g => [g.api, g.slug]));
  assert.equal((await project("kind=weapon&fields=id&limit=500").json()).rows.length, 500);
  assert.equal((await project("kind=weapon&fields=stats&limit=500&compact=1").json()).rows.length, 50);
  const source = await project("view=ids&q=create:precision_mechanism&fields=obtain&limit=1").json();
  assert.match(source.rows[0], /sequenced_assembly/);
  assert.deepEqual((await project("kind=boss&q=unknown-12345&fields=id").json()).rows, []);
  for (const invalid of ["", "slug,slug", "count,id", "constructor", "snippet"]) {
    assert.equal(project("kind=boss&fields=" + invalid).status, 400);
  }
  const weapons = await searchApi(new Request("http://localhost/?kind=weapons&compact=1&limit=500")).json();
  assert.equal(weapons.records.length, 500);
  assert.ok(weapons.records.some((r: { kind: string }) => r.kind === "gun"));
  assert.ok(weapons.records.every((r: { basis: string }) => r.basis && !("stats" in r)));
  assert.ok(search("kind=gun&q=pointblank:ak47").records.some(r => r.id === "pointblank:ak47"));
  assert.equal(search("kind=weapon&q=pointblank:acog").total, 0);
  assert.equal(search("kind=weapon&limit=500").limit, 50);
  const scoped = "view=ids&mod=create&kind=item&limit=1";
  assert.notEqual(search(scoped).records[0].id, search(scoped + "&page=2").records[0].id);
  assert.equal(search("q=unfindable-nonexistent-123").total, 0);

  const get = (slug: string, query: string) => readGuide(new Request("http://localhost/?" + query),
    { params: Promise.resolve({ slug }) });
  const detail = await (await get("create", "id=create:precision_mechanism")).json();
  assert.match(detail.records[0].obtain, /sequenced_assembly/);
  const section = await (await get("create", "section=in-this-pack&format=md")).text();
  assert.match(section, /^# Create\n\n## In this pack/);
  assert.doesNotMatch(section, /## Evidence/);
  assert.equal((await get("../", "")).status, 404);
  assert.equal((await get("create", "section=unknown")).status, 404);
  assert.equal((await get("create", "id=unknown")).status, 404);
  assert.doesNotMatch(renderSection('<script>alert(1)</script> [link](javascript:alert(1))', "alert"), /<script|href=/);
  for (const { sections } of pages) {
    for (const { body } of sections) {
      const html = renderSection(body);
      for (const [, slug] of html.matchAll(/href="\/reference\/([\w-]+)/g)) {
        assert.ok(bySlug.has(slug), `Unknown linked guide ${slug}`);
      }
    }
  }
}

await testReference();
testChunks();
testCards();
testWebhook();
testPackReleaseTags();
testPickReleaseChannels();
testReleaseCacheBehavior();
testSearchIndex();
testSgaScramble();
testDescriptions();
testIslets();
testDependencyGraph();
testLinkTree();
testReleaseDiff();
testDisplayName();
await testIslandContent();
testPass2ContentAndSlots();
testPass3And4MetadataAndWorld();
testSky();
await testSnapshotReEnrichment();
console.log("unit tests passed");
