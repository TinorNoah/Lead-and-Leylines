"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import { ModIcon } from "@/components/ModIcon";
import { VOXEL, type Shaft, type ShaftLayer } from "@/island/shaft";
import { getCategoryTheme } from "@/lib/categoryThemes";
import { displayName } from "@/lib/format";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { computeRangeDiff, type ModStub, type ReleaseHistoryEntry } from "@/lib/releaseDiff";
import type { EnrichedMod } from "@/lib/types";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  modsByFile: Map<string, EnrichedMod>;
  onSelectMod: (mod: EnrichedMod, triggerEl?: HTMLElement | null) => void;
};

const FIRST_SHOWN = 12;
const LONG_DATE = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

const count = (n: number) => `${n} ${n === 1 ? "mod" : "mods"}`;
const series = (version: string) => version.split(".").slice(0, 2).join(".");
const byCategory = (a: ModStub, b: ModStub) =>
  a.category_title.localeCompare(b.category_title) || a.name.localeCompare(b.name);

/** Blocks each ore needs, side to side. */
const CELL = 7;
const MAX_ROWS = 6;

type Slab = ShaftLayer & { entry: ReleaseHistoryEntry; mods: ModStub[] };

/** Thicker layers changed more mods. Every ore is a mod that came in; every hole is one that went. */
function digLayers(newestFirst: ReleaseHistoryEntry[], width: number, below: number): Slab[] {
  const grounds = [...new Set(newestFirst.map((e) => series(e.version)))];
  // The strip on the left is kept for the version's sign.
  const sign = width < 520 ? 17 : 27;
  const cols = Math.max(1, Math.floor((width / VOXEL - sign - 7) / CELL));
  let top = 0;
  return newestFirst.map((entry, index) => {
    const things = [...entry.added, ...entry.removed];
    const rows = Math.min(MAX_ROWS, Math.ceil(things.length / cols));
    const blocks = rows ? Math.max(12, rows * CELL + 4) : 8;
    // The newest carries the grass. Under the oldest there is only bedrock, as far as you can see.
    const h = (blocks + (index === newestFirst.length - 1 ? 8 + Math.ceil(below / VOXEL) : index ? 0 : 5)) * VOXEL;
    const room = rows * cols;
    // A crowded layer keeps some holes instead of filling up with ores alone.
    const holesShown = Math.min(entry.removed.length, Math.max(room - entry.added.length, Math.floor(room / 4)));
    const mods = entry.added.slice(0, room - holesShown);
    const at = (i: number): [number, number] => {
      const row = Math.floor(i / cols);
      const nudge = ((i * 7 + index * 3) % 3) - 1;
      return [sign + 3 + (i % cols) * CELL + (row % 2) + nudge, Math.max(3, h / VOXEL - (index ? 6 : 11) - row * CELL)];
    };
    const slab = {
      entry,
      mods,
      top,
      h,
      ground: grounds.indexOf(series(entry.version)),
      ores: mods.map((mod, i): [number, number, number] => [...at(i), parseInt(getCategoryTheme(mod.category).accent.slice(1), 16)]),
      holes: Array.from({ length: holesShown }, (_, i) => at(mods.length + i)),
    };
    top += h;
    return slab;
  });
}

function changeText(entry: ReleaseHistoryEntry, isFirst: boolean) {
  if (isFirst) return `${count(entry.modCount)}, oldest`;
  const parts = [];
  if (entry.added.length) parts.push(`${entry.added.length} added`);
  if (entry.removed.length) parts.push(`${entry.removed.length} removed`);
  return parts.join(", ") || "Same mods";
}

function ModRows({
  title,
  mods,
  filtering,
  modsByFile,
  onPick,
}: {
  title: string;
  mods: ModStub[];
  filtering: boolean;
  modsByFile: Map<string, EnrichedMod>;
  onPick: (mod: EnrichedMod) => void;
}) {
  const [all, setAll] = useState(false);
  if (!mods.length) return null;
  const shown = all || filtering ? mods : mods.slice(0, FIRST_SHOWN);

  return (
    <section>
      <h4>
        <span className="mode-display">{title}</span> {count(mods.length)}
      </h4>
      <ul>
        {shown.map((stub) => {
          const mod = modsByFile.get(stub.file);
          const row = (
            <>
              <span className="slot">
                <ModIcon name={stub.name} iconUrl={mod?.iconUrl ?? null} category={stub.category} size={36} decorative />
              </span>
              <span>
                <b>{displayName(stub.name)}</b>
                <small>
                  {stub.category_title}
                  {stub.side === "both" || stub.side === stub.category ? "" : `, ${stub.side} only`}
                </small>
              </span>
            </>
          );
          return (
            <li key={stub.file}>
              {mod ? (
                <button type="button" className="mod-row-link" onClick={() => onPick(mod)}>
                  {row}
                </button>
              ) : (
                <div className="mod-row-link">{row}</div>
              )}
            </li>
          );
        })}
      </ul>
      {shown.length < mods.length ? (
        <button type="button" className="text-btn" onClick={() => setAll(true)}>
          Show all {mods.length}
        </button>
      ) : null}
    </section>
  );
}

/** Everything inside one layer: which mods came and went since an older version. */
function Changes({
  entries,
  entry,
  modsByFile,
  onPick,
}: {
  entries: ReleaseHistoryEntry[];
  entry: ReleaseHistoryEntry;
  modsByFile: Map<string, EnrichedMod>;
  onPick: (mod: EnrichedMod) => void;
}) {
  const older = entries.slice(0, entries.indexOf(entry)).reverse();
  const [fromTag, setFromTag] = useState(older[0]?.tag ?? entry.tag);
  const [text, setText] = useState("");
  const diff = useMemo(() => computeRangeDiff(entries, fromTag, entry.tag)!, [entries, fromTag, entry.tag]);

  const query = text.trim().toLowerCase();
  const find = (mods: ModStub[]) =>
    mods
      .filter((m) => `${m.name} ${m.category_title}`.toLowerCase().includes(query))
      .sort(byCategory);
  const added = find(diff.added);
  const removed = find(diff.removed);
  const total = diff.added.length + diff.removed.length;

  return (
    <>
      <h3 className="ver">{entry.tag}</h3>
      <p>
        {LONG_DATE.format(new Date(entry.date))}, {count(entry.modCount)} in the pack.{" "}
        <a href={entry.url} target="_blank" rel="noreferrer">
          Read the notes on GitHub
        </a>
      </p>

      {older.length ? (
        <div className="rel-tools">
          <label>
            Compared with{" "}
            <select className="field" value={fromTag} onChange={(e) => setFromTag(e.target.value)}>
              {older.map((e) => (
                <option key={e.tag} value={e.tag}>
                  {e.tag}
                </option>
              ))}
            </select>
          </label>
          {total > FIRST_SHOWN ? (
            <input
              type="search"
              className="field"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Find a mod in this list"
              aria-label="Find a mod in this list"
            />
          ) : null}
        </div>
      ) : (
        <p className="rel-same">This is the oldest version with a saved mod list, so there is nothing to compare it with.</p>
      )}

      <ModRows
        key={`added-${fromTag}`}
        title="Added"
        mods={added}
        filtering={Boolean(query)}
        modsByFile={modsByFile}
        onPick={onPick}
      />
      <ModRows
        key={`removed-${fromTag}`}
        title="Removed"
        mods={removed}
        filtering={Boolean(query)}
        modsByFile={modsByFile}
        onPick={onPick}
      />
      {older.length && !added.length && !removed.length ? (
        <p className="rel-same">
          {query
            ? `Nothing here matches “${text.trim()}”.`
            : `${entry.tag} has the same mods as ${fromTag}. The notes on GitHub say what else changed.`}
        </p>
      ) : null}
      {older.length ? (
        <p className="rel-foot">Mods that only moved to a newer version are not listed here.</p>
      ) : null}
    </>
  );
}

/** The way down: the page scrolls through every version while a lift keeps level with the one you are at. */
function Mine({
  layers,
  current,
  onReach,
  modsByFile,
  onPick,
}: {
  layers: ReleaseHistoryEntry[];
  current: string;
  onReach: (tag: string) => void;
  modsByFile: Map<string, EnrichedMod>;
  onPick: (mod: EnrichedMod) => void;
}) {
  const [mode] = useModePreference();
  const [, , still] = useReducedMotionPreference();
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [live, setLive] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const airRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const shaftRef = useRef<Shaft | null>(null);
  const settle = useRef(0);

  const slabs = useMemo(() => (size.w ? digLayers(layers, size.w, size.h) : []), [layers, size.w, size.h]);
  /** Where the lift hangs: the version level with this line is the one you are at. */
  const line = Math.round(size.h * (size.h < 520 ? 0.5 : 0.36));
  const deep = (slabs.at(-1)?.top ?? 0) + 40;

  const now = useRef({ mode, still, line });
  useEffect(() => {
    now.current = { mode, still, line };
  });

  // Names and wall move together: both are placed from the same scroll position in the same frame.
  const follow = useCallback(() => {
    const down = scrollRef.current?.scrollTop ?? 0;
    if (listRef.current) listRef.current.style.transform = `translateY(${now.current.line - down}px)`;
    return down;
  }, []);

  useEffect(() => {
    const air = airRef.current!;
    const canvas = document.createElement("canvas");
    air.append(canvas);
    let gone = false;
    import("@/island/shaft")
      .then(({ createShaft }) => {
        if (gone) return;
        shaftRef.current = createShaft(canvas, {
          night: now.current.mode === "leyline",
          still: now.current.still,
          onFrame: follow,
        });
        setLive(true);
      })
      .catch(() => canvas.remove()); // no WebGL: the layers are plain slabs
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry!.contentRect;
      setSize((old) => (old.w === w && old.h === h ? old : { w, h }));
    });
    observer.observe(air);
    return () => {
      gone = true;
      observer.disconnect();
      window.clearTimeout(settle.current);
      shaftRef.current?.dispose();
      shaftRef.current = null;
      canvas.remove();
    };
  }, [follow]);

  useEffect(() => {
    follow();
    if (slabs.length) shaftRef.current?.lay(slabs, line);
  }, [slabs, line, live, follow]);
  useEffect(() => shaftRef.current?.night(mode === "leyline"), [mode, live]);
  useEffect(() => shaftRef.current?.still(still), [still, live]);

  const go = (index: number) => {
    const slab = slabs[index];
    if (!slab) return;
    scrollRef.current?.scrollTo({ top: Math.min(slab.top + 20, deep), behavior: still ? "instant" : "smooth" });
  };

  const onScroll = () => {
    shaftRef.current?.wake();
    const down = follow();
    rootRef.current?.toggleAttribute("data-below", down > 40);
    // Read out a version once the lift slows down, not every one it passes.
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const at = slabs.findLast((s) => s.top <= down + 12);
      if (at) onReach(at.entry.tag);
    }, 110);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    const target = event.target as HTMLElement;
    if (!step || !target.classList.contains("layer")) return;
    event.preventDefault();
    const all = [...event.currentTarget.querySelectorAll<HTMLElement>(".layer")];
    all[all.indexOf(target) + step]?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={rootRef}
      className="mine"
      data-live={live ? "" : undefined}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        shaftRef.current?.pointer([e.clientX - r.left, e.clientY - r.top]);
      }}
      onPointerLeave={() => shaftRef.current?.pointer(null)}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        shaftRef.current?.knock(e.clientX - r.left, e.clientY - r.top);
      }}
    >
      <div ref={airRef} className="mine-air" aria-hidden />
      <div ref={scrollRef} className="mine-scroll" onScroll={onScroll}>
        <div style={{ height: deep + size.h }}>
          <div className="mine-view" style={{ height: size.h }}>
            <ol ref={listRef} onKeyDown={onKeyDown}>
              {slabs.map(({ entry, top, h, ores, mods, ground }, i) => (
                <li key={entry.tag} style={{ top, height: h }} data-ground={Math.min(2, ground)}>
                  <button
                    type="button"
                    className="layer"
                    aria-current={entry.tag === current ? "true" : undefined}
                    onClick={() => go(i)}
                    onFocus={(e) => e.currentTarget.matches(":focus-visible") && go(i)}
                  >
                    <span className="layer-text">
                      <strong className="ver">{entry.tag}</strong>
                      <span>{changeText(entry, i === slabs.length - 1)}</span>
                    </span>
                  </button>
                  {ores.map(([x, y, colour], k) => {
                    const stub = mods[k]!;
                    const mod = modsByFile.get(stub.file);
                    return (
                      <button
                        key={stub.file}
                        type="button"
                        tabIndex={-1}
                        aria-hidden
                        className="ore"
                        disabled={!mod}
                        style={{ left: (x - 2) * VOXEL, top: h - (y + 3) * VOXEL, "--block": `#${colour.toString(16).padStart(6, "0")}` } as CSSProperties}
                        onClick={() => mod && onPick(mod)}
                      >
                        <span>{displayName(stub.name)}</span>
                      </button>
                    );
                  })}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReleaseTimeline({ open, onOpenChange, modsByFile, onSelectMod }: Props) {
  const [entries, setEntries] = useState<ReleaseHistoryEntry[]>([]);
  const [failed, setFailed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open || failed || entries.length > 0) return;
    let cancelled = false;
    fetch("/api/releases")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as { entries: ReleaseHistoryEntry[] };
      })
      .then((data) => {
        if (cancelled) return;
        if (data.entries?.length) setEntries(data.entries);
        else setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, failed, entries.length]);

  const layers = useMemo(() => [...entries].reverse(), [entries]);
  const current = picked ?? layers[0]?.tag ?? "";
  const entry = layers.find((e) => e.tag === current);

  // The next visit starts at the newest layer again.
  const change = (next: boolean) => {
    onOpenChange(next);
    if (!next) setPicked(null);
  };

  const onPick = (mod: EnrichedMod) => {
    change(false);
    onSelectMod(mod, openerRef.current?.isConnected ? openerRef.current : null);
  };

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Portal>
        <Dialog.Overlay className="pane-shade" />
        <Dialog.Content
          className="pane rel"
          onOpenAutoFocus={() => {
            openerRef.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus({ preventScroll: true });
          }}
        >
          <header>
            <div>
              <Dialog.Title className="mode-display">What changed</Dialog.Title>
              <Dialog.Description>
                Scroll down through every version. Each ore is a mod that came in, each hole is one that went.
              </Dialog.Description>
            </div>
            <Dialog.Close aria-label="Close the changelog" className="pane-close">
              <X aria-hidden />
            </Dialog.Close>
          </header>

          {failed ? (
            <div className="rel-wait" role="alert">
              <p>The version list did not load.</p>
              <button type="button" className="isl-btn" onClick={() => setFailed(false)}>
                Try again
              </button>
            </div>
          ) : !layers.length ? (
            <p className="rel-wait" role="status">
              Loading the versions
            </p>
          ) : (
            <div className="rel-body">
              <Mine layers={layers} current={current} onReach={setPicked} modsByFile={modsByFile} onPick={onPick} />
              {entry ? (
                <div className="rel-open" key={entry.tag}>
                  <Changes entries={entries} entry={entry} modsByFile={modsByFile} onPick={onPick} />
                </div>
              ) : null}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
