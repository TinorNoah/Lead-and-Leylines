"use client";

import { Monitor } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { CardProps } from "@/components/cards/types";
import { ModIcon } from "@/components/ModIcon";
import { MiniSchoolCrystal, RunestoneConduitSvg } from "@/components/RunestoneConduitSvg";
import { getModDescription } from "@/content/modDescriptions";
import { loadAnime } from "@/lib/anime";
import { displayName } from "@/lib/format";
import { schoolTokenVar } from "@/lib/modMeta";
import { useReducedMotionPreference } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type ActiveAnim = { pause: () => void };

function computePhialFillCount(dependentCount: number): number {
  if (dependentCount <= 0) return 1;
  return Math.min(5, Math.max(1, Math.ceil(Math.log2(dependentCount + 1) * 0.82)));
}

/**
 * Leylines Pass-5 Card ("Runestone Conduit"):
 * Carved basalt/moonstone slab with seeded ley-grooves, edge ports, faceted school crystal socket,
 * log-scale mana phials, SGA-to-Latin incantation band, upright serif description, and formula footer.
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
  const phialsLit = computePhialFillCount(meta.dependentCount);
  const isCore = meta.role === "core";
  const isLibrary = meta.role === "library";
  const isClient = meta.role === "client";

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
    if (!card) return;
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
    for (const bar of card.querySelectorAll<HTMLElement>("[data-phial-fill]")) {
      bar.style.transform = "";
      bar.style.willChange = "";
    }
  }, [stopAnims]);

  const startHoverMotion = useCallback(() => {
    if (reducedMotion) {
      setDecodedCount(incantationChars.length);
      return;
    }
    const card = cardRef.current;
    if (!card) return;

    stopAnims();
    const token = hoverTokenRef.current;

    // 5. SGA incantation decodes letter by letter into readable Latin immediately on hover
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

      // 1. Mana floods grooves from edge ports toward the crystal (~500ms staggered)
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
            opacity: isLibrary ? [0, 0.7] : [0, 0.98],
            duration: 500,
            delay: stagger(60),
            ease: "outCubic",
          }),
        );
      }
      if (glows.length > 0) {
        animsRef.current.push(
          animate(glows, {
            strokeDashoffset: 0,
            opacity: isLibrary ? [0, 0.16] : [0, 0.3],
            duration: 520,
            delay: stagger(60),
            ease: "outCubic",
          }),
        );
      }

      // 2. Crystal ignites off main thread via WAAPI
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

      // 3. Three small runes orbit the crystal gently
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

      // 4. Mana phials swell with a soft spring
      const phials = Array.from(card.querySelectorAll<HTMLElement>("[data-phial-fill]"));
      if (phials.length > 0) {
        for (const ph of phials) ph.style.willChange = "transform";
        animsRef.current.push(
          animate(phials, {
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

  // Compact density: slim codex row with mini crystal glyph, numeral, school & phials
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
        className={cn(
          "group relative flex h-full w-full min-w-0 cursor-pointer flex-col justify-between gap-2 overflow-hidden rounded-[12px] border px-3.5 py-2.5 text-left transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cv-card",
          isClient
            ? "border-dashed border-rule-strong/80 bg-[var(--mat-ghost-bg)] backdrop-blur-xs"
            : "runestone-slab hover:border-accent-border",
          isCore && "border-[var(--rarity-core)]/55",
          selected && "ring-2 ring-accent",
        )}
      >
        <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-45" />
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

          {/* Mini 5-phial indicator */}
          <div
            data-tooltip={`Linked tomes: ${meta.dependentCount}`}
            className="flex shrink-0 items-end gap-[2px]"
          >
            {Array.from({ length: 5 }, (_, idx) => {
              const lit = idx < phialsLit;
              return (
                <span
                  key={idx}
                  style={{
                    height: `${7 + idx * 1.4}px`,
                    backgroundColor: lit ? schoolColor : "var(--rule)",
                  }}
                  className={cn("w-[3px] rounded-[1px]", lit ? "opacity-90" : "opacity-35")}
                />
              );
            })}
          </div>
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
      className={cn(
        "group relative flex h-full w-full min-w-0 scroll-mt-32 cursor-pointer flex-col justify-between gap-2 overflow-hidden rounded-[14px] border p-3.5 text-left transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cv-card",
        isClient
          ? "border-dashed border-rule-strong/80 bg-[var(--mat-ghost-bg)] backdrop-blur-xs"
          : "runestone-slab hover:border-accent-border",
        isCore && "border-[var(--rarity-core)]/65",
        isLibrary && "opacity-95",
        selected && "ring-2 ring-accent",
      )}
    >
      {/* Cached static stone grain texture */}
      <div
        aria-hidden="true"
        className={cn(
          "runestone-grain pointer-events-none absolute inset-0",
          isClient ? "opacity-25" : "opacity-55",
        )}
      />

      {/* Bevelled inner carved border */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-[5px] rounded-[10px] border",
          isCore ? "border-[var(--rarity-core)]/30" : "border-rule/45",
        )}
      />

      {/* Left / Right Edge Port Overflow Badges */}
      {inOverflow > 0 ? (
        <span
          data-tooltip={`Requires (${meta.dependencyCount}): ${meta.dependsOnNames.join(", ")}`}
          className="absolute left-1.5 top-[41%] z-20 rounded bg-surface/90 px-1 font-mono text-[9px] text-accent-text"
        >
          +{inOverflow}
        </span>
      ) : null}
      {outOverflow > 0 ? (
        <span
          data-tooltip={`Linked tomes (${meta.dependentCount}): ${meta.dependentNames.slice(0, 8).join(", ")}`}
          className="absolute right-1.5 top-[41%] z-20 rounded bg-surface/90 px-1 font-mono text-[9px] text-mode-secondary-text"
        >
          +{outOverflow}
        </span>
      ) : null}

      {/* Header Strip: Roman Numeral + School Pill + Client Icon + 5 Mana Phials */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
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

        {/* 1-5 Log-Scale Mana Phials */}
        <div
          data-tooltip={`Linked tomes: ${meta.dependentCount}`}
          aria-label={`Linked tomes: ${meta.dependentCount}`}
          className="flex items-end gap-[3px] rounded-md border border-rule/75 bg-background/70 px-1.5 py-1"
        >
          {Array.from({ length: 5 }, (_, idx) => {
            const lit = idx < phialsLit;
            return (
              <span
                key={idx}
                className="relative flex h-3.5 w-[4px] items-end overflow-hidden rounded-[1.5px] border border-rule-strong/60 bg-surface-alt/80"
              >
                {lit ? (
                  <span
                    data-phial-fill=""
                    style={{
                      height: `${55 + idx * 10}%`,
                      transformOrigin: "bottom center",
                      backgroundColor: isCore && idx === 4 ? "var(--rarity-core)" : schoolColor,
                      opacity: active ? 1 : 0.72,
                    }}
                    className="w-full"
                  />
                ) : null}
              </span>
            );
          })}
        </div>
      </div>

      {/* Carved Conduit Grooves + Upper-Third Faceted Attunement Crystal */}
      <div
        style={{
          transform: clicking && !reducedMotion ? "scale(1.06)" : "scale(1)",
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
          crystalRef={crystalRef}
          className="h-[118px] w-full"
          iconSlot={
            <ModIcon
              name={mod.name}
              iconUrl={mod.iconUrl}
              category={mod.category}
              size={42}
              decorative
              textClassName="text-xs"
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

      {/* Formula Footer or Addon Tether */}
      <div className="relative z-10 border-t border-rule/75 pt-1.5 text-center">
        {meta.role === "addon" && meta.parentName ? (
          <div
            data-tooltip={`Addon tethered to ${meta.parentName} · ${meta.formulaFull}`}
            className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-accent-text"
          >
            <span aria-hidden="true" className="h-px flex-1 bg-accent/55" />
            <span className="max-w-[78%] truncate">↳ {meta.parentName}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-accent/55" />
          </div>
        ) : (
          <p
            data-tooltip={meta.formulaFull}
            className="truncate font-mono text-[10px] text-muted"
          >
            {meta.formulaShort}
          </p>
        )}
      </div>
    </article>
  );
});
