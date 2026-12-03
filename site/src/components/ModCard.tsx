"use client";

import { memo, useCallback, useEffect, useRef } from "react";

import { ModIcon } from "@/components/ModIcon";
import { Badge } from "@/components/ui/badge";
import { displayName, sideLabel } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

export type CardDensity = "comfortable" | "compact";

type Props = {
  mod: EnrichedMod;
  selected?: boolean;
  tiltEnabled?: boolean;
  density?: CardDensity;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

const SIDE_RAIL: Record<string, string> = {
  both: "border-l-[3px] border-l-cossack",
  client: "border-l-[3px] border-l-antwerp",
  server: "border-l-[3px] border-l-ocher",
};

const SIDE_BADGE_VARIANT: Record<string, "cossack" | "antwerp" | "ocher"> = {
  both: "cossack",
  client: "antwerp",
  server: "ocher",
};

export const ModCard = memo(function ModCard({
  mod,
  selected,
  tiltEnabled = true,
  density = "comfortable",
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);

  const compact = density === "compact";
  const rail = SIDE_RAIL[mod.side] ?? "border-l-[3px] border-l-slate";
  const sideVariant = SIDE_BADGE_VARIANT[mod.side] ?? "cossack";
  const description = mod.blurb || mod.summary || "No description provided.";
  const title = displayName(mod.name);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!tiltEnabled || event.pointerType !== "mouse" || !cardRef.current) return;
      const el = cardRef.current;
      const rect = el.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
      const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
      // Subtle max ~4deg tilt + raised lift
      const rotY = (px - 0.5) * 8;
      const rotX = (0.5 - py) * 8;

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.transform = `perspective(700px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
    },
    [tiltEnabled],
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
    onHoverEnd?.();
  }, [onHoverEnd]);

  const handlePointerEnter = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === "mouse") {
        onHoverStart?.(mod, cardRef.current);
      }
    },
    [mod, onHoverStart],
  );

  const handleOpen = useCallback(() => {
    onHoverEnd?.();
    onOpen(mod, cardRef.current?.getBoundingClientRect() ?? null);
  }, [mod, onHoverEnd, onOpen]);

  return (
    <article
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      className={cn(
        "inv-slot-card group relative flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-sm border border-rule bg-surface text-left transition-[border-color,background-color,box-shadow,transform] duration-150 ease-out will-change-transform hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        compact ? "min-h-[102px] gap-1 px-2.5 py-2" : "min-h-[184px] gap-3 p-4",
        rail,
        selected
          ? "border-accent bg-accent-soft/45"
          : "hover:border-accent-border hover:bg-surface-alt/50",
      )}
    >
      {/* Dynamic pointer specular sheen (fine pointer hover) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx, 50%) var(--my, 35%), var(--accent-soft), transparent 72%)",
        }}
      />

      {/* Corner rivets / rune ticks */}
      <span aria-hidden className="pointer-events-none absolute right-2 top-2 h-1 w-1 rounded-full bg-rule-strong/65 group-hover:bg-accent" />
      <span aria-hidden className="pointer-events-none absolute bottom-2 right-2 h-1 w-1 rounded-full bg-rule-strong/65 group-hover:bg-accent" />

      <div className={cn("relative flex items-start", compact ? "gap-2" : "gap-3")}>
        <div
          className={cn(
            "inv-slot-icon relative flex shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-rule-strong/70 bg-background",
            compact ? "h-7 w-7" : "h-11 w-11",
          )}
        >
          <ModIcon
            name={mod.name}
            iconUrl={mod.iconUrl}
            size={compact ? 28 : 44}
            textClassName={compact ? "text-[11px]" : "text-sm"}
          />
        </div>

        <div className="min-w-0 flex-1 pr-2">
          <h3
            className={cn(
              "line-clamp-2 font-display font-medium text-foreground group-hover:text-accent-text",
              compact ? "text-[14.5px] leading-tight" : "text-[17px] leading-snug",
            )}
          >
            {title}
          </h3>
          <div
            className={cn(
              "flex flex-wrap items-center gap-1",
              compact ? "mt-0.5" : "mt-1.5 gap-1.5",
            )}
          >
            <Badge variant={sideVariant} className={compact ? "px-1.5 py-0 text-[10px]" : undefined}>
              {sideLabel(mod.side)}
            </Badge>
            <Badge variant="outline" className={compact ? "px-1.5 py-0 text-[10px]" : undefined}>
              {mod.category_title}
            </Badge>
          </div>
        </div>
      </div>

      <p
        className={cn(
          "relative text-muted",
          compact ? "line-clamp-1 text-[12px] leading-snug" : "line-clamp-2 text-[13.5px] leading-relaxed",
        )}
      >
        {description}
      </p>

      {mod.manual_tags.length > 0 ? (
        <div
          className={cn(
            "relative mt-auto flex gap-1.5",
            compact ? "flex-nowrap overflow-hidden pt-0.5" : "flex-wrap pt-1",
          )}
        >
          {mod.manual_tags.slice(0, 3).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onTagClick?.(tag);
              }}
              className={cn(
                "inline-flex min-h-[24px] shrink-0 items-center rounded-sm border border-rule bg-background font-mono text-[11px] text-muted transition-colors hover:border-accent-border hover:text-accent-text",
                compact ? "px-1.5 py-0" : "px-2 py-0.5",
              )}
            >
              #{tag}
            </button>
          ))}
        </div>
      ) : null}
    </article>
  );
});
