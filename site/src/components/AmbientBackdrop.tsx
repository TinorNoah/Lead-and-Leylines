"use client";

import { useEffect, useRef } from "react";

import { useEffectsTier } from "@/lib/effectsTier";

type DustMote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
};

type GearSpec = {
  xRatio: number;
  yRatio: number;
  r: number;
  teeth: number;
  speed: number;
};

const GEARS: GearSpec[] = [
  { xRatio: 0.14, yRatio: 0.22, r: 92, teeth: 14, speed: 0.045 },
  { xRatio: 0.86, yRatio: 0.34, r: 124, teeth: 18, speed: -0.032 },
  { xRatio: 0.78, yRatio: 0.82, r: 76, teeth: 12, speed: 0.055 },
];

/**
 * Single shared ambient canvas for the site backdrop (gears/sparks in Lead, aurora/stars in Leylines).
 * Reads `data-mode` and `data-theme` via MutationObserver so mode/theme switches never re-render React.
 * Disabled completely on the `"lite"` effects tier (`prefers-reduced-motion`, `saveData`, or `<= 4` cores).
 */
export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tier = useEffectsTier();

  useEffect(() => {
    if (tier === "lite") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let idleTimer: number | null = null;
    let disposed = false;
    let width = 0;
    let height = 0;
    let lastDraw = 0;

    const readDomState = () => {
      const root = document.documentElement;
      const mode = root.getAttribute("data-mode") === "leyline" ? "leyline" : "lead";
      const theme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const cs = getComputedStyle(root);
      return {
        mode,
        theme,
        accent: cs.getPropertyValue("--accent").trim() || "#D4A537",
        secondary: cs.getPropertyValue("--mode-secondary").trim() || "#3F9A86",
        signal: cs.getPropertyValue("--mode-signal").trim() || "#FF7A1A",
        rule: cs.getPropertyValue("--rule-strong").trim() || "#4A5661",
      };
    };

    let state = readDomState();
    const motes: DustMote[] = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 197) % 1000) / 1000,
      y: ((i * 313) % 1000) / 1000,
      vx: ((i % 5) - 2) * 0.004 + 0.003,
      vy: 0.003 + (i % 3) * 0.0015,
      r: 1 + (i % 4) * 0.65,
      alpha: 0.14 + (i % 5) * 0.06,
    }));

    const syncMoteDirections = () => {
      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i]!;
        m.vy = state.mode === "lead" ? 0.003 + (i % 3) * 0.0015 : -0.004 - (i % 4) * 0.002;
        m.r = state.mode === "lead" ? 1.1 + (i % 3) * 0.6 : 1 + (i % 4) * 0.65;
      }
    };
    syncMoteDirections();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state = readDomState();
    };

    const attrObserver = new MutationObserver(() => {
      state = readDomState();
      syncMoteDirections();
    });
    attrObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode", "data-theme"],
    });

    const drawGear = (cx: number, cy: number, r: number, teeth: number, angle: number, color: string) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.globalAlpha = state.theme === "light" ? 0.08 : 0.1;

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < teeth; i += 1) {
        const a = (i / teeth) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.stroke();
      }
      ctx.restore();
    };

    const frame = (now: number) => {
      if (disposed || document.visibilityState === "hidden") return;
      rafId = requestAnimationFrame(frame);

      if (now - lastDraw < 34) return;
      const dt = Math.min(0.08, (now - (lastDraw || now)) / 1000);
      lastDraw = now;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;

      if (state.mode === "lead") {
        for (const gear of GEARS) {
          drawGear(width * gear.xRatio, height * gear.yRatio, gear.r, gear.teeth, t * gear.speed, state.rule);
        }
        for (const m of motes) {
          m.x = (m.x + m.vx * dt + 1) % 1;
          m.y = (m.y + m.vy * dt + 1) % 1;
          ctx.fillStyle = m.r > 1.8 ? state.accent : state.signal;
          ctx.globalAlpha = m.alpha * (state.theme === "light" ? 0.5 : 0.85);
          ctx.fillRect(m.x * width, m.y * height, m.r * 1.4, m.r * 1.4);
        }
      } else {
        ctx.save();
        ctx.globalAlpha = state.theme === "light" ? 0.07 : 0.11;
        const grad = ctx.createLinearGradient(0, height * 0.08, width, height * 0.38);
        grad.addColorStop(0, state.accent);
        grad.addColorStop(0.5, state.secondary);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, height * 0.25);
        for (let x = 0; x <= width; x += Math.max(40, width / 12)) {
          const wave = Math.sin(x * 0.004 + t * 0.45) * 28 + Math.cos(x * 0.002 - t * 0.3) * 18;
          ctx.lineTo(x, height * 0.2 + wave);
        }
        ctx.lineTo(width, 0);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        for (let i = 0; i < motes.length; i += 1) {
          const m = motes[i]!;
          m.x = (m.x + m.vx * dt + 1) % 1;
          m.y = (m.y + m.vy * dt + 1) % 1;
          const twinkle = 0.65 + 0.35 * Math.sin(t * 1.4 + i);
          ctx.fillStyle = i % 3 === 0 ? state.secondary : state.accent;
          ctx.globalAlpha = m.alpha * twinkle * (state.theme === "light" ? 0.45 : 0.9);
          ctx.beginPath();
          ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const startLoop = () => {
      if (disposed || document.visibilityState === "hidden") return;
      resize();
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        cancelAnimationFrame(rafId);
      } else {
        lastDraw = 0;
        startLoop();
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (win.requestIdleCallback) {
      idleTimer = win.requestIdleCallback(startLoop, { timeout: 500 });
    } else {
      idleTimer = window.setTimeout(startLoop, 200);
    }

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      attrObserver.disconnect();
      if (idleTimer !== null) {
        if (win.cancelIdleCallback) win.cancelIdleCallback(idleTimer);
        else window.clearTimeout(idleTimer);
      }
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [tier]);

  if (tier === "lite") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
