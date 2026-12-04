import type { DualityMode } from "@/lib/preferences";

export type ModeTransitionDetail = {
  from: DualityMode;
  to: DualityMode;
  x: number;
  y: number;
};

type DocumentWithVT = Document & {
  startViewTransition?: (updateCallback: () => void) => { finished: Promise<void> };
};

export function switchModeWithTransition(
  nextMode: DualityMode,
  applyMode: (mode: DualityMode) => void,
  originEl?: HTMLElement | null,
  reducedMotion = false,
): void {
  const current: DualityMode =
    document.documentElement.getAttribute("data-mode") === "leyline" ? "leyline" : "lead";
  if (current === nextMode) return;

  const rect = originEl?.getBoundingClientRect();
  const x = rect ? Math.round(rect.left + rect.width / 2) : Math.round(window.innerWidth * 0.78);
  const y = rect ? Math.round(rect.top + rect.height / 2) : 44;

  if (reducedMotion) {
    applyMode(nextMode);
    return;
  }

  document.documentElement.style.setProperty("--vt-x", `${x}px`);
  document.documentElement.style.setProperty("--vt-y", `${y}px`);

  window.dispatchEvent(
    new CustomEvent<ModeTransitionDetail>("ll-mode-transition", {
      detail: { from: current, to: nextMode, x, y },
    }),
  );

  const doc = document as DocumentWithVT;
  if (typeof doc.startViewTransition === "function") {
    doc.startViewTransition(() => {
      applyMode(nextMode);
    });
  } else {
    applyMode(nextMode);
  }
}
