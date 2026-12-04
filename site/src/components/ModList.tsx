"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { Badge } from "@/components/ui/badge";
import { getModDescription } from "@/content/modDescriptions";
import { getCategoryTheme } from "@/lib/categoryThemes";
import { displayName } from "@/lib/format";
import { useModePreference } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mods: EnrichedMod[];
  selectedFile?: string;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

const EXCEPTION_BADGE: Record<string, { label: string; variant: "antwerp" | "ocher" }> = {
  client: { label: "client-only", variant: "antwerp" },
  server: { label: "server-only", variant: "ocher" },
};

const ROW_COLS = "grid-cols-[minmax(220px,1.3fr)_minmax(130px,0.75fr)_104px_minmax(220px,1.5fr)_minmax(150px,0.85fr)]";

const ModListRow = memo(function ModListRow({
  mod,
  selected,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: {
  mod: EnrichedMod;
  selected: boolean;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [mode] = useModePreference();
  const catColor = getCategoryTheme(mod.category, mode).accent;
  const sideException = EXCEPTION_BADGE[mod.side];

  const handleOpen = () => {
    onHoverEnd?.();
    onOpen(mod, rowRef.current?.getBoundingClientRect() ?? null, rowRef.current);
  };

  return (
    <div
      ref={rowRef}
      data-mod-file={mod.file}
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
        "grid cursor-pointer items-center border-t border-rule text-sm transition-colors focus-visible:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
        ROW_COLS,
        selected ? "bg-accent-soft/45" : "hover:bg-surface-alt/55",
      )}
    >
      <div role="cell" className="min-w-0 px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: catColor }}
            aria-hidden
          />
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
          <span className="line-clamp-2 font-medium text-foreground">{displayName(mod.name)}</span>
        </div>
      </div>
      <div role="cell" className="truncate px-3.5 py-2.5 text-muted">
        {mod.category_title}
      </div>
      <div role="cell" className="px-3.5 py-2.5">
        {sideException ? (
          <Badge variant={sideException.variant} className="text-xs">
            {sideException.label}
          </Badge>
        ) : (
          <span className="font-mono text-xs text-muted">—</span>
        )}
      </div>
      <div role="cell" className="min-w-0 px-3.5 py-2.5 text-muted">
        <span className="line-clamp-3 text-[14px]">{getModDescription(mod)}</span>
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
              className="rounded-sm border border-rule bg-background px-2 py-0.5 text-xs font-medium text-muted transition-colors hover:border-accent-border hover:text-accent-text"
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
      <div className="overflow-x-auto">
        <div role="table" aria-label="Mod list" className="min-w-[780px]">
          <div
            role="rowgroup"
            className="border-b border-rule bg-surface-alt/70 font-mono text-xs text-muted"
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
