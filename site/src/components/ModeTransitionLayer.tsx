"use client";

import { useEffect, useRef, useState } from "react";

import type { ModeTransitionDetail } from "@/lib/modeTransition";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

const SGA_RING_CHARS = "ABCDEFGHIJKLMNOP";

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

const VT_MOTES = Array.from({ length: 36 }, (_, i) => {
  const gx = ((i % 6) + 0.5) / 6;
  const gy = (Math.floor(i / 6) + 0.5) / 6;
  const jitterX = (((i * 29) % 11) - 5) * 1.4;
  const jitterY = (((i * 43) % 11) - 5) * 1.4;
  return {
    x: round1(Math.max(4, Math.min(96, gx * 100 + jitterX))),
    y: round1(Math.max(4, Math.min(96, gy * 100 + jitterY))),
    size: round1(0.7 + (i % 3) * 0.35),
    color: i % 3 === 0 ? "#D4A537" : i % 3 === 1 ? "#A685FF" : "#4FE3C1",
    diamond: i % 2 === 1,
  };
});

/**
 * Single `<canvas>` stage used both for contained previews in `/design-lab` & `/motion-lab`
 * and fallback full-viewport overlay effects when View Transitions API is unavailable.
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
    const cancelCurrent = () => {
      if (failsafeRef.current !== null) {
        window.clearTimeout(failsafeRef.current);
        failsafeRef.current = null;
      }
      cancelRef.current?.();
      cancelRef.current = null;
      if (canvasRef.current) {
        canvasRef.current.style.visibility = "hidden";
      }
      setActive(false);
    };

    const handler = (event: Event) => {
      const detail = (event as CustomEvent<ModeTransitionDetail>).detail;
      const canvas = canvasRef.current;
      if (!detail || !canvas) return;

      cancelRef.current?.();
      if (failsafeRef.current !== null) {
        window.clearTimeout(failsafeRef.current);
      }
      canvas.style.visibility = "visible";
      setActive(true);

      const finish = () => {
        if (failsafeRef.current !== null) {
          window.clearTimeout(failsafeRef.current);
          failsafeRef.current = null;
        }
        canvas.style.visibility = "hidden";
        setActive(false);
        cancelRef.current = null;
      };

      let tokenActive = true;
      cancelRef.current = () => {
        tokenActive = false;
      };

      void import("@/lib/modeTransitionCanvas").then(({ playCanvasModeTransition }) => {
        if (!tokenActive) return;
        cancelRef.current = playCanvasModeTransition(canvas, detail.to, {
          x: detail.x,
          y: detail.y,
          maxR: detail.maxR,
          reducedMotion: detail.reducedMotion,
          onMidpoint: detail.onMidpoint,
          onComplete: finish,
        });
      });

      failsafeRef.current = window.setTimeout(finish, detail.reducedMotion ? 220 : 1000);
    };

    window.addEventListener("ll-mode-transition", handler);
    window.addEventListener("ll-mode-transition-cancel", cancelCurrent);
    return () => {
      cancelCurrent();
      window.removeEventListener("ll-mode-transition", handler);
      window.removeEventListener("ll-mode-transition-cancel", cancelCurrent);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed inset-0 z-[90] h-full w-full",
          active ? "visible" : "invisible",
        )}
      />

      {/* Named View-Transition overlays (promoted to Top Layer during live header toggles) */}
      <div
        data-vt-layer="iris-ring"
        aria-hidden="true"
        style={{
          display: "none",
          left: "var(--vt-x, 78%)",
          top: "var(--vt-y, 44px)",
          width: "320px",
          height: "320px",
          marginLeft: "-160px",
          marginTop: "-160px",
        }}
        className="pointer-events-none fixed z-[95]"
      >
        <svg viewBox="0 0 320 320" className="h-full w-full overflow-visible">
          <circle
            cx="160"
            cy="160"
            r="142"
            fill="none"
            stroke="#A685FF"
            strokeWidth="5"
            strokeOpacity="0.9"
          />
          <circle
            cx="160"
            cy="160"
            r="134"
            fill="none"
            stroke="#4FE3C1"
            strokeWidth="2"
            strokeDasharray="8 6"
            strokeOpacity="0.85"
          />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const gx = Math.round((160 + Math.cos(a) * 142) * 10) / 10;
            const gy = Math.round((160 + Math.sin(a) * 142) * 10) / 10;
            return (
              <text
                key={i}
                x={gx}
                y={gy}
                fill="#ECE8FF"
                fontSize="11"
                fontFamily='"SGA-Subset", monospace'
                textAnchor="middle"
                dominantBaseline="central"
              >
                {SGA_RING_CHARS[i % SGA_RING_CHARS.length]}
              </text>
            );
          })}
        </svg>
      </div>

      <svg
        data-vt-layer="motes"
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ display: "none" }}
        className="pointer-events-none fixed inset-0 z-[94] h-full w-full"
      >
        {VT_MOTES.map((m, i) =>
          m.diamond ? (
            <polygon
              key={i}
              points={`${m.x},${round1(m.y - m.size)} ${round1(m.x + m.size)},${m.y} ${m.x},${round1(m.y + m.size)} ${round1(m.x - m.size)},${m.y}`}
              fill={m.color}
              opacity="0.88"
            />
          ) : (
            <rect
              key={i}
              x={round1(m.x - m.size / 2)}
              y={round1(m.y - m.size / 2)}
              width={m.size}
              height={m.size}
              fill={m.color}
              opacity="0.85"
            />
          ),
        )}
      </svg>

      <div
        data-vt-layer="shutter-top"
        aria-hidden="true"
        style={{ display: "none" }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-1/2 border-b-2 border-[#D4A537] bg-[#161A1F] shadow-[0_8px_28px_rgba(0,0,0,0.55)]"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-3.5 opacity-95"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #D4A537 0 12px, #121518 12px 24px)",
          }}
        />
      </div>

      <div
        data-vt-layer="shutter-bot"
        aria-hidden="true"
        style={{ display: "none" }}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[95] h-1/2 border-t-2 border-[#D4A537] bg-[#161A1F] shadow-[0_-8px_28px_rgba(0,0,0,0.55)]"
      >
        <div
          className="absolute inset-x-0 top-0 h-3.5 opacity-95"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #D4A537 0 12px, #121518 12px 24px)",
          }}
        />
      </div>

      <svg
        data-vt-layer="seam-flash"
        aria-hidden="true"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
        style={{ display: "none" }}
        className="pointer-events-none fixed inset-x-0 top-1/2 z-[96] h-20 w-full -translate-y-1/2"
      >
        <line
          x1="0"
          y1="40"
          x2="1000"
          y2="40"
          stroke="#FF7A1A"
          strokeWidth="3.5"
        />
        <line
          x1="0"
          y1="40"
          x2="1000"
          y2="40"
          stroke="#F0C45D"
          strokeWidth="1.4"
        />
        {Array.from({ length: 24 }, (_, i) => {
          const sx = round1(((i + 0.5) / 24) * 1000);
          const sy = round1(40 + Math.sin(i * 2.7) * 26);
          return (
            <rect
              key={i}
              x={round1(sx - 6)}
              y={round1(sy - 1.5)}
              width="12"
              height="3"
              fill={i % 2 === 0 ? "#FF7A1A" : "#F0C45D"}
            />
          );
        })}
      </svg>
    </>
  );
}
