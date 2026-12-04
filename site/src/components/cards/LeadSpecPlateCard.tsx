"use client";

import { Cpu, Database, Flame, Monitor, Shield } from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { getModDescription } from "@/content/modDescriptions";
import { getCategoryTheme } from "@/lib/categoryThemes";
import { displayName } from "@/lib/format";
import type { ModCardMeta } from "@/lib/modMeta";
import { useReducedMotionPreference } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

export type CardProps = {
  mod: EnrichedMod;
  meta: ModCardMeta;
  selected?: boolean;
  featured?: boolean;
  density?: "comfortable" | "compact";
  tiltEnabled?: boolean;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

function CategoryAccentGlyph({ kind }: { kind: ModCardMeta["categoryMetric"]["kind"] }) {
  if (kind === "weapons") return <Shield className="h-3 w-3 text-accent-text" aria-hidden="true" />;
  if (kind === "magic") return <Flame className="h-3 w-3 text-mode-secondary" aria-hidden="true" />;
  if (kind === "storage") return <Database className="h-3 w-3 text-accent-text" aria-hidden="true" />;
  return <Cpu className="h-3 w-3 text-accent-text" aria-hidden="true" />;
}

export const LeadSpecPlateCard = memo(function LeadSpecPlateCard({
  mod,
  meta,
  selected = false,
  featured = false,
  density = "comfortable",
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: CardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const slideTimerRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [slidingOut, setSlidingOut] = useState(false);
  const [, , reducedMotion] = useReducedMotionPreference();

  const compact = density === "compact";
  const categoryAccent = getCategoryTheme(mod.category, "lead").accent;
  const description = getModDescription(mod);
  const title = displayName(mod.name);
  const litSegments =
    meta.dependentCount === 0
      ? 0
      : Math.min(8, Math.max(1, Math.ceil(Math.log2(meta.dependentCount + 1) * 1.45)));

  useEffect(() => {
    return () => {
      if (slideTimerRef.current !== null) window.clearTimeout(slideTimerRef.current);
    };
  }, []);

  const handleOpen = useCallback(() => {
    onHoverEnd?.();
    const rect = cardRef.current?.getBoundingClientRect() ?? null;
    const el = cardRef.current;
    if (reducedMotion) {
      onOpen(mod, rect, el);
      return;
    }
    setSlidingOut(true);
    if (slideTimerRef.current !== null) window.clearTimeout(slideTimerRef.current);
    slideTimerRef.current = window.setTimeout(() => {
      setSlidingOut(false);
      onOpen(mod, rect, el);
    }, 110);
  }, [mod, onHoverEnd, onOpen, reducedMotion]);

  const roleStyle: React.CSSProperties =
    meta.role === "core"
      ? {
          background: "var(--mat-brass-bg)",
          borderColor: selected ? "var(--accent)" : "var(--mat-brass-border)",
          borderLeftWidth: "4px",
          borderLeftColor: categoryAccent,
        }
      : meta.role === "library"
        ? {
            background: "var(--mat-steel-bg)",
            borderColor: selected ? "var(--accent)" : "var(--mat-steel-border)",
            borderLeftWidth: "4px",
            borderLeftColor: categoryAccent,
          }
        : meta.role === "client-tweak"
          ? {
              background: "var(--mat-ghost-bg)",
              borderLeftWidth: "4px",
              borderLeftColor: categoryAccent,
            }
          : {
              background: "var(--surface)",
              borderLeftWidth: "4px",
              borderLeftColor: categoryAccent,
            };

  return (
    <article
      ref={cardRef}
      data-mod-file={mod.file}
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onPointerEnter={(event) => {
        setHovered(true);
        if (event.pointerType === "mouse") {
          onHoverStart?.(mod, cardRef.current);
        }
      }}
      onPointerLeave={() => {
        setHovered(false);
        onHoverEnd?.();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      style={roleStyle}
      className={cn(
        "lead-glint-sweep group relative flex h-full w-full min-w-0 scroll-mt-32 cursor-pointer flex-col justify-between overflow-hidden rounded-[2px] border text-left transition-[transform,box-shadow,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        !reducedMotion && "hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgba(9,11,13,0.45)]",
        slidingOut && !reducedMotion && "translate-x-3 opacity-85",
        meta.role === "client-tweak" ? "border-dashed border-rule-strong" : "border-rule",
        compact ? "min-h-[124px] gap-1.5 p-3" : featured ? "min-h-[215px] gap-3 p-4 sm:p-5" : "min-h-[215px] gap-2.5 p-4",
        selected && "ring-1 ring-accent",
      )}
    >
      {/* Top plate stamp: part number, role/featured stamp & side icon (client-only only) */}
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-rule/80 pb-1.5 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-semibold tracking-wider text-accent-text">{meta.partNumber}</span>
            {meta.role === "library" ? (
              <span className="border border-rule-strong bg-background/80 px-1 py-0.2 text-[10px] font-bold tracking-widest text-muted">
                LIB
              </span>
            ) : meta.isFeaturedLegendary ? (
              <span className="border border-accent-border bg-accent-soft px-1.5 py-0.2 text-[10px] font-semibold uppercase text-accent-text">
                Core Pillar
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {meta.role === "addon" && meta.parentModName ? (
              <span className="hidden max-w-[130px] truncate text-[10px] text-muted sm:inline" title={`Addon for ${meta.parentModName}`}>
                ↳ {meta.parentModName}
              </span>
            ) : null}
            {mod.side === "client" ? (
              <span
                title="Client-only mod"
                aria-label="Client-only mod"
                className="inline-flex items-center gap-1 border border-antwerp/40 bg-antwerp-soft px-1.5 py-0.5 text-[10px] text-antwerp"
              >
                <Monitor className="h-3 w-3" aria-hidden="true" />
              </span>
            ) : null}
          </div>
        </div>

        {/* Recessed socket + 4 corner rivets + title */}
        <div className={cn("mt-2.5 flex items-start", compact ? "gap-2.5" : "gap-3")}>
          <div
            className={cn(
              "inv-slot-icon relative flex shrink-0 items-center justify-center overflow-hidden border border-rule-strong bg-background p-0.5",
              compact ? "h-9 w-9" : "h-12 w-12",
            )}
          >
            {/* Corner rivets inside recessed socket */}
            <span aria-hidden="true" className="absolute left-0.5 top-0.5 h-1 w-1 bg-rule-strong" />
            <span aria-hidden="true" className="absolute right-0.5 top-0.5 h-1 w-1 bg-rule-strong" />
            <span aria-hidden="true" className="absolute bottom-0.5 left-0.5 h-1 w-1 bg-rule-strong" />
            <span aria-hidden="true" className="absolute bottom-0.5 right-0.5 h-1 w-1 bg-rule-strong" />
            <ModIcon
              name={mod.name}
              iconUrl={mod.iconUrl}
              category={mod.category}
              size={compact ? 34 : 46}
              decorative
              textClassName="text-xs"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                "line-clamp-2 font-lead-display font-bold uppercase tracking-wide text-foreground group-hover:text-accent-text",
                compact ? "text-[16px] leading-tight" : featured ? "text-[21px] leading-tight" : "text-[18px] leading-snug",
              )}
            >
              {title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
              <span>{mod.category_title}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-foreground/85">
                <CategoryAccentGlyph kind={meta.categoryMetric.kind} />
                <span>{meta.categoryMetric.label}</span>
              </span>
            </div>
          </div>
        </div>

        <p
          className={cn(
            "mt-2 text-muted",
            compact ? "line-clamp-2 text-[12.5px] leading-snug" : "line-clamp-3 text-[13.5px] leading-relaxed",
          )}
        >
          {description}
        </p>
      </div>

      {/* Bottom readouts: dependency load gauge + version + barcode ID strip */}
      <div className="space-y-2 border-t border-rule/80 pt-2">
        {!compact && mod.manual_tags.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {mod.manual_tags.slice(0, featured ? 4 : 3).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onTagClick?.(tag);
                }}
                className="border border-rule bg-background/75 px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted transition-colors hover:border-accent-border hover:text-accent-text"
              >
                {tag}
              </button>
            ))}
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <div
            role="img"
            aria-label={`Dependency load: ${meta.dependentCount} dependents`}
            className="flex items-center gap-1.5"
          >
            <span className="text-[10px] uppercase text-muted">LOAD</span>
            <span className="inline-flex items-center gap-0.5">
              {Array.from({ length: 8 }, (_, idx) => {
                const active = idx < litSegments;
                return (
                  <span
                    key={idx}
                    style={{
                      transitionDelay: hovered && !reducedMotion ? `${idx * 24}ms` : "0ms",
                    }}
                    className={cn(
                      "h-2.5 w-1.5 border border-rule-strong/60 transition-colors duration-150",
                      active
                        ? hovered
                          ? "bg-mode-signal border-mode-signal"
                          : "bg-accent border-accent"
                        : "bg-background/70",
                    )}
                  />
                );
              })}
            </span>
          </div>

          <span className="truncate text-[11px] text-muted">v{meta.version}</span>
        </div>

        {/* Deterministic barcode ID strip */}
        <div
          aria-hidden="true"
          className="flex h-2 items-stretch justify-between gap-px border-t border-rule/60 pt-1 opacity-55"
        >
          {meta.barcodeWidths.map((w, idx) => (
            <span
              key={idx}
              style={{ flexGrow: w }}
              className={idx % 2 === 0 ? "bg-foreground/70" : "bg-transparent"}
            />
          ))}
        </div>
      </div>
    </article>
  );
});
