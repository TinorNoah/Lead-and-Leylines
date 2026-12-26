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

import { ModIcon } from "@/components/ModIcon";
import type { EnrichedMod } from "@/lib/types";

type HoverTriggerKind = "hover" | "focus" | "touch";

export type TooltipAnchor = {
  mod: EnrichedMod;
  el: HTMLElement;
  kind: HoverTriggerKind;
};

const SIDE_TEXT: Record<string, string> = {
  both: "Goes on client and server",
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
  const { upstream, downstream } = getCounts?.(mod.file) ?? { upstream: 0, downstream: 0 };
  const links = [
    upstream ? `needs ${upstream} ${upstream === 1 ? "mod" : "mods"}` : "",
    downstream ? `needed by ${downstream}` : "",
  ].filter(Boolean);

  return createPortal(
    <div
      ref={boxRef}
      role="tooltip"
      style={{
        left: coords ? `${coords.x}px` : "-9999px",
        top: coords ? `${coords.y}px` : "-9999px",
        opacity: coords ? 1 : 0,
      }}
      className="tip tip-mod"
    >
      <span className="slot">
        <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={40} decorative />
      </span>
      <div>
        <b>{mod.name}</b>
        <p>{SIDE_TEXT[mod.side] ?? mod.side}</p>
        {links.length ? <p className="tip-links">{links.join(", ")}</p> : null}
        <p className="tip-from">{mod.category_title}</p>
      </div>
    </div>,
    document.body,
  );
}
