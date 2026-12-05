"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

let floatingUiPromise: Promise<typeof import("@floating-ui/dom")> | null = null;
function loadFloatingUi() {
  if (!floatingUiPromise) {
    floatingUiPromise = import("@floating-ui/dom");
  }
  return floatingUiPromise;
}

const TOOLTIP_DELAY_MS = 250;
const LONG_PRESS_MS = 450;

/**
 * Global site-wide Minecraft/Terminal tooltip listener for any `[data-tooltip]` element.
 * Uses Floating UI (`flip` + `shift`), 250ms hover delay, instant focus display, and touch long-press.
 */
export function SiteTooltipLayer() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ text: string; el: HTMLElement } | null>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let hoverTimer: number | null = null;
    let pressTimer: number | null = null;
    let pressOrigin: { x: number; y: number } | null = null;
    let activeTarget: HTMLElement | null = null;

    const clearTimers = () => {
      if (hoverTimer !== null) {
        window.clearTimeout(hoverTimer);
        hoverTimer = null;
      }
      if (pressTimer !== null) {
        window.clearTimeout(pressTimer);
        pressTimer = null;
      }
      pressOrigin = null;
    };

    const hide = () => {
      clearTimers();
      activeTarget = null;
      setTip(null);
    };

    const findTooltipEl = (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) return null;
      return node.closest<HTMLElement>("[data-tooltip]");
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const el = findTooltipEl(event.target);
      if (!el || el === activeTarget) return;
      const text = el.dataset.tooltip?.trim();
      if (!text) return;
      clearTimers();
      activeTarget = el;
      hoverTimer = window.setTimeout(() => {
        if (el.isConnected) setTip({ text, el });
      }, TOOLTIP_DELAY_MS);
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !activeTarget) return;
      const nextEl = findTooltipEl(event.relatedTarget);
      if (nextEl === activeTarget) return;
      hide();
    };

    const onFocusIn = (event: FocusEvent) => {
      const el = findTooltipEl(event.target);
      if (!el) return;
      const text = el.dataset.tooltip?.trim();
      if (!text) return;
      clearTimers();
      activeTarget = el;
      setTip({ text, el });
    };

    const onFocusOut = () => {
      hide();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        hide();
        return;
      }
      const el = findTooltipEl(event.target);
      if (!el) {
        hide();
        return;
      }
      const text = el.dataset.tooltip?.trim();
      if (!text) return;
      clearTimers();
      pressOrigin = { x: event.clientX, y: event.clientY };
      pressTimer = window.setTimeout(() => {
        pressTimer = null;
        if (el.isConnected) setTip({ text, el });
      }, LONG_PRESS_MS);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !pressOrigin) return;
      if (Math.hypot(event.clientX - pressOrigin.x, event.clientY - pressOrigin.y) > 10) {
        clearTimers();
      }
    };

    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });

    return () => {
      clearTimers();
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", hide);
    };
  }, []);

  useEffect(() => {
    if (!tip || !boxRef.current || !tip.el.isConnected) return;
    let cancelled = false;
    void loadFloatingUi().then(({ computePosition, offset, flip, shift }) => {
      if (cancelled || !boxRef.current || !tip.el.isConnected) return;
      return computePosition(tip.el, boxRef.current, {
        strategy: "fixed",
        placement: "top",
        middleware: [offset(8), flip({ padding: 10 }), shift({ padding: 10 })],
      }).then((pos) => {
        if (!cancelled) {
          setCoords({ x: Math.round(pos.x), y: Math.round(pos.y) });
        }
      });
    });
    return () => {
      cancelled = true;
    };
  }, [tip]);

  if (!tip || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={boxRef}
      role="tooltip"
      style={{
        left: coords ? `${coords.x}px` : "-9999px",
        top: coords ? `${coords.y}px` : "-9999px",
        opacity: coords ? 1 : 0,
      }}
      className="mc-tooltip pointer-events-none fixed z-[80] max-w-[280px] rounded-[2px] px-2.5 py-1.5 font-mono text-[11px] leading-snug transition-opacity duration-100"
    >
      {tip.text}
    </div>,
    document.body,
  );
}
