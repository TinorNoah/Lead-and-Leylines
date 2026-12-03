"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { sideLabel } from "@/lib/format";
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

const HOVER_DELAY_MS = 220;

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

export function MinecraftTooltip({ anchor }: { anchor: TooltipAnchor | null }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    if (!anchor || !boxRef.current) return;
    const tip = boxRef.current.getBoundingClientRect();
    const pad = 12;
    const gap = 10;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const r = anchor.rect;

    const clampX = (val: number) => Math.max(pad, Math.min(vw - tip.width - pad, val));
    const clampY = (val: number) => Math.max(pad, Math.min(vh - tip.height - pad, val));

    // Try right -> left -> below -> above so the tooltip never covers the hovered card.
    const candidates: Array<{ x: number; y: number }> = [
      { x: r.right + gap, y: clampY(r.top) },
      { x: r.left - tip.width - gap, y: clampY(r.top) },
      { x: clampX(r.left), y: r.bottom + gap },
      { x: clampX(r.left), y: r.top - tip.height - gap },
    ];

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
  const description = mod.summary && mod.summary !== mod.blurb
    ? `${mod.blurb} — ${mod.summary}`
    : mod.blurb || mod.summary || "No description provided.";

  return createPortal(
    <div
      ref={boxRef}
      role="tooltip"
      style={{
        left: coords ? `${coords.x}px` : "-9999px",
        top: coords ? `${coords.y}px` : "-9999px",
        opacity: coords ? 1 : 0,
      }}
      className="mc-tooltip pointer-events-none fixed z-50 w-[300px] max-w-[calc(100vw-24px)] rounded-[2px] px-3 py-2.5 text-left transition-opacity duration-75"
    >
      <div
        className="font-display text-[15px] font-semibold leading-snug"
        style={{ color: rarityColor }}
      >
        {mod.name}
      </div>
      <div className="mt-0.5 font-mono text-[11px] text-[#aaaaaa]">
        {mod.category_title} · {mod.group} · {sideLabel(mod.side)}
      </div>

      <p className="mt-2 line-clamp-4 text-[12px] leading-relaxed text-[#e8e6df]">
        {description}
      </p>

      {mod.manual_tags.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1">
          {mod.manual_tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="rounded-[2px] border border-white/15 bg-white/5 px-1.5 py-0.2 font-mono text-[10px] text-[#c7b8ff]"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-2 border-t border-white/15 pt-1.5 font-mono text-[10px] text-[#9b9b9b]">
        <span className="truncate block">{mod.filename}</span>
        <span className="text-[#ffe082]">Click slot to inspect</span>
      </div>
    </div>,
    document.body,
  );
}
