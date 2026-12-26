"use client";

import { useEffect } from "react";

import { FACES } from "@/lib/fonts";
import type { DualityMode } from "@/lib/preferences";

const loadedModes = new Set<DualityMode>();
let sgaLoaded = false;

function registerFontFace(
  family: string,
  url: string,
  descriptors: FontFaceDescriptors,
): void {
  if (typeof document === "undefined" || typeof FontFace === "undefined") return;
  const face = new FontFace(family, `url(${url})`, {
    display: "swap",
    ...descriptors,
  });
  document.fonts.add(face);
  void face.load().catch(() => {
    // Ignore transient offline errors.
  });
}

export function prefetchSgaFont(): void {
  if (sgaLoaded || typeof document === "undefined") return;
  sgaLoaded = true;
  registerFontFace("SGA-Subset", "/fonts/sga-subset.ttf", {
    style: "normal",
    weight: "400",
  });
}

/**
 * Registers and loads the given mode's display fonts (and SGA subset for Leylines)
 * via the FontFace API without blocking initial load of the active mode.
 */
export function prefetchModeFonts(mode: DualityMode): void {
  if (typeof document === "undefined" || loadedModes.has(mode)) return;
  loadedModes.add(mode);

  const [family, url] = FACES[mode];
  registerFontFace(family, url, {});
  if (mode === "leyline") prefetchSgaFont();
}

export function ModeFontPrefetcher({ initialMode }: { initialMode: DualityMode }) {
  useEffect(() => {
    loadedModes.add(initialMode);
    if (initialMode === "leyline") {
      sgaLoaded = true;
    }
    const inactive: DualityMode = initialMode === "lead" ? "leyline" : "lead";
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => prefetchModeFonts(inactive), { timeout: 2800 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => prefetchModeFonts(inactive), 2200);
    return () => window.clearTimeout(timer);
  }, [initialMode]);

  return null;
}
