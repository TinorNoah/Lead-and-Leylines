"use client";

import { animate } from "animejs";
import { useCallback, useEffect, useRef } from "react";

import { useReducedMotionPreference } from "@/lib/preferences";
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

export function EnchantedText({
  text,
  className,
  duration = 560,
  triggerOnMount = false,
  triggerOnHover = false,
  triggerOnChange = false,
  scrambleSignal = 0,
  scrambleOnEasterEgg = false,
}: Props) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<{ revert: () => void } | null>(null);
  const didMountRef = useRef(false);
  const [, , reducedMotion] = useReducedMotionPreference();

  const runScramble = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    if (reducedMotion) {
      el.textContent = text;
      return;
    }

    animRef.current?.revert();
    const proxy = { p: 0 };
    let tick = 0;

    animRef.current = animate(proxy, {
      p: [0, 1],
      duration,
      ease: "outCubic",
      onUpdate: () => {
        tick += 1;
        if (spanRef.current) {
          spanRef.current.textContent = scrambleFrame(text, proxy.p, tick);
        }
      },
      onComplete: () => {
        if (spanRef.current) {
          spanRef.current.textContent = text;
        }
      },
    });
  }, [duration, reducedMotion, text]);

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
