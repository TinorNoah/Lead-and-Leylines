import fs from "node:fs";
import path from "node:path";

import mediaManifest from "@/data/media-manifest.json";
import {
  HERO_MEDIA_SLOTS,
  PILLAR_MEDIA_SLOTS,
  TRAILER_MEDIA_SLOT,
  type AvailableMediaMap,
} from "@/lib/mediaSlots";

export function detectAvailableMediaSlots(): AvailableMediaMap {
  const publicDir = path.join(process.cwd(), "public");
  const allSlots = [
    ...Object.values(HERO_MEDIA_SLOTS),
    ...Object.values(PILLAR_MEDIA_SLOTS),
    TRAILER_MEDIA_SLOT,
  ];

  const out: AvailableMediaMap = { ...(mediaManifest as Record<string, boolean>) };
  for (const slot of allSlots) {
    const rel = slot.replace(/^\/+/, "");
    const abs = path.join(publicDir, rel);
    if (fs.existsSync(abs)) {
      out[slot] = true;
    } else if (process.env.NODE_ENV !== "production") {
      out[slot] = false;
    }
  }
  return out;
}
