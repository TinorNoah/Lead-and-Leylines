// Drop-in real in-game capture paths (PNG/WebP served from site/public/screens/).
// Populate any of these files under site/public/screens/ to automatically replace
// the styled placeholder plate with a real Next.js <Image> screenshot:
// - /public/screens/hero-lead.webp
// - /public/screens/hero-leyline.webp
// - /public/screens/pillar-automation.webp
// - /public/screens/pillar-firearms.webp
// - /public/screens/pillar-combat.webp
// - /public/screens/pillar-magic.webp
// - /public/screens/pillar-storage.webp
// - /public/screens/pillar-farming.webp

export const HERO_MEDIA_SLOTS = {
  lead: "/screens/hero-lead.webp",
  leyline: "/screens/hero-leyline.webp",
} as const;

export const PILLAR_MEDIA_SLOTS = {
  automation: "/screens/pillar-automation.webp",
  firearms: "/screens/pillar-firearms.webp",
  combat: "/screens/pillar-combat.webp",
  magic: "/screens/pillar-magic.webp",
  storage: "/screens/pillar-storage.webp",
  farming: "/screens/pillar-farming.webp",
} as const;

export type AvailableMediaMap = Record<string, boolean>;
