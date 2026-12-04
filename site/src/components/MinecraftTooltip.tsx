"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { EnrichedMod } from "@/lib/types";

type TooltipAnchor = {
  mod: EnrichedMod;
  rect: { left: number; top: number; right: number; bottom: number; width: number; height: number };
};

const SIDE_RARITY_COLOR: Record<string, string> = {
  both: "#55ff55",
  client: "#55ffff",
  server: "#ffaa00",
};

const SIDE_DETAIL_LABEL: Record<string, string> = {
  both: "Client + Server",
  client: "Client only",
  server: "Server only",
};

const HOVER_DELAY_MS = 350;

export function useMinecraftTooltip(enabled: boolean) {
  const [active, setActive] = useState<TooltipAnchor | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const hideTooltip = useCallback(() => {
    clearTimer();
    setActive(null);
  }, [clearTimer]);

  const scheduleTooltip = useCallback(
    (mod: EnrichedMod, el: HTMLElement | null) => {
      clearTimer();
      if (!enabled || !el) return;
      const r = el.getBoundingClientRect();
      const rect = {
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
      };
      timerRef.current = window.setTimeout(() => {
        setActive({ mod, rect });
      }, HOVER_DELAY_MS);
    },
    [clearTimer, enabled],
  );

  useEffect(() => {
    if (!enabled) {
      clearTimer();
      return;
    }
    const onScroll = () => {
      clearTimer();
      setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimer();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled, clearTimer]);

  return {
    tooltipAnchor: enabled ? active : null,
    scheduleTooltip,
    hideTooltip,
  };
}

export function MinecraftTooltip({
  anchor,
  getCounts,
}: {
  anchor: TooltipAnchor | null;
  getCounts?: (file: string) => { upstream: number; downstream: number };
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    if (!anchor || !boxRef.current) return;
    const tip = boxRef.current.getBoundingClientRect();
    const pad = 12;
    const gap = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const r = anchor.rect;

    const clampX = (val: number) => Math.max(pad, Math.min(vw - tip.width - pad, val));
    const clampY = (val: number) => Math.max(pad, Math.min(vh - tip.height - pad, val));

    // Anchor to the side with the most open space (preferring right/left margins before above/below)
    const spaceRight = vw - r.right - pad;
    const spaceLeft = r.left - pad;
    const spaceBelow = vh - r.bottom - pad;
    const spaceAbove = r.top - pad;
    const alignedX = clampX(r.left + Math.max(0, (r.width - tip.width) / 2));

    const scoredCandidates: Array<{ x: number; y: number; clearance: number }> = [
      { x: r.right + gap, y: clampY(r.top), clearance: spaceRight - tip.width },
      { x: r.left - tip.width - gap, y: clampY(r.top), clearance: spaceLeft - tip.width },
      { x: alignedX, y: r.bottom + gap, clearance: spaceBelow - tip.height },
      { x: alignedX, y: r.top - tip.height - gap, clearance: spaceAbove - tip.height },
    ];
    scoredCandidates.sort((a, b) => b.clearance - a.clearance);
    const candidates: Array<{ x: number; y: number }> = scoredCandidates.map(({ x, y }) => ({ x, y }));

    const fitsInViewport = (c: { x: number; y: number }) =>
      c.x >= pad && c.x + tip.width + pad <= vw && c.y >= pad && c.y + tip.height + pad <= vh;

    const overlapArea = (c: { x: number; y: number }) => {
      const ix = Math.max(0, Math.min(c.x + tip.width, r.right) - Math.max(c.x, r.left));
      const iy = Math.max(0, Math.min(c.y + tip.height, r.bottom) - Math.max(c.y, r.top));
      return ix * iy;
    };

    let chosen = candidates.find((c) => fitsInViewport(c) && overlapArea(c) === 0);
    if (!chosen) {
      chosen = candidates
        .map((c) => ({ x: clampX(c.x), y: clampY(c.y) }))
        .sort((a, b) => overlapArea(a) - overlapArea(b))[0]!;
    }

    setCoords(chosen);
  }, [anchor]);

  if (!anchor || typeof document === "undefined") return null;

  const { mod } = anchor;
  const rarityColor = SIDE_RARITY_COLOR[mod.side] ?? "#55ff55";
  const counts = getCounts?.(mod.file) ?? { upstream: 0, downstream: 0 };

  return createPortal(
    <div
      ref={boxRef}
      role="tooltip"
      style={{
        left: coords ? `${coords.x}px` : "-9999px",
        top: coords ? `${coords.y}px` : "-9999px",
        opacity: coords ? 1 : 0,
      }}
      className="mc-tooltip pointer-events-none fixed z-50 w-[280px] max-w-[280px] rounded-[2px] px-3 py-2.5 text-left transition-opacity duration-120"
    >
      <div
        className="font-mono text-sm font-semibold leading-snug tracking-tight"
        style={{ color: rarityColor }}
      >
        {mod.name}
      </div>

      <dl className="mt-2 space-y-1 border-t border-white/15 pt-1.5 font-mono text-xs text-[#d6d2c8]">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-[#9b9b9b]">Loader side</dt>
          <dd>{SIDE_DETAIL_LABEL[mod.side] ?? mod.side}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-[#9b9b9b]">Group</dt>
          <dd className="truncate">{mod.group}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-[#9b9b9b]">Dependencies</dt>
          <dd>
            {counts.upstream} req · {counts.downstream} dep
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-[#9b9b9b]">Source</dt>
          <dd className="capitalize">{mod.source}</dd>
        </div>
      </dl>

      <div className="mt-2 border-t border-white/15 pt-1.5 font-mono text-xs text-[#9b9b9b]">
        <span className="block truncate text-[#e8e6df]">{mod.filename}</span>
        <span className="text-[#ffe082]">Click to inspect details</span>
      </div>
    </div>,
    document.body,
  );
}
