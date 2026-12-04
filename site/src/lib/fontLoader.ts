"use client";

import { useEffect } from "react";

import type { DualityMode } from "@/lib/preferences";

const loadedModes = new Set<DualityMode>();
let sgaLoaded = false;

export const LEAD_FONT_CSS = `
@font-face {
  font-family: "Barlow Condensed Fallback";
  src: local("Arial Narrow"), local("Arial");
  size-adjust: 78%;
  ascent-override: 100%;
  descent-override: 22%;
  line-gap-override: 0%;
}
@font-face {
  font-family: "Barlow Condensed";
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url("/fonts/barlow-condensed-600-latin.woff2") format("woff2");
}
@font-face {
  font-family: "Barlow Condensed";
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url("/fonts/barlow-condensed-700-latin.woff2") format("woff2");
}
`;

export const LEYLINE_FONT_CSS = `
@font-face {
  font-family: "Cormorant Garamond Fallback";
  src: local("Georgia"), local("Times New Roman");
  size-adjust: 88%;
  ascent-override: 94%;
  descent-override: 24%;
  line-gap-override: 0%;
}
@font-face {
  font-family: "Cormorant Garamond";
  font-style: normal;
  font-weight: 500 600;
  font-display: swap;
  src: url("/fonts/cormorant-garamond-latin.woff2") format("woff2");
}
@font-face {
  font-family: "Cormorant Garamond";
  font-style: italic;
  font-weight: 600;
  font-display: swap;
  src: url("/fonts/cormorant-garamond-600-italic-latin.woff2") format("woff2");
}
@font-face {
  font-family: "SGA-Subset";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("/fonts/sga-subset.ttf") format("truetype");
}
`;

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

  if (mode === "lead") {
    registerFontFace("Barlow Condensed", "/fonts/barlow-condensed-600-latin.woff2", {
      style: "normal",
      weight: "600",
    });
    registerFontFace("Barlow Condensed", "/fonts/barlow-condensed-700-latin.woff2", {
      style: "normal",
      weight: "700",
    });
  } else {
    registerFontFace("Cormorant Garamond", "/fonts/cormorant-garamond-latin.woff2", {
      style: "normal",
      weight: "500 600",
    });
    registerFontFace("Cormorant Garamond", "/fonts/cormorant-garamond-600-italic-latin.woff2", {
      style: "italic",
      weight: "600",
    });
    prefetchSgaFont();
  }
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
