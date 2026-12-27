"use client";

import { useMemo, useRef, type MouseEvent, type PointerEvent, type RefObject } from "react";

import type { Isles } from "@/island/isles";

/**
 * Drag to slide the sky, or to spin the island in front of you. A press that moved never counts as a click.
 * Presses inside `ignore` are left alone.
 */
export function useDrag(isles: RefObject<Isles | null>, ignore?: string) {
  const grip = useRef<{ id: number; x: number; y: number; last: number; t: number; on: boolean; still: boolean } | null>(null);
  const dragged = useRef(false);

  return useMemo(() => {
    const end = (e: PointerEvent<HTMLElement>) => {
      if (grip.current?.on) isles.current?.drop();
      delete e.currentTarget.dataset.held;
      grip.current = null;
    };
    return {
      onPointerDown(e: PointerEvent<HTMLElement>) {
        dragged.current = false;
        if (e.button || !isles.current || (ignore && (e.target as HTMLElement).closest(ignore))) return;
        grip.current = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX, t: e.timeStamp, on: false, still: Boolean((e.target as HTMLElement).closest(".lt-pod")) };
      },
      onPointerMove(e: PointerEvent<HTMLElement>) {
        const scene = isles.current;
        if (!scene) return;
        if (e.pointerType === "mouse") {
          const r = e.currentTarget.getBoundingClientRect();
          scene.look(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
        }
        const g = grip.current;
        if (!g || g.id !== e.pointerId) return;
        if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 6) dragged.current = true;
        // What hangs on a link tree swings by itself: the island behind it stays.
        if (!g.on && !g.still && Math.abs(e.clientX - g.x) > 6) {
          g.on = true;
          e.currentTarget.setPointerCapture(g.id);
          e.currentTarget.dataset.held = "";
          scene.grab();
        }
        if (!g.on) return;
        scene.pull(e.clientX - g.last, Math.max(0.004, (e.timeStamp - g.t) / 1000));
        g.last = e.clientX;
        g.t = e.timeStamp;
      },
      onPointerUp: end,
      onPointerCancel: end,
      onClickCapture(e: MouseEvent<HTMLElement>) {
        if (!dragged.current) return;
        dragged.current = false;
        e.preventDefault();
        e.stopPropagation();
      },
    };
  }, [isles, ignore]);
}
