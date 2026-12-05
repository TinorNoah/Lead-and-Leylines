// Drop-in real in-game capture paths (WebP/MP4 served from site/public/screens/).
// Populate any of these files under site/public/screens/ to replace styled placeholders automatically.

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

export const TRAILER_MEDIA_SLOT = "/screens/trailer.mp4";

export type ExpectedCaptureSpec = {
  path: string;
  label: string;
  mode: "lead" | "leyline" | "both";
  requiredForGallery?: boolean;
};

export const EXPECTED_REAL_CAPTURES: ExpectedCaptureSpec[] = [
  { path: HERO_MEDIA_SLOTS.lead, label: "Lead Hero Capture (industry / ballistics)", mode: "lead", requiredForGallery: true },
  { path: HERO_MEDIA_SLOTS.leyline, label: "Leylines Hero Vista (magic / realms)", mode: "leyline", requiredForGallery: true },
  { path: PILLAR_MEDIA_SLOTS.automation, label: "Pillar I — Rotary & Mega-Factory Automation", mode: "both", requiredForGallery: true },
  { path: PILLAR_MEDIA_SLOTS.firearms, label: "Pillar II — Firearms & Combat Vehicles", mode: "both", requiredForGallery: true },
  { path: PILLAR_MEDIA_SLOTS.combat, label: "Pillar III — Kinetic Melee & Keeper Bosses", mode: "both", requiredForGallery: true },
  { path: PILLAR_MEDIA_SLOTS.magic, label: "Pillar IV — Multi-School Arcana & Affix Forging", mode: "both", requiredForGallery: true },
  { path: PILLAR_MEDIA_SLOTS.storage, label: "Pillar V — Digital Storage & Logistics Fabrics", mode: "both", requiredForGallery: true },
  { path: PILLAR_MEDIA_SLOTS.farming, label: "Pillar VI — Solar-Term Seasons & Culinary Rigs", mode: "both", requiredForGallery: true },
  { path: TRAILER_MEDIA_SLOT, label: "Gameplay Trailer Video (or YouTube embed)", mode: "both" },
];

export type AvailableMediaMap = Record<string, boolean>;
