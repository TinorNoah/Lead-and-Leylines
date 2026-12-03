"use client";

import { memo, useCallback, useEffect, useRef } from "react";

import { ModIcon } from "@/components/ModIcon";
import { Badge } from "@/components/ui/badge";
import { sideLabel } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mod: EnrichedMod;
  selected?: boolean;
  tiltEnabled?: boolean;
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
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);

  const rail = SIDE_RAIL[mod.side] ?? "border-l-[3px] border-l-slate";
  const sideVariant = SIDE_BADGE_VARIANT[mod.side] ?? "cossack";
  const description = mod.blurb || mod.summary || "No description provided.";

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
      const rotY = (px - 0.5) * 9;
      const rotX = (0.5 - py) * 9;

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.transform = `perspective(700px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-1px)`;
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
        "inv-slot-card group relative flex h-full min-h-[176px] w-full min-w-0 cursor-pointer flex-col gap-3 overflow-hidden rounded-sm border border-rule bg-surface p-4 text-left transition-[border-color,background-color,box-shadow,transform] duration-150 ease-out will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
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

      <div className="relative flex items-start gap-3">
        <div className="inv-slot-icon relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-rule-strong/70 bg-background">
          <ModIcon name={mod.name} iconUrl={mod.iconUrl} size={44} textClassName="text-sm" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-[17px] font-medium leading-snug text-foreground group-hover:text-accent-text">
            {mod.name}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <Badge variant={sideVariant}>{sideLabel(mod.side)}</Badge>
            <Badge variant="outline">{mod.category_title}</Badge>
          </div>
        </div>
      </div>

      <p className="relative line-clamp-2 text-[13.5px] leading-relaxed text-muted">{description}</p>

      {mod.manual_tags.length > 0 ? (
        <div className="relative mt-auto flex flex-wrap gap-1.5 pt-1">
          {mod.manual_tags.slice(0, 3).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onTagClick?.(tag);
              }}
              className="inline-flex min-h-[24px] items-center rounded-sm border border-rule bg-background px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent-border hover:text-accent-text"
            >
              #{tag}
            </button>
          ))}
        </div>
      ) : null}
    </article>
  );
});
