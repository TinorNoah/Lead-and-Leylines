"use client";

import { Monitor } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { CardProps } from "@/components/cards/types";
import { ModIcon } from "@/components/ModIcon";
import {
  ManaVialsSvg,
  MiniSchoolCrystal,
  RunestoneConduitSvg,
} from "@/components/RunestoneConduitSvg";
import { getModDescription } from "@/content/modDescriptions";
import { getSlabClipPath } from "@/data/runestone-templates";
import { loadAnime } from "@/lib/anime";
import { displayName } from "@/lib/format";
import { schoolTokenVar } from "@/lib/modMeta";
import { useReducedMotionPreference } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type ActiveAnim = { pause: () => void };

/**
 * Leylines Pass-6 Card ("Runestone Conduit v2"):
 * Chipped-corner carved moonstone/obsidian slab with bevelled SGA border, low-opacity stone grain,
 * radial/organic school groove silhouettes, 1.5x faceted school crystal, 1-5 glass mana vials in bottom row,
 * SGA-to-Latin incantation decode, upright serif description, and formula footer.
 */
export const RunestoneConduitCard = memo(function RunestoneConduitCard({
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
  const crystalRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<ActiveAnim | null>(null);
  const animsRef = useRef<ActiveAnim[]>([]);
  const waapiAnimsRef = useRef<Array<{ cancel: () => void }>>([]);
  const decodeTimerRef = useRef<number | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressFiredRef = useRef(false);
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);

  const [active, setActive] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [decodedCount, setDecodedCount] = useState(0);
  const [, , reducedMotion] = useReducedMotionPreference();

  const compact = density === "compact";
  const title = displayName(mod.name);
  const description = getModDescription(mod);
  const schoolColor = schoolTokenVar(meta.school);
  const isCore = meta.role === "core";
  const isLibrary = meta.role === "library";
  const isClient = meta.role === "client";
  const slabClip = getSlabClipPath(meta.seed);

  const incantationChars = useMemo(() => {
    const clean = title.slice(0, 22);
    return [...clean];
  }, [title]);

  const clearLongPress = useCallback(() => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    touchOriginRef.current = null;
  }, []);

  const hoverTokenRef = useRef(0);

  const stopAnims = useCallback(() => {
    hoverTokenRef.current += 1;
    for (const a of animsRef.current) a.pause();
    animsRef.current = [];
    for (const w of waapiAnimsRef.current) w.cancel();
    waapiAnimsRef.current = [];
    orbitRef.current?.pause();
    orbitRef.current = null;
    if (decodeTimerRef.current !== null) {
      window.clearInterval(decodeTimerRef.current);
      decodeTimerRef.current = null;
    }
  }, []);

  const resetVisuals = useCallback(() => {
    stopAnims();
    setDecodedCount(0);
    const card = cardRef.current;
    if (!card || reducedMotion) return;
    for (const path of card.querySelectorAll<SVGPathElement>(
      "[data-conduit-flow], [data-conduit-glow]",
    )) {
      const len = Number(path.dataset.len ?? "140");
      path.style.strokeDashoffset = String(len);
      path.style.opacity = "0";
      path.style.willChange = "";
    }
    const orbit = card.querySelector<SVGGElement>("[data-orbit-ring]");
    if (orbit) {
      orbit.style.transform = "";
      orbit.style.willChange = "";
    }
    if (crystalRef.current) {
      crystalRef.current.style.willChange = "";
    }
    for (const vial of card.querySelectorAll<SVGPathElement>("[data-phial-fill]")) {
      vial.style.transform = "";
      vial.style.willChange = "";
    }
  }, [reducedMotion, stopAnims]);

  const startHoverMotion = useCallback(() => {
    if (reducedMotion) {
      setDecodedCount(incantationChars.length);
      return;
    }
    const card = cardRef.current;
    if (!card) return;

    stopAnims();
    const token = hoverTokenRef.current;

    // 5. SGA incantation decodes letter by letter into readable Latin
    let step = 0;
    setDecodedCount(0);
    decodeTimerRef.current = window.setInterval(() => {
      step += 1;
      setDecodedCount(step);
      if (step >= incantationChars.length && decodeTimerRef.current !== null) {
        window.clearInterval(decodeTimerRef.current);
        decodeTimerRef.current = null;
      }
    }, Math.max(18, Math.round(320 / Math.max(1, incantationChars.length))));

    void loadAnime().then(({ animate, spring, stagger, waapi }) => {
      if (hoverTokenRef.current !== token || !card.isConnected) return;

      // 1. Mana floods grooves along the school's directional path
      const flows = Array.from(card.querySelectorAll<SVGPathElement>("[data-conduit-flow]"));
      const glows = Array.from(card.querySelectorAll<SVGPathElement>("[data-conduit-glow]"));
      for (const p of [...flows, ...glows]) {
        const len = Number(p.dataset.len ?? "140");
        p.style.strokeDashoffset = String(len);
        p.style.willChange = "stroke-dashoffset, opacity";
      }
      if (flows.length > 0) {
        animsRef.current.push(
          animate(flows, {
            strokeDashoffset: 0,
            opacity: isLibrary ? [0, 0.68] : [0, 0.96],
            duration: 520,
            delay: stagger(65),
            ease: "outCubic",
          }),
        );
      }
      if (glows.length > 0) {
        animsRef.current.push(
          animate(glows, {
            strokeDashoffset: 0,
            opacity: isLibrary ? [0, 0.16] : [0, 0.3],
            duration: 540,
            ease: "outCubic",
          }),
        );
      }

      // 2. Crystal ignites and its light spreads across the stone
      if (crystalRef.current) {
        crystalRef.current.style.willChange = "transform";
        waapiAnimsRef.current.push(
          waapi.animate(crystalRef.current, {
            scale: [1, 1.07, 1.03],
            duration: 380,
            ease: "out(3)",
          }),
        );
      }

      // 3. Three runes orbit smoothly
      const orbit = card.querySelector<SVGGElement>("[data-orbit-ring]");
      if (orbit) {
        orbit.style.willChange = "transform";
        orbitRef.current = animate(orbit, {
          rotate: [0, 360],
          duration: 5200,
          ease: "linear",
          loop: true,
        });
      }

      // 4. Glass vials swell with a soft spring
      const vials = Array.from(card.querySelectorAll<SVGPathElement>("[data-phial-fill]"));
      if (vials.length > 0) {
        for (const v of vials) v.style.willChange = "transform";
        animsRef.current.push(
          animate(vials, {
            scaleY: [0.35, 1],
            delay: stagger(45),
            ease: spring({ stiffness: 220, damping: 16 }),
          }),
        );
      }
    });
  }, [incantationChars.length, isLibrary, reducedMotion, stopAnims]);

  useEffect(() => {
    return () => {
      stopAnims();
      clearLongPress();
      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    };
  }, [clearLongPress, stopAnims]);

  useEffect(() => {
    if (replaySignal > 0 && !reducedMotion) {
      setActive(true);
      startHoverMotion();
      const t = window.setTimeout(() => {
        setActive(false);
        resetVisuals();
      }, 1450);
      return () => window.clearTimeout(t);
    }
  }, [replaySignal, reducedMotion, startHoverMotion, resetVisuals]);

  const handleOpen = useCallback(() => {
    onHoverEnd?.();
    const el = crystalRef.current ?? cardRef.current;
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

  const inOverflow = Math.max(0, meta.dependencyCount - 4);
  const outOverflow = Math.max(0, meta.dependentCount - 4);

  // Compact density: slim codex row with mini crystal glyph, numeral, school & glass vials
  if (compact) {
    return (
      <article
        ref={cardRef}
        data-mod-file={mod.file}
        data-runestone-card="compact"
        role="button"
        tabIndex={0}
        onClick={() => {
          if (longPressFiredRef.current) {
            longPressFiredRef.current = false;
            return;
          }
          handleOpen();
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === "touch") return;
          setActive(true);
          onHoverStart?.(mod, cardRef.current, "hover");
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "touch") return;
          setActive(false);
          onHoverEnd?.();
        }}
        onFocus={() => {
          setActive(true);
          onHoverStart?.(mod, cardRef.current, "focus");
        }}
        onBlur={() => {
          setActive(false);
          onHoverEnd?.();
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleOpen();
          }
        }}
        style={{ clipPath: slabClip }}
        className={cn(
          "group relative flex h-full w-full min-w-0 cursor-pointer flex-col justify-between gap-2 overflow-hidden p-[1.5px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          isClient
            ? "bg-rule-strong/55"
            : isCore
              ? "bg-[#F2C46D]/60"
              : "runestone-slab-shell",
          selected && "ring-2 ring-accent",
        )}
      >
        <div
          style={{ clipPath: slabClip }}
          className={cn(
            "relative flex h-full w-full flex-col justify-between gap-2 px-3.5 py-2.5",
            isClient ? "bg-[var(--mat-ghost-bg)] backdrop-blur-xs" : "runestone-slab-inner",
          )}
        >
          <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-30" />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <MiniSchoolCrystal school={meta.school} core={isCore} />
              <span
                data-tooltip={meta.romanTooltip}
                className="font-ley-display text-xs font-semibold text-accent-text"
              >
                {meta.romanNumeral}
              </span>
              <span
                style={{ color: schoolColor }}
                className="truncate rounded-full border border-rule/80 bg-background/75 px-2 py-0.5 font-mono text-[10px]"
              >
                {meta.school}
              </span>
            </div>

            <ManaVialsSvg
              school={meta.school}
              dependentCount={meta.dependentCount}
              active={active || reducedMotion}
              className="h-[18px] w-[56px]"
            />
          </div>

          <div className="relative z-10 flex items-center gap-2.5">
            <div className="h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-rule-strong/70 bg-background/80">
              <ModIcon
                name={mod.name}
                iconUrl={mod.iconUrl}
                category={mod.category}
                size={32}
                decorative
                textClassName="text-xs"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="line-clamp-1 font-ley-display text-[17px] font-semibold leading-tight text-foreground group-hover:text-accent-text">
                {title}
              </h3>
              <p className="line-clamp-1 font-ley-display text-[13px] not-italic text-muted">
                {description}
              </p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      data-mod-file={mod.file}
      data-runestone-card=""
      data-rarity={meta.role}
      data-school={meta.school}
      role="button"
      tabIndex={0}
      onClick={() => {
        if (longPressFiredRef.current) {
          longPressFiredRef.current = false;
          return;
        }
        handleOpen();
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === "touch") return;
        setActive(true);
        startHoverMotion();
        onHoverStart?.(mod, cardRef.current, "hover");
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "touch") return;
        setActive(false);
        resetVisuals();
        onHoverEnd?.();
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== "touch") return;
        longPressFiredRef.current = false;
        touchOriginRef.current = { x: event.clientX, y: event.clientY };
        if (longPressTimerRef.current !== null) window.clearTimeout(longPressTimerRef.current);
        longPressTimerRef.current = window.setTimeout(() => {
          longPressTimerRef.current = null;
          longPressFiredRef.current = true;
          onHoverStart?.(mod, cardRef.current, "touch");
        }, 440);
      }}
      onPointerMove={(event) => {
        if (event.pointerType !== "touch" || !touchOriginRef.current) return;
        const dist = Math.hypot(
          event.clientX - touchOriginRef.current.x,
          event.clientY - touchOriginRef.current.y,
        );
        if (dist > 10) clearLongPress();
      }}
      onPointerUp={clearLongPress}
      onPointerCancel={clearLongPress}
      onFocus={() => {
        setActive(true);
        startHoverMotion();
        onHoverStart?.(mod, cardRef.current, "focus");
      }}
      onBlur={() => {
        setActive(false);
        resetVisuals();
        onHoverEnd?.();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      style={{ clipPath: slabClip }}
      className={cn(
        "group relative flex h-full w-full min-w-0 scroll-mt-32 cursor-pointer p-[1.5px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        isClient
          ? "bg-rule-strong/55"
          : isCore
            ? "runestone-slab-shell bg-[#F2C46D]/65"
            : "runestone-slab-shell",
        isLibrary && "opacity-95",
        selected && "ring-2 ring-accent",
      )}
    >
      {/* Inner carved stone face with matching chipped-corner clipPath */}
      <div
        style={{ clipPath: slabClip }}
        className={cn(
          "relative flex h-full w-full flex-col justify-between gap-2 overflow-hidden p-3.5",
          isClient
            ? "bg-[var(--mat-ghost-bg)] backdrop-blur-xs"
            : "runestone-slab-inner",
        )}
      >
        {/* Cached static stone grain texture at low opacity */}
        <div
          aria-hidden="true"
          className={cn(
            "runestone-grain pointer-events-none absolute inset-0",
            isClient ? "opacity-20" : "opacity-35",
          )}
        />

        {/* Bevelled inner carved border with centered SGA rune band */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-[5px] border",
            isCore ? "border-[#F2C46D]/35" : "border-rule/50",
            isClient && "border-dashed",
          )}
        >
          <span className="font-sga absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-surface/95 px-1.5 text-[7px] tracking-[0.28em] text-muted/70">
            LEYLINE
          </span>
        </div>

        {/* Perimeter Port Overflow Badges */}
        {inOverflow > 0 ? (
          <span
            data-tooltip={`Requires (${meta.dependencyCount}): ${meta.dependsOnNames.join(", ")}`}
            className="absolute left-2 top-[41%] z-20 rounded bg-surface/90 px-1 font-mono text-[9px] text-accent-text"
          >
            +{inOverflow}
          </span>
        ) : null}
        {outOverflow > 0 ? (
          <span
            data-tooltip={`Linked tomes (${meta.dependentCount}): ${meta.dependentNames.slice(0, 8).join(", ")}`}
            className="absolute right-2 top-[41%] z-20 rounded bg-surface/90 px-1 font-mono text-[9px] text-mode-secondary-text"
          >
            +{outOverflow}
          </span>
        ) : null}

        {/* Header Strip: Roman Numeral + School Chip + Optional Client Icon */}
        <div className="relative z-10 flex items-center justify-between gap-2 pt-0.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <span
              data-tooltip={meta.romanTooltip}
              className="font-ley-display text-[13px] font-semibold tracking-wide text-accent-text"
            >
              {meta.romanNumeral}
            </span>
            <span
              style={{ color: schoolColor }}
              className="rounded-full border border-rule/80 bg-background/80 px-2 py-0.5 font-mono text-[10px] font-medium"
            >
              {meta.school}
            </span>
            {isClient ? (
              <span
                data-tooltip="Client-only mod"
                aria-label="Client-only mod"
                className="inline-flex items-center rounded-full border border-antwerp/40 bg-antwerp-soft px-1.5 py-0.5 text-antwerp"
              >
                <Monitor className="h-3 w-3" aria-hidden="true" />
              </span>
            ) : null}
          </div>

          <span className="font-mono text-[9px] uppercase tracking-widest text-muted/80">
            {meta.role}
          </span>
        </div>

        {/* Carved Runestone Conduit v2 + 1.5x Faceted School Crystal */}
        <div
          style={{
            transform: clicking && !reducedMotion ? "scale(1.04)" : "scale(1)",
            transition: reducedMotion ? "none" : "transform 115ms var(--ease-mode)",
          }}
          className="relative z-10 -mx-1"
        >
          <RunestoneConduitSvg
            seed={meta.seed}
            school={meta.school}
            role={meta.role}
            dependencyCount={meta.dependencyCount}
            dependentCount={meta.dependentCount}
            active={active}
            reducedMotion={reducedMotion}
            crystalSize={94}
            crystalRef={crystalRef}
            className="h-[152px] w-full"
            iconSlot={
              <ModIcon
                name={mod.name}
                iconUrl={mod.iconUrl}
                category={mod.category}
                size={44}
                decorative
                className="rounded-[6px] object-contain"
                textClassName="text-sm"
              />
            }
          />
        </div>

        {/* Incantation Band (SGA -> Latin decode on hover) + Readable Title + Upright Serif Description */}
        <div className="relative z-10 space-y-1 text-center">
          <div
            aria-hidden="true"
            className="h-4 overflow-hidden truncate text-[10px] tracking-[0.18em] text-accent-text/80"
          >
            {incantationChars.map((ch, idx) => {
              const decoded = reducedMotion || idx < decodedCount;
              return (
                <span
                  key={idx}
                  className={decoded ? "font-mono text-foreground/85" : "font-sga"}
                >
                  {ch}
                </span>
              );
            })}
          </div>

          <h3 className="line-clamp-1 font-ley-display text-[19px] font-semibold leading-tight text-foreground transition-colors group-hover:text-accent-text">
            {title}
          </h3>

          <p className="line-clamp-2 min-h-[2.5em] font-ley-display text-[14px] font-medium not-italic leading-snug text-muted">
            {description}
          </p>
        </div>

        {/* Bottom Row: Clean Formula Footer / Addon Tether + 1-5 Glass Mana Vials */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-rule/75 pt-1.5">
          {meta.role === "addon" && meta.parentName ? (
            <div
              data-tooltip={`Addon tethered to ${meta.parentName} · ${meta.formulaFull}`}
              className="flex min-w-0 flex-1 items-center gap-1.5 font-mono text-[10px] text-accent-text"
            >
              <span className="truncate">↳ {meta.parentName}</span>
            </div>
          ) : (
            <p
              data-tooltip={meta.formulaFull}
              className="min-w-0 flex-1 truncate font-mono text-[10px] text-muted"
            >
              {meta.formulaShort}
            </p>
          )}

          <ManaVialsSvg
            school={meta.school}
            dependentCount={meta.dependentCount}
            active={active || reducedMotion}
          />
        </div>
      </div>
    </article>
  );
});
