"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { motion } from "motion/react";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { Badge } from "@/components/ui/badge";
import { displayName, sideLabel } from "@/lib/format";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mods: EnrichedMod[];
  mode: DualityMode;
  selectedFile?: string;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

const SIDE_DOT: Record<string, string> = {
  both: "bg-cossack",
  client: "bg-antwerp",
  server: "bg-ocher",
};

const SIDE_BADGE_VARIANT: Record<string, "cossack" | "antwerp" | "ocher"> = {
  both: "cossack",
  client: "antwerp",
  server: "ocher",
};

const ROW_COLS = "grid-cols-[minmax(200px,1.2fr)_minmax(130px,0.75fr)_96px_minmax(220px,1.5fr)_minmax(160px,0.9fr)]";

const ModListRow = memo(function ModListRow({
  mod,
  mode,
  selected,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: {
  mod: EnrichedMod;
  mode: DualityMode;
  selected: boolean;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const dot = SIDE_DOT[mod.side] ?? "bg-slate";
  const sideVariant = SIDE_BADGE_VARIANT[mod.side] ?? "cossack";

  const handleOpen = () => {
    onHoverEnd?.();
    onOpen(mod, rowRef.current?.getBoundingClientRect() ?? null);
  };

  const transition =
    mode === "lead"
      ? { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.8 }
      : { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <motion.div
      ref={rowRef}
      layout="position"
      initial={{ opacity: 0.7 }}
      animate={{ opacity: 1 }}
      transition={transition}
      role="row"
      tabIndex={0}
      onClick={handleOpen}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onHoverStart?.(mod, rowRef.current);
        }
      }}
      onPointerLeave={() => onHoverEnd?.()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      className={cn(
        "grid cursor-pointer items-center border-t border-rule text-sm transition-colors focus-visible:bg-surface-alt focus-visible:outline-none",
        ROW_COLS,
        selected ? "bg-accent-soft/45" : "hover:bg-surface-alt/55",
      )}
    >
      <div role="cell" className="min-w-0 px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className={cn("h-2 w-2 shrink-0 rounded-full", dot)} aria-hidden />
          <div className="flex h-7.5 w-7.5 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-rule bg-surface-alt">
            <ModIcon name={mod.name} iconUrl={mod.iconUrl} size={30} textClassName="text-[11px]" />
          </div>
          <span className="truncate font-medium text-foreground">{displayName(mod.name)}</span>
        </div>
      </div>
      <div role="cell" className="truncate px-3.5 py-2.5 text-muted">
        {mod.category_title}
      </div>
      <div role="cell" className="px-3.5 py-2.5">
        <Badge variant={sideVariant}>{sideLabel(mod.side)}</Badge>
      </div>
      <div role="cell" className="min-w-0 px-3.5 py-2.5 text-muted">
        <span className="line-clamp-2 text-[13px]">{mod.blurb || mod.summary || "—"}</span>
      </div>
      <div role="cell" className="px-3.5 py-2.5">
        <div className="flex flex-wrap gap-1">
          {mod.manual_tags.slice(0, 3).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onTagClick?.(tag);
              }}
              className="rounded-sm border border-rule bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent-border hover:text-accent-text"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

export function ModList({
  mods,
  mode,
  selectedFile,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollMargin, setScrollMargin] = useState(0);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setScrollMargin(el.offsetTop);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const virtualizer = useWindowVirtualizer({
    count: mods.length,
    estimateSize: () => 56,
    overscan: 8,
    scrollMargin,
  });

  useEffect(() => {
    virtualizer.measure();
  }, [mods.length, virtualizer]);

  const virtualItems = virtualizer.getVirtualItems();

  return (
    <div className="overflow-hidden rounded-sm border border-rule bg-surface">
      <div className="overflow-x-auto">
        <div role="table" aria-label="Mod list" className="min-w-[780px]">
          <div
            role="rowgroup"
            className="border-b border-rule bg-surface-alt/70 font-mono text-[11px] text-muted"
          >
            <div role="row" className={cn("grid", ROW_COLS)}>
              <div role="columnheader" className="px-3.5 py-2.5 font-medium">
                Mod
              </div>
              <div role="columnheader" className="px-3.5 py-2.5 font-medium">
                Category
              </div>
              <div role="columnheader" className="px-3.5 py-2.5 font-medium">
                Side
              </div>
              <div role="columnheader" className="px-3.5 py-2.5 font-medium">
                Summary
              </div>
              <div role="columnheader" className="px-3.5 py-2.5 font-medium">
                Tags
              </div>
            </div>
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
