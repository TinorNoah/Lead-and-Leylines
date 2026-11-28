import { siteConfig } from "./env";
import type { ReleaseChannel, ReleaseChannels, ReleaseInfo } from "./types";

const FETCH_TIMEOUT_MS = 8_000;

export type GitHubReleaseEntry = {
  tag_name?: string;
  name?: string;
  html_url?: string;
  prerelease?: boolean;
  draft?: boolean;
};

export type ReleaseCheckResult =
  | { status: "not_modified" }
  | {
      status: "ok";
      channels: ReleaseChannels;
      latestTag: string | null;
      etag: string | null;
    };

function authHeaders(extra?: Record<string, string>): HeadersInit {
  const { githubToken } = siteConfig();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "lead-and-leylines-mod-browser",
    ...extra,
  };
  if (githubToken) {
    headers.Authorization = `Bearer ${githubToken}`;
  }
  return headers;
}

function versionFromTag(tag: string): string {
  return tag.replace(/^v/i, "");
}

export function isPackReleaseTag(tag: string): boolean {
  return /^v\d+\.\d+\.\d+$/.test(tag);
}

export function channelLabel(channel: ReleaseChannel): string {
  switch (channel) {
    case "release":
      return "Release";
    case "prerelease":
      return "Pre-release";
    default: {
      const _exhaustive: never = channel;
      return _exhaustive;
    }
  }
}

function toReleaseInfo(body: GitHubReleaseEntry, channel: ReleaseChannel): ReleaseInfo | null {
  const tag = body.tag_name?.trim();
  if (!tag || body.draft || !isPackReleaseTag(tag) || !body.html_url) {
    return null;
  }
  const version = versionFromTag(tag);
  return {
    tag,
    version,
    name: body.name?.trim() || `Lead and Leylines ${version}`,
    url: body.html_url,
    channel,
  };
}

export function releaseFromPackVersion(
  version: string,
  channel: ReleaseChannel = "prerelease",
): ReleaseInfo {
  const { githubRepo } = siteConfig();
  const tag = `v${version}`;
  return {
    tag,
    version,
    name: `Lead and Leylines ${version}`,
    url: `https://github.com/${githubRepo}/releases/tag/${tag}`,
    channel,
  };
}

/**
 * Derive official release, newest pre-release, and the newest published pack tag
 * from GitHub releases (ordered newest-first).
 */
export function pickReleaseChannels(
  releases: GitHubReleaseEntry[],
  latestOfficial?: GitHubReleaseEntry | null,
  fallbackVersion?: string,
): { channels: ReleaseChannels; latestTag: string | null } {
  const validEntries = releases.filter(
    (entry) =>
      entry &&
      !entry.draft &&
      typeof entry.tag_name === "string" &&
      isPackReleaseTag(entry.tag_name.trim()) &&
      Boolean(entry.html_url),
  );

  let official: ReleaseInfo | null =
    latestOfficial && typeof latestOfficial === "object"
      ? toReleaseInfo(latestOfficial, "release")
      : null;

  if (!official) {
    const firstStable = validEntries.find((entry) => !entry.prerelease);
    if (firstStable) {
      official = toReleaseInfo(firstStable, "release");
    }
  }

  let prerelease: ReleaseInfo | null = null;
  for (const entry of validEntries) {
    if (!entry.prerelease) continue;
    const info = toReleaseInfo(entry, "prerelease");
    if (!info) continue;
    if (official && info.tag === official.tag) continue;
    prerelease = info;
    break;
  }

  if (!prerelease && fallbackVersion) {
    const fallbackTag = `v${fallbackVersion}`;
    if (!official || official.tag !== fallbackTag) {
      prerelease = releaseFromPackVersion(fallbackVersion, "prerelease");
    }
  }

  let channels: ReleaseChannels;
  if (!official && !prerelease && fallbackVersion) {
    channels = {
      official: releaseFromPackVersion(fallbackVersion, "release"),
      prerelease: null,
    };
  } else {
    channels = { official, prerelease };
  }

  const newestValidTag = validEntries[0]?.tag_name?.trim() ?? null;
  const latestTag =
    newestValidTag ??
    prerelease?.tag ??
    official?.tag ??
    (fallbackVersion ? `v${fallbackVersion}` : null);

  return { channels, latestTag };
}

export async function checkGitHubReleases(
  etag: string | null,
  fallbackVersion?: string,
): Promise<ReleaseCheckResult> {
  const { githubRepo } = siteConfig();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const headers = authHeaders(etag ? { "If-None-Match": etag } : undefined);
    const listResponse = await fetch(
      `https://api.github.com/repos/${githubRepo}/releases?per_page=20`,
      { headers, signal: controller.signal, cache: "no-store" },
    );

    if (listResponse.status === 304) {
      return { status: "not_modified" };
    }
    if (!listResponse.ok) {
      throw new Error(`github releases ${listResponse.status}`);
    }

    const listBody = (await listResponse.json()) as unknown;
    const releases = Array.isArray(listBody) ? (listBody as GitHubReleaseEntry[]) : [];
    const nextEtag = listResponse.headers.get("etag");

    const hasStableInPage = releases.some(
      (entry) =>
        entry &&
        !entry.draft &&
        !entry.prerelease &&
        typeof entry.tag_name === "string" &&
        isPackReleaseTag(entry.tag_name.trim()),
    );

    let latestOfficial: GitHubReleaseEntry | null = null;
    if (!hasStableInPage) {
      try {
        const latestResponse = await fetch(
          `https://api.github.com/repos/${githubRepo}/releases/latest`,
          { headers: authHeaders(), signal: controller.signal, cache: "no-store" },
        );
        if (latestResponse.ok) {
          latestOfficial = (await latestResponse.json()) as GitHubReleaseEntry;
        }
      } catch {
        // Optional fallback if repo only has prereleases.
      }
    }

    const { channels, latestTag } = pickReleaseChannels(releases, latestOfficial, fallbackVersion);
    return {
      status: "ok",
      channels,
      latestTag,
      etag: nextEtag,
    };
  } finally {
    clearTimeout(timer);
  }
}
