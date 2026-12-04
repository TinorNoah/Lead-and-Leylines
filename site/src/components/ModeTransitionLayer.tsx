"use client";

import { useEffect, useRef, useState } from "react";

import {
  clearActiveTransitionTarget,
  playModeSwitchAnimation,
  type ModeTransitionDetail,
} from "@/lib/modeTransition";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

const PLATE_INDICES = Array.from({ length: 24 }, (_, i) => i);
const MOTE_INDICES = Array.from({ length: 24 }, (_, i) => i);

export function ModeTransitionStageVisual({
  targetMode,
  contained = false,
}: {
  targetMode: DualityMode;
  contained?: boolean;
}) {
  const isLey = targetMode === "leyline";
  return (
    <>
      <div
        data-mt-veil
        className={cn(
          "absolute inset-0 opacity-0",
          isLey ? "bg-[#0c0b18]/85" : "bg-[#111417]/85",
        )}
      />

      {/* 6x4 Brass / Steel grid plates */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1.5 p-2 sm:gap-2.5 sm:p-4">
        {PLATE_INDICES.map((i) => (
          <div
            key={i}
            data-mt-plate
            className="opacity-0 border border-[#d6a642]/55 bg-[#181d21]/90 shadow-[inset_0_1px_0_rgba(240,196,93,0.28)]"
          >
            <div className="flex h-full items-start justify-between p-1.5">
              <span className="h-1 w-1 bg-[#ea6b2b]/80" />
              <span className="h-1 w-1 bg-[#d6a642]/75" />
            </div>
          </div>
        ))}
      </div>

      {/* 24 Swirling Leyline motes */}
      <div className="absolute inset-0 overflow-hidden">
        {MOTE_INDICES.map((i) => {
          const leftPct = 14 + ((i * 29) % 72);
          const topPct = 16 + ((i * 37) % 68);
          const size = contained ? 6 + (i % 3) * 3 : 8 + (i % 4) * 4;
          const color =
            i % 3 === 0 ? "#a685ff" : i % 3 === 1 ? "#4fdcc7" : "#e7c774";
          return (
            <span
              key={i}
              data-mt-mote
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: color,
                boxShadow: `0 0 ${size * 2}px ${color}`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
            />
          );
        })}
      </div>
    </>
  );
}

export function ModeTransitionLayer() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  const failsafeTimerRef = useRef<number | null>(null);
  const [activeTarget, setActiveTarget] = useState<DualityMode | null>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<ModeTransitionDetail>).detail;
      const stageEl = stageRef.current;
      if (!detail || !stageEl) return;

      detail.claim();
      cancelRef.current?.();
      if (failsafeTimerRef.current !== null) {
        window.clearTimeout(failsafeTimerRef.current);
      }
      setActiveTarget(detail.to);

      const finish = () => {
        if (failsafeTimerRef.current !== null) {
          window.clearTimeout(failsafeTimerRef.current);
          failsafeTimerRef.current = null;
        }
        clearActiveTransitionTarget(detail.id);
        setActiveTarget(null);
        cancelRef.current = null;
      };

      cancelRef.current = playModeSwitchAnimation(stageEl, detail.to, {
        reducedMotion: detail.reducedMotion,
        onMidpoint: () => {
          detail.commitMode();
        },
        onComplete: finish,
      });

      failsafeTimerRef.current = window.setTimeout(() => {
        detail.commitMode();
        cancelRef.current?.();
        finish();
      }, detail.reducedMotion ? 260 : 1050);
    };

    window.addEventListener("ll-mode-transition", handler);
    return () => {
      if (failsafeTimerRef.current !== null) window.clearTimeout(failsafeTimerRef.current);
      cancelRef.current?.();
      window.removeEventListener("ll-mode-transition", handler);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[85] overflow-hidden",
        activeTarget ? "visible" : "invisible",
      )}
    >
      <ModeTransitionStageVisual targetMode={activeTarget ?? "leyline"} />
    </div>
  );
}
