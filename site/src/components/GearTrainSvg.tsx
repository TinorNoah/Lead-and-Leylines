"use client";

import { useMemo } from "react";

import { getGearTrainGeometry } from "@/lib/gearSvg";
import { cn } from "@/lib/utils";

type Props = {
  seed: number;
  className?: string;
  accent?: string;
};

/** Corner meshing spur-gear train SVG driven by deterministic seeded tooth counts. */
export function GearTrainSvg({ seed, className, accent = "var(--accent)" }: Props) {
  const train = useMemo(() => getGearTrainGeometry(seed), [seed]);

  return (
    <svg
      viewBox="0 0 112 78"
      aria-hidden="true"
      className={cn("pointer-events-none select-none overflow-visible", className)}
    >
      {train.gears.map((gear, idx) => (
        <g key={idx} transform={`translate(${gear.cx}, ${gear.cy})`}>
          <g
            data-gear-idx={idx}
            data-gear-ratio={gear.ratio}
            transform={`rotate(${gear.phaseDeg})`}
          >
            <path
              d={gear.path}
              fill={idx === 0 ? accent : "var(--surface-alt)"}
              fillOpacity={idx === 0 ? 0.28 : 0.9}
              stroke={idx === 0 ? accent : "var(--rule-strong)"}
              strokeWidth="1.15"
            />
            <circle
              cx="0"
              cy="0"
              r={gear.boreR}
              fill="var(--surface)"
              stroke="var(--rule-strong)"
              strokeWidth="1"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
