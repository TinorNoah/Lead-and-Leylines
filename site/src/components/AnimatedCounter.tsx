"use client";

import { animate } from "animejs";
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

    const proxy = { n: from };
    const anim = animate(proxy, {
      n: value,
      duration: mode === "lead" ? Math.min(duration, 260) : duration,
      ease: mode === "lead" ? "linear" : "outExpo",
      onUpdate: () => {
        if (spanRef.current) {
          const rounded =
            mode === "lead" && Math.abs(value - from) > 20
              ? Math.round(proxy.n / 4) * 4
              : Math.round(proxy.n);
          spanRef.current.textContent = String(rounded);
        }
      },
      onComplete: () => {
        prevValueRef.current = value;
        if (spanRef.current) {
          spanRef.current.textContent = String(value);
        }
      },
    });

    return () => {
      prevValueRef.current = value;
      anim.revert();
    };
  }, [value, duration, animateOnMount, reducedMotion, mode]);

  return (
    <span ref={spanRef} className={cn("tabular-nums", className)}>
      {value}
    </span>
  );
}
