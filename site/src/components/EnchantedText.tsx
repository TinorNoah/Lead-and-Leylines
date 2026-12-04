"use client";

import { useCallback, useEffect, useRef } from "react";

import { loadAnime } from "@/lib/anime";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { scrambleFrame } from "@/lib/sga";

type Props = {
  text: string;
  className?: string;
  duration?: number;
  triggerOnMount?: boolean;
  triggerOnHover?: boolean;
  triggerOnChange?: boolean;
  scrambleSignal?: number;
  scrambleOnEasterEgg?: boolean;
};

/**
 * Mode-aware text reveal:
 * - Lead: never outputs random ASCII glyph garble; renders crisp plain text immediately.
 * - Leylines: smooth left-to-right decode from astral glyphs when triggered (instant under reduced motion).
 */
export function EnchantedText({
  text,
  className,
  duration = 640,
  triggerOnMount = false,
  triggerOnHover = false,
  triggerOnChange = false,
  scrambleSignal = 0,
  scrambleOnEasterEgg = false,
}: Props) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<{ revert: () => void } | null>(null);
  const tokenRef = useRef(0);
  const didMountRef = useRef(false);
  const [mode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();

  const runScramble = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    if (reducedMotion || mode === "lead") {
      el.textContent = text;
      return;
    }

    const token = ++tokenRef.current;
    animRef.current?.revert();
    void loadAnime().then(({ animate }) => {
      if (tokenRef.current !== token || !spanRef.current) return;
      const proxy = { p: 0 };
      let tick = 0;
      let lastStepAt = -Infinity;

      animRef.current = animate(proxy, {
        p: [0, 1],
        duration,
        ease: "outCubic",
        onUpdate: () => {
          const now = performance.now();
          if (now - lastStepAt < 55 && proxy.p < 0.99) return;
          lastStepAt = now;
          tick += 1;
          if (spanRef.current) {
            spanRef.current.textContent = scrambleFrame(text, proxy.p, tick, "leyline");
          }
        },
        onComplete: () => {
          if (spanRef.current) {
            spanRef.current.textContent = text;
          }
        },
      });
    });
  }, [duration, mode, reducedMotion, text]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      if (triggerOnMount) {
        runScramble();
      }
      return () => animRef.current?.revert();
    }
    if (triggerOnChange) {
      runScramble();
    } else if (spanRef.current) {
      spanRef.current.textContent = text;
    }
    return () => animRef.current?.revert();
  }, [text, triggerOnMount, triggerOnChange, runScramble]);

  useEffect(() => {
    if (scrambleSignal > 0) {
      runScramble();
    }
  }, [scrambleSignal, runScramble]);

  useEffect(() => {
    if (!scrambleOnEasterEgg) return;
    const handler = () => runScramble();
    window.addEventListener("ll-easter-egg", handler);
    return () => window.removeEventListener("ll-easter-egg", handler);
  }, [scrambleOnEasterEgg, runScramble]);

  return (
    <span
      ref={spanRef}
      aria-label={text}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {text}
    </span>
  );
}
