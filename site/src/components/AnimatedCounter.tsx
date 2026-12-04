"use client";

import { useEffect, useRef } from "react";

import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  className?: string;
  duration?: number;
  animateOnMount?: boolean;
};

export function AnimatedCounter({
  value,
  className,
  duration = 420,
  animateOnMount = false,
}: Props) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const prevValueRef = useRef(animateOnMount ? 0 : value);
  const didMountRef = useRef(false);
  const [mode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    if (reducedMotion) {
      prevValueRef.current = value;
      el.textContent = String(value);
      return;
    }

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (!animateOnMount) {
        prevValueRef.current = value;
        el.textContent = String(value);
        return;
      }
    }

    const from = prevValueRef.current;
    if (from === value) {
      el.textContent = String(value);
      return;
    }

    const totalMs = mode === "lead" ? Math.min(duration, 260) : duration;
    const startAt = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - startAt) / Math.max(1, totalMs));
      const eased = mode === "lead" ? p : p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      const current = from + (value - from) * eased;
      if (spanRef.current) {
        const rounded =
          mode === "lead" && Math.abs(value - from) > 20 && p < 1
            ? Math.round(current / 4) * 4
            : Math.round(current);
        spanRef.current.textContent = String(rounded);
      }
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevValueRef.current = value;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      prevValueRef.current = value;
    };
  }, [value, duration, animateOnMount, reducedMotion, mode]);

  return (
    <span ref={spanRef} className={cn("tabular-nums", className)}>
      {value}
    </span>
  );
}
