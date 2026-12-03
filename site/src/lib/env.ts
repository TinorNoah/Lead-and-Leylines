import fs from "node:fs";
import path from "node:path";

let cachedDotEnv: Record<string, string> | null = null;

function loadFallbackDotEnv(): Record<string, string> {
  if (cachedDotEnv) return cachedDotEnv;
  const parsed: Record<string, string> = {};
  const candidates = [
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), "..", ".env"),
    path.resolve(process.cwd(), "..", "..", ".env"),
    path.resolve(process.cwd(), "..", "..", "..", ".env"),
  ];

  for (const candidate of candidates) {
    try {
      const raw = fs.readFileSync(/*turbopackIgnore: true*/ candidate, "utf8");
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eq = trimmed.indexOf("=");
        if (eq <= 0) continue;
        const key = trimmed.slice(0, eq).trim();
        let val = trimmed.slice(eq + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (key && !(key in parsed)) {
          parsed[key] = val;
        }
      }
    } catch {
      // Missing or unreadable .env in container/production is expected.
    }
  }

  cachedDotEnv = parsed;
  return parsed;
}

function readEnv(name: string, fallback = ""): string {
  const direct = process.env[name];
  if (direct != null && direct.trim() !== "") {
    return direct.trim();
  }
  const dotEnv = loadFallbackDotEnv();
  const fromFile = dotEnv[name];
  if (fromFile != null && fromFile.trim() !== "") {
    return fromFile.trim();
  }
  return fallback.trim();
}

export function siteConfig() {
  const ttl = Number(readEnv("CACHE_TTL_SECONDS", "600"));
  const defaultDataDir =
    process.env.NODE_ENV === "production" ? "/data" : path.join(process.cwd(), ".data");

  return {
    githubRepo: readEnv("GITHUB_REPO", "TinorNoah/Lead-and-Leylines"),
    githubBranch: readEnv("GITHUB_BRANCH", "main"),
    githubToken: readEnv("GITHUB_TOKEN") || readEnv("GH_TOKEN"),
    curseforgeApiKey: readEnv("CURSEFORGE_API_KEY"),
    revalidateSecret: readEnv("REVALIDATE_SECRET"),
    cacheTtlSeconds: Number.isFinite(ttl) && ttl > 0 ? ttl : 600,
    dataDir: readEnv("DATA_DIR") || defaultDataDir,
    seedPath: readEnv("SEED_CATALOG_PATH", "/app/seed/catalog.json"),
  };
}
