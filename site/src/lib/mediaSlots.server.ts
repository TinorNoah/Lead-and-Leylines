import fs from "node:fs";
import path from "node:path";

import {
  HERO_MEDIA_SLOTS,
  PILLAR_MEDIA_SLOTS,
  type AvailableMediaMap,
} from "@/lib/mediaSlots";

export function detectAvailableMediaSlots(): AvailableMediaMap {
  const publicDir = path.join(process.cwd(), "public");
  const allSlots = [
    ...Object.values(HERO_MEDIA_SLOTS),
    ...Object.values(PILLAR_MEDIA_SLOTS),
  ];

  const out: AvailableMediaMap = {};
  for (const slot of allSlots) {
    const rel = slot.replace(/^\/+/, "");
    out[slot] = fs.existsSync(path.join(publicDir, rel));
  }
  return out;
}
