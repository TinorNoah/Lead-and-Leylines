"use client";

import { createTimeline, spring, stagger } from "animejs";

import type { DualityMode } from "@/lib/preferences";

export type LoadRevealController = {
  skip: () => void;
  dispose: () => void;
};

/**
 * Orchestrates the Pass-5 hero load reveal on `/` (or inside `/design-lab` preview).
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

  const clearInlineStyles = () => {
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

  let timer: number | null = null;
  let decodeTimer: number | null = null;
  const tl = createTimeline({
    onComplete: () => {
      if (settled) return;
      settled = true;
      clearInlineStyles();
      onComplete?.();
    },
  });

  const settleImmediately = () => {
    if (settled) return;
    settled = true;
    if (timer !== null) window.clearTimeout(timer);
    if (decodeTimer !== null) window.clearInterval(decodeTimer);
    tl.pause();
    clearInlineStyles();
    onComplete?.();
  };

  if (reducedMotion) {
    if (overlayEl) {
      overlayEl.style.display = "block";
      overlayEl.style.opacity = "1";
      tl.add(
        overlayEl,
        {
          opacity: [1, 0],
          duration: 150,
          ease: "linear",
        },
        0,
      );
    } else {
      tl.add(
        heroEl,
        {
          opacity: [0.65, 1],
          duration: 150,
          ease: "linear",
        },
        0,
      );
    }
    timer = window.setTimeout(settleImmediately, 170);
    return { skip: settleImmediately, dispose: settleImmediately };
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

      if (plotter) {
        tl.add(plotter, { scaleX: [0, 1], opacity: [0.4, 1, 0], duration: 280, ease: "outQuad" }, 0);
      }
      if (gridBox) {
        tl.add(
          gridBox,
          {
            clipPath: ["inset(46% 46% 46% 46%)", "inset(0% 0% 0% 0%)"],
            opacity: [0.95, 0.95, 0],
            duration: 420,
            ease: "outCubic",
          },
          60,
        );
      }
      if (shutterTop) {
        tl.add(shutterTop, { translateY: ["0%", "-105%"], duration: 340, ease: "inOutQuart" }, 180);
      }
      if (shutterBot) {
        tl.add(shutterBot, { translateY: ["0%", "105%"], duration: 340, ease: "inOutQuart" }, 180);
      }
      tl.add(overlayEl, { opacity: [1, 0], duration: 180, ease: "linear" }, 460);
    }

    // Word-by-word stamp with press-thunk overshoot starting at 260ms so h1 is visible <= 300ms
    if (words.length > 0) {
      for (const w of words) w.style.willChange = "transform, opacity";
      tl.add(
        words,
        {
          opacity: [0.25, 1],
          translateY: [10, -2, 0],
          scale: [0.96, 1.03, 1],
          duration: 320,
          delay: stagger(55),
          ease: "outBack(1.8)",
        },
        240,
      );
    }

    if (stats.length > 0) {
      for (const s of stats) s.style.willChange = "transform, opacity";
      tl.add(
        stats,
        {
          opacity: [0.2, 1],
          translateY: [-8, 0],
          duration: 280,
          delay: stagger(65),
          ease: "outCubic",
        },
        520,
      );
    }

    if (ctas.length > 0) {
      for (const c of ctas) c.style.willChange = "transform, opacity";
      tl.add(
        ctas,
        {
          opacity: [0.2, 1],
          translateX: [-10, 0],
          scale: [0.97, 1],
          duration: 260,
          delay: stagger(55),
          ease: "outBack(1.4)",
        },
        780,
      );
    }

    if (media) {
      media.style.willChange = "clip-path, transform, opacity";
      tl.add(
        media,
        {
          opacity: [0.25, 1],
          clipPath: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
          duration: 460,
          ease: "outCubic",
        },
        560,
      );
    }

    timer = window.setTimeout(settleImmediately, 1650);
  } else {
    // Leylines: "Rift opening" (~1750ms)
    if (overlayEl) {
      overlayEl.style.display = "block";
      overlayEl.style.opacity = "1";
      const spark = overlayEl.querySelector<HTMLElement>("[data-lr-spark]");
      const iris = overlayEl.querySelector<HTMLElement>("[data-lr-iris]");
      const ring = overlayEl.querySelector<SVGElement>("[data-lr-rune-ring]");
      const aurora = overlayEl.querySelector<HTMLElement>("[data-lr-aurora]");

      if (spark) {
        tl.add(
          spark,
          {
            scale: [0.2, 1.5, 0.4],
            opacity: [0, 1, 0],
            duration: 360,
            ease: "outCubic",
          },
          0,
        );
      }
      if (iris) {
        tl.add(
          iris,
          {
            clipPath: ["circle(0% at 50% 50%)", "circle(85% at 50% 50%)"],
            opacity: [0.95, 0],
            duration: 580,
            ease: "outExpo",
          },
          100,
        );
      }
      if (ring) {
        tl.add(
          ring,
          {
            scale: [0.35, 1.35],
            rotate: [0, 48],
            opacity: [0, 0.9, 0],
            duration: 720,
            ease: "outCubic",
          },
          80,
        );
      }
      if (aurora) {
        tl.add(
          aurora,
          {
            opacity: [0, 0.65, 0],
            scale: [0.9, 1.08],
            duration: 900,
            ease: "outSine",
          },
          220,
        );
      }
      tl.add(overlayEl, { opacity: [1, 0], duration: 240, ease: "linear" }, 620);
    }

    // SGA-to-Latin decode on headline words (keeps h1 readable within <= 300ms)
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

      tl.add(
        words,
        {
          opacity: [0.45, 1],
          translateY: [8, 0],
          duration: 360,
          delay: stagger(55),
          ease: "outCubic",
        },
        200,
      );
    }

    if (stats.length > 0) {
      for (const s of stats) s.style.willChange = "transform, opacity";
      tl.add(
        stats,
        {
          opacity: [0.25, 1],
          translateY: [10, 0],
          duration: 420,
          delay: stagger(75),
          ease: "outCubic",
        },
        540,
      );
    }

    if (ctas.length > 0) {
      for (const c of ctas) c.style.willChange = "transform, opacity";
      tl.add(
        ctas,
        {
          opacity: [0.2, 1],
          scale: [0.94, 1],
          delay: stagger(65),
          ease: spring({ stiffness: 200, damping: 18 }),
        },
        820,
      );
    }

    if (media) {
      media.style.willChange = "clip-path, opacity";
      tl.add(
        media,
        {
          opacity: [0.2, 1],
          clipPath: ["circle(12% at 50% 50%)", "circle(100% at 50% 50%)"],
          duration: 620,
          ease: "outCubic",
        },
        560,
      );
    }

    timer = window.setTimeout(settleImmediately, 1800);
  }

  return {
    skip: settleImmediately,
    dispose: settleImmediately,
  };
}
