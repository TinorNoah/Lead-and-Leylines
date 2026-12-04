import fs from "node:fs";
import path from "node:path";

import { EXPECTED_REAL_CAPTURES } from "../src/lib/mediaSlots";

export function reportAssetAvailability(publicDir = path.join(process.cwd(), "public")) {
  const present: string[] = [];
  const missing: Array<{ path: string; label: string }> = [];
  const manifest: Record<string, boolean> = {};

  for (const item of EXPECTED_REAL_CAPTURES) {
    const abs = path.join(publicDir, item.path.replace(/^\/+/, ""));
    const exists = fs.existsSync(abs);
    manifest[item.path] = exists;
    if (exists) {
      present.push(item.path);
    } else {
      missing.push({ path: item.path, label: item.label });
    }
  }

  // Write build-time media manifest so server rendering knows exactly which `/public/screens/*` exist.
  const siteDir = path.dirname(publicDir);
  const manifestOut = path.join(siteDir, "src", "data", "media-manifest.json");
  try {
    fs.mkdirSync(path.dirname(manifestOut), { recursive: true });
    fs.writeFileSync(manifestOut, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  } catch {
    // Ignore read-only filesystem in containerized checks.
  }

  console.log(`\n[assets] Lead & Leylines real-capture check (${present.length}/${EXPECTED_REAL_CAPTURES.length} present):`);
  if (present.length > 0) {
    for (const p of present) console.log(`  OK      /public${p}`);
  }
  if (missing.length > 0) {
    console.log("  MISSING assets (falling back to styled mode placeholders):");
    for (const m of missing) {
      console.log(`    - /public${m.path}  (${m.label})`);
    }
  }
  console.log("");
  return { present, missing, manifest };
}

if (typeof process !== "undefined" && process.argv[1]?.endsWith("check-assets.ts")) {
  reportAssetAvailability();
}
