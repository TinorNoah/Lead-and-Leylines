"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { ModIcon } from "@/components/ModIcon";
import { CategoryIntro } from "@/components/mods/CategoryIntro";
import { Islet } from "@/components/mods/Islet";
import { useDrag } from "@/components/mods/useDrag";
import type { Isles } from "@/island/isles";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { layOutSky, SKY_PHONE, SKY_WIDE } from "@/lib/skyLayout";
import type { CategorySummary, EnrichedMod } from "@/lib/types";

type Props = {
  categories: CategorySummary[];
  /** Mods per category in the whole pack, and with the current search and filters. */
  totals: Map<string, number>;
  counts: Map<string, number>;
  total: number;
  /** Which categories lean on each other, strongest first. */
  links: Array<[string, string, number]>;
  selected: string;
  /** The landed island's main mods. They circle it. */
  mainMods: EnrichedMod[];
  /** Something covers the page, so there is nothing to draw. */
  covered: boolean;
  onPick: (slug: string) => void;
  onOpenMod: (mod: EnrichedMod, from: DOMRect, el: HTMLElement) => void;
  onHoverMod: (mod: EnrichedMod | null, el: HTMLElement) => void;
};

/**
 * The top of the mods page: every category is an island in one sky you can slide around. Picking one flies you to it.
 * The server sends still pictures in the same places; the live islands take over one by one, or never, if WebGL is off.
 */
export function CategorySky({
  categories,
  totals,
  counts,
  total,
  links,
  selected,
  mainMods,
  covered,
  onPick,
  onOpenMod,
  onHoverMod,
}: Props) {
  const [mode] = useModePreference();
  const [, , still] = useReducedMotionPreference();
  const [hovered, setHovered] = useState("");
  const [live, setLive] = useState<ReadonlySet<string>>(new Set());
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLUListElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const islesRef = useRef<Isles | null>(null);
  const homes = useRef<Array<{ slug: string; x: number; y: number; size: number }>>([]);
  const drag = useDrag(islesRef, ".land-text");

  const spots = useMemo(() => {
    const sizes = categories.map((c) => totals.get(c.slug) ?? 0);
    const share = (field: typeof SKY_WIDE) =>
      layOutSky(sizes, field).map((s) => ({
        x: +((s.x / field.w) * 100).toFixed(3),
        y: +(((s.y - 14) / field.h) * 100).toFixed(3),
        s: +((s.size / field.w) * 100).toFixed(3),
      }));
    return { wide: share(SKY_WIDE), phone: share(SKY_PHONE) };
  }, [categories, totals]);

  const at = categories.findIndex((c) => c.slug === selected);
  const landed = categories[at];
  const before = categories[(at - 1 + categories.length) % categories.length];
  const after = categories[(at + 1) % categories.length];

  /** The islands the hovered one is tied to, as many as the sky draws. */
  const ties = useMemo(
    () => new Map(links.filter(([a, b]) => a === hovered || b === hovered).slice(0, 7).map(([a, b, n]) => [a === hovered ? b : a, n])),
    [links, hovered],
  );

  // The engine keeps one set of callbacks for its whole life, so they read the current values from here.
  const now = useRef({ selected, mode, still });
  useEffect(() => {
    now.current = { selected, mode, still };
  });

  /** Tell the engine where the page has put everything. */
  const measure = useCallback((seconds?: number) => {
    const isles = islesRef.current;
    const box = canvasRef.current?.getBoundingClientRect();
    const field = fieldRef.current;
    if (!isles || !box?.width || !field) return;
    const place = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top, size: r.width };
    };
    homes.current = [...field.children].map((el) => ({ slug: (el as HTMLElement).dataset.slug!, ...place(el) }));
    isles.lay(homes.current, Math.max(0, field.offsetWidth - box.width));
    const spot = spotRef.current;
    if (now.current.selected && spot) {
      const words = spot.previousElementSibling!.getBoundingClientRect();
      const clear = { left: words.left - box.left, right: words.right - box.left, top: words.top - box.top, bottom: words.bottom - box.top };
      isles.focus(now.current.selected, { ...place(spot), clear }, seconds);
    } else isles.focus(null, undefined, seconds);
  }, []);

  useEffect(() => {
    const holder = canvasRef.current!;
    const canvas = document.createElement("canvas");
    holder.append(canvas);
    let gone = false;
    let resized = 0;

    /** Names and circling mods follow the islands they belong to. */
    const follow = () => {
      const isles = islesRef.current;
      const field = fieldRef.current;
      if (!isles || !field) return;
      const { clientWidth: w, clientHeight: h } = holder;
      const down = Boolean(now.current.selected);
      homes.current.forEach((home, i) => {
        const button = field.children[i]?.firstElementChild as HTMLElement | undefined;
        const p = isles.project(home.slug);
        if (!button || !p) return;
        // In the sky, islands past the edge stay reachable by keyboard; focusing one slides it into view.
        const out = down && (p.depth < 20 || p.x < -p.size / 2 || p.x > w + p.size / 2 || p.y < -p.size / 2 || p.y > h);
        button.style.visibility = out || (down && home.slug === now.current.selected) ? "hidden" : "";
        button.style.transform = `translate(${(p.x - home.x).toFixed(1)}px,${(p.y - home.y + (p.size - home.size) * 0.4).toFixed(1)}px)`;
      });
      const riders = orbitRef.current?.children;
      if (!riders?.length) return;
      const main = isles.project(now.current.selected);
      if (!main) return;
      [...riders].forEach((el, i) => {
        const turn = (i / riders.length) * Math.PI * 2;
        const p = isles.project(now.current.selected, Math.cos(turn) * 17, 5 + Math.sin(i * 2.4) * 5, Math.sin(turn) * 17)!;
        const style = (el as HTMLElement).style;
        style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-50%) scale(${((p.size / main.size) ** 1.8).toFixed(3)})`;
        style.zIndex = p.front ? "3" : "1";
      });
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
        rootRef.current!.dataset.live = "";
        islesRef.current.still(now.current.still);
        measure(0);
      })
      .catch(() => canvas.remove()); // no WebGL: the still pictures stay

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(resized);
      resized = requestAnimationFrame(() => measure(0));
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
  }, [measure]);

  useEffect(() => measure(), [selected, measure]);
  useEffect(() => islesRef.current?.night(mode === "leyline"), [mode, live]);
  useEffect(() => islesRef.current?.still(still), [still, live]);
  useEffect(() => islesRef.current?.links(links), [links, live]);
  useEffect(() => islesRef.current?.hover(hovered), [hovered]);
  useEffect(() => {
    islesRef.current?.empty(new Set(categories.filter((c) => !counts.get(c.slug)).map((c) => c.slug)));
  }, [categories, counts, live]);

  return (
    <section
      ref={rootRef}
      className="sky"
      aria-labelledby="mods-title"
      data-landed={landed ? "" : undefined}
      {...drag}
    >
      <div ref={canvasRef} className="sky-air" data-off={covered ? "" : undefined} aria-hidden />
      <div className="sky-head">
        <h1 id="mods-title" className="mode-display">
          {total} mods, {categories.length} islands
        </h1>
        <p>
          Each island is one kind of mod. <span className="sky-wide">Pick one and fly to it.</span>
          <span className="sky-slide">Slide across and pick one.</span>
        </p>
      </div>
      <div className="sky-window">
        <ul ref={fieldRef} className="sky-field">
          {categories.map((category, i) => {
            const count = counts.get(category.slug) ?? 0;
            const tied = ties.get(category.slug);
            const [wide, phone] = [spots.wide[i]!, spots.phone[i]!];
            return (
              <li
                key={category.slug}
                data-slug={category.slug}
                data-tie={tied ? "" : hovered && ties.size && hovered !== category.slug ? "none" : undefined}
                style={
                  { "--x": wide.x, "--y": wide.y, "--s": wide.s, "--px": phone.x, "--py": phone.y, "--ps": phone.s } as CSSProperties
                }
              >
                <button
                  type="button"
                  aria-pressed={selected === category.slug}
                  aria-label={`${category.title}, ${count} mods`}
                  data-empty={count === 0 ? "" : undefined}
                  data-live={live.has(category.slug) ? "" : undefined}
                  onClick={() => onPick(category.slug)}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(category.slug)}
                  onPointerLeave={() => setHovered("")}
                  onFocus={(event) => {
                    if (!event.currentTarget.matches(":focus-visible")) return;
                    setHovered(category.slug);
                    if (!selected) islesRef.current?.reveal(homes.current[i]?.x ?? 0);
                  }}
                  onBlur={() => setHovered("")}
                >
                  <Islet slug={category.slug} turn={hovered === category.slug && !live.has(category.slug)} />
                  <span className="sky-name">
                    <b>{category.title}</b> {tied ? `${tied} ${tied === 1 ? "link" : "links"}` : count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {landed ? (
        <>
          <div ref={orbitRef} className="orbit" aria-hidden key={landed.slug}>
            {live.has(landed.slug)
              ? mainMods.map((mod) => (
                  <button
                    key={mod.file}
                    type="button"
                    tabIndex={-1}
                    className="item-slot"
                    onClick={(e) => onOpenMod(mod, e.currentTarget.getBoundingClientRect(), e.currentTarget)}
                    onPointerEnter={(e) => onHoverMod(mod, e.currentTarget)}
                    onPointerLeave={(e) => onHoverMod(null, e.currentTarget)}
                  >
                    <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={40} decorative />
                  </button>
                ))
              : null}
          </div>
          <div className="land">
            <div className="land-text">
              <h2 className="mode-display">{landed.title}</h2>
              <p>
                <CategoryIntro text={landed.intro} onSelect={onPick} />
              </p>
              <div className="land-nav">
                <button type="button" className="isl-btn" onClick={() => onPick("")}>
                  All islands
                </button>
                <button type="button" className="isl-btn alt" aria-label={`Fly to ${before!.title}`} onClick={() => onPick(before!.slug)}>
                  <ChevronLeft aria-hidden /> <span>{before!.title}</span>
                </button>
                <button type="button" className="isl-btn alt" aria-label={`Fly to ${after!.title}`} onClick={() => onPick(after!.slug)}>
                  <span>{after!.title}</span> <ChevronRight aria-hidden />
                </button>
              </div>
            </div>
            <div ref={spotRef} className="land-spot">
              {live.has(landed.slug) ? null : <Islet key={landed.slug} slug={landed.slug} turn />}
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}
