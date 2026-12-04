"use client";

import { useEffect, useRef, useState } from "react";

import {
  playCanvasModeTransition,
  type ModeTransitionDetail,
} from "@/lib/modeTransition";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

/**
 * Single `<canvas>` stage used both for contained previews in `/design-lab` & `/motion-lab`
 * and full-viewport overlay effects during View Transitions.
 */
export function ModeTransitionStageVisual({
  contained = false,
}: {
  targetMode?: DualityMode;
  contained?: boolean;
}) {
  return (
    <canvas
      data-mt-canvas=""
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        contained ? "rounded-[inherit]" : "",
      )}
    />
  );
}

export function ModeTransitionLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  const failsafeRef = useRef<number | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<ModeTransitionDetail>).detail;
      const canvas = canvasRef.current;
      if (!detail || !canvas) return;

      cancelRef.current?.();
      if (failsafeRef.current !== null) {
        window.clearTimeout(failsafeRef.current);
      }
      setActive(true);

      const finish = () => {
        if (failsafeRef.current !== null) {
          window.clearTimeout(failsafeRef.current);
          failsafeRef.current = null;
        }
        setActive(false);
        cancelRef.current = null;
      };

      cancelRef.current = playCanvasModeTransition(canvas, detail.to, {
        x: detail.x,
        y: detail.y,
        maxR: detail.maxR,
        reducedMotion: detail.reducedMotion,
        onMidpoint: detail.onMidpoint,
        onComplete: finish,
      });

      failsafeRef.current = window.setTimeout(finish, detail.reducedMotion ? 220 : 1000);
    };

    window.addEventListener("ll-mode-transition", handler);
    return () => {
      if (failsafeRef.current !== null) window.clearTimeout(failsafeRef.current);
      cancelRef.current?.();
      window.removeEventListener("ll-mode-transition", handler);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[90] h-full w-full",
        active ? "visible" : "invisible",
      )}
    />
  );
}
