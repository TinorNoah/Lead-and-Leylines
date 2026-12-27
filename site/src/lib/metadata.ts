import { promises as fs } from "node:fs";
import path from "node:path";

import storedIcons from "@/data/mod-icons.json";

import { curseforgeRequestBodies, modrinthRequestUrls } from "./chunks";
import { siteConfig } from "./env";
import type { CatalogMod, EnrichedMod, ModMetadata } from "./types";

const FETCH_TIMEOUT_MS = 12_000;

type MetaCacheFile = {
  updatedAt: string;
  entries: Record<string, ModMetadata>;
};

const globalState = globalThis as typeof globalThis & {
  __llMetaCache?: MetaCacheFile | null;
};

function cacheKey(source: string, projectId: string | number): string {
  return `${source}:${projectId}`;
}

async function loadCache(): Promise<MetaCacheFile> {
  if (globalState.__llMetaCache) {
    return globalState.__llMetaCache;
  }
  const { dataDir } = siteConfig();
  const filePath = path.join(dataDir, "meta-cache.json");
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<MetaCacheFile>;
    globalState.__llMetaCache = {
      updatedAt: parsed.updatedAt || "",
      entries: parsed.entries || {},
    };
    return globalState.__llMetaCache;
  } catch {
    globalState.__llMetaCache = { updatedAt: "", entries: {} };
    return globalState.__llMetaCache;
  }
}

async function saveCache(cache: MetaCacheFile): Promise<void> {
  const { dataDir } = siteConfig();
  try {
    await fs.mkdir(dataDir, { recursive: true });
    const target = path.join(dataDir, "meta-cache.json");
    const temp = `${target}.tmp`;
    await fs.writeFile(temp, JSON.stringify(cache));
    await fs.rename(temp, target);
  } catch (error) {
    console.warn("meta cache write failed", error);
  }
  globalState.__llMetaCache = cache;
}

async function fetchWithTimeout(url: string, init: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCurseForge(
  ids: Array<string | number>,
  apiKey: string,
): Promise<Record<string, ModMetadata>> {
  const out: Record<string, ModMetadata> = {};
  for (const body of curseforgeRequestBodies(ids)) {
    try {
      const response = await fetchWithTimeout("https://api.curseforge.com/v1/mods", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        console.warn("curseforge batch failed", response.status);
        continue;
      }
      const json = (await response.json()) as {
        data?: Array<{
          id: number;
          summary?: string;
          links?: { websiteUrl?: string };
          logo?: { thumbnailUrl?: string; url?: string };
        }>;
      };
      for (const mod of json.data || []) {
        out[cacheKey("curseforge", mod.id)] = {
          iconUrl: mod.logo?.thumbnailUrl || mod.logo?.url || null,
          summary: mod.summary || null,
          url: mod.links?.websiteUrl || `https://www.curseforge.com/minecraft/mc-mods/${mod.id}`,
        };
      }
    } catch (error) {
      console.warn("curseforge chunk error", error);
    }
  }
  return out;
}

async function fetchModrinth(ids: string[]): Promise<Record<string, ModMetadata>> {
  const out: Record<string, ModMetadata> = {};
  for (const url of modrinthRequestUrls(ids)) {
    try {
      const response = await fetchWithTimeout(url, {
        headers: { "User-Agent": "lead-and-leylines-mod-browser" },
      });
      if (!response.ok) {
        console.warn("modrinth batch failed", response.status);
        continue;
      }
      const projects = (await response.json()) as Array<{
        id: string;
        slug?: string;
        description?: string;
        icon_url?: string | null;
      }>;
      for (const project of projects) {
        out[cacheKey("modrinth", project.id)] = {
          iconUrl: project.icon_url || null,
          summary: project.description || null,
          url: `https://modrinth.com/mod/${project.slug || project.id}`,
        };
      }
    } catch (error) {
      console.warn("modrinth chunk error", error);
    }
  }
  return out;
}

function fallbackUrl(mod: CatalogMod): string | null {
  if (mod.project_id == null) return null;
  if (mod.source === "curseforge") {
    return `https://www.curseforge.com/minecraft/mc-mods/${mod.project_id}`;
  }
  if (mod.source === "modrinth") {
    return `https://modrinth.com/mod/${mod.project_id}`;
  }
  return null;
}

export function missingFetchableMods(
  mods: CatalogMod[],
  entries: Record<string, ModMetadata>,
  hasCurseForgeKey: boolean,
): CatalogMod[] {
  return mods.filter((mod) => {
    if (mod.project_id == null) return false;
    if (mod.source !== "modrinth" && mod.source !== "curseforge") return false;
    if (mod.source === "curseforge" && !hasCurseForgeKey) return false;
    return !entries[cacheKey(mod.source, mod.project_id)];
  });
}

/**
 * Load store metadata from local disk cache and fetch only genuinely missing
 * entries (only called on cold cache init or when a new GitHub release lands).
 */
export async function resolveModMetadata(
  mods: CatalogMod[],
  options?: { skipNetwork?: boolean },
): Promise<Record<string, ModMetadata>> {
  const cache = await loadCache();
  if (options?.skipNetwork) {
    return cache.entries;
  }

  const { curseforgeApiKey } = siteConfig();
  const targets = missingFetchableMods(mods, cache.entries, Boolean(curseforgeApiKey));
  if (targets.length === 0) {
    return cache.entries;
  }

  const curseIds = targets
    .filter((mod) => mod.source === "curseforge")
    .map((mod) => mod.project_id as string | number);
  const modrinthIds = targets
    .filter((mod) => mod.source === "modrinth")
    .map((mod) => String(mod.project_id));

  const [cfMeta, mrMeta] = await Promise.all([
    curseforgeApiKey && curseIds.length > 0
      ? fetchCurseForge(curseIds, curseforgeApiKey)
      : Promise.resolve<Record<string, ModMetadata>>({}),
    modrinthIds.length > 0
      ? fetchModrinth(modrinthIds)
      : Promise.resolve<Record<string, ModMetadata>>({}),
  ]);

  const fresh = { ...cfMeta, ...mrMeta };
  if (Object.keys(fresh).length === 0) {
    return cache.entries;
  }

  const next: MetaCacheFile = {
    updatedAt: new Date().toISOString(),
    entries: { ...cache.entries, ...fresh },
  };
  await saveCache(next);
  return next.entries;
}

const stored = new Set(storedIcons);

export function enrichMod(
  mod: CatalogMod,
  metaMap: Record<string, ModMetadata>,
): EnrichedMod {
  const key = mod.project_id != null ? cacheKey(mod.source, mod.project_id) : "";
  const meta = key ? metaMap[key] : undefined;
  const slug = mod.file.replace(/\.pw\.toml$/, "");
  return {
    ...mod,
    // Our own copy (scripts/fetch-icons.ts). A mod newer than this build still gets its logo from the store.
    iconUrl: stored.has(slug) ? `/icons/${slug}.webp` : (meta?.iconUrl ?? null),
    summary: meta?.summary ?? null,
    storeUrl: meta?.url ?? fallbackUrl(mod),
  };
}

export function resetMetaStateForTests(): void {
  globalState.__llMetaCache = null;
}
