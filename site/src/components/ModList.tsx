"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import type { HoverTriggerKind } from "@/components/cards/types";
import { ModIcon } from "@/components/ModIcon";
import { MiniSchoolCrystal } from "@/components/RunestoneConduitSvg";
import { getModDescription } from "@/content/modDescriptions";
import { displayName } from "@/lib/format";
import { buildModCardMetaMap, schoolTokenVar, type ModCardMeta } from "@/lib/modMeta";
import { useModePreference, type DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mods: EnrichedMod[];
  cardMetaMap?: Map<string, ModCardMeta>;
  modeOverride?: DualityMode;
  selectedFile?: string;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null, kind?: HoverTriggerKind) => void;
  onHoverEnd?: () => void;
};

const LEAD_ROW_COLS =
  "grid-cols-[84px_minmax(220px,1.25fr)_120px_132px_104px_minmax(150px,0.9fr)]";
const LEYLINE_ROW_COLS =
  "grid-cols-[110px_minmax(220px,1.25fr)_110px_112px_minmax(220px,1.4fr)_minmax(140px,0.8fr)]";

function computePhialCount(dependentCount: number): number {
  if (dependentCount <= 0) return 1;
  return Math.min(5, Math.max(1, Math.ceil(Math.log2(dependentCount + 1) * 0.82)));
}

const ModListRow = memo(function ModListRow({
  mod,
  meta,
  mode,
  selected,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: {
  mod: EnrichedMod;
  meta: ModCardMeta;
  mode: DualityMode;
  selected: boolean;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null, kind?: HoverTriggerKind) => void;
  onHoverEnd?: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const isClient = mod.side === "client";
  const title = displayName(mod.name);
  const schoolColor = schoolTokenVar(meta.school);
  const phialsLit = computePhialCount(meta.dependentCount);

  const handleOpen = () => {
    onHoverEnd?.();
    onOpen(mod, rowRef.current?.getBoundingClientRect() ?? null, rowRef.current);
  };

  if (mode === "lead") {
    return (
      <div
        ref={rowRef}
        data-mod-file={mod.file}
        role="row"
        tabIndex={0}
        onClick={handleOpen}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            onHoverStart?.(mod, rowRef.current, "hover");
          }
        }}
        onPointerLeave={() => onHoverEnd?.()}
        onFocus={() => onHoverStart?.(mod, rowRef.current, "focus")}
        onBlur={() => onHoverEnd?.()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleOpen();
          }
        }}
        className={cn(
          "grid cursor-pointer items-center border-t border-rule text-sm transition-colors focus-visible:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
          LEAD_ROW_COLS,
          selected ? "bg-accent-soft/45" : "hover:bg-surface-alt/55",
        )}
      >
        <div role="cell" className="flex items-center gap-2 px-3.5 py-2.5 font-mono text-[11px] text-accent-text">
          <span
            data-tooltip={isClient ? "Client-only module" : "Required on client & server"}
            style={{
              backgroundColor: isClient ? "var(--wada-antwerp)" : "var(--mode-secondary)",
            }}
            className="h-2.5 w-2.5 shrink-0 rounded-full"
          />
          <span data-tooltip={`Index ${meta.index} of ${meta.total}`}>{meta.partNumber}</span>
        </div>
        <div role="cell" className="min-w-0 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="inv-slot-icon flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden border border-rule bg-surface-alt">
              <ModIcon
                name={mod.name}
                iconUrl={mod.iconUrl}
                category={mod.category}
                size={32}
                decorative
                textClassName="text-xs"
              />
            </div>
            <div className="min-w-0">
              <span className="block truncate font-medium text-foreground">{title}</span>
              <p className="truncate text-xs text-muted">{getModDescription(mod)}</p>
            </div>
          </div>
        </div>
        <div role="cell" className="truncate px-3.5 py-2.5 font-mono text-xs uppercase text-muted">
          {meta.role} · {meta.housing}
        </div>
        <div role="cell" data-tooltip={`Linked modules: ${meta.dependentCount}`} className="px-3.5 py-2.5 font-mono text-xs text-foreground">
          Linked: {meta.dependentCount}
        </div>
        <div role="cell" data-tooltip={`Version ${meta.version}`} className="truncate px-3.5 py-2.5 font-mono text-xs text-accent-text">
          {meta.version}
        </div>
        <div role="cell" className="px-3.5 py-2.5">
          <div className="flex flex-wrap gap-1">
            {mod.manual_tags.slice(0, 2).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onTagClick?.(tag);
                }}
                className="border border-rule bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent-border hover:text-accent-text"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rowRef}
      data-mod-file={mod.file}
      role="row"
      tabIndex={0}
      onClick={handleOpen}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onHoverStart?.(mod, rowRef.current, "hover");
        }
      }}
      onPointerLeave={() => onHoverEnd?.()}
      onFocus={() => onHoverStart?.(mod, rowRef.current, "focus")}
      onBlur={() => onHoverEnd?.()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      className={cn(
        "grid cursor-pointer items-center border-t border-rule text-sm transition-colors focus-visible:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
        LEYLINE_ROW_COLS,
        selected ? "bg-accent-soft/45" : "hover:bg-surface-alt/55",
      )}
    >
      <div role="cell" data-tooltip={meta.romanTooltip} className="flex items-center gap-2 px-3.5 py-2.5 font-ley-display text-sm font-semibold text-accent-text">
        <MiniSchoolCrystal school={meta.school} core={meta.role === "core"} className="h-5 w-5" />
        <span className="truncate">{meta.romanNumeral}</span>
      </div>
      <div role="cell" className="min-w-0 px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-accent-border/60 bg-surface-alt">
            <ModIcon
              name={mod.name}
              iconUrl={mod.iconUrl}
              category={mod.category}
              size={32}
              decorative
              textClassName="text-xs"
            />
          </div>
          <span className="line-clamp-1 font-ley-display text-[17px] font-semibold text-foreground">
            {title}
          </span>
        </div>
      </div>
      <div role="cell" className="px-3.5 py-2.5 font-mono text-xs">
        <span
          style={{ color: schoolColor }}
          className="inline-flex rounded-full border border-rule bg-background px-2 py-0.5 text-[11px]"
        >
          {meta.school}
        </span>
      </div>
      <div role="cell" data-tooltip={`Linked tomes: ${meta.dependentCount}`} className="flex items-center gap-2 px-3.5 py-2.5 font-mono text-xs text-muted">
        <span className="inline-flex items-end gap-[2px]">
          {Array.from({ length: 5 }, (_, idx) => {
            const lit = idx < phialsLit;
            return (
              <span
                key={idx}
                style={{
                  height: `${7 + idx * 1.3}px`,
                  backgroundColor: lit ? schoolColor : "var(--rule)",
                }}
                className={cn("w-[3px] rounded-[1px]", lit ? "opacity-90" : "opacity-35")}
              />
            );
          })}
        </span>
        <span className="tabular-nums">{meta.dependentCount}</span>
      </div>
      <div role="cell" className="min-w-0 px-3.5 py-2.5 font-ley-display not-italic text-muted">
        <span className="line-clamp-1 text-[14px]">{getModDescription(mod)}</span>
      </div>
      <div role="cell" className="px-3.5 py-2.5">
        <div className="flex flex-wrap gap-1">
          {mod.manual_tags.slice(0, 2).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onTagClick?.(tag);
              }}
              className="rounded-full border border-rule bg-background px-2 py-0.5 text-[11px] font-medium text-muted transition-colors hover:border-accent-border hover:text-accent-text"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});

export function ModList({
  mods,
  cardMetaMap,
  modeOverride,
  selectedFile,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollMargin, setScrollMargin] = useState(0);
  const [siteMode] = useModePreference();
  const mode = modeOverride ?? siteMode;

  const fallbackMetaMap = useMemo(
    () => (cardMetaMap ? null : buildModCardMetaMap(mods)),
    [cardMetaMap, mods],
  );
  const resolvedMetaMap = cardMetaMap ?? fallbackMetaMap!;

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setScrollMargin(el.offsetTop);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("resize", update);
    };
  }, []);

  const virtualizer = useWindowVirtualizer({
    count: mods.length,
    estimateSize: () => 58,
    overscan: 8,
    scrollMargin,
  });

  useEffect(() => {
    virtualizer.measure();
  }, [mods.length, virtualizer]);

  const virtualItems = virtualizer.getVirtualItems();

  return (
    <div className="overflow-hidden rounded-sm border border-rule bg-surface">
      <div className="ll-scrollbar overflow-x-auto">
        <div role="table" aria-label="Mod list" className="min-w-[840px]">
          <div
            role="rowgroup"
            className="border-b border-rule bg-surface-alt/70 font-mono text-xs text-muted"
          >
            {mode === "lead" ? (
              <div role="row" className={cn("grid", LEAD_ROW_COLS)}>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Lamp / #</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Module</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Housing</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Dial Links</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Version</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Tags</div>
              </div>
            ) : (
              <div role="row" className={cn("grid", LEYLINE_ROW_COLS)}>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Crystal / #</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Tome Entry</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">School</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Mana Phials</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Summary</div>
                <div role="columnheader" className="px-3.5 py-2.5 font-medium">Runes</div>
              </div>
            )}
          </div>

          <div
            ref={containerRef}
            role="rowgroup"
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {virtualItems.map((item) => {
              const mod = mods[item.index];
              if (!mod) return null;
              const meta = resolvedMetaMap.get(mod.file)!;
              return (
                <div
                  key={mod.file}
                  data-index={item.index}
                  ref={virtualizer.measureElement}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    transform: `translateY(${item.start - virtualizer.options.scrollMargin}px)`,
                  }}
                >
                  <ModListRow
                    mod={mod}
                    meta={meta}
                    mode={mode}
                    selected={selectedFile === mod.file}
                    onOpen={onOpen}
                    onTagClick={onTagClick}
                    onHoverStart={onHoverStart}
                    onHoverEnd={onHoverEnd}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
