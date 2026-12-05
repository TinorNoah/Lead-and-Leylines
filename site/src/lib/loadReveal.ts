"use client";

import type { DualityMode } from "@/lib/preferences";

export type LoadRevealController = {
  skip: () => void;
  dispose: () => void;
};

/**
 * Orchestrates the Pass-5 hero load reveal on `/` (or inside `/design-lab` preview)
 * using native Web Animations API (WAAPI) so zero heavy animation runtime loads at boot.
 * Animates ONLY clip-path, transform, and opacity; keeps `<h1>` visible within <= 300ms.
 */
export function playModeLoadReveal(
  heroEl: HTMLElement,
  overlayEl: HTMLElement | null,
  mode: DualityMode,
  options: {
    reducedMotion?: boolean;
    onComplete?: () => void;
  } = {},
): LoadRevealController {
  const { reducedMotion = false, onComplete } = options;
  let settled = false;

  const words = Array.from(heroEl.querySelectorAll<HTMLElement>("[data-lead-word]"));
  const stats = Array.from(heroEl.querySelectorAll<HTMLElement>("[data-hero-stat]"));
  const ctas = Array.from(heroEl.querySelectorAll<HTMLElement>("[data-hero-cta]"));
  const media = heroEl.querySelector<HTMLElement>("[data-hero-media]");

  const running: Animation[] = [];
  let timer: number | null = null;
  let decodeTimer: number | null = null;

  const track = (el: Element | null | undefined, keyframes: Keyframe[], opts: KeyframeAnimationOptions) => {
    if (!el || typeof el.animate !== "function") return;
    running.push(el.animate(keyframes, { fill: "both", ...opts }));
  };

  const clearInlineStyles = () => {
    for (const anim of running) {
      try {
        anim.cancel();
      } catch {
        // Ignore already finished animations.
      }
    }
    running.length = 0;

    for (const el of [...words, ...stats, ...ctas]) {
      el.style.opacity = "";
      el.style.transform = "";
      el.style.willChange = "";
      el.classList.remove("font-sga");
    }
    if (media) {
      media.style.opacity = "";
      media.style.transform = "";
      media.style.clipPath = "";
      media.style.willChange = "";
    }
    if (overlayEl) {
      overlayEl.style.display = "none";
      overlayEl.style.opacity = "0";
      overlayEl.style.clipPath = "";
    }
  };

  const cleanupOnly = () => {
    if (settled) return;
    settled = true;
    if (timer !== null) window.clearTimeout(timer);
    if (decodeTimer !== null) window.clearInterval(decodeTimer);
    clearInlineStyles();
  };

  const settleImmediately = () => {
    if (settled) return;
    cleanupOnly();
    onComplete?.();
  };

  if (reducedMotion) {
    if (overlayEl) {
      overlayEl.style.display = "block";
      overlayEl.style.opacity = "1";
      track(overlayEl, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: "linear" });
    } else {
      track(heroEl, [{ opacity: 0.65 }, { opacity: 1 }], { duration: 150, easing: "linear" });
    }
    timer = window.setTimeout(settleImmediately, 170);
    return { skip: settleImmediately, dispose: cleanupOnly };
  }

  if (mode === "lead") {
    // Lead: "Blueprint ignition" (~1550ms)
    if (overlayEl) {
      overlayEl.style.display = "block";
      overlayEl.style.opacity = "1";
      const plotter = overlayEl.querySelector<HTMLElement>("[data-lr-plotter]");
      const gridBox = overlayEl.querySelector<HTMLElement>("[data-lr-grid]");
      const shutterTop = overlayEl.querySelector<HTMLElement>("[data-lr-shutter-top]");
      const shutterBot = overlayEl.querySelector<HTMLElement>("[data-lr-shutter-bot]");

      track(
        plotter,
        [
          { transform: "scaleX(0)", opacity: 0.5 },
          { transform: "scaleX(1)", opacity: 1, offset: 0.65 },
          { transform: "scaleX(1)", opacity: 0 },
        ],
        { duration: 280, easing: "cubic-bezier(0.25, 1, 0.5, 1)" },
      );
      track(
        gridBox,
        [
          { clipPath: "inset(46% 46% 46% 46%)", opacity: 0.95 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 0.95, offset: 0.68 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 0 },
        ],
        { duration: 480, delay: 40, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
      );
      track(
        shutterTop,
        [{ transform: "translateY(0%)" }, { transform: "translateY(-106%)" }],
        { duration: 380, delay: 180, easing: "cubic-bezier(0.77, 0, 0.175, 1)" },
      );
      track(
        shutterBot,
        [{ transform: "translateY(0%)" }, { transform: "translateY(106%)" }],
        { duration: 380, delay: 180, easing: "cubic-bezier(0.77, 0, 0.175, 1)" },
      );
      track(overlayEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 180,
        delay: 540,
        easing: "linear",
      });
    }

    words.forEach((w, idx) => {
      w.style.willChange = "transform, opacity";
      track(
        w,
        [
          { opacity: 0.25, transform: "translateY(10px) scale(0.96)" },
          { opacity: 1, transform: "translateY(-2px) scale(1.03)", offset: 0.68 },
          { opacity: 1, transform: "translateY(0px) scale(1)" },
        ],
        {
          duration: 320,
          delay: 240 + idx * 55,
          easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        },
      );
    });

    stats.forEach((s, idx) => {
      s.style.willChange = "transform, opacity";
      track(
        s,
        [
          { opacity: 0.2, transform: "translateY(-8px)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        { duration: 280, delay: 520 + idx * 65, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
      );
    });

    ctas.forEach((c, idx) => {
      c.style.willChange = "transform, opacity";
      track(
        c,
        [
          { opacity: 0.2, transform: "translateX(-10px) scale(0.97)" },
          { opacity: 1, transform: "translateX(0px) scale(1)" },
        ],
        {
          duration: 260,
          delay: 780 + idx * 55,
          easing: "cubic-bezier(0.34, 1.45, 0.64, 1)",
        },
      );
    });

    if (media) {
      media.style.willChange = "clip-path, opacity";
      track(
        media,
        [
          { opacity: 0.25, clipPath: "inset(0% 100% 0% 0%)" },
          { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
        ],
        { duration: 460, delay: 560, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
      );
    }

    timer = window.setTimeout(settleImmediately, 1600);
  } else {
    // Leylines: "Rift opening" (~1750ms)
    if (overlayEl) {
      overlayEl.style.display = "block";
      overlayEl.style.opacity = "1";
      const veil = overlayEl.querySelector<HTMLElement>("[data-lr-veil]");
      const spark = overlayEl.querySelector<HTMLElement>("[data-lr-spark]");
      const iris = overlayEl.querySelector<HTMLElement>("[data-lr-iris]");
      const ring = overlayEl.querySelector<SVGElement>("[data-lr-rune-ring]");
      const aurora = overlayEl.querySelector<HTMLElement>("[data-lr-aurora]");

      track(
        veil,
        [
          { opacity: 0.96 },
          { opacity: 0.92, offset: 0.28 },
          { opacity: 0 },
        ],
        { duration: 540, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
      track(
        spark,
        [
          { transform: "scale(0.2)", opacity: 0 },
          { transform: "scale(1.6)", opacity: 1, offset: 0.45 },
          { transform: "scale(0.35)", opacity: 0 },
        ],
        { duration: 380, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
      );
      track(
        iris,
        [
          { clipPath: "circle(0% at 50% 50%)", opacity: 0.98 },
          { clipPath: "circle(92% at 50% 50%)", opacity: 0 },
        ],
        { duration: 640, delay: 80, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );
      track(
        ring,
        [
          { transform: "scale(0.35) rotate(0deg)", opacity: 0 },
          { transform: "scale(1.08) rotate(32deg)", opacity: 0.95, offset: 0.5 },
          { transform: "scale(1.4) rotate(52deg)", opacity: 0 },
        ],
        { duration: 760, delay: 80, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
      );
      track(
        aurora,
        [
          { opacity: 0, transform: "scale(0.9)" },
          { opacity: 0.72, transform: "scale(1.02)", offset: 0.45 },
          { opacity: 0, transform: "scale(1.08)" },
        ],
        { duration: 920, delay: 200, easing: "ease-out" },
      );
      track(overlayEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 220,
        delay: 700,
        easing: "linear",
      });
    }

    if (words.length > 0) {
      for (const w of words) {
        w.style.willChange = "opacity, transform";
        w.classList.add("font-sga");
      }
      let idx = 0;
      decodeTimer = window.setInterval(() => {
        if (idx < words.length) {
          words[idx]!.classList.remove("font-sga");
          idx += 1;
        } else if (decodeTimer !== null) {
          window.clearInterval(decodeTimer);
          decodeTimer = null;
        }
      }, 95);

      words.forEach((w, wIdx) => {
        track(
          w,
          [
            { opacity: 0.45, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          { duration: 360, delay: 200 + wIdx * 55, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
        );
      });
    }

    stats.forEach((s, idx) => {
      s.style.willChange = "transform, opacity";
      track(
        s,
        [
          { opacity: 0.25, transform: "translateY(10px)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        { duration: 420, delay: 540 + idx * 75, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
      );
    });

    ctas.forEach((c, idx) => {
      c.style.willChange = "transform, opacity";
      track(
        c,
        [
          { opacity: 0.2, transform: "scale(0.94)" },
          { opacity: 1, transform: "scale(1.02)", offset: 0.65 },
          { opacity: 1, transform: "scale(1)" },
        ],
        { duration: 420, delay: 820 + idx * 65, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    });

    if (media) {
      media.style.willChange = "clip-path, opacity";
      track(
        media,
        [
          { opacity: 0.2, clipPath: "circle(12% at 50% 50%)" },
          { opacity: 1, clipPath: "circle(100% at 50% 50%)" },
        ],
        { duration: 620, delay: 560, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
      );
    }

    timer = window.setTimeout(settleImmediately, 1780);
  }

  return {
    skip: settleImmediately,
    dispose: cleanupOnly,
  };
}
