"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { LinkMini, LinkTree, litMod, mainMods, neededBy, needsLine, tapLine, useWidth, type LinkData } from "@/components/mods/LinkTree";
import { getModDescription } from "@/content/modDescriptions";
import { displayName } from "@/lib/format";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

const FIRST = { lead: "create.pw.toml", leyline: "ars-nouveau.pw.toml" };

type Props = LinkData & {
  mode: DualityMode;
  /** The mods the search and filters leave. */
  found: EnrichedMod[];
  /** The mod whose tree was asked for, if any. */
  from: string;
  /** A mod to light up on it. */
  focus?: string;
  /** `step` leaves a place to go Back to. */
  onFrom: (file: string, step: boolean) => void;
  onOpen: (mod: EnrichedMod, rect: DOMRect | null, el: HTMLElement) => void;
  onShowCards: () => void;
};

/** The Links view: pick a main mod, see everything that needs it. */
export function LinksView({ mods, links, mode, found, from, focus, onFrom, onOpen, onShowCards }: Props) {
  const filtering = found.length < mods.size;
  const hits = useMemo(() => new Set(found.map((m) => m.file)), [found]);
  const all = useMemo(() => mainMods({ mods, links }), [mods, links]);
  const mains = useMemo(
    () => (filtering ? all.filter((m) => hits.has(m.file) || links.get(m.file)!.dependents.some((d) => hits.has(d))) : all),
    [all, filtering, hits, links],
  );
  // While searching, start with the tree that holds the most of what was found.
  const fullest = useMemo(() => {
    const score = (m: EnrichedMod) => (hits.has(m.file) ? 1 : 0) + links.get(m.file)!.dependents.filter((d) => hits.has(d)).length;
    return mains.reduce<EnrichedMod | undefined>((top, m) => (top && score(top) >= score(m) ? top : m), undefined);
  }, [mains, hits, links]);
  const lone = found.filter((m) => !links.get(m.file)!.dependents.length && !links.get(m.file)!.dependsOn.length).length;

  const root =
    mains.find((m) => m.file === from) ??
    (filtering ? fullest : mains.find((m) => m.file === FIRST[mode])) ??
    mains[0];

  // As text, so that a key typed in the search only redraws the tree when it changes what is lit on it.
  const lights = focus || (filtering && root ? links.get(root.file)!.dependents.filter((d) => hits.has(d)).join("\n") : "");
  const hot = useMemo(() => (lights ? new Set(lights.split("\n")) : undefined), [lights]);

  const [lit, setLit] = useState<string | null>(null);
  /** The root whose tree is shown whole. */
  const [whole, setWhole] = useState("");
  const [ref, width] = useWidth();

  // A tree grows upwards: keep the foot, and the page under the reader, where it was.
  const stage = useRef<HTMLDivElement>(null);
  const footAt = () => stage.current!.querySelector(".lt-foot")!.getBoundingClientRect().top;
  const footWas = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (footWas.current !== null) window.scrollBy(0, footAt() - footWas.current);
    footWas.current = null;
  }, [whole, root?.file]);

  const strip = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>("[aria-current]")?.parentElement;
    if (el) strip.current!.scrollTo({ left: el.offsetLeft - (strip.current!.clientWidth - el.offsetWidth) / 2 });
  }, [root?.file, mains, mode]);

  if (!root) {
    return (
      <div className="lv-none">
        <p>{found.length === 1 ? `${displayName(found[0]!.name)} needs` : `These ${found.length} mods need`} no other mod, and nothing needs {found.length === 1 ? "it" : "them"}.</p>
        <button type="button" className="isl-btn" onClick={onShowCards}>
          Show {found.length === 1 ? "it as a card" : "them as cards"}
        </button>
      </div>
    );
  }

  const choose = (file: string, step = true) => {
    setLit(null);
    setWhole("");
    onFrom(file, step);
  };
  const seen = litMod(lit, mods);
  const now = seen ?? root;

  return (
    <div className="lv">
      <nav aria-label="Main mods" className="lv-pick">
        <label>
          <span>{mains.length === 1 ? "1 main mod" : `${mains.length} main mods`}</span>
          <select className="field" value={root.file} onChange={(e) => choose(e.target.value, false)}>
            {[...mains].sort((a, b) => displayName(a.name).localeCompare(displayName(b.name))).map((m) => (
              <option key={m.file} value={m.file}>
                {displayName(m.name)} ({links.get(m.file)!.dependents.length})
              </option>
            ))}
          </select>
        </label>
        <ul ref={strip}>
          {mains.map((m) => {
            const n = links.get(m.file)!.dependents.length;
            return (
              <li key={m.file}>
                <button type="button" aria-current={m === root || undefined} onClick={() => choose(m.file)} aria-label={`${displayName(m.name)}. ${neededBy(n)}`}>
                  <LinkMini mod={m} mode={mode} />
                  <span>{displayName(m.name)}</span>
                  <small>{n}</small>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="lv-head">
        <div>
          <h2 className="mode-display">{displayName(now.name)}</h2>
          <p>
            <b>{seen ? needsLine(seen.file, { mods, links }) : neededBy(links.get(root.file)!.dependents.length)}</b> {getModDescription(now)}
            {seen ? <span className="lt-tap"> {tapLine(seen.file, links)}</span> : null}
          </p>
        </div>
        <button type="button" className="tool-btn" onClick={(e) => onOpen(root, null, e.currentTarget)}>
          Open {displayName(root.name)}
        </button>
      </div>

      <div ref={stage} className="lv-stage">
        <div ref={ref} />
        {width ? (
          <LinkTree
            mods={mods}
            links={links}
            root={root}
            mode={mode}
            width={width}
            cap={whole === root.file ? Infinity : width < 700 ? 9 : 14}
            needs
            hot={hot}
            lit={lit}
            onLight={setLit}
            href={(f, more) => (more || (f !== root.file && links.get(f)!.dependents.length) ? `/mods?view=map&from=${encodeURIComponent(f)}` : `/mods?mod=${encodeURIComponent(f)}`)}
            onPick={(f, more, el) => {
              if (more && f === root.file) {
                footWas.current = footAt();
                setWhole(f);
              } else if (f !== root.file && links.get(f)!.dependents.length) {
                // Followed from high up in a tall tree, or from below the foot: bring the new one into view.
                footWas.current = Math.min(Math.max(footAt(), window.innerHeight * 0.55), window.innerHeight * 0.75);
                choose(f);
              }
              else onOpen(mods.get(f)!, (el.querySelector(".lt-icon, .lt-hit") ?? el).getBoundingClientRect(), el);
              return true;
            }}
          />
        ) : null}
      </div>

      {lone ? (
        <p className="lv-lone">
          {filtering ? `${lone} of the mods you’re looking at` : `The other ${lone === 1 ? "mod" : `${lone} mods`}`} {lone === 1 ? "needs nothing, and nothing needs it" : "need nothing, and nothing needs them"}.{" "}
          <button type="button" className="text-link" onClick={onShowCards}>
            See the mods as cards
          </button>
        </p>
      ) : null}
    </div>
  );
}
