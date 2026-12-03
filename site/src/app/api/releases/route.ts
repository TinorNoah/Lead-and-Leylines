import { promises as fs } from "node:fs";
import path from "node:path";
import { connection, NextResponse } from "next/server";

import releaseHistorySeed from "@/data/release-history.json";
import { getReleaseSnapshot } from "@/lib/catalog";
import { siteConfig } from "@/lib/env";
import { isPackReleaseTag } from "@/lib/release";
import { diffModCatalogs, type ModStub, type ReleaseHistoryEntry } from "@/lib/releaseDiff";

export const runtime = "nodejs";
export const revalidate = 600;

const HISTORY_CACHE_FILE = "release-history.json";
const CACHE_CONTROL = "public, max-age=300, s-maxage=600, stale-while-revalidate=86400";

function toStubs(
  mods: Array<{
    file: string;
    name: string;
    category: string;
    category_title: string;
    side: string;
  }>,
): ModStub[] {
  return mods.map((m) => ({
    file: m.file,
    name: m.name,
    category: m.category,
    category_title: m.category_title,
    side: m.side,
  }));
}

async function fetchStubsAtTag(tag: string): Promise<ModStub[] | null> {
  const { githubRepo } = siteConfig();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8_000);
  try {
    const res = await fetch(
      `https://raw.githubusercontent.com/${githubRepo}/${tag}/docs/installed/catalog.json`,
      {
        headers: { "User-Agent": "lead-and-leylines-mod-browser" },
        signal: controller.signal,
        cache: "no-store",
      },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { mods?: ModStub[] };
    return Array.isArray(data.mods) ? toStubs(data.mods) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  await connection();
  const { dataDir, githubRepo } = siteConfig();
  const cachePath = path.join(dataDir, HISTORY_CACHE_FILE);

  let entries: ReleaseHistoryEntry[] = [...(releaseHistorySeed.entries as ReleaseHistoryEntry[])];

  try {
    const raw = await fs.readFile(cachePath, "utf8");
    const parsed = JSON.parse(raw) as { entries?: ReleaseHistoryEntry[] };
    if (Array.isArray(parsed.entries) && parsed.entries.length >= entries.length) {
      entries = parsed.entries;
    }
  } catch {
    // No runtime override yet; use baked seed history.
  }

  try {
    const snapshot = await getReleaseSnapshot();
    const latestBaked = entries[entries.length - 1];
    if (
      latestBaked &&
      isPackReleaseTag(snapshot.releaseTag) &&
      !entries.some((e) => e.tag === snapshot.releaseTag)
    ) {
      const prevMods = await fetchStubsAtTag(latestBaked.tag);
      const nextMods = toStubs(snapshot.mods);
      if (prevMods) {
        const diff = diffModCatalogs(prevMods, nextMods);
        entries = [
          ...entries,
          {
            tag: snapshot.releaseTag,
            version: snapshot.releaseTag.replace(/^v/i, ""),
            date: snapshot.fetchedAt.slice(0, 10),
            url: `https://github.com/${githubRepo}/releases/tag/${snapshot.releaseTag}`,
            modCount: nextMods.length,
            added: diff.added,
            removed: diff.removed,
          },
        ];
        try {
          await fs.mkdir(dataDir, { recursive: true });
          const tmp = `${cachePath}.tmp`;
          await fs.writeFile(tmp, JSON.stringify({ entries }));
          await fs.rename(tmp, cachePath);
        } catch {
          // Non-fatal if cache write fails.
        }
      }
    }
  } catch {
    // Return baked history if live snapshot check fails.
  }

  return NextResponse.json(
    {
      entries,
      latestTag: entries[entries.length - 1]?.tag ?? null,
    },
    {
      status: 200,
      headers: { "Cache-Control": CACHE_CONTROL },
    },
  );
}
