"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import type { Face, LinkScene, Moving, Stage } from "@/island/linkScene";
import { displayName } from "@/lib/format";
import { ART, at, MORE, planTree, PX, type Links, type Pod } from "@/lib/linkTree";
import { useReducedMotionPreference, type DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

export type LinkData = { mods: ReadonlyMap<string, EnrichedMod>; links: Links };

type Props = LinkData & {
  root: EnrichedMod;
  mode: DualityMode;
  /** Pixels to fill. Without a height the tree is as tall as it needs to be. */
  width: number;
  height?: number;
  /** Pixels on the left to keep free for text. */
  clear?: number;
  /** Most mods to hang before the rest become "+N more". */
  cap: number;
  /** Other main mods to go to, on small islands beside the tree. */
  beside?: EnrichedMod[];
  /** Also show what the root itself needs, on islands below. */
  needs?: boolean;
  tight?: boolean;
  /** Mods to hang first, and to keep lit. */
  hot?: ReadonlySet<string>;
  /** The mod being looked at. */
  lit: string | null;
  onLight: (id: string | null) => void;
  /** Where a mod, or "+N more", leads. */
  href: (file: string, more: boolean) => string;
  /** Return true when the page took care of the press itself. */
  onPick: (file: string, more: boolean, el: HTMLElement) => boolean;
  /** A picture in a mod's own scene, next to a list that says the same. */
  quiet?: boolean;
};

export const countMods = (n: number) => (n === 1 ? "1 mod" : `${n} mods`);
export const neededBy = (n: number) => (n ? `${countMods(n)} ${n === 1 ? "needs" : "need"} it.` : "No other mod needs it.");
const andList = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
export const needsLine = (file: string, { mods, links }: LinkData) => {
  const names = (links.get(file)?.dependsOn ?? []).map((n) => displayName(mods.get(n)!.name));
  return names.length ? `Needs ${andList(names)}.` : "Needs no other mod.";
};
/** Every mod that others need, the most needed first. */
export const mainMods = ({ mods, links }: LinkData) =>
  [...mods.values()]
    .filter((m) => links.get(m.file)?.dependents.length)
    .sort((a, b) => links.get(b.file)!.dependents.length - links.get(a.file)!.dependents.length || displayName(a.name).localeCompare(displayName(b.name)));
/** What a second tap does. Only shown on touch screens. */
export const tapLine = (file: string, links: Links) => (links.get(file)!.dependents.length ? "Tap it again to see what needs it." : "Tap it again to open it.");
/** The mod a lit id stands for, or null for the root itself and for "+N more". */
export const litMod = (id: string | null, mods: LinkData["mods"]) => (id ? (mods.get(id) ?? null) : null);

const face = (mod: EnrichedMod): Face => ({ icon: mod.iconUrl, letter: displayName(mod.name).slice(0, 1).toUpperCase() });
/** "Create: Encased" on Create's tree is just "Encased". Long names lose the parent's name after any space. */
const shortName = (name: string, parent: string) => {
  if (!name.toLowerCase().startsWith(parent.toLowerCase())) return name;
  const rest = name.slice(parent.length);
  return rest.startsWith(": ") || (name.length > 28 && /^\s/.test(rest)) ? rest.replace(/^[^\p{L}\p{N}(]+/u, "") || name : name;
};

let ruler: CanvasRenderingContext2D | null = null;
/** Splits a name into lines of at most `max` pixels. JoinedWords may break before a capital, never elsewhere. */
function toLines(name: string, max: number) {
  ruler ??= document.createElement("canvas").getContext("2d");
  if (ruler) ruler.font = `600 14px ${getComputedStyle(document.body).fontFamily}`;
  /** Some browsers are set to refuse any drawing. */
  const wide = (text: string) => ruler?.measureText(text).width ?? text.length * 8;
  const lines = [""];
  for (const word of name.replace(/([a-z])(?=[A-Z][a-z]{3})/g, "$1\u200b").split(/(?<=[\s\u200b-])/)) {
    if (lines.at(-1) && wide((lines.at(-1)! + word).trimEnd()) > max) lines.push(word);
    else lines[lines.length - 1] += word;
  }
  const out = lines.map((l) => l.replaceAll("\u200b", "").trimEnd()).filter(Boolean);
  return out.length > 5 ? [...out.slice(0, 4), out[4]!.replace(/.$/, "").trimEnd() + "…"] : out;
}

/** A small island with one main mod's logo on it. */
export function LinkMini({ mod, mode }: { mod: EnrichedMod; mode: DualityMode }) {
  const name = mode === "lead" ? "l-isle" : "n-isle";
  const art = ART[name]!;
  const [x, y] = at([0.5, art.face![0], art.face![1]]);
  const size = art.face![2] * PX;
  const pc = (n: number, of: number) => `${((n / of) * 100).toFixed(2)}%`;
  return (
    <span className="lt-mini" style={{ backgroundImage: `url(/links/${name}.avif)`, aspectRatio: `${art.w} / ${art.h}` }} aria-hidden>
      <span style={{ left: pc(art.ox + x - size / 2, art.w), top: pc(art.oy + y - size / 2, art.h), width: pc(size, art.w), height: pc(size, art.h) }}>
        <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={40} decorative />
      </span>
    </span>
  );
}

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;
/** Half the width a branch with this many hooks takes, names included. */
const HALF = [0, 236, 366, 490, 545];
/** The same with the ends of the pipes and branches, which must not be cut off. */
const ENDS = [0, 236, 366, 490, 588];
/** Space under the ground line: the rock the foot stands on, and each row of islands. */
const ROCK = 172;
const ROW = 236;

/** One mod with everything that needs it: a boiler house with machines on chains in Lead, a tree with lanterns in Leylines. */
export function LinkTree({ mods, links, root, mode, width, height, clear = 0, cap, beside, needs, tight, hot, lit, onLight, href, onPick, quiet }: Props) {
  const [, , still] = useReducedMotionPreference();
  const dependents = links.get(root.file)!.dependents.length;
  const rootName = displayName(root.name);

  const { plan, stage, tags } = useMemo(() => {
    const room = width - clear;
    const wide = quiet ? 0.6 : 0.92;
    const per = Math.max(1, HALF.findLastIndex((w) => w * wide * 2 <= room));
    const crown = mode === "lead" ? 186 : 206;
    const feeds = needs ? links.get(root.file)!.dependsOn : [];
    const tags = new Map<string, string[]>();
    const draft = (scale: number, most: number) => {
      /** Names stay 14 pixels whatever the scale. */
      const text = 1 / (quiet ? 1 : scale);
      const plan = planTree(root.file, links, {
        mode,
        per: quiet ? Math.min(2, per) : per,
        cap: most,
        hot,
        tight,
        rank: (file) => (mods.get(file)!.iconUrl ? 0 : 50) + displayName(mods.get(file)!.name).length,
        tag: (pod: Pod) => {
          const lines = pod.more ? ["more mods"] : toLines(shortName(displayName(mods.get(pod.file!)!.name), rootName), (per === 1 ? 134 : scale < 0.85 ? 88 : 100) / text);
          tags.set(pod.id, lines);
          return Math.round((lines.length * 17 + (pod.needBy ? 18 : 0) + 9) * text);
        },
      });
      const inRow = Math.max(1, Math.floor(room / scale / 176));
      const rows = Math.ceil(feeds.length / inRow);
      // The button and the line below it need their room too.
      const under = quiet ? ROCK + rows * ROW : rows ? ROCK + rows * ROW + 108 * text : Math.max(ROCK, 118 + 112 * text);
      return { plan, inRow, under, tall: -plan.top + crown + under };
    };
    let scale = Math.min(quiet ? 1 : 1.06, Math.max(0.5, room / 2 / ENDS[per]!));
    let drawn = draft(scale, cap);
    if (height && quiet) scale = Math.min(scale, height / drawn.tall);
    else if (height) {
      // Make the picture smaller until it fits, but keep the logos easy to know at a glance: rather hang one mod fewer.
      for (let most = cap; drawn.tall * scale > height && most > 1; ) {
        if (scale > 0.76) scale = Math.max(0.76, scale - 0.03);
        else most--;
        drawn = draft(scale, most);
      }
    }
    const { plan, inRow, under, tall } = drawn;
    const h = quiet ? Math.ceil(tall * scale) : Math.max(height ?? 0, Math.ceil(tall * scale));
    const stageY = h - under * scale;
    const stage: Stage = {
      w: width,
      h,
      x: clear + room / 2,
      y: stageY,
      scale,
      clear,
      root: face(root),
      icon: (id) => (id === MORE ? { icon: null, letter: "" } : face(mods.get(id)!)),
      isles: [
        ...(clear ? (beside ?? []) : []).map((mod, i) => ({ ...face(mod), id: `go:${mod.file}`, x: (92 + Math.max(0, (width - 1420) / 2) + i * 156 - clear - room / 2) / scale, y: (h - 88 - stageY) / scale - i * 30 })),
        ...feeds.map((file, i) => {
          const row = Math.floor(i / inRow);
          const count = Math.min(inRow, feeds.length - row * inRow);
          return { ...face(mods.get(file)!), id: file, need: true, x: ((i % inRow) - (count - 1) / 2) * 176, y: ROCK + 164 + row * ROW };
        }),
      ],
    };
    return { plan, stage, tags };
  }, [mods, links, root, rootName, mode, width, height, clear, cap, beside, needs, tight, hot, quiet]);

  /* ---- the moving picture, and the links that ride on it ---- */
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<LinkScene | null>(null);
  const els = useRef(new Map<string, HTMLElement>());
  const now = useRef({ plan, stage });
  /** What was pressed last: it flies to the foot of the next tree, and the keyboard follows it. */
  const from = useRef<string | null>(null);
  /** The mods to keep lit, for a picture that is still loading. */
  const marks = useRef<ReadonlySet<string> | null>(null);
  const footRef = useRef<HTMLAnchorElement>(null);
  const [grabbed, setGrabbed] = useState(false);

  const place = useCallback((moving: Moving, { X0, G0, S }: { X0: number; G0: number; S: number }) => {
    // The last frame can come after the tree has left the page.
    if (moving.plan !== now.current.plan || !canvas.current) return;
    canvas.current.dataset.ready = "";
    const put = (id: string, x: number, y: number, seen: boolean) => {
      const el = els.current.get(id);
      if (!el) return;
      const to = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${S.toFixed(4)})`;
      if (el.style.transform !== to) el.style.transform = to;
      const shown = seen ? "1" : "0";
      if (el.style.opacity !== shown) {
        el.style.opacity = shown;
        el.style.pointerEvents = seen ? "auto" : "none";
      }
    };
    for (const s of moving.slots) {
      const rope = s.rope * s.drop + s.st + 4;
      const tilt = s.th + s.ph;
      const x = s.ax - Math.sin(s.th) * rope - Math.sin(tilt) * s.reach - 56;
      const y = s.ay + Math.cos(s.th) * rope + (Math.cos(tilt) - 1) * s.reach;
      put(s.pod.id, X0 + x * S, G0 + y * S, s.drop > 0.75);
    }
    for (const i of moving.isles) if (i.px !== undefined) put(`isle:${i.id}`, X0 + (i.px - 75) * S, G0 + (i.y - 160) * S, true);
  }, []);

  useEffect(() => {
    marks.current = hot && plan.slots.some((s) => hot.has(s.pod.id)) ? hot : null;
    scene.current?.mark(marks.current);
  }, [hot, plan]);

  useEffect(() => {
    let gone = false;
    void import("@/island/linkScene").then(({ createLinkScene }) => {
      // Without drawing, the text beside the tree says the same.
      if (gone || !canvas.current?.getContext("2d")) return;
      scene.current = createLinkScene(canvas.current, { still, place });
      void scene.current.show(now.current.plan, now.current.stage);
      scene.current.mark(marks.current);
    });
    return () => {
      gone = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [still, place]);

  useEffect(() => {
    now.current = { plan, stage };
    void scene.current?.show(plan, stage, from.current);
    if (from.current && !quiet) footRef.current?.focus({ preventScroll: true });
    from.current = null;
  }, [plan, stage, quiet]);

  useEffect(() => scene.current?.hover(lit), [lit, plan]);
  // What was lit may not be on the new tree, and a link that is gone never says the pointer left it.
  useEffect(() => onLight(null), [plan, onLight]);

  /* ---- hands ---- */
  const down = useRef<{ id: string; x: number; y: number; event: PointerEvent; dragged: boolean; touch: boolean; lit: string | null; released?: boolean } | null>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = down.current;
      if (d && !d.released && !d.dragged && !still && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) {
        d.dragged = true;
        if (now.current.plan.slots.some((s) => s.pod.id === d.id)) setGrabbed(true);
        scene.current?.grab(d.id, d.event);
      }
      scene.current?.move(e);
    };
    const up = () => {
      scene.current?.drop();
      const d = down.current;
      if (!d) return;
      d.released = true;
      // The click that may follow still needs to know.
      window.setTimeout(() => {
        if (down.current === d) down.current = null;
      }, 400);
    };
    const cancel = () => {
      scene.current?.drop();
      down.current = null;
    };
    const leave = () => scene.current?.leave();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      document.removeEventListener("pointerleave", leave);
    };
  }, [still]);

  const press = (event: React.MouseEvent<HTMLElement>, id: string, file: string, more: boolean) => {
    const d = down.current;
    down.current = null;
    if (d?.dragged) return event.preventDefault();
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    // On a touch screen the first tap shows what a mod is, and the second opens it.
    if (d?.touch && !quiet && !more && d.lit !== id) {
      event.preventDefault();
      onLight(id);
      return;
    }
    from.current = id;
    if (onPick(file, more, event.currentTarget)) event.preventDefault();
    // Only a press that swaps the tree counts. React has drawn the swap by the time this runs out.
    window.setTimeout(() => (from.current = null));
  };
  const watch = (id: string) => ({
    ref: (el: HTMLElement | null) => {
      if (el) els.current.set(id.startsWith("go:") || stage.isles.some((i) => i.id === id && i.need) ? `isle:${id}` : id, el);
    },
    draggable: false,
    prefetch: false,
    tabIndex: quiet ? -1 : undefined,
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && (!down.current?.dragged || down.current.released) && onLight(id),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && onLight(null),
    onFocus: (e: React.FocusEvent<HTMLElement>) => e.currentTarget.matches(":focus-visible") && onLight(id),
    onBlur: () => onLight(null),
  });

  const base = ART[mode === "lead" ? "l-base" : "n-base"]!;
  const [fx, fy] = at([0.5, base.face![0], base.face![1]]);
  const [sx, sy] = at([0.5, base.sign![0]!, base.sign![1]!]);
  const faceSize = base.face![2] * PX + 16;
  const [signW, signH] = [base.sign![2]! * PX, base.sign![3]! * PX];
  const nameSize = Math.min(mode === "lead" ? 37 : 34, Math.floor((signW - 14) / (rootName.length * (mode === "lead" ? 0.42 : 0.5))));

  // Read and tabbed through from the top down, left to right.
  const slots = [...plan.slots].sort((a, b) => plan.arms[a.arm]!.y + a.hy + a.rope - (plan.arms[b.arm]!.y + b.hy + b.rope) || a.hx - b.hx);

  return (
    <div
      className="lt"
      data-lit={lit || hot ? true : undefined}
      data-quiet={quiet}
      data-small={(quiet && stage.scale < 0.72) || undefined}
      style={css({ height: `${stage.h}px`, "--s": stage.scale })}
    >
      <canvas ref={canvas} aria-hidden />
      <Link
        ref={footRef}
        href={href(root.file, false)}
        prefetch={false}
        draggable={false}
        className="lt-foot"
        tabIndex={quiet ? -1 : undefined}
        style={{ transform: `translate(${stage.x}px,${stage.y}px) scale(${stage.scale})` }}
        aria-label={`${rootName}. ${neededBy(dependents)} Open it.`}
        onPointerEnter={(e) => e.pointerType === "mouse" && scene.current?.all()}
        onClick={(e) => {
          if (!e.ctrlKey && !e.metaKey && !e.shiftKey && onPick(root.file, false, e.currentTarget)) e.preventDefault();
        }}
      >
        <i className="lt-icon" style={{ left: fx - faceSize / 2, top: fy - faceSize / 2, width: faceSize, height: faceSize }} />
        <b className="lt-plate" data-plain={nameSize * stage.scale < 18 || undefined} style={{ left: sx - signW / 2, top: sy - signH / 2, width: signW, height: signH, fontSize: nameSize * stage.scale < 18 ? 14 / stage.scale : nameSize }}>
          {rootName}
        </b>
      </Link>
      <ul className="lt-pods" aria-label={`Mods that need ${rootName}`}>
        {slots.map(({ pod, reach }) => (
          <li key={pod.id} data-on={pod.id === lit || hot?.has(pod.id) || undefined}>
            <Link
              {...watch(pod.id)}
              href={href(pod.file ?? root.file, !pod.file)}
              className="lt-pod"
              aria-label={
                pod.file
                  ? `${displayName(mods.get(pod.file)!.name)}. ${needsLine(pod.file, { mods, links })}${pod.needBy ? ` ${neededBy(pod.needBy)}` : ""}`
                  : `+${pod.more} more mods need ${rootName}. Show all.`
              }
              onPointerDown={(e) => {
                if (e.button === 0) down.current = { id: pod.id, x: e.clientX, y: e.clientY, event: e.nativeEvent, dragged: false, touch: e.pointerType === "touch", lit };
              }}
              onClick={(e) => press(e, pod.id, pod.file ?? root.file, !pod.file)}
            >
              <i className="lt-hit" style={{ height: reach }} />
              <span className="lt-name">
                {tags.get(pod.id)!.join("\n")}
                {pod.needBy ? <small>{`${pod.needBy} need${pod.needBy === 1 ? "s" : ""} it`}</small> : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {stage.isles.length ? (
        <ul className="lt-isles" aria-label={needs ? `${rootName} needs` : "More main mods"}>
          {stage.isles.map((isle) => {
            const file = isle.id.replace(/^go:/, "");
            const mod = mods.get(file)!;
            const count = links.get(file)!.dependents.length;
            return (
              <li key={isle.id}>
                <Link
                  {...watch(isle.id)}
                  href={href(file, false)}
                  className="lt-pod lt-isle"
                  aria-label={`${isle.need ? "" : "Show "}${displayName(mod.name)}. ${neededBy(count)}`}
                  onPointerDown={(e) => {
                    if (e.button === 0) down.current = { id: isle.id, x: e.clientX, y: e.clientY, event: e.nativeEvent, dragged: false, touch: Boolean(isle.need) && e.pointerType === "touch", lit };
                  }}
                  onClick={(e) => press(e, isle.id, file, false)}
                >
                  <i className="lt-hit" style={{ height: 178 }} />
                  <span className="lt-name">{displayName(mod.name)}</span>
                  {isle.need ? null : <small>{countMods(count)} {count === 1 ? "needs" : "need"} it</small>}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
      {quiet || still ? null : (
        <p className="lt-play" style={{ left: stage.x, top: needs && links.get(root.file)!.dependsOn.length ? stage.h - 96 : stage.y + 118 * stage.scale }}>
          <button type="button" className="tool-btn" onClick={() => scene.current?.all()}>
            {mode === "lead" ? "Open the valve" : "Touch the trunk"}
          </button>
          {grabbed ? null : <span>{mode === "lead" ? "Or grab a machine and swing it" : "Or grab a lantern and swing it"}</span>}
        </p>
      )}
    </div>
  );
}

/** The width of an element, as soon as it is on the page and whenever it changes. */
export function useWidth() {
  const [width, setWidth] = useState(0);
  const [el, ref] = useState<HTMLElement | null>(null);
  useEffect(() => {
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, [el]);
  return [ref, width] as const;
}
