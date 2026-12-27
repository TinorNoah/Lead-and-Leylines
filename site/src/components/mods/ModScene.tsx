"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { Islet } from "@/components/mods/Islet";
import { LinkTree, type LinkData } from "@/components/mods/LinkTree";
import { useDrag } from "@/components/mods/useDrag";
import type { Isles, Point } from "@/island/isles";
import { treeOf } from "@/lib/modMeta";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { layOutSky, SKY_WIDE } from "@/lib/skyLayout";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  mod: EnrichedMod;
  data: LinkData;
  /** Every island in the pack and how many mods it has, for the sky behind this one. */
  islands: Array<{ slug: string; count: number }>;
  onSelect: (mod: EnrichedMod) => void;
  onShowLinks: () => void;
  /** Pressed the empty sky. */
  onLeave: () => void;
};

const HUB: Point = [0, 21, 0];
/** The place an open mod lives: its category's island, and in front of it the tree it is part of: its own, or the one it hangs on. */
export function ModScene({ mod, data, islands, onSelect, onShowLinks, onLeave }: Props) {
  const [mode] = useModePreference();
  const [, , still] = useReducedMotionPreference();
  const [live, setLive] = useState<ReadonlySet<string>>(new Set());
  const holderRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLSpanElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const islesRef = useRef<Isles | null>(null);
  const drag = useDrag(islesRef);

  const [lit, setLit] = useState<string | null>(null);
  const [room, setRoom] = useState({ width: 0, height: 0 });
  // A mod that nothing needs has no tree of its own. It hangs, lit, on the tree of the mod it is named after, or else the biggest it needs.
  const root = useMemo(() => treeOf(mod, data.mods, data.links), [mod, data]);
  const hot = useMemo(() => (root && root !== mod ? new Set([mod.file]) : undefined), [root, mod]);
  const shape = root ? "tree" : undefined;

  // The engine keeps one set of callbacks for its whole life, so they read the current values from here.
  const now = useRef({ slug: mod.category, mode, still, islands });
  useEffect(() => {
    now.current = { slug: mod.category, mode, still, islands };
  });

  const aim = useCallback((seconds?: number) => {
    const isles = islesRef.current;
    const box = holderRef.current?.getBoundingClientRect();
    const spot = spotRef.current?.getBoundingClientRect();
    const tree = linksRef.current?.firstElementChild?.getBoundingClientRect();
    if (!isles || !box?.width || !spot) return;
    isles.focus(
      now.current.slug,
      {
        x: spot.left + spot.width / 2 - box.left,
        y: spot.top + spot.height / 2 - box.top,
        size: spot.width,
        // The other islands keep clear of the names on the tree.
        clear: tree && { left: tree.left - box.left, right: tree.right - box.left, top: tree.top - box.top, bottom: tree.bottom - box.top },
      },
      seconds,
    );
  }, []);

  useEffect(() => {
    const holder = holderRef.current!;
    const canvas = document.createElement("canvas");
    holder.append(canvas);
    let gone = false;
    let resized = 0;

    const follow = () => {
      const el = hubRef.current;
      const main = islesRef.current?.project(now.current.slug);
      const p = islesRef.current?.project(now.current.slug, ...HUB);
      if (!el || !main || !p) return;
      const k = Math.min(1, main.size / (spotRef.current?.offsetWidth || 1));
      el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-50%) scale(${k.toFixed(3)})`;
    };
    const lay = () => {
      const { clientWidth: w, clientHeight: h } = holder;
      const all = now.current.islands;
      islesRef.current?.lay(
        layOutSky(all.map((i) => i.count), SKY_WIDE).map((s, i) => ({
          slug: all[i]!.slug,
          x: (s.x / SKY_WIDE.w) * Math.max(w, h),
          y: (s.y / SKY_WIDE.h) * h,
          size: (s.size / SKY_WIDE.w) * Math.max(w, h),
        })),
      );
    };

    import("@/island/isles")
      .then(({ createIsles }) => {
        if (gone) return;
        islesRef.current = createIsles(canvas, {
          night: now.current.mode === "leyline",
          still: now.current.still,
          onFrame: follow,
          onLive: (slug) => setLive((prev) => new Set(prev).add(slug)),
        });
        islesRef.current.still(now.current.still);
        lay();
        aim(1.4);
      })
      .catch(() => canvas.remove()); // no WebGL: the still picture stays

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(resized);
      resized = requestAnimationFrame(() => {
        setRoom({ width: holder.clientWidth, height: holder.clientHeight });
        lay();
        aim(0);
      });
    });
    observer.observe(holder);
    return () => {
      gone = true;
      observer.disconnect();
      cancelAnimationFrame(resized);
      islesRef.current?.dispose();
      islesRef.current = null;
      canvas.remove();
    };
  }, [aim]);

  useEffect(() => aim(), [mod.file, shape, room, aim]);
  useEffect(() => islesRef.current?.night(mode === "leyline"), [mode, live]);
  useEffect(() => islesRef.current?.still(still), [still, live]);

  const drawn = live.has(mod.category);
  return (
    <div className="scene" data-shape={shape} aria-hidden {...drag} onClick={(e) => (e.target as HTMLElement).closest("a") || onLeave()}>
      <div ref={holderRef} className="scene-air" />
      <div ref={spotRef} className="scene-spot">
        {drawn ? null : <Islet key={mod.category} slug={mod.category} turn />}
      </div>
      {root ? null : (
        <span ref={hubRef} className="item-slot scene-hub" hidden={!drawn}>
          <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={64} decorative />
        </span>
      )}
      {root && room.width ? (
        <div ref={linksRef} className="scene-links">
          <LinkTree
            {...data}
            quiet
            needs={root === mod}
            root={root}
            hot={hot}
            mode={mode}
            width={room.width}
            height={room.height - (room.height > 500 ? 90 : 66)}
            cap={room.height > 500 ? 7 : 3}
            tight
            lit={lit}
            onLight={setLit}
            href={(file) => `/mods?mod=${encodeURIComponent(file)}`}
            onPick={(file, more) => {
              if (more) onShowLinks();
              else if (file !== mod.file) onSelect(data.mods.get(file)!);
              return true;
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
