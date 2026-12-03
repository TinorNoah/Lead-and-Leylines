import { promises as fs } from "node:fs";
import path from "node:path";

import { siteConfig } from "./env";
import { enrichMod, resolveModMetadata } from "./metadata";
import { checkGitHubReleases, releaseFromPackVersion } from "./release";
import type {
  CatalogPayload,
  CategorySummary,
  ModMetadata,
  ReleaseCacheSnapshot,
  ReleaseChannels,
} from "./types";

const FETCH_TIMEOUT_MS = 10_000;
const DISK_CACHE_FILE = "release-cache.json";

type ReleaseMemoryState = {
  snapshot: ReleaseCacheSnapshot | null;
  serializedApiJson: string | null;
  serializedTag: string | null;
  lastCheckedAt: number;
  inFlight: Promise<ReleaseCacheSnapshot> | null;
  bgCheck: Promise<void> | null;
};

const globalState = globalThis as typeof globalThis & {
  __llReleaseCacheState?: ReleaseMemoryState;
};

function state(): ReleaseMemoryState {
  if (!globalState.__llReleaseCacheState) {
    globalState.__llReleaseCacheState = {
      snapshot: null,
      serializedApiJson: null,
      serializedTag: null,
      lastCheckedAt: 0,
      inFlight: null,
      bgCheck: null,
    };
  }
  return globalState.__llReleaseCacheState;
}

function isCatalogPayload(value: unknown): value is CatalogPayload {
  if (!value || typeof value !== "object") return false;
  const candidate = value as CatalogPayload;
  return (
    Array.isArray(candidate.mods) &&
    Array.isArray(candidate.categories) &&
    typeof candidate.mod_count === "number" &&
    candidate.pack != null
  );
}

function isReleaseCacheSnapshot(value: unknown): value is ReleaseCacheSnapshot {
  if (!value || typeof value !== "object") return false;
  const candidate = value as ReleaseCacheSnapshot;
  return (
    typeof candidate.releaseTag === "string" &&
    candidate.releaseTag.length > 0 &&
    candidate.pack != null &&
    Array.isArray(candidate.mods) &&
    Array.isArray(candidate.categories) &&
    candidate.tags != null &&
    candidate.channels != null
  );
}

export function shouldRefreshCatalogForRelease(
  currentTag: string | null,
  nextTag: string | null,
): boolean {
  return Boolean(nextTag && nextTag !== currentTag);
}

async function readJsonFile<T>(
  filePath: string,
  guard: (v: unknown) => v is T,
): Promise<T | null> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return guard(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeDiskCache(snapshot: ReleaseCacheSnapshot): Promise<void> {
  const { dataDir } = siteConfig();
  try {
    await fs.mkdir(dataDir, { recursive: true });
    const target = path.join(dataDir, DISK_CACHE_FILE);
    const temp = `${target}.tmp`;
    await fs.writeFile(temp, JSON.stringify(snapshot));
    await fs.rename(temp, target);
  } catch (error) {
    console.warn("release cache write failed", error);
  }
}

async function loadSeedCatalog(): Promise<CatalogPayload | null> {
  const { seedPath } = siteConfig();
  const candidates = [
    seedPath,
    path.join(process.cwd(), "seed", "catalog.json"),
    path.join(process.cwd(), "..", "docs", "installed", "catalog.json"),
  ];
  for (const candidate of candidates) {
    const parsed = await readJsonFile(candidate, isCatalogPayload);
    if (parsed) return parsed;
  }
  return null;
}

async function fetchCatalogForRef(ref: string): Promise<CatalogPayload> {
  const { githubRepo, githubBranch } = siteConfig();
  const refsToTry = ref === githubBranch ? [ref] : [ref, githubBranch];
  let lastError: unknown = null;

  for (const targetRef of refsToTry) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const url = `https://raw.githubusercontent.com/${githubRepo}/${targetRef}/docs/installed/catalog.json`;
      const response = await fetch(url, {
        headers: { "User-Agent": "lead-and-leylines-mod-browser" },
        signal: controller.signal,
        cache: "no-store",
      });
      if (!response.ok) {
        lastError = new Error(`raw catalog ${response.status} at ${targetRef}`);
        continue;
      }
      const parsed = (await response.json()) as unknown;
      if (!isCatalogPayload(parsed)) {
        lastError = new Error(`raw catalog invalid at ${targetRef}`);
        continue;
      }
      return parsed;
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timer);
    }
  }

  throw lastError instanceof Error ? lastError : new Error("catalog fetch failed");
}

function toCategorySummaries(catalog: CatalogPayload): CategorySummary[] {
  return catalog.categories.map((category) => ({
    slug: category.slug,
    title: category.title,
    intro: category.intro,
  }));
}

function buildSnapshot(params: {
  catalog: CatalogPayload;
  releaseTag: string;
  channels: ReleaseChannels;
  source: ReleaseCacheSnapshot["source"];
  releasesEtag: string | null;
  metaMap: Record<string, ModMetadata>;
}): ReleaseCacheSnapshot {
  return {
    releaseTag: params.releaseTag,
    channels: params.channels,
    pack: params.catalog.pack,
    tags: params.catalog.tags,
    categories: toCategorySummaries(params.catalog),
    mods: params.catalog.mods.map((mod) => enrichMod(mod, params.metaMap)),
    source: params.source,
    fetchedAt: new Date().toISOString(),
    releasesEtag: params.releasesEtag,
  };
}

function setMemorySnapshot(snapshot: ReleaseCacheSnapshot, checkedAt: number): void {
  const memory = state();
  memory.snapshot = snapshot;
  memory.lastCheckedAt = checkedAt;
  memory.serializedApiJson = null;
  memory.serializedTag = null;
}

export async function enrichSnapshotIfMissingMetadata(
  snapshot: ReleaseCacheSnapshot,
  options?: { persist?: boolean },
): Promise<ReleaseCacheSnapshot> {
  const metaMap = await resolveModMetadata(snapshot.mods);
  let changed = false;
  const enrichedMods = snapshot.mods.map((mod) => {
    const next = enrichMod(mod, metaMap);
    if (
      next.iconUrl !== mod.iconUrl ||
      next.summary !== mod.summary ||
      next.storeUrl !== mod.storeUrl
    ) {
      changed = true;
    }
    return next;
  });

  if (!changed) return snapshot;

  const updated: ReleaseCacheSnapshot = {
    ...snapshot,
    mods: enrichedMods,
  };
  if (options?.persist !== false) {
    await writeDiskCache(updated);
  }
  return updated;
}

async function syncFromGitHub(options: {
  current: ReleaseCacheSnapshot | null;
  force: boolean;
  expectedTag?: string;
}): Promise<ReleaseCacheSnapshot> {
  const { githubBranch } = siteConfig();
  const current = options.current;
  const fallbackVersion = current?.pack.version;
  const check = await checkGitHubReleases(
    options.force ? null : (current?.releasesEtag ?? null),
    fallbackVersion,
  );

  if (check.status === "not_modified" && current && !options.expectedTag) {
    state().lastCheckedAt = Date.now();
    return current;
  }

  const nextChannels = check.status === "ok" ? check.channels : current?.channels;
  const nextEtag = check.status === "ok" ? check.etag : (current?.releasesEtag ?? null);
  const targetTag =
    options.expectedTag ||
    (check.status === "ok" ? check.latestTag : null) ||
    current?.releaseTag ||
    null;

  if (
    !options.force &&
    current &&
    current.source !== "seed" &&
    !shouldRefreshCatalogForRelease(current.releaseTag, targetTag)
  ) {
    const channelsChanged =
      nextChannels && JSON.stringify(nextChannels) !== JSON.stringify(current.channels);
    const etagChanged = nextEtag !== current.releasesEtag;
    const reEnriched = await enrichSnapshotIfMissingMetadata(current, { persist: false });
    const metadataChanged = reEnriched !== current;
    if (channelsChanged || etagChanged || metadataChanged) {
      const updated: ReleaseCacheSnapshot = {
        ...reEnriched,
        channels: nextChannels ?? reEnriched.channels,
        releasesEtag: nextEtag,
      };
      setMemorySnapshot(updated, Date.now());
      await writeDiskCache(updated);
      return updated;
    }
    state().lastCheckedAt = Date.now();
    return current;
  }

  const ref = targetTag || githubBranch;
  const catalog = await fetchCatalogForRef(ref);
  const resolvedTag = targetTag || `v${catalog.pack.version}`;
  const channels: ReleaseChannels = nextChannels ?? {
    official: null,
    prerelease: releaseFromPackVersion(catalog.pack.version, "prerelease"),
  };
  const metaMap = await resolveModMetadata(catalog.mods);

  const snapshot = buildSnapshot({
    catalog,
    releaseTag: resolvedTag,
    channels,
    source: "github-release",
    releasesEtag: nextEtag,
    metaMap,
  });

  setMemorySnapshot(snapshot, Date.now());
  await writeDiskCache(snapshot);
  return snapshot;
}

function scheduleBackgroundReleaseCheck(): void {
  const memory = state();
  if (memory.bgCheck) return;
  memory.lastCheckedAt = Date.now();
  memory.bgCheck = syncFromGitHub({ current: memory.snapshot, force: false })
    .then(() => undefined)
    .catch((error) => {
      console.warn("background release check failed", error);
    })
    .finally(() => {
      memory.bgCheck = null;
    });
}

export async function getReleaseSnapshot(options?: {
  force?: boolean;
  expectedTag?: string;
}): Promise<ReleaseCacheSnapshot> {
  const memory = state();
  const { cacheTtlSeconds, dataDir } = siteConfig();
  const force = Boolean(options?.force || options?.expectedTag);
  const now = Date.now();

  if (!force && memory.snapshot) {
    if (now - memory.lastCheckedAt >= cacheTtlSeconds * 1000) {
      scheduleBackgroundReleaseCheck();
    }
    return memory.snapshot;
  }

  if (memory.inFlight) {
    return memory.inFlight;
  }

  memory.inFlight = (async () => {
    try {
      if (!force) {
        const diskPath = path.join(dataDir, DISK_CACHE_FILE);
        const disk = await readJsonFile(diskPath, isReleaseCacheSnapshot);
        if (disk) {
          const cached: ReleaseCacheSnapshot = await enrichSnapshotIfMissingMetadata({
            ...disk,
            source: "cache",
          });
          setMemorySnapshot(cached, 0);
          scheduleBackgroundReleaseCheck();
          return cached;
        }
      }

      try {
        return await syncFromGitHub({
          current: memory.snapshot,
          force,
          expectedTag: options?.expectedTag,
        });
      } catch (error) {
        console.warn("github release sync failed, using local fallback", error);
        if (memory.snapshot) {
          return memory.snapshot;
        }
        const seed = await loadSeedCatalog();
        if (!seed) {
          throw error;
        }
        const metaMap = await resolveModMetadata(seed.mods, { skipNetwork: true });
        const fallback = buildSnapshot({
          catalog: seed,
          releaseTag: `v${seed.pack.version}`,
          channels: {
            official: null,
            prerelease: releaseFromPackVersion(seed.pack.version, "prerelease"),
          },
          source: "seed",
          releasesEtag: null,
          metaMap,
        });
        setMemorySnapshot(fallback, now);
        return fallback;
      }
    } finally {
      memory.inFlight = null;
    }
  })();

  return memory.inFlight;
}

export async function getSerializedModsApiResponse(): Promise<{
  json: string;
  etag: string;
  snapshot: ReleaseCacheSnapshot;
}> {
  const snapshot = await getReleaseSnapshot();
  const memory = state();
  if (!memory.serializedApiJson || memory.serializedTag !== snapshot.releaseTag) {
    memory.serializedApiJson = JSON.stringify({
      pack: snapshot.pack,
      releaseTag: snapshot.releaseTag,
      channels: snapshot.channels,
      mod_count: snapshot.mods.length,
      tags: snapshot.tags,
      categories: snapshot.categories,
      mods: snapshot.mods,
      source: snapshot.source,
      fetchedAt: snapshot.fetchedAt,
    });
    memory.serializedTag = snapshot.releaseTag;
  }
  return {
    json: memory.serializedApiJson,
    etag: `W/"${snapshot.releaseTag}"`,
    snapshot,
  };
}

export function resetReleaseCacheForTests(): void {
  globalState.__llReleaseCacheState = {
    snapshot: null,
    serializedApiJson: null,
    serializedTag: null,
    lastCheckedAt: 0,
    inFlight: null,
    bgCheck: null,
  };
}
