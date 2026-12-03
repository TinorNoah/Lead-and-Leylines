import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { diffModCatalogs, type ModStub, type ReleaseHistoryEntry } from "../src/lib/releaseDiff.ts";

const REPO_URL = "https://github.com/TinorNoah/Lead-and-Leylines";

type RawCatalog = {
  pack?: { version?: string };
  mods?: Array<{
    file: string;
    name: string;
    category: string;
    category_title: string;
    side: string;
  }>;
};

function git(args: string[]): string {
  return execFileSync("git", args, {
    cwd: path.resolve(process.cwd(), ".."),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    maxBuffer: 32 * 1024 * 1024,
  }).trim();
}

function toStubs(mods: RawCatalog["mods"]): ModStub[] {
  return (mods ?? []).map((m) => ({
    file: m.file,
    name: m.name,
    category: m.category,
    category_title: m.category_title,
    side: m.side,
  }));
}

function main() {
  const tagsRaw = git(["tag", "--sort=v:refname"]);
  const tags = tagsRaw
    .split(/\r?\n/)
    .map((t) => t.trim())
    .filter((t) => /^v\d+\.\d+\.\d+$/.test(t));

  const entries: ReleaseHistoryEntry[] = [];
  let prevMods: ModStub[] | null = null;

  for (const tag of tags) {
    try {
      git(["cat-file", "-e", `${tag}:docs/installed/catalog.json`]);
    } catch {
      continue;
    }

    const rawJson = git(["show", `${tag}:docs/installed/catalog.json`]);
    const parsed = JSON.parse(rawJson) as RawCatalog;
    const mods = toStubs(parsed.mods);
    const date = git(["log", "-1", "--format=%cs", tag]);
    const diff = prevMods
      ? diffModCatalogs(prevMods, mods)
      : { added: [], removed: [], netDelta: 0 };

    entries.push({
      tag,
      version: tag.replace(/^v/i, ""),
      date,
      url: `${REPO_URL}/releases/tag/${tag}`,
      modCount: mods.length,
      added: diff.added,
      removed: diff.removed,
    });

    prevMods = mods;
  }

  const outPath = path.resolve(process.cwd(), "src/data/release-history.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({ generatedAt: new Date().toISOString(), entries }, null, 2));
  console.log(`Generated ${entries.length} release history entries at ${outPath}`);
}

main();
