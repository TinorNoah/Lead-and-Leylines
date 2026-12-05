"use client";

import { useEffect, useId, useRef } from "react";

import { loadAnime } from "@/lib/anime";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

const LEAD_OUTER_PATH = "M22,6 L98,6 L114,22 L114,98 L98,114 L22,114 L6,98 L6,22 Z";
const LEY_OUTER_PATH =
  "M60,6 C89.8,6 114,30.2 114,60 C114,89.8 89.8,114 60,114 C30.2,114 6,89.8 6,60 C6,30.2 30.2,6 60,6 Z";

const LEAD_INNER_PATH = "M60,24 L78,60 L60,96 L42,60 Z";
const LEY_INNER_PATH = "M60,14 L68,50 L106,60 L68,70 L60,106 L52,70 L14,60 L52,50 Z";

type Props = {
  mode: DualityMode;
  reducedMotion?: boolean;
  listenGlobalEvents?: boolean;
  className?: string;
};

export function MorphingEmblem({
  mode,
  reducedMotion = false,
  listenGlobalEvents = true,
  className,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const outerMorphRef = useRef<SVGPathElement>(null);
  const innerMorphRef = useRef<SVGPathElement>(null);
  const outerLeadRef = useRef<SVGPathElement>(null);
  const outerLeyRef = useRef<SVGPathElement>(null);
  const innerLeadRef = useRef<SVGPathElement>(null);
  const innerLeyRef = useRef<SVGPathElement>(null);
  const rotorRef = useRef<SVGGElement>(null);

  const tlRef = useRef<{ pause: () => void } | null>(null);
  const rotDegRef = useRef(0);
  const didMountRef = useRef(false);
  const activeTargetRef = useRef<DualityMode>(mode);
  const morphTokenRef = useRef(0);

  const runMorph = (targetMode: DualityMode, instant: boolean) => {
    const outerEl = outerMorphRef.current;
    const innerEl = innerMorphRef.current;
    const rotorEl = rotorRef.current;
    const outerTarget = targetMode === "leyline" ? outerLeyRef.current : outerLeadRef.current;
    const innerTarget = targetMode === "leyline" ? innerLeyRef.current : innerLeadRef.current;
    if (!outerEl || !innerEl || !outerTarget || !innerTarget) return;

    const token = ++morphTokenRef.current;
    tlRef.current?.pause();
    tlRef.current = null;
    activeTargetRef.current = targetMode;

    if (instant) {
      outerEl.setAttribute("d", targetMode === "leyline" ? LEY_OUTER_PATH : LEAD_OUTER_PATH);
      innerEl.setAttribute("d", targetMode === "leyline" ? LEY_INNER_PATH : LEAD_INNER_PATH);
      if (rotorEl) {
        rotorEl.style.transform = `rotate(${rotDegRef.current}deg)`;
      }
      return;
    }

    const toLey = targetMode === "leyline";
    rotDegRef.current += toLey ? 180 : -180;
    const rotDeg = rotDegRef.current;

    void loadAnime().then(({ createTimeline, svg }) => {
      if (morphTokenRef.current !== token || !outerEl.isConnected || !innerEl.isConnected) return;
      const tl = createTimeline({
        defaults: { duration: 760 },
      });

      tl.add(
        outerEl,
        {
          d: svg.morphTo(outerTarget, 0.35),
          ease: toLey ? "outCubic" : "outBack(1.55)",
        },
        0,
      ).add(
        innerEl,
        {
          d: svg.morphTo(innerTarget, 0.35),
          ease: toLey ? "outCubic" : "outBack(1.75)",
        },
        0,
      );

      if (rotorEl) {
        tl.add(
          rotorEl,
          {
            rotate: rotDeg,
            ease: toLey ? "outCubic" : "outBack(1.8)",
          },
          0,
        );
      }

      tlRef.current = tl;
    });
  };

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      runMorph(mode, true);
      return;
    }
    if (activeTargetRef.current !== mode) {
      runMorph(mode, reducedMotion);
    }
  }, [mode, reducedMotion]);

  useEffect(() => {
    if (!listenGlobalEvents) return;
    const onTransition = (event: Event) => {
      const detail = (event as CustomEvent<{ to: DualityMode; reducedMotion: boolean }>).detail;
      if (!detail) return;
      runMorph(detail.to, detail.reducedMotion);
    };
    window.addEventListener("ll-mode-transition", onTransition);
    return () => {
      window.removeEventListener("ll-mode-transition", onTransition);
    };
  }, [listenGlobalEvents]);

  useEffect(() => {
    return () => {
      tlRef.current?.pause();
    };
  }, []);

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full overflow-visible", className)}
    >
      <defs>
        <path id={`${uid}-lead-outer`} ref={outerLeadRef} d={LEAD_OUTER_PATH} />
        <path id={`${uid}-ley-outer`} ref={outerLeyRef} d={LEY_OUTER_PATH} />
        <path id={`${uid}-lead-inner`} ref={innerLeadRef} d={LEAD_INNER_PATH} />
        <path id={`${uid}-ley-inner`} ref={innerLeyRef} d={LEY_INNER_PATH} />
      </defs>

      <g ref={rotorRef} style={{ transformOrigin: "60px 60px" }}>
        <path
          ref={outerMorphRef}
          d={LEAD_OUTER_PATH}
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle
          cx="60"
          cy="60"
          r="37"
          stroke="var(--mode-secondary)"
          strokeWidth="1.8"
          strokeDasharray="6 4"
        />
        <path
          ref={innerMorphRef}
          d={LEAD_INNER_PATH}
          fill="var(--bg)"
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="60" r="6" fill="var(--mode-signal)" />
        <circle cx="60" cy="18" r="2.5" fill="var(--mode-secondary)" />
        <circle cx="60" cy="102" r="2.5" fill="var(--mode-secondary)" />
        <circle cx="18" cy="60" r="2.5" fill="var(--accent)" />
        <circle cx="102" cy="60" r="2.5" fill="var(--accent)" />
      </g>
    </svg>
  );
}
