"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { CategoryIntro } from "@/components/mods/CategoryIntro";
import { Islet } from "@/components/mods/Islet";
import { ModCard, type OpenMod } from "@/components/ModCard";
import { usePageOffset } from "@/components/ModList";
import { fitCards } from "@/lib/cardArt";
import type { ModCardMeta } from "@/lib/modMeta";
import { useModePreference, type DualityMode } from "@/lib/preferences";
import type { CategorySummary, EnrichedMod } from "@/lib/types";

export type GroupedSection = {
  category: CategorySummary;
  groups: Array<{ name: string; mods: EnrichedMod[] }>;
};

type Props = {
  mods: EnrichedMod[];
  /** When given, cards are split under category and group headings instead of one run. */
  grouped?: GroupedSection[];
  /** The page already shows the one category as its heading. */
  hideCategory?: boolean;
  cardMetaMap: Map<string, ModCardMeta>;
  selectedFile?: string;
  onOpen: OpenMod;
  onSelectCategory: (slug: string) => void;
  onHoverStart: () => void;
};

type Row =
  | { kind: "category"; key: string; category: CategorySummary }
  | { kind: "group"; key: string; name: string; count: number }
  | { kind: "cards"; key: string; items: EnrichedMod[] };

/** Heights in blocks. Rows are measured once drawn; this only has to be close. */
const ROW = { lead: 52.4, leyline: 89, slim: 91 };

/** What each side needs besides its cards, fetched ahead so the first switch does not open on bare text. */
const LEAD = "wall rail console printer strip key key-on gate handle switch panel housing label push rack beam gear".split(" ");
const LEYLINE = "stars book button button-on socket socket-on gem channel pip".split(" ");
const OTHER_SIDE = { lead: LEYLINE, leyline: LEAD };
const preload = (names: Iterable<string>) => {
  for (const name of names) new Image().src = `/props/${name}.webp`;
};

function cardRows(mods: EnrichedMod[], cols: number, prefix: string): Row[] {
  const rows: Row[] = [];
  for (let i = 0; i < mods.length; i += cols) {
    rows.push({ kind: "cards", key: `${prefix}-${cols}-${mods[i]!.file}`, items: mods.slice(i, i + cols) });
  }
  return rows;
}

export function VirtualizedModGrid({
  mods,
  grouped,
  hideCategory = false,
  cardMetaMap,
  selectedFile,
  onOpen,
  onSelectCategory,
  onHoverStart,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode] = useModePreference();
  const [width, setWidth] = useState(1110);
  const [warm, setWarm] = useState<DualityMode>();
  const { cols, unit, slim } = fitCards(mode, width);
  const scrollMargin = usePageOffset(ref);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The lit pictures come after everything else has had its turn on the line, and only where there is a pointer to light them.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      preload(OTHER_SIDE[mode]);
      if (window.matchMedia("(hover: hover)").matches) setWarm(mode);
    }, 1500);
    // Reaching for the switch: fetch the other side's pictures of the cards on screen.
    const onReach = (event: Event) => {
      if (!(event.target as Element | null)?.closest?.('[aria-label="Switch side"]')) return;
      const name = mode === "lead" ? (window.innerWidth < 546 ? "--slim" : "--stone") : "--machine";
      const cards = [...(ref.current?.querySelectorAll<HTMLElement>(".mod-card") ?? [])];
      preload(new Set(cards.map((card) => card.style.getPropertyValue(name).slice(11, -6))));
    };
    const reaches = ["pointerover", "pointerdown", "focusin"];
    for (const type of reaches) document.addEventListener(type, onReach);
    return () => {
      window.clearTimeout(timer);
      for (const type of reaches) document.removeEventListener(type, onReach);
    };
  }, [mode]);

  const rows = useMemo(() => {
    if (!grouped) return cardRows(mods, cols, "all");
    return grouped.flatMap(({ category, groups }): Row[] => [
      ...(hideCategory ? [] : [{ kind: "category" as const, key: category.slug, category }]),
      ...groups.flatMap((group): Row[] => [
        { kind: "group", key: `${category.slug}/${group.name}`, name: group.name, count: group.mods.length },
        ...cardRows(group.mods, cols, `${category.slug}/${group.name}`),
      ]),
    ]);
  }, [mods, grouped, hideCategory, cols]);

  const virtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: (index) => {
      const { kind } = rows[index]!;
      return kind === "category" ? 170 : kind === "group" ? 60 : unit * ROW[slim ? "slim" : mode];
    },
    // Other side or other size, other heights: a new key has the row measured afresh.
    getItemKey: (index) => `${mode}-${unit}-${rows[index]!.key}`,
    overscan: 2,
    scrollMargin,
  });

  // Other side or other size: the same mods stay in view.
  const topFile = useRef<string>(undefined);
  const latest = useRef({ rows, scrollMargin });
  useLayoutEffect(() => {
    latest.current = { rows, scrollMargin };
  });
  useLayoutEffect(() => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const file = topFile.current;
    if (!file || window.scrollY < top) return;
    const index = latest.current.rows.findIndex((row) => row.kind === "cards" && row.items.some((mod) => mod.file === file));
    if (index < 0) return;
    el.style.height = `${virtualizer.getTotalSize()}px`;
    const start = virtualizer.getOffsetForIndex(index, "start");
    const item = virtualizer.measurementsCache[index];
    if (start && item) window.scrollTo({ top: top + item.start - latest.current.scrollMargin - 80, behavior: "instant" });
  }, [virtualizer, mode, unit, cols]);
  useEffect(() => {
    const line = window.scrollY + 90;
    const item = virtualizer.getVirtualItems().find(({ index, end }) => rows[index]?.kind === "cards" && end > line);
    const row = item && rows[item.index];
    topFile.current = row?.kind === "cards" ? row.items[0]!.file : undefined;
  });

  return (
    <div
      ref={ref}
      className="mod-grid"
      data-slim={slim || undefined}
      data-warm={warm === mode || undefined}
      style={{ height: virtualizer.getTotalSize(), "--u": `${unit}px` } as React.CSSProperties}
      onPointerMove={(event) => {
        // Stones lean towards the pointer.
        const card = event.pointerType === "mouse" && (event.target as Element).closest<HTMLElement>(".mod-card");
        if (!card) return;
        const box = card.parentElement!.getBoundingClientRect();
        card.style.setProperty("--ry", `${((event.clientX - box.left - card.offsetLeft) / card.offsetWidth - 0.5) * 20}deg`);
        card.style.setProperty("--rx", `${(0.5 - (event.clientY - box.top) / box.height) * 12}deg`);
      }}
    >
      {virtualizer.getVirtualItems().map((item) => {
        const row = rows[item.index];
        if (!row) return null;
        return (
          <div
            key={item.key}
            data-index={item.index}
            ref={virtualizer.measureElement}
            className="mod-grid-row"
            style={{ transform: `translateY(${item.start - scrollMargin}px)` }}
          >
            {row.kind === "category" ? (
              <div className="shelf-head">
                <Islet slug={row.category.slug} />
                <div>
                  <h2 className="mode-display">{row.category.title}</h2>
                  <p>
                    <CategoryIntro text={row.category.intro} onSelect={onSelectCategory} />
                  </p>
                </div>
              </div>
            ) : row.kind === "group" ? (
              <h3 className="shelf-group">
                {row.name} <span>{row.count}</span>
              </h3>
            ) : (
              <div className="mod-row" style={{ "--cols": cols } as React.CSSProperties}>
                {row.items.map((mod) => (
                  <ModCard
                    key={mod.file}
                    mod={mod}
                    meta={cardMetaMap.get(mod.file)}
                    selected={selectedFile === mod.file}
                    onOpen={onOpen}
                    onHoverStart={onHoverStart}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
