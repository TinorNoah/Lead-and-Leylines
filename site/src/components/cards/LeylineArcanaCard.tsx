"use client";

import { BookOpen, Compass, Flame, Monitor, RotateCcw, Sparkles, Swords } from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";

import type { CardProps } from "@/components/cards/LeadSpecPlateCard";
import { ModIcon } from "@/components/ModIcon";
import { getModDescription } from "@/content/modDescriptions";
import { getCategoryTheme } from "@/lib/categoryThemes";
import { displayName } from "@/lib/format";
import type { LeylineSchool } from "@/lib/modMeta";
import { useReducedMotionPreference } from "@/lib/preferences";
import { cn } from "@/lib/utils";

function SchoolSigilIcon({ school, catKind }: { school: LeylineSchool; catKind: string }) {
  if (catKind === "weapons") return <Swords className="h-3.5 w-3.5 text-mode-signal" aria-hidden="true" />;
  if (school === "Arcana") return <Flame className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />;
  if (school === "Realms") return <Compass className="h-3.5 w-3.5 text-mode-secondary" aria-hidden="true" />;
  return <Sparkles className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />;
}

export const LeylineArcanaCard = memo(function LeylineArcanaCard({
  mod,
  meta,
  selected = false,
  featured = false,
  density = "comfortable",
  tiltEnabled = true,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: CardProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [, , reducedMotion] = useReducedMotionPreference();

  const compact = density === "compact";
  const allowTilt = tiltEnabled && !reducedMotion && !flipped;
  const theme = getCategoryTheme(mod.category, "leyline");
  const description = getModDescription(mod);
  const title = displayName(mod.name);
  const litStars =
    meta.dependentCount === 0
      ? 1
      : Math.min(5, Math.max(1, Math.ceil(Math.log2(meta.dependentCount + 1) * 1.1)));

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!allowTilt || event.pointerType !== "mouse" || !outerRef.current) return;
      const el = outerRef.current;
      const rect = el.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
      const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
      // Clamp 3D tilt strictly <= 8 degrees.
      const rotY = Math.max(-8, Math.min(8, (px - 0.5) * 16));
      const rotX = Math.max(-8, Math.min(8, (0.5 - py) * 16));

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
    },
    [allowTilt],
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (outerRef.current) {
      outerRef.current.style.transform = "";
    }
    onHoverEnd?.();
  }, [onHoverEnd]);

  const cardSurfaceStyle: React.CSSProperties =
    meta.role === "core"
      ? {
          background: "var(--mat-brass-bg)",
          borderColor: selected ? "var(--accent)" : "var(--mat-brass-border)",
        }
      : meta.role === "library"
        ? {
            background: "var(--mat-parchment-bg)",
            borderColor: selected ? "var(--accent)" : "var(--mat-parchment-border)",
          }
        : meta.role === "client-tweak"
          ? {
              background: "var(--mat-ghost-bg)",
            }
          : {
              background: "var(--surface)",
            };

  return (
    <div
      ref={outerRef}
      data-mod-file={mod.file}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onHoverStart?.(mod, outerRef.current);
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "arcana-flip-scene group relative h-full w-full min-w-0 scroll-mt-32 transition-transform duration-200 will-change-transform",
        compact ? "min-h-[164px]" : featured ? "min-h-[282px]" : "min-h-[282px]",
      )}
    >
      <div className="arcana-flip-inner h-full w-full" data-flipped={flipped ? "true" : "false"}>
        {/* FRONT FACE — Tarot / Grimoire Plate */}
        <article
          role="button"
          tabIndex={flipped ? -1 : 0}
          aria-hidden={flipped}
          onClick={() => {
            onHoverEnd?.();
            setFlipped(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onHoverEnd?.();
              setFlipped(true);
            }
          }}
          style={cardSurfaceStyle}
          className={cn(
            "arcana-face relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[14px] border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            flipped && "pointer-events-none",
            meta.role === "client-tweak"
              ? "border-dashed border-rule-strong/75 backdrop-blur-xs"
              : meta.role === "addon"
                ? "border-accent-border/70"
                : "border-rule",
            compact ? "p-3" : featured ? "p-4 sm:p-5" : "p-4",
            selected && "ring-1 ring-accent",
          )}
        >
          {/* Holographic foil shimmer driven by cursor position */}
          <span
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 35%), var(--mat-foil-a), var(--mat-foil-b) 45%, transparent 72%)",
            }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />

          {/* Decorative inner filigree border */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-1.5 rounded-[10px] border",
              meta.role === "addon"
                ? "border-dashed border-accent-border/45"
                : "border-rule/45",
            )}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Top Roman numeral & client-only astral marker */}
            <div className="flex w-full items-center justify-between gap-2 font-mono text-[11px]">
              <span className="font-ley-display text-sm font-semibold italic text-accent-text">
                {meta.romanNumeral}
              </span>
              {meta.role === "library" ? (
                <span className="font-ley-display text-xs italic text-muted">Lore</span>
              ) : meta.isFeaturedLegendary ? (
                <span className="rounded-full border border-accent-border bg-accent-soft px-2 py-0.5 text-[10px] text-accent-text">
                  Major Arcana
                </span>
              ) : meta.role === "addon" && meta.parentModName ? (
                <span className="max-w-[125px] truncate text-[10px] text-muted" title={`Bound to ${meta.parentModName}`}>
                  ✦ {meta.parentModName}
                </span>
              ) : (
                <span />
              )}

              {mod.side === "client" ? (
                <span
                  title="Client-only tome"
                  aria-label="Client-only mod"
                  className="inline-flex items-center rounded-full border border-antwerp/40 bg-antwerp-soft px-1.5 py-0.5 text-antwerp"
                >
                  <Monitor className="h-3 w-3" aria-hidden="true" />
                </span>
              ) : null}
            </div>

            {/* Arched window + rotating SVG sigil circle */}
            <div
              className={cn(
                "relative flex items-center justify-center rounded-t-full border border-accent-border/55 bg-background/80 p-1.5 shadow-inner",
                compact ? "mt-1.5 h-11 w-11" : "mt-2 h-16 w-14",
              )}
            >
              <svg
                viewBox="0 0 64 64"
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] text-accent/45 transition-transform duration-700",
                  !reducedMotion && "group-hover:rotate-45",
                )}
              >
                <circle
                  cx="32"
                  cy="32"
                  r="29"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
              </svg>
              <div className={cn("overflow-hidden rounded-full", compact ? "h-8 w-8" : "h-11 w-11")}>
                <ModIcon
                  name={mod.name}
                  iconUrl={mod.iconUrl}
                  category={mod.category}
                  size={compact ? 32 : 44}
                  decorative
                  textClassName="text-xs"
                />
              </div>
            </div>

            {/* Decorative title plate */}
            <div className="mt-2.5 w-full rounded-md border-y border-rule/80 bg-background/60 px-2 py-1">
              <h3
                className={cn(
                  "line-clamp-2 font-ley-display font-semibold text-foreground group-hover:text-accent-text",
                  compact ? "text-[16px] leading-tight" : "text-[19px] leading-snug",
                )}
              >
                {title}
              </h3>
            </div>

            <p
              className={cn(
                "mt-2 font-ley-display italic text-muted",
                compact ? "line-clamp-2 text-[13px] leading-snug" : "line-clamp-3 text-[14.5px] leading-snug",
              )}
            >
              {description}
            </p>
          </div>

          {/* Bottom: school sigil & star constellation dots */}
          <div className="relative z-10 mt-2.5 flex items-center justify-between gap-2 border-t border-rule/75 pt-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground/90">
              <SchoolSigilIcon school={meta.schoolSigil} catKind={meta.categoryMetric.kind} />
              <span>{meta.schoolSigil}</span>
            </span>

            <div
              role="img"
              aria-label={`Constellation brightness: ${meta.dependentCount} dependents`}
              className="flex items-center gap-1"
            >
              {Array.from({ length: 5 }, (_, idx) => {
                const lit = idx < litStars;
                return (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: lit ? theme.accent : undefined,
                      boxShadow: lit ? `0 0 6px ${theme.accent}` : undefined,
                    }}
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-transform duration-300",
                      lit ? "scale-110" : "bg-rule-strong/45",
                    )}
                  />
                );
              })}
            </div>
          </div>
        </article>

        {/* BACK FACE — Lore, Constellation Details & Open Tome */}
        <div
          aria-hidden={!flipped}
          className={cn(
            "arcana-face-back absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-[14px] border border-accent-border bg-surface p-4 text-left shadow-xl",
            flipped ? "pointer-events-auto" : "pointer-events-none",
          )}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-rule pb-2 font-mono text-xs">
              <span className="font-ley-display text-base italic text-accent-text">
                {meta.romanNumeral} · {meta.schoolSigil}
              </span>
              <button
                type="button"
                tabIndex={flipped ? 0 : -1}
                onClick={() => setFlipped(false)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rule bg-background px-2 py-0.5 text-[11px] text-muted hover:border-accent-border hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Flip back</span>
              </button>
            </div>

            <div className="font-ley-display text-lg font-semibold text-foreground">{title}</div>
            <p className="line-clamp-3 font-ley-display text-sm italic leading-relaxed text-muted">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
              <span>{meta.dependencyCount} links in</span>
              <span aria-hidden="true">·</span>
              <span>{meta.dependentCount} stars lit</span>
            </div>

            {mod.manual_tags.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {mod.manual_tags.slice(0, 3).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    tabIndex={flipped ? 0 : -1}
                    onClick={() => onTagClick?.(tag)}
                    className="rounded-full border border-rule bg-background px-2 py-0.5 font-mono text-[10px] text-muted hover:border-accent-border hover:text-accent-text"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            tabIndex={flipped ? 0 : -1}
            onClick={() => onOpen(mod, outerRef.current?.getBoundingClientRect() ?? null, outerRef.current)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-3 py-2 text-xs font-semibold text-accent-contrast transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open tome</span>
          </button>
        </div>
      </div>
    </div>
  );
});
