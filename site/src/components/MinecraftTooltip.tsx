"use client";

import type { VirtualElement } from "@floating-ui/dom";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

let floatingUiPromise: Promise<typeof import("@floating-ui/dom")> | null = null;
function loadFloatingUi() {
  if (!floatingUiPromise) {
    floatingUiPromise = import("@floating-ui/dom");
  }
  return floatingUiPromise;
}

import type { HoverTriggerKind } from "@/components/cards/types";
import type { EnrichedMod } from "@/lib/types";

export type TooltipAnchor = {
  mod: EnrichedMod;
  el: HTMLElement;
  kind: HoverTriggerKind;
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

const HOVER_DELAY_MS = 250;

export function useMinecraftTooltip(enabled: boolean) {
  const [active, setActive] = useState<TooltipAnchor | null>(null);
  const timerRef = useRef<number | null>(null);
  const focusShownAtRef = useRef<number>(0);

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
    (mod: EnrichedMod, el: HTMLElement | null, kind: HoverTriggerKind = "hover") => {
      clearTimer();
      if (!el) return;
      if (kind === "touch") {
        setActive({ mod, el, kind });
        return;
      }
      if (kind === "focus") {
        focusShownAtRef.current = Date.now();
        setActive({ mod, el, kind });
        return;
      }
      if (!enabled) return;
      timerRef.current = window.setTimeout(() => {
        setActive({ mod, el, kind });
      }, HOVER_DELAY_MS);
    },
    [clearTimer, enabled],
  );

  useEffect(() => {
    const onScroll = () => {
      clearTimer();
      setActive((prev) => {
        if (prev?.kind === "focus" && Date.now() - focusShownAtRef.current < 220) {
          return prev;
        }
        return null;
      });
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        setActive((prev) => (prev?.kind === "touch" ? null : prev));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      clearTimer();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [clearTimer]);

  return {
    tooltipAnchor: active,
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
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onMouseMove = (event: MouseEvent) => {
      pointerPosRef.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useLayoutEffect(() => {
    if (!anchor || !boxRef.current) {
      return;
    }

    let disposed = false;
    const tip = boxRef.current;

    const updatePosition = async () => {
      if (disposed || !anchor.el.isConnected) return;

      const useCursor = anchor.kind === "hover" && pointerPosRef.current !== null;
      const reference: HTMLElement | VirtualElement = useCursor
        ? {
            getBoundingClientRect() {
              const p = pointerPosRef.current!;
              return {
                width: 0,
                height: 0,
                x: p.x,
                y: p.y,
                top: p.y,
                left: p.x,
                right: p.x,
                bottom: p.y,
              };
            },
          }
        : anchor.el;

      const { computePosition, offset, flip, shift } = await loadFloatingUi();
      if (disposed || !anchor.el.isConnected) return;

      const result = await computePosition(reference, tip, {
        strategy: "fixed",
        placement: useCursor ? "right-start" : anchor.kind === "touch" ? "top" : "right-start",
        middleware: [
          offset(useCursor ? { mainAxis: 16, crossAxis: 12 } : 10),
          flip({
            fallbackPlacements: ["left-start", "top", "bottom"],
            padding: 12,
          }),
          shift({ padding: 12 }),
        ],
      });

      if (!disposed) {
        setCoords({ x: Math.round(result.x), y: Math.round(result.y) });
      }
    };

    void updatePosition();

    if (anchor.kind === "hover") {
      const onMove = () => {
        void updatePosition();
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      return () => {
        disposed = true;
        window.removeEventListener("mousemove", onMove);
      };
    }

    return () => {
      disposed = true;
    };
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
      className="mc-tooltip pointer-events-none fixed z-[75] w-[272px] max-w-[calc(100vw-24px)] rounded-[2px] px-3 py-2.5 text-left transition-opacity duration-100"
    >
      <div
        className="font-mono text-sm font-semibold leading-snug tracking-tight"
        style={{ color: rarityColor }}
      >
        {mod.name}
      </div>

      <dl className="mt-2 space-y-1 border-t border-white/15 pt-1.5 font-mono text-xs opacity-90">
        <div className="flex items-center justify-between gap-2">
          <dt className="opacity-70">Loader side</dt>
          <dd>{SIDE_DETAIL_LABEL[mod.side] ?? mod.side}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="opacity-70">Group</dt>
          <dd className="truncate">{mod.group}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="opacity-70">Dependencies</dt>
          <dd>
            {counts.upstream} req · {counts.downstream} dep
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="opacity-70">Source</dt>
          <dd className="capitalize">{mod.source}</dd>
        </div>
      </dl>

      <div className="mt-2 border-t border-white/15 pt-1.5 font-mono text-xs">
        <span className="block truncate opacity-90">{mod.filename}</span>
        <span className="mc-tooltip-accent">
          {anchor.kind === "touch" ? "Tap card to open details" : "Click or press Enter to inspect"}
        </span>
      </div>
    </div>,
    document.body,
  );
}
