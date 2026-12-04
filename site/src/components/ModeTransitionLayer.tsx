"use client";

import { useEffect, useRef } from "react";

import type { ModeTransitionDetail } from "@/lib/modeTransition";
import { useReducedMotionPreference } from "@/lib/preferences";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  color: string;
  shape: "plate" | "mote";
};

export function ModeTransitionLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [, , reducedMotion] = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const handler = (event: Event) => {
      const custom = event as CustomEvent<ModeTransitionDetail>;
      const detail = custom.detail;
      const canvas = canvasRef.current;
      if (!canvas || !detail) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      cancelAnimationFrame(rafId);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const toLey = detail.to === "leyline";
      const colors = toLey
        ? ["#a685ff", "#4fdcc7", "#e7c774", "#d6a642"]
        : ["#d6a642", "#ea6b2b", "#4f9e87", "#9aa8b2"];

      const particles: Particle[] = Array.from({ length: 34 }, (_, i) => {
        const angle = (i / 34) * Math.PI * 2 + ((i * 7) % 5) * 0.12;
        const speed = 130 + ((i * 37) % 210);
        return {
          x: detail.x,
          y: detail.y,
          vx: Math.cos(angle) * speed * (toLey ? 1 : -0.85),
          vy: Math.sin(angle) * speed * (toLey ? 1 : -0.85) + (toLey ? -24 : 36),
          rot: i * 0.4,
          vRot: (i % 2 === 0 ? 1 : -1) * (2.5 + (i % 4)),
          size: 4 + (i % 5) * 2.1,
          color: colors[i % colors.length]!,
          shape: toLey ? (i % 3 === 0 ? "plate" : "mote") : i % 4 === 0 ? "mote" : "plate",
        };
      });

      const start = performance.now();
      const durationMs = 680;

      const step = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / durationMs);
        ctx.clearRect(0, 0, width, height);

        const alphaFade = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
        const dt = 0.016;

        for (const p of particles) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= toLey ? 0.96 : 0.93;
          p.vy *= toLey ? 0.96 : 0.93;
          p.rot += p.vRot * dt;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, Math.min(0.75, alphaFade * 0.75));

          if (p.shape === "plate") {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          } else {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          ctx.clearRect(0, 0, width, height);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    window.addEventListener("ll-mode-transition", handler);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("ll-mode-transition", handler);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] h-full w-full"
    />
  );
}
