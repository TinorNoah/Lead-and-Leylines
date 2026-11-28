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
import { missingFetchableMods } from "../src/lib/metadata.ts";
import { isPackReleaseTag, pickReleaseChannels } from "../src/lib/release.ts";
import { buildSearchIndex, queryMods } from "../src/lib/search.ts";
import { shouldRefreshCatalogForRelease } from "../src/lib/source.ts";
import type { EnrichedMod } from "../src/lib/types.ts";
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

  const index = buildSearchIndex(mods);

  // Multi-word query + ranking
  const digitalAe = queryMods(index, {
    query: "digital storage",
    category: "",
    side: "",
    tags: [],
    sort: "relevance",
  });
  assert.equal(digitalAe.mods.length, 1);
  assert.equal(digitalAe.mods[0]?.name, "Applied Energistics 2");

  // Subsequence shorthand fallback
  const shorthand = queryMods(index, {
    query: "ae2",
    category: "",
    side: "",
    tags: [],
    sort: "relevance",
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

testChunks();
testWebhook();
testPackReleaseTags();
testPickReleaseChannels();
testReleaseCacheBehavior();
testSearchIndex();
console.log("unit tests passed");
