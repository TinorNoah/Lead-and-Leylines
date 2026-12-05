"use client";

import { useEffect, useState } from "react";

import { useReducedMotionPreference } from "@/lib/preferences";

/**
 * Mode-styled scroll progress bar fixed cleanly along the bottom edge of SiteHeader.
 * Renders both Lead and Leyline variants toggled purely via CSS `[data-mode]` so mode switching
 * never triggers a React re-render or hydration mismatch.
 */
export function ScrollProgressIndicator() {
  const [, , reducedMotion] = useReducedMotionPreference();
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
      setPct(next);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Lead: pressure PSI progress bar */}
      <div
        aria-hidden="true"
        className="relative h-[3px] w-full overflow-hidden bg-rule/60 [html[data-mode='leyline']_&]:hidden"
      >
        <div
          className="h-full bg-accent"
          style={{
            width: `${pct}%`,
            transition: reducedMotion ? "none" : "width 80ms linear",
          }}
        />
        {pct > 2 ? (
          <span className="pointer-events-none fixed right-3 top-[58px] z-30 hidden border border-accent-border/70 bg-surface/95 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-accent-text shadow-xs lg:inline-block">
            {String(pct).padStart(3, "0")}% PSI
          </span>
        ) : null}
      </div>

      {/* Leylines: luminous astral stream with crescent moon */}
      <div
        aria-hidden="true"
        className="relative hidden h-[2px] w-full bg-rule/45 [html[data-mode='leyline']_&]:block"
      >
        <div
          className="h-full bg-gradient-to-r from-accent/40 via-accent to-mode-secondary"
          style={{
            width: `${pct}%`,
            transition: reducedMotion ? "none" : "width 110ms ease-out",
          }}
        />
        {pct > 2 ? (
          <span
            className="pointer-events-none absolute -top-[7px] z-30 -translate-x-1/2 rounded-full border border-accent-border bg-surface p-0.5 text-accent-text shadow-[0_0_8px_var(--accent-soft)]"
            style={{
              left: `clamp(12px, ${pct}%, calc(100% - 12px))`,
              transition: reducedMotion ? "none" : "left 110ms ease-out",
            }}
          >
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
              <circle cx="6" cy="6" r="4.5" fill="currentColor" opacity="0.25" />
              <path
                d="M6 1.5 A4.5 4.5 0 1 1 3.4 9.7 A3.6 3.6 0 1 0 6 1.5 Z"
                fill="currentColor"
              />
            </svg>
          </span>
        ) : null}
      </div>
    </>
  );
}
