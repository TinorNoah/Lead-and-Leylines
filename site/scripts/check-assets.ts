import fs from "node:fs";
import path from "node:path";

import { EXPECTED_REAL_CAPTURES } from "../src/lib/mediaSlots";

export function reportAssetAvailability(publicDir = path.join(process.cwd(), "public")) {
  const present: string[] = [];
  const missing: Array<{ path: string; label: string }> = [];

  for (const item of EXPECTED_REAL_CAPTURES) {
    const abs = path.join(publicDir, item.path.replace(/^\/+/, ""));
    if (fs.existsSync(abs)) {
      present.push(item.path);
    } else {
      missing.push({ path: item.path, label: item.label });
    }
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
  return { present, missing };
}

if (typeof process !== "undefined" && process.argv[1]?.endsWith("check-assets.ts")) {
  reportAssetAvailability();
}
