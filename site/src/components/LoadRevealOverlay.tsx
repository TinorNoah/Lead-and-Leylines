"use client";

import type { DualityMode } from "@/lib/preferences";

/**
 * Overlay stage for Lead ("Blueprint ignition") and Leylines ("Rift opening") load reveals.
 * Rendered inside HeroSection (or contained inside /design-lab preview boxes).
 * Animations run only transform, opacity, and clip-path.
 */
export function LoadRevealOverlay({
  overlayRef,
  mode,
}: {
  overlayRef: React.RefObject<HTMLDivElement | null>;
  mode: DualityMode;
}) {
  if (mode === "lead") {
    return (
      <div
        ref={overlayRef}
        aria-hidden="true"
        style={{ display: "none" }}
        className="pointer-events-none absolute inset-0 z-40 overflow-hidden bg-transparent"
      >
        {/* Expanding blueprint frame + grid */}
        <div
          data-lr-grid=""
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(212,165,55,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,165,55,0.16) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
          className="absolute inset-0 border-2 border-[#D4A537]/75 bg-[#121518]/35"
        />

        {/* Top & bottom hazard-chevron blast shutters */}
        <div
          data-lr-shutter-top=""
          className="absolute inset-x-0 top-0 h-1/2 border-b-2 border-[#D4A537] bg-[#161A1F] shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
        >
          <div
            className="absolute inset-x-0 bottom-0 h-3.5 opacity-90"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #D4A537 0 10px, #121518 10px 20px)",
            }}
          />
        </div>
        <div
          data-lr-shutter-bot=""
          className="absolute inset-x-0 bottom-0 h-1/2 border-t-2 border-[#D4A537] bg-[#161A1F] shadow-[0_-8px_24px_rgba(0,0,0,0.45)]"
        >
          <div
            className="absolute inset-x-0 top-0 h-3.5 opacity-90"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #D4A537 0 10px, #121518 10px 20px)",
            }}
          />
        </div>

        {/* Horizontal plotter laser sweep */}
        <div
          data-lr-plotter=""
          style={{ transformOrigin: "left center" }}
          className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#FF7A1A] shadow-[0_0_20px_2px_#FF7A1A]"
        />
      </div>
    );
  }

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ display: "none" }}
      className="pointer-events-none absolute inset-0 z-40 overflow-hidden bg-transparent"
    >
      {/* Initial obsidian rift veil that parts cleanly as the iris opens */}
      <div
        data-lr-veil=""
        className="absolute inset-0 bg-[#0E0A1C]"
      />

      {/* Aurora bleed */}
      <div
        data-lr-aurora=""
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(166,133,255,0.42), rgba(79,227,193,0.24) 52%, transparent 78%)",
        }}
        className="absolute inset-0"
      />

      {/* Expanding rift iris ring */}
      <div
        data-lr-iris=""
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(236,232,255,0.12) 0%, rgba(166,133,255,0.42) 40%, rgba(79,227,193,0.38) 58%, rgba(14,10,28,0.88) 76%, transparent 92%)",
        }}
        className="absolute inset-0"
      />

      {/* Self-drawing ritual ring */}
      <svg
        data-lr-rune-ring=""
        viewBox="0 0 200 200"
        className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 text-[#A685FF]"
      >
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeDasharray="6 4"
        />
        <circle
          cx="100"
          cy="100"
          r="64"
          fill="none"
          stroke="#4FE3C1"
          strokeWidth="1.4"
        />
        <polygon
          points="100,18 112,88 182,100 112,112 100,182 88,112 18,100 88,88"
          fill="none"
          stroke="#ECE8FF"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>

      {/* Center point of light */}
      <div
        data-lr-spark=""
        className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ECE8FF] shadow-[0_0_32px_12px_#A685FF]"
      />
    </div>
  );
}
