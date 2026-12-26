"use client";

import type { DualityMode } from "@/lib/preferences";

export type ModeTransitionDetail = {
  id: number;
  to: DualityMode;
  x: number;
  y: number;
  maxR: number;
  reducedMotion: boolean;
  onMidpoint?: () => void;
};

type ViewTransitionLike = {
  ready?: Promise<void>;
  updateCallbackDone?: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
};

let activeTransitionId = 0;
let activeViewTransition: ViewTransitionLike | null = null;
let cleanupTimer: number | null = null;
/** The side being switched to, until the page has it. */
let pendingMode: DualityMode | null = null;

function clearVtAttributes() {
  if (typeof document === "undefined") return;
  document.documentElement.removeAttribute("data-vt-dir");
}

const VT_LAYER_NAMES: Record<string, string> = {
  "iris-ring": "ll-vt-iris-ring",
  motes: "ll-vt-motes",
  "shutter-top": "ll-vt-shutter-top",
  "shutter-bot": "ll-vt-shutter-bot",
  "seam-flash": "ll-vt-seam-flash",
};

function deactivateVtOverlays() {
  if (typeof document === "undefined") return;
  for (const el of document.querySelectorAll<HTMLElement>("[data-vt-layer]")) {
    el.style.display = "none";
    el.style.viewTransitionName = "none";
  }
}

function activateVtOverlays(nextMode: DualityMode) {
  if (typeof document === "undefined") return;
  deactivateVtOverlays();
  const activeKeys =
    nextMode === "leyline"
      ? ["iris-ring", "motes"]
      : ["shutter-top", "shutter-bot", "seam-flash"];
  for (const key of activeKeys) {
    const el = document.querySelector<HTMLElement>(`[data-vt-layer="${key}"]`);
    if (el) {
      el.style.display = "block";
      el.style.viewTransitionName = VT_LAYER_NAMES[key] ?? "none";
    }
  }
}

function waitForCommit(): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 0);
  });
}

let switchHandler: ((next: DualityMode) => void) | null = null;

/** Lets a page play its own mode change (the homepage turns its island over). It must apply the mode itself. */
export function setModeSwitchHandler(handler: ((next: DualityMode) => void) | null): void {
  switchHandler = handler;
}

/**
 * Interruptible View-Transitions + Top-Layer overlay mode switch:
 * - Uses `document.startViewTransition` with clip-path anchored to the toggle button.
 * - Promotes named overlay layers into the `::view-transition` Top Layer so Transmutation
 *   and Forge Press visuals always render visibly on live `/` and `/mods`.
 * - Double-clicking mid-flight cancels the prior transition cleanly without half states.
 * - Falls back to canvas midpoint swap when View Transitions API is unavailable.
 */
export function switchModeWithTransition(
  nextMode: DualityMode,
  applyMode: (mode: DualityMode) => void,
  originEl?: HTMLElement | null,
  reducedMotion = false,
): void {
  const root = document.documentElement;
  const shown: DualityMode =
    root.getAttribute("data-mode") === "leyline" ? "leyline" : "lead";

  if ((pendingMode ?? shown) === nextMode) {
    return;
  }
  if (switchHandler) {
    switchHandler(nextMode);
    return;
  }

  const id = ++activeTransitionId;

  // Cancel any in-flight ViewTransition or fallback canvas immediately so rapid double-clicks settle cleanly.
  if (activeViewTransition) {
    try {
      activeViewTransition.skipTransition?.();
    } catch {
      // Ignore already-finished ViewTransition.
    }
    activeViewTransition = null;
  }
  window.dispatchEvent(new CustomEvent("ll-mode-transition-cancel"));
  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer);
    cleanupTimer = null;
  }
  deactivateVtOverlays();
  clearVtAttributes();
  // Pressed there and straight back: the page never left this side.
  pendingMode = shown === nextMode ? null : nextMode;
  if (!pendingMode) return;
  const commit = () => {
    if (id !== activeTransitionId) return;
    pendingMode = null;
    applyMode(nextMode);
  };

  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 720;
  const rect = originEl?.getBoundingClientRect();
  const x = rect ? Math.round(rect.left + rect.width / 2) : Math.round(vw * 0.78);
  const y = rect ? Math.round(rect.top + rect.height / 2) : 44;
  const maxR = Math.ceil(Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)));
  const irisScale = Math.max(1.2, maxR / 150).toFixed(3);

  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.style.setProperty("--vt-r", `${maxR}px`);
  root.style.setProperty("--vt-iris-scale", irisScale);

  const doc = document as Document & {
    startViewTransition?: (cb: () => void | Promise<void>) => ViewTransitionLike;
  };
  const supportsVt = typeof doc.startViewTransition === "function";

  if (reducedMotion) {
    if (supportsVt) {
      root.setAttribute("data-vt-dir", "reduced");
      const vt = doc.startViewTransition!(commit);
      activeViewTransition = vt;
      void vt.ready?.catch(() => {});
      void vt.updateCallbackDone?.catch(() => {});
      void vt.finished
        .catch(() => {})
        .finally(() => {
          if (id === activeTransitionId) {
            activeViewTransition = null;
            clearVtAttributes();
          }
        });
    } else {
      commit();
    }
    return;
  }

  if (supportsVt) {
    root.setAttribute("data-vt-dir", nextMode === "leyline" ? "to-leyline" : "to-lead");
    const vt = doc.startViewTransition!(async () => {
      if (id !== activeTransitionId) return;
      commit();
      activateVtOverlays(nextMode);
      await waitForCommit();
    });
    activeViewTransition = vt;
    void vt.ready?.catch(() => {});
    void vt.updateCallbackDone?.catch(() => {});

    cleanupTimer = window.setTimeout(() => {
      cleanupTimer = null;
      if (id === activeTransitionId) {
        deactivateVtOverlays();
        clearVtAttributes();
      }
    }, 1100);

    void vt.finished
      .catch(() => {})
      .finally(() => {
        if (id === activeTransitionId) {
          if (cleanupTimer !== null) {
            window.clearTimeout(cleanupTimer);
            cleanupTimer = null;
          }
          activeViewTransition = null;
          deactivateVtOverlays();
          clearVtAttributes();
        }
      });
    return;
  }

  // Fallback when View Transitions API is unsupported: canvas overlay swaps `data-mode` at midpoint.
  let committed = false;
  const commitOnce = () => {
    if (committed || id !== activeTransitionId) return;
    committed = true;
    commit();
  };

  window.dispatchEvent(
    new CustomEvent<ModeTransitionDetail>("ll-mode-transition", {
      detail: {
        id,
        to: nextMode,
        x,
        y,
        maxR,
        reducedMotion: false,
        onMidpoint: commitOnce,
      },
    }),
  );

  cleanupTimer = window.setTimeout(() => {
    cleanupTimer = null;
    commitOnce();
  }, 420);
}
