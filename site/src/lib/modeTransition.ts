"use client";

import { loadAnime } from "@/lib/anime";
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
  finished: Promise<void>;
  skipTransition?: () => void;
};

let activeTransitionId = 0;
let activeViewTransition: ViewTransitionLike | null = null;
let cleanupTimer: number | null = null;

function clearVtAttributes() {
  if (typeof document === "undefined") return;
  document.documentElement.removeAttribute("data-vt-dir");
}

/**
 * Interruptible View-Transitions + single-canvas mode switch:
 * - Uses `document.startViewTransition` with clip-path anchored to the toggle button.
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
  const current: DualityMode =
    root.getAttribute("data-mode") === "leyline" ? "leyline" : "lead";

  if (current === nextMode && !activeViewTransition) {
    return;
  }

  // Cancel any in-flight ViewTransition immediately so rapid double-clicks settle cleanly.
  if (activeViewTransition) {
    try {
      activeViewTransition.skipTransition?.();
    } catch {
      // Ignore already-finished ViewTransition.
    }
    activeViewTransition = null;
  }
  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer);
    cleanupTimer = null;
  }
  clearVtAttributes();

  const id = ++activeTransitionId;
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 720;
  const rect = originEl?.getBoundingClientRect();
  const x = rect ? Math.round(rect.left + rect.width / 2) : Math.round(vw * 0.78);
  const y = rect ? Math.round(rect.top + rect.height / 2) : 44;
  const maxR = Math.ceil(Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)));

  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.style.setProperty("--vt-r", `${maxR}px`);

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => ViewTransitionLike;
  };
  const supportsVt = typeof doc.startViewTransition === "function";

  if (reducedMotion) {
    if (supportsVt) {
      root.setAttribute("data-vt-dir", "reduced");
      const vt = doc.startViewTransition!(() => applyMode(nextMode));
      activeViewTransition = vt;
      void vt.finished
        .catch(() => {})
        .finally(() => {
          if (id === activeTransitionId) {
            activeViewTransition = null;
            clearVtAttributes();
          }
        });
    } else {
      applyMode(nextMode);
    }
    return;
  }

  if (supportsVt) {
    root.setAttribute("data-vt-dir", nextMode === "leyline" ? "to-leyline" : "to-lead");
    const vt = doc.startViewTransition!(() => {
      applyMode(nextMode);
    });
    activeViewTransition = vt;
    void vt.finished
      .catch(() => {})
      .finally(() => {
        if (id === activeTransitionId) {
          activeViewTransition = null;
          clearVtAttributes();
        }
      });

    window.dispatchEvent(
      new CustomEvent<ModeTransitionDetail>("ll-mode-transition", {
        detail: { id, to: nextMode, x, y, maxR, reducedMotion: false },
      }),
    );
    return;
  }

  // Fallback when View Transitions API is unsupported: canvas overlay swaps `data-mode` at midpoint.
  let committed = false;
  const commitOnce = () => {
    if (committed || id !== activeTransitionId) return;
    committed = true;
    applyMode(nextMode);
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

type MoteParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: string;
  angle: number;
};

/**
 * Renders both Pass-5 mode switch effects in a single `<canvas>` driven by `animejs`:
 * - Lead -> Leylines ("Transmutation"): rune-ringed circular iris + dissolving brass motes drawn inward.
 * - Leylines -> Lead ("Forge press"): hazard-chevron blast shutters slam top/bottom, spark along seam, snap open.
 */
export function playCanvasModeTransition(
  canvas: HTMLCanvasElement,
  to: DualityMode,
  options: {
    x?: number;
    y?: number;
    maxR?: number;
    reducedMotion?: boolean;
    onMidpoint?: () => void;
    onComplete?: () => void;
  } = {},
): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    options.onMidpoint?.();
    options.onComplete?.();
    return () => {};
  }

  const rect = canvas.getBoundingClientRect();
  const width = Math.max(240, rect.width || window.innerWidth);
  const height = Math.max(160, rect.height || window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const originX = options.x ?? width * 0.78;
  const originY = options.y ?? Math.min(44, height * 0.16);
  const maxR =
    options.maxR ??
    Math.hypot(Math.max(originX, width - originX), Math.max(originY, height - originY));
  const reducedMotion = options.reducedMotion ?? false;

  let cancelled = false;
  let activeAnim: { pause: () => void } | null = null;

  if (reducedMotion) {
    const proxy = { p: 0 };
    let midDone = false;
    void loadAnime().then(({ animate }) => {
      if (cancelled) return;
      activeAnim = animate(proxy, {
        p: [0, 1],
        duration: 150,
        ease: "linear",
        onUpdate: () => {
          ctx.clearRect(0, 0, width, height);
          const alpha = Math.sin(proxy.p * Math.PI) * 0.45;
          ctx.fillStyle = to === "leyline" ? `rgba(14,10,28,${alpha})` : `rgba(18,21,24,${alpha})`;
          ctx.fillRect(0, 0, width, height);
          if (!midDone && proxy.p >= 0.5) {
            midDone = true;
            options.onMidpoint?.();
          }
        },
        onComplete: () => {
          ctx.clearRect(0, 0, width, height);
          options.onComplete?.();
        },
      });
    });
    return () => {
      cancelled = true;
      activeAnim?.pause();
      ctx.clearRect(0, 0, width, height);
    };
  }

  const motes: MoteParticle[] = Array.from({ length: 44 }, (_, i) => {
    const gx = ((i % 8) + 0.5) / 8;
    const gy = (Math.floor(i / 8) + 0.5) / 6;
    return {
      x: gx * width,
      y: gy * height,
      vx: (((i * 37) % 10) - 5) * 14,
      vy: (((i * 53) % 10) - 5) * 14,
      size: 4 + (i % 4) * 2.5,
      hue: i % 3 === 0 ? "#D4A537" : i % 3 === 1 ? "#A685FF" : "#4FE3C1",
      angle: (i * 0.45) % (Math.PI * 2),
    };
  });

  const SGA_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const proxy = { p: 0 };
  let midFired = false;
  const duration = to === "leyline" ? 820 : 780;

  void loadAnime().then(({ animate }) => {
    if (cancelled) return;
    activeAnim = animate(proxy, {
      p: [0, 1],
      duration,
      ease: "linear",
      onUpdate: () => {
        const p = proxy.p;
        if (!midFired && p >= 0.42) {
          midFired = true;
          options.onMidpoint?.();
        }
        ctx.clearRect(0, 0, width, height);

        if (to === "leyline") {
          // Transmutation: glowing rune-ringed iris + brass plates dissolving into attracted motes
          const eased = 1 - Math.pow(1 - p, 3);
          const radius = Math.max(8, eased * maxR);

          // Soft outer iris rim glow
          ctx.save();
          ctx.beginPath();
          ctx.arc(originX, originY, radius, 0, Math.PI * 2);
          ctx.strokeStyle = "#A685FF";
          ctx.lineWidth = Math.max(2, 10 * (1 - p * 0.6));
          ctx.shadowColor = "#4FE3C1";
          ctx.shadowBlur = 18;
          ctx.globalAlpha = Math.sin(Math.min(1, p * 1.15) * Math.PI) * 0.95;
          ctx.stroke();

          // Rotating glyph ticks along iris perimeter
          ctx.font = '600 11px "SGA-Subset", monospace';
          ctx.fillStyle = "#ECE8FF";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const runeCount = 16;
          for (let r = 0; r < runeCount; r += 1) {
            const a = (r / runeCount) * Math.PI * 2 + p * 1.8;
            const rx = originX + Math.cos(a) * radius;
            const ry = originY + Math.sin(a) * radius;
            if (rx >= -12 && rx <= width + 12 && ry >= -12 && ry <= height + 12) {
              ctx.fillText(SGA_CHARS[(r * 3) % SGA_CHARS.length]!, rx, ry);
            }
          }
          ctx.restore();

          // Brass plates dissolving into motes pulled inward toward the iris
          for (let i = 0; i < motes.length; i += 1) {
            const m = motes[i]!;
            const pull = Math.pow(p, 1.35);
            const mx = m.x + (originX - m.x) * pull + Math.cos(m.angle + p * 6) * 18 * (1 - p);
            const my = m.y + (originY - m.y) * pull + Math.sin(m.angle + p * 6) * 18 * (1 - p);
            const alpha = Math.sin(p * Math.PI) * 0.85;
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(p * 3 + m.angle);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p < 0.45 ? "#D4A537" : m.hue;
            const sz = m.size * (1 - p * 0.55);
            ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
            ctx.restore();
          }
        } else {
          // Forge press: blast shutters slam inward (0..0.38), spark seam (0.34..0.52), ratchet open (0.45..1.0)
          const slamT = p < 0.38 ? Math.pow(p / 0.38, 1.6) : 1 - Math.min(1, (p - 0.42) / 0.54);
          const overshoot =
            p >= 0.42 ? Math.max(0, Math.sin(((p - 0.42) / 0.58) * Math.PI * 2.5) * 0.04) : 0;
          const closeRatio = Math.max(0, Math.min(1, slamT + overshoot));
          const halfH = (height / 2) * closeRatio;

          if (halfH > 1) {
            // Top & bottom steel shutters
            ctx.fillStyle = "#161A1F";
            ctx.fillRect(0, 0, width, halfH);
            ctx.fillRect(0, height - halfH, width, halfH);

            // Hazard chevron strips along shutter seams
            const stripeH = Math.min(10, halfH);
            ctx.save();
            for (let sx = -20; sx < width + 20; sx += 24) {
              ctx.fillStyle = "#D4A537";
              ctx.beginPath();
              ctx.moveTo(sx, halfH - stripeH);
              ctx.lineTo(sx + 12, halfH - stripeH);
              ctx.lineTo(sx + 4, halfH);
              ctx.lineTo(sx - 8, halfH);
              ctx.closePath();
              ctx.fill();

              ctx.beginPath();
              ctx.moveTo(sx, height - halfH);
              ctx.lineTo(sx + 12, height - halfH);
              ctx.lineTo(sx + 4, height - halfH + stripeH);
              ctx.lineTo(sx - 8, height - halfH + stripeH);
              ctx.closePath();
              ctx.fill();
            }
            ctx.restore();

            // Brass seam border
            ctx.fillStyle = "#D4A537";
            ctx.fillRect(0, halfH - 2, width, 2);
            ctx.fillRect(0, height - halfH, width, 2);
          }

          // Impact sparks along horizontal seam around midpoint
          if (p >= 0.3 && p <= 0.72) {
            const sparkP = (p - 0.3) / 0.42;
            const sparkAlpha = Math.sin(sparkP * Math.PI);
            ctx.save();
            ctx.globalAlpha = sparkAlpha;
            for (let i = 0; i < 28; i += 1) {
              const sx = ((i + 0.5) / 28) * width + Math.cos(i * 2.1) * sparkP * 60;
              const sy = height / 2 + Math.sin(i * 3.7) * sparkP * 75;
              ctx.fillStyle = i % 2 === 0 ? "#FF7A1A" : "#F0C45D";
              ctx.fillRect(sx - 2, sy - 1, 5, 2);
            }
            ctx.restore();
          }
        }
      },
      onComplete: () => {
        ctx.clearRect(0, 0, width, height);
        options.onComplete?.();
      },
    });
  });

  return () => {
    cancelled = true;
    activeAnim?.pause();
    ctx.clearRect(0, 0, width, height);
  };
}

/** Compatibility wrapper used by /motion-lab and /design-lab previews. */
export function playModeSwitchAnimation(
  stageEl: HTMLElement,
  to: DualityMode,
  options: {
    reducedMotion?: boolean;
    onMidpoint?: () => void;
    onComplete?: () => void;
  } = {},
): () => void {
  const canvas = stageEl.querySelector<HTMLCanvasElement>("[data-mt-canvas]");
  if (!canvas) {
    options.onMidpoint?.();
    options.onComplete?.();
    return () => {};
  }
  return playCanvasModeTransition(canvas, to, options);
}
