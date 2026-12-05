"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { GearTrainSvg } from "@/components/GearTrainSvg";
import { ModIcon } from "@/components/ModIcon";
import { getModDescription } from "@/content/modDescriptions";
import { loadAnime } from "@/lib/anime";
import { displayName } from "@/lib/format";
import { useReducedMotionPreference } from "@/lib/preferences";
import { cn } from "@/lib/utils";

import type { CardProps } from "@/components/cards/types";

type ActiveAnim = { pause: () => void };

function CornerScrew({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden="true"
      className={cn("pointer-events-none absolute h-2 w-2 text-rule-strong", className)}
    >
      <circle cx="5" cy="5" r="4" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="1" />
      <line x1="2.5" y1="7.5" x2="7.5" y2="2.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Lead Pass-4 Card ("Machine Module"):
 * Industrial front panel with corner screws, category housing variant, real status lamp,
 * log-scale analog dependents dial, Nixie version readout, meshing corner gears, and I/O ports.
 */
export const MachineModuleCard = memo(function MachineModuleCard({
  mod,
  meta,
  selected = false,
  density = "comfortable",
  replaySignal = 0,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: CardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const hatchRef = useRef<HTMLDivElement>(null);
  const lampRef = useRef<HTMLSpanElement>(null);
  const needleRef = useRef<SVGLineElement>(null);
  const tagRowRef = useRef<HTMLDivElement>(null);
  const animsRef = useRef<ActiveAnim[]>([]);
  const clickTimerRef = useRef<number | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressFiredRef = useRef(false);
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);

  const [hinging, setHinging] = useState(false);
  const [tagRowWidth, setTagRowWidth] = useState(170);
  const [, , reducedMotion] = useReducedMotionPreference();

  const compact = density === "compact";
  const title = displayName(mod.name);
  const description = getModDescription(mod);
  const allTags = useMemo(
    () => (mod.manual_tags.length > 0 ? mod.manual_tags : [mod.category, meta.role]),
    [mod.manual_tags, mod.category, meta.role],
  );

  useEffect(() => {
    const el = tagRowRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w > 0) setTagRowWidth(w);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { fittedTags, hiddenTags } = useMemo(() => {
    const gapPx = 4;
    const overflowChipPx = 34;
    const fitted: string[] = [];
    let usedPx = 0;

    for (let i = 0; i < allTags.length; i += 1) {
      const tag = allTags[i]!;
      const chipPx = Math.ceil(tag.length * 6.2) + 16;
      const hasMoreAfter = i < allTags.length - 1;
      const reservePx = hasMoreAfter ? overflowChipPx + gapPx : 0;
      const needed = (fitted.length > 0 ? gapPx : 0) + chipPx;

      if (fitted.length === 0 || usedPx + needed + reservePx <= tagRowWidth) {
        fitted.push(tag);
        usedPx += needed;
      } else {
        break;
      }
    }

    return {
      fittedTags: fitted,
      hiddenTags: allTags.slice(fitted.length),
    };
  }, [allTags, tagRowWidth]);

  // Analog dial sweeps from -115deg (0 links) to +115deg (~64+ dependents, log2 scale)
  const dialTargetDeg =
    -115 + Math.min(1, Math.log2(meta.dependentCount + 1) / 6.2) * 230;
  const litStorageLeds = Math.min(
    6,
    meta.dependentCount === 0 ? 1 : Math.ceil(Math.log2(meta.dependentCount + 1)),
  );

  const hoverTokenRef = useRef(0);

  const stopAnims = useCallback(() => {
    hoverTokenRef.current += 1;
    for (const anim of animsRef.current) {
      anim.pause();
    }
    animsRef.current = [];
  }, []);

  const resetInstruments = useCallback(() => {
    stopAnims();
    if (reducedMotion) return;
    if (lampRef.current) lampRef.current.style.opacity = "0.62";
    if (needleRef.current) {
      needleRef.current.style.transform = `rotate(${Math.round(dialTargetDeg * 0.45 - 50)}deg)`;
    }
    const card = cardRef.current;
    if (card) {
      for (const g of card.querySelectorAll<SVGElement>("[data-gear-idx]")) {
        g.style.transform = g.getAttribute("transform") ?? "";
      }
    }
  }, [dialTargetDeg, reducedMotion, stopAnims]);

  const startHoverMotion = useCallback(() => {
    if (reducedMotion) return;
    const card = cardRef.current;
    if (!card) return;

    stopAnims();
    const token = hoverTokenRef.current;

    void loadAnime().then(({ animate }) => {
      if (hoverTokenRef.current !== token || !card.isConnected) return;
      if (lampRef.current) {
        animsRef.current.push(
          animate(lampRef.current, {
            opacity: [0.35, 1, 0.25, 1],
            duration: 300,
            ease: "steps(2)",
          }),
        );
      }

      if (needleRef.current) {
        animsRef.current.push(
          animate(needleRef.current, {
            rotate: dialTargetDeg,
            duration: 420,
            ease: "outBack(1.6)",
          }),
        );
      }

      const gears = Array.from(card.querySelectorAll<SVGElement>("[data-gear-idx]"));
      for (const g of gears) {
        const ratio = Number(g.dataset.gearRatio ?? "1");
        animsRef.current.push(
          animate(g, {
            rotate: `+=${Math.round(360 * ratio)}`,
            duration: 4200,
            ease: "steps(18)",
            loop: true,
          }),
        );
      }
    });
  }, [dialTargetDeg, reducedMotion, stopAnims]);

  const clearLongPress = useCallback(() => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    touchOriginRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopAnims();
      clearLongPress();
      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    };
  }, [clearLongPress, stopAnims]);

  useEffect(() => {
    if (replaySignal > 0 && !reducedMotion) {
      startHoverMotion();
      const t = window.setTimeout(() => resetInstruments(), 1300);
      return () => window.clearTimeout(t);
    }
  }, [replaySignal, reducedMotion, startHoverMotion, resetInstruments]);

  const handleOpen = useCallback(() => {
    onHoverEnd?.();
    const el = cardRef.current;
    const rect = el?.getBoundingClientRect() ?? null;
    if (reducedMotion) {
      onOpen(mod, rect, el);
      return;
    }
    setHinging(true);
    if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    clickTimerRef.current = window.setTimeout(() => {
      setHinging(false);
      onOpen(mod, rect, el);
    }, 125);
  }, [mod, onHoverEnd, onOpen, reducedMotion]);

  const isClient = mod.side === "client";
  const inPorts = Math.min(6, meta.dependencyCount);
  const inOverflow = Math.max(0, meta.dependencyCount - 6);
  const outPorts = Math.min(6, meta.dependentCount);
  const outOverflow = Math.max(0, meta.dependentCount - 6);

  const housingStyle: React.CSSProperties =
    meta.role === "library" || meta.housing === "library"
      ? {
          background: "var(--mat-pcb-bg)",
          borderColor: selected ? "var(--accent)" : "var(--mat-pcb-trace)",
        }
      : meta.role === "core"
        ? {
            background: "var(--mat-brass-bg)",
            borderColor: selected ? "var(--accent)" : "var(--mat-brass-border)",
          }
        : meta.role === "client"
          ? {
              background: "var(--mat-steel-bg)",
            }
          : {
              background: "var(--mat-steel-bg)",
              borderColor: selected ? "var(--accent)" : "var(--mat-steel-border)",
            };

  return (
    <article
      ref={cardRef}
      data-mod-file={mod.file}
      data-machine-module=""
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
        startHoverMotion();
        onHoverStart?.(mod, cardRef.current, "hover");
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "touch") return;
        resetInstruments();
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
        startHoverMotion();
        onHoverStart?.(mod, cardRef.current, "focus");
      }}
      onBlur={() => {
        resetInstruments();
        onHoverEnd?.();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      style={housingStyle}
      className={cn(
        "group relative flex h-full w-full min-w-0 scroll-mt-32 cursor-pointer flex-col justify-between gap-2.5 overflow-hidden rounded-[3px] border text-left transition-[border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        compact ? "px-3.5 py-2.5 gap-2" : "px-4 py-3.5",
        meta.role === "client" && "border-dashed border-rule-strong",
        selected && "ring-2 ring-accent",
      )}
    >
      {/* 4 corner machine screws */}
      <CornerScrew className="left-1.5 top-1.5" />
      <CornerScrew className="right-1.5 top-1.5" />
      <CornerScrew className="bottom-1.5 left-1.5" />
      <CornerScrew className="bottom-1.5 right-1.5" />

      {/* Category Housing Overlays (single unified component) */}
      {meta.housing === "library" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 250 200"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <path
            d="M 18 42 H 74 L 92 60 H 196 M 28 158 H 136 L 154 140 H 228 M 208 26 V 92 L 186 114 V 176"
            fill="none"
            stroke="var(--mat-pcb-trace)"
            strokeWidth="1.2"
          />
          {[
            [18, 42],
            [196, 60],
            [28, 158],
            [228, 140],
            [208, 26],
            [186, 176],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3" fill="var(--surface)" stroke="var(--mat-pcb-trace)" strokeWidth="1.2" />
          ))}
        </svg>
      ) : null}

      {meta.housing === "client" ? (
        <div
          aria-hidden="true"
          className="lead-scanlines pointer-events-none absolute inset-2 rounded-[2px] border border-antwerp/35"
        />
      ) : null}

      {/* Left Edge Dependency Sockets (`dependsOn`) */}
      {meta.dependencyCount > 0 ? (
        <div
          title={`Requires (${meta.dependencyCount}): ${meta.dependsOnNames.join(", ")}`}
          className="pointer-events-none absolute left-0 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-1"
        >
          {Array.from({ length: inPorts }, (_, idx) => (
            <span
              key={idx}
              className="h-1.5 w-2 rounded-r-[1px] border border-l-0 border-rule-strong bg-accent/80"
            />
          ))}
          {inOverflow > 0 ? (
            <span className="bg-surface px-0.5 font-mono text-[8px] text-accent-text">+{inOverflow}</span>
          ) : null}
        </div>
      ) : null}

      {/* Right Edge Dependent Output Pins (`dependents`) */}
      {meta.dependentCount > 0 ? (
        <div
          title={`Used by (${meta.dependentCount}): ${meta.dependentNames.slice(0, 8).join(", ")}`}
          className="pointer-events-none absolute right-0 top-1/2 z-10 flex -translate-y-1/2 flex-col items-end gap-1"
        >
          {Array.from({ length: outPorts }, (_, idx) => (
            <span
              key={idx}
              className="h-1.5 w-2 rounded-l-[1px] border border-r-0 border-rule-strong bg-mode-secondary/85"
            />
          ))}
          {outOverflow > 0 ? (
            <span className="bg-surface px-0.5 font-mono text-[8px] text-mode-secondary">+{outOverflow}</span>
          ) : null}
        </div>
      ) : null}

      {/* Top Instrument Panel: Status Lamp, Analog Dependents Dial, Version Nixie, Housing Marks & Vents */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-rule/80 pb-2">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          {/* Status Lamp */}
          <span
            ref={lampRef}
            title={isClient ? "Client-only module (side: client)" : "Required on client & server (side: both)"}
            aria-label={isClient ? "Status lamp: client-only" : "Status lamp: client and server"}
            style={{
              opacity: reducedMotion ? 1 : 0.62,
              backgroundColor: isClient ? "var(--wada-antwerp)" : "var(--mode-secondary)",
              boxShadow: isClient ? "0 0 8px var(--wada-antwerp)" : "0 0 8px var(--mode-secondary)",
            }}
            className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/30"
          />

          {/* Analog Dependents Dial */}
          <div
            title={`Linked modules: ${meta.dependentCount}`}
            aria-label={`Linked modules: ${meta.dependentCount}`}
            className="flex shrink-0 items-center gap-1 border border-rule bg-background/85 px-1.5 py-0.5"
          >
            <svg viewBox="0 0 28 18" className="h-3.5 w-5" aria-hidden="true">
              <path
                d="M 3 15 A 11 11 0 0 1 25 15"
                fill="none"
                stroke="var(--rule-strong)"
                strokeWidth="1.5"
              />
              <line
                ref={needleRef}
                x1="14"
                y1="15"
                x2="14"
                y2="5"
                stroke="var(--accent-text)"
                strokeWidth="1.6"
                strokeLinecap="round"
                style={{
                  transformOrigin: "14px 15px",
                  transform: `rotate(${Math.round(reducedMotion ? dialTargetDeg : dialTargetDeg * 0.45 - 50)}deg)`,
                }}
              />
              <circle cx="14" cy="15" r="1.8" fill="var(--foreground)" />
            </svg>
            <span className="font-mono text-[10px] tabular-nums text-foreground">
              {meta.dependentCount}
            </span>
          </div>

          {/* Recessed Nixie / LCD Version Readout */}
          <span
            data-tooltip={`Installed version: ${meta.version}`}
            title={`Installed version: ${meta.version}`}
            className="min-w-0 max-w-[74px] flex-initial truncate border border-black/35 bg-[#0c0e10] px-1.5 py-0.5 font-mono text-[10px] tracking-tight text-[#f0c45d] shadow-inner"
          >
            {meta.version}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
          {/* Category housing hardware indicator */}
          {meta.housing === "storage" ? (
            <div title={`Storage drive bay (${meta.dependentCount} linked)`} className="flex items-center gap-0.5">
              {Array.from({ length: 6 }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-2 w-1",
                    i < litStorageLeds ? "bg-mode-secondary" : "bg-rule/65",
                  )}
                />
              ))}
            </div>
          ) : meta.housing === "weapons" ? (
            <span
              title={`Arsenal serial ${meta.partNumber} · ${mod.category_title}`}
              className="border border-accent-border/70 bg-background/80 px-1 py-0.5 font-mono text-[9px] text-accent-text"
            >
              {meta.partNumber} |||
            </span>
          ) : (
            <span title={`Manifest index ${meta.index} of ${meta.total}`} className="font-mono text-[10px] text-muted">
              {meta.partNumber}
            </span>
          )}

          {/* Cooling Vent Slats */}
          <div aria-hidden="true" className="hidden flex-col gap-[2px] sm:flex">
            <span className="h-[1.5px] w-3.5 bg-rule-strong/80" />
            <span className="h-[1.5px] w-3.5 bg-rule-strong/80" />
            <span className="h-[1.5px] w-3.5 bg-rule-strong/80" />
          </div>
        </div>
      </div>

      {/* Addon Coupling Bar (when role === "addon" && parentName) */}
      {meta.role === "addon" && meta.parentName ? (
        <div
          title={`Shaft coupling stamped with parent: ${meta.parentName}`}
          className="relative z-10 -mt-0.5 flex items-center justify-between border-b border-dashed border-accent-border/65 bg-background/60 px-2 py-0.5 font-mono text-[10px] text-accent-text"
        >
          <span className="truncate">COUPLING ▸ {meta.parentName}</span>
          <span aria-hidden="true" className="text-[9px] text-muted">SHAFT LOCK</span>
        </div>
      ) : null}

      {/* Main Nameplate & Meshing Gear Train (hinges slightly on click) */}
      <div
        ref={hatchRef}
        style={{
          transformOrigin: "top center",
          transform: hinging && !reducedMotion ? "perspective(720px) rotateX(-12deg)" : "none",
          transition: reducedMotion ? "none" : "transform 120ms var(--ease-mode)",
        }}
        className="relative z-10 flex flex-col gap-2"
      >
        <div className="flex items-center gap-2.5">
          <div className="inv-slot-icon flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden border border-rule-strong bg-background/90">
            <ModIcon
              name={mod.name}
              iconUrl={mod.iconUrl}
              category={mod.category}
              size={36}
              decorative
              textClassName="text-xs"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate font-mono text-[9px] uppercase tracking-wider text-accent-text">
              {mod.category_title} · {meta.role}
            </div>
            <h3 className="line-clamp-1 font-lead-display text-[18px] font-bold uppercase leading-tight tracking-wide text-foreground group-hover:text-accent-text">
              {title}
            </h3>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="line-clamp-2 min-h-[2.4em] flex-1 text-[12px] leading-snug text-muted">
            {description}
          </p>
          {/* Meshing Gear Train in corner */}
          <div className={cn("shrink-0", compact ? "w-14" : "w-[74px]")}>
            <GearTrainSvg
              seed={meta.seed}
              accent={meta.role === "library" ? "var(--mat-pcb-trace)" : "var(--accent)"}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>

      {/* Bottom Tag Row & Housing Footer */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-rule/80 pt-1.5">
        <div ref={tagRowRef} className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
          {fittedTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onTagClick?.(tag);
              }}
              className="min-w-0 shrink-0 cursor-pointer truncate border border-rule bg-background/85 px-1.5 py-0.5 font-mono text-[10px] text-muted transition-colors hover:border-accent-border hover:text-accent-text"
            >
              {tag}
            </button>
          ))}
          {hiddenTags.length > 0 ? (
            <span
              data-tooltip={`More tags: ${hiddenTags.join(", ")}`}
              title={`More tags: ${hiddenTags.join(", ")}`}
              className="shrink-0 border border-rule bg-background/85 px-1.5 py-0.5 font-mono text-[10px] text-accent-text"
            >
              +{hiddenTags.length}
            </span>
          ) : null}
        </div>

        {meta.housing === "farming" ? (
          <span aria-hidden="true" data-tooltip="Boiler grille housing" className="shrink-0 whitespace-nowrap font-mono text-[9px] text-muted">
            [||] BOILER
          </span>
        ) : meta.housing === "forge" ? (
          <span aria-hidden="true" data-tooltip="Forge-plate housing" className="shrink-0 whitespace-nowrap font-mono text-[9px] text-mode-signal-text">
            ◆ FORGE
          </span>
        ) : null}
      </div>
    </article>
  );
});
