"use client";

import { animate, stagger } from "animejs";
import { Monitor } from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { SigilCircuitSvg } from "@/components/SigilCircuitSvg";
import { getModDescription } from "@/content/modDescriptions";
import { displayName } from "@/lib/format";
import { schoolTokenVar, type ModCardMeta } from "@/lib/modMeta";
import { useReducedMotionPreference } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

export type CardProps = {
  mod: EnrichedMod;
  meta: ModCardMeta;
  selected?: boolean;
  density?: "comfortable" | "compact";
  replaySignal?: number;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

type ActiveAnim = { pause: () => void };

/**
 * Leylines Pass-4 Card ("Sigil Circuit"):
 * A living magic circle unique to each mod rendered from deterministic `seed` + real metadata.
 * Hover/focus engages ring counter-rotation, staggered SGA rune lighting, mana trace pulse,
 * and floating glyphs (static glow only under reduced motion; zero idle animation loops).
 */
export const SigilCircuitCard = memo(function SigilCircuitCard({
  mod,
  meta,
  selected = false,
  density = "comfortable",
  replaySignal = 0,
  onOpen,
  onHoverStart,
  onHoverEnd,
}: CardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const animsRef = useRef<ActiveAnim[]>([]);
  const clickTimerRef = useRef<number | null>(null);

  const [active, setActive] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [, , reducedMotion] = useReducedMotionPreference();

  const compact = density === "compact";
  const title = displayName(mod.name);
  const description = getModDescription(mod);
  const schoolColor = schoolTokenVar(meta.school);

  const stopAnims = useCallback(() => {
    for (const anim of animsRef.current) {
      anim.pause();
    }
    animsRef.current = [];
  }, []);

  const resetVisuals = useCallback(() => {
    stopAnims();
    const stage = stageRef.current;
    if (!stage) return;
    for (const el of stage.querySelectorAll<HTMLElement | SVGElement>(
      "[data-sigil-ring-cw], [data-sigil-ring-ccw]",
    )) {
      el.style.transform = "";
    }
    for (const rune of stage.querySelectorAll<SVGElement>("[data-sigil-rune]")) {
      rune.style.opacity = "0.46";
    }
    for (const trace of stage.querySelectorAll<SVGElement>("[data-sigil-trace]")) {
      trace.style.strokeDashoffset = "0";
    }
    for (const pt of stage.querySelectorAll<SVGElement>("[data-sigil-particle]")) {
      pt.style.opacity = "0";
      pt.style.transform = "";
    }
  }, [stopAnims]);

  const startHoverMotion = useCallback(() => {
    if (reducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;

    stopAnims();

    const cw = stage.querySelectorAll<SVGElement>("[data-sigil-ring-cw]");
    const ccw = stage.querySelectorAll<SVGElement>("[data-sigil-ring-ccw]");
    const runes = stage.querySelectorAll<SVGElement>("[data-sigil-rune]");
    const traces = stage.querySelectorAll<SVGElement>("[data-sigil-trace]");
    const particles = stage.querySelectorAll<SVGElement>("[data-sigil-particle]");

    if (cw.length > 0) {
      animsRef.current.push(
        animate(cw, {
          rotate: 360,
          duration: 9500,
          ease: "linear",
          loop: true,
        }),
      );
    }
    if (ccw.length > 0) {
      animsRef.current.push(
        animate(ccw, {
          rotate: -360,
          duration: 11500,
          ease: "linear",
          loop: true,
        }),
      );
    }
    if (runes.length > 0) {
      animsRef.current.push(
        animate(runes, {
          opacity: [0.46, 1],
          duration: 280,
          delay: stagger(32),
          ease: "outCubic",
        }),
      );
    }
    if (traces.length > 0) {
      animsRef.current.push(
        animate(traces, {
          strokeDashoffset: [0, -184],
          duration: 2200,
          ease: "linear",
          loop: true,
        }),
      );
    }
    if (particles.length > 0) {
      animsRef.current.push(
        animate(particles, {
          translateY: [0, -24],
          opacity: [
            { to: 0.9, duration: 420, ease: "outSine" },
            { to: 0, duration: 950, ease: "inSine" },
          ],
          duration: 1400,
          delay: stagger(200),
          loop: true,
        }),
      );
    }
  }, [reducedMotion, stopAnims]);

  useEffect(() => {
    return () => {
      stopAnims();
      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    };
  }, [stopAnims]);

  useEffect(() => {
    if (replaySignal > 0 && !reducedMotion) {
      startHoverMotion();
      const t = window.setTimeout(() => resetVisuals(), 1300);
      return () => window.clearTimeout(t);
    }
  }, [replaySignal, reducedMotion, startHoverMotion, resetVisuals]);

  const handleOpen = useCallback(() => {
    onHoverEnd?.();
    const el = stageRef.current ?? cardRef.current;
    const rect = el?.getBoundingClientRect() ?? null;
    if (reducedMotion) {
      onOpen(mod, rect, cardRef.current);
      return;
    }
    setClicking(true);
    if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    clickTimerRef.current = window.setTimeout(() => {
      setClicking(false);
      onOpen(mod, rect, cardRef.current);
    }, 115);
  }, [mod, onHoverEnd, onOpen, reducedMotion]);

  const cardSurfaceStyle: React.CSSProperties =
    meta.role === "core"
      ? {
          background: "var(--mat-parchment-bg)",
          borderColor: selected ? "var(--mat-gold-leaf)" : "var(--mat-parchment-border)",
        }
      : meta.role === "client"
        ? {
            background: "var(--mat-ghost-bg)",
          }
        : meta.role === "library"
          ? {
              background: "var(--surface)",
            }
          : {
              background: "var(--surface)",
            };

  return (
    <article
      ref={cardRef}
      data-mod-file={mod.file}
      data-sigil-card=""
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onMouseEnter={() => {
        setActive(true);
        startHoverMotion();
        onHoverStart?.(mod, cardRef.current);
      }}
      onMouseLeave={() => {
        setActive(false);
        resetVisuals();
        onHoverEnd?.();
      }}
      onFocus={() => {
        setActive(true);
        startHoverMotion();
      }}
      onBlur={() => {
        setActive(false);
        resetVisuals();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      style={cardSurfaceStyle}
      className={cn(
        "group relative flex h-full w-full min-w-0 scroll-mt-32 cursor-pointer flex-col justify-between overflow-hidden rounded-[14px] border text-left transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        compact ? "min-h-[194px] p-3.5" : "aspect-[4/5] p-4",
        meta.role === "client"
          ? "border-dashed border-rule-strong/80 backdrop-blur-xs"
          : meta.role === "core"
            ? "shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]"
            : "border-rule hover:border-accent-border",
        selected && "ring-2 ring-accent",
      )}
    >
      {/* Core gold-leaf foil sheen on hover/focus */}
      {meta.role === "core" ? (
        <span
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(240px circle at 50% 36%, var(--mat-foil-a), var(--mat-foil-b) 55%, transparent 78%)",
          }}
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            active ? "opacity-90" : "opacity-0",
          )}
        />
      ) : null}

      {/* Top metadata header: Unique Roman numeral + School + Role badge */}
      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[11px]">
        <span
          title={meta.romanTooltip}
          className="font-ley-display text-sm font-semibold italic text-accent-text"
        >
          {meta.romanNumeral}
        </span>

        <div className="flex items-center gap-1.5">
          {meta.role === "library" ? (
            <span className="rounded-full border border-rule px-2 py-0.5 font-ley-display text-[11px] italic text-muted">
              Lore
            </span>
          ) : null}
          {meta.role === "client" ? (
            <span
              title="Client-only mod"
              aria-label="Client-only mod"
              className="inline-flex items-center rounded-full border border-antwerp/40 bg-antwerp-soft px-1.5 py-0.5 text-antwerp"
            >
              <Monitor className="h-3 w-3" aria-hidden="true" />
            </span>
          ) : null}
          <span
            title={`${meta.school} school`}
            style={{ color: meta.role === "library" ? "var(--ink-muted)" : schoolColor }}
            className="rounded-full border border-rule/80 bg-background/75 px-2 py-0.5 text-[10px] font-medium"
          >
            {meta.school}
          </span>
        </div>
      </div>

      {/* Central Living Sigil Circle + Bloomed Focus Crystal */}
      <div
        ref={stageRef}
        data-sigil-stage=""
        title={`${meta.dependentCount} dependents · ${meta.dependencyCount} upstream dependencies`}
        style={{
          transform: clicking && !reducedMotion ? "scale(1.07)" : "scale(1)",
          transition: reducedMotion ? "none" : "transform 120ms var(--ease-mode)",
        }}
        className={cn(
          "relative mx-auto flex items-center justify-center",
          compact ? "h-24 w-24" : "my-1 aspect-square w-[64%] max-w-[172px]",
        )}
      >
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${schoolColor} 0%, transparent 68%)`,
            opacity: active ? (meta.role === "library" ? 0.14 : 0.28) : 0.1,
          }}
          className="pointer-events-none absolute inset-4 rounded-full transition-opacity duration-300"
        />

        <SigilCircuitSvg
          seed={meta.seed}
          school={meta.school}
          role={meta.role}
          dependencyCount={meta.dependencyCount}
          dependentCount={meta.dependentCount}
          name={title}
          desaturated={meta.role === "library"}
          showParticles={!compact}
          className="h-full w-full"
        />

        {/* Focus crystal: circular icon centered with zero box/frame */}
        <div
          className={cn(
            "pointer-events-none absolute flex items-center justify-center overflow-hidden rounded-full",
            compact ? "h-9 w-9" : "h-11 w-11",
          )}
          style={{
            boxShadow: `0 0 14px -2px ${schoolColor}`,
          }}
        >
          <ModIcon
            name={mod.name}
            iconUrl={mod.iconUrl}
            category={mod.category}
            size={compact ? 36 : 44}
            decorative
            className="rounded-full"
            textClassName="text-xs"
          />
        </div>
      </div>

      {/* Title Plate + Clamped 2-Line Description + Single-Line Arcane Formula Footer */}
      <div className="relative z-10 space-y-1.5 text-center">
        <div>
          <h3
            className={cn(
              "line-clamp-1 font-ley-display font-semibold text-foreground transition-colors group-hover:text-accent-text",
              compact ? "text-[17px]" : "text-[19px]",
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "mt-0.5 line-clamp-2 min-h-[2.4em] font-ley-display italic text-muted",
              compact ? "text-[13px] leading-snug" : "text-[13.5px] leading-snug",
            )}
          >
            {description}
          </p>
        </div>

        {/* Single-line real arcane equation footer */}
        <div className="border-t border-rule/75 pt-1.5">
          {meta.role === "addon" && meta.parentName ? (
            <div
              title={`Addon tethered to ${meta.parentName} · ${meta.formulaFull}`}
              className="relative flex items-center justify-center gap-1.5 font-mono text-[10px] text-accent-text"
            >
              <span aria-hidden="true" className="h-px flex-1 bg-accent/55" />
              <span className="max-w-[72%] truncate">↳ {meta.parentName}</span>
              <span aria-hidden="true" className="h-px flex-1 bg-accent/55" />
            </div>
          ) : (
            <p
              title={meta.formulaFull}
              className="truncate font-mono text-[10px] text-muted"
            >
              {meta.formulaShort}
            </p>
          )}
        </div>
      </div>
    </article>
  );
});
