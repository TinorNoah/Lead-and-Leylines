export type EasterEggKind =
  | "reality-collision"
  | "level-30"
  | "overclock"
  | "confluence"
  | "fused";

export const KONAMI_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
] as const;

export function triggerEasterEgg(kind: EasterEggKind): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<EasterEggKind>("ll-easter-egg", { detail: kind }));
}

export function openReleaseTimeline(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("ll-open-timeline"));
}
