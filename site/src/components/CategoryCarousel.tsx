"use client";

import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { getModeContent } from "@/content/modes";
import { getCategoryTheme, type ParticlePreset } from "@/lib/categoryThemes";
import {
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
} from "@/lib/preferences";
import type { CategorySummary, EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  categories: CategorySummary[];
  categoryCounts: Map<string, number>;
  mods: EnrichedMod[];
  downstream: Map<string, string[]>;
  totalModCount: number;
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
};

type CarouselEntry = {
  slug: string;
  title: string;
  count: number;
  description: string;
  topMods: EnrichedMod[];
};

function stripMarkdownLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
}

function circularDelta(index: number, center: number, total: number): number {
  if (total <= 1) return 0;
  let d = index - center;
  const half = total / 2;
  if (d > half) d -= total;
  if (d < -half) d += total;
  return d;
}

function wrapIndex(idx: number, total: number): number {
  if (total <= 0) return 0;
  return ((idx % total) + total) % total;
}

function AmbientParticleBackdrop({
  preset,
  accent,
  secondary,
  active,
  siteTheme,
}: {
  preset: ParticlePreset;
  accent: string;
  secondary: string;
  active: boolean;
  siteTheme: "light" | "dark";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = Array.from({ length: 48 }, (_, i) => {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin((i + 37) * 78.233) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin((i + 91) * 39.425) * 43758.5453;
      const r3 = s3 - Math.floor(s3);
      return {
        x: r1,
        y: r2,
        size: 1.6 + r3 * 2.4,
        speed: 0.14 + r2 * 0.28,
        phase: r1 * Math.PI * 2,
        alt: i % 3 === 0,
      };
    });

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    syncSize();
    let sizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(sizeRaf);
      sizeRaf = requestAnimationFrame(syncSize);
    });
    ro.observe(canvas);

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        let px = p.x * w;
        let py = p.y * h;
        let radius = p.size * dpr;

        if (preset === "nether-embers") {
          py = (((p.y - t * p.speed * 0.22) % 1) + 1) % 1 * h;
          px += Math.sin(t * 1.4 + p.phase) * 14 * dpr;
          radius *= 0.8 + 0.3 * Math.sin(t * 4 + p.phase);
        } else if (preset === "weapons-casings") {
          py = (((p.y + t * p.speed * 0.2) % 1) + 1) % 1 * h;
          px += Math.cos(t * 0.9 + p.phase) * 8 * dpr;
        } else if (preset === "magic-runes" || preset === "end-particles") {
          px += Math.cos(t * 0.65 + p.phase) * 18 * dpr;
          py += Math.sin(t * 0.85 + p.phase) * 12 * dpr;
        } else {
          px += Math.cos(t * 0.4 + p.phase) * 10 * dpr;
          py += Math.sin(t * 0.55 * p.speed + p.phase) * 10 * dpr;
        }

        ctx.save();
        ctx.translate(px, py);
        ctx.fillStyle = p.alt ? secondary : accent;
        ctx.globalAlpha = siteTheme === "dark" ? 0.34 : 0.26;

        if (preset === "create-cogs") {
          ctx.rotate(t * (p.alt ? 1.1 : -1.1) + p.phase);
          ctx.strokeStyle = p.alt ? secondary : accent;
          ctx.lineWidth = 1.4 * dpr;
          ctx.strokeRect(-radius, -radius, radius * 2, radius * 2);
        } else if (preset === "magic-runes") {
          ctx.rotate(t * 0.8 + p.phase);
          ctx.beginPath();
          ctx.moveTo(0, -radius * 1.3);
          ctx.lineTo(radius * 1.1, 0);
          ctx.lineTo(0, radius * 1.3);
          ctx.lineTo(-radius * 1.1, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(sizeRaf);
      ro.disconnect();
    };
  }, [preset, accent, secondary, active, siteTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function CategoryCarousel({
  categories,
  categoryCounts,
  mods,
  downstream,
  totalModCount,
  selectedCategory,
  onSelectCategory,
}: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [inView, setInView] = useState(true);
  const [previewState, setPreviewState] = useState<{
    baseCategory: string;
    index: number;
  } | null>(null);
  const [dragFloatOffset, setDragFloatOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    lastX: number;
    lastTime: number;
    velocityCardsPerMs: number;
    moved: boolean;
    inertiaRaf: number | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocityCardsPerMs: 0,
    moved: false,
    inertiaRaf: null,
  });
  const suppressNextClickRef = useRef(false);

  const [mode] = useModePreference();
  const [siteTheme] = useThemePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const carouselCopy = getModeContent(mode).modsPage;

  const items: CarouselEntry[] = useMemo(() => {
    const depScore = (m: EnrichedMod) => downstream.get(m.file)?.length ?? 0;
    const compareMods = (a: EnrichedMod, b: EnrichedMod) =>
      depScore(b) - depScore(a) ||
      Number(Boolean(b.iconUrl)) - Number(Boolean(a.iconUrl)) ||
      a.name.localeCompare(b.name);

    const byCategory = new Map<string, EnrichedMod[]>();
    for (const mod of mods) {
      let bucket = byCategory.get(mod.category);
      if (!bucket) {
        bucket = [];
        byCategory.set(mod.category, bucket);
      }
      bucket.push(mod);
    }

    const topOverall = [...mods].sort(compareMods).slice(0, 5);
    const allCount = [...categoryCounts.values()].reduce((sum, n) => sum + n, 0) || totalModCount;

    return [
      {
        slug: "",
        title: "All Categories",
        count: allCount,
        description: `Browse every category across all ${totalModCount} installed NeoForge mods.`,
        topMods: topOverall,
      },
      ...categories.map((category) => {
        const list = byCategory.get(category.slug) ?? [];
        const topMods = [...list].sort(compareMods).slice(0, 5);
        return {
          slug: category.slug,
          title: category.title,
          count: categoryCounts.get(category.slug) ?? 0,
          description: stripMarkdownLinks(category.intro) || `${category.title} mods in the pack.`,
          topMods,
        };
      }),
    ];
  }, [categories, categoryCounts, mods, downstream, totalModCount]);

  const selectedIndex = useMemo(() => {
    const idx = items.findIndex((i) => i.slug === selectedCategory);
    return idx >= 0 ? idx : 0;
  }, [items, selectedCategory]);

  const activeIndex =
    previewState && previewState.baseCategory === selectedCategory
      ? previewState.index
      : selectedIndex;

  const visualCenter = activeIndex + dragFloatOffset;
  const centeredNearestIdx = wrapIndex(Math.round(visualCenter), items.length);
  const activeEntry = items[centeredNearestIdx] ?? items[0]!;
  const activeTheme = useMemo(
    () => getCategoryTheme(activeEntry.slug, mode),
    [activeEntry.slug, mode],
  );
  const isPreviewing = activeEntry.slug !== selectedCategory;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const d = dragRef.current;
    return () => {
      if (d.inertiaRaf !== null) cancelAnimationFrame(d.inertiaRaf);
    };
  }, []);

  const stopInertia = () => {
    if (dragRef.current.inertiaRaf !== null) {
      cancelAnimationFrame(dragRef.current.inertiaRaf);
      dragRef.current.inertiaRaf = null;
    }
  };

  const applyEntry = (slug: string) => {
    stopInertia();
    setDragFloatOffset(0);
    setPreviewState(null);
    onSelectCategory(slug);
  };

  // Header < / > buttons immediately rotate & apply the adjacent category.
  const stepAndApply = (delta: number) => {
    if (items.length === 0) return;
    const nextIdx = wrapIndex(activeIndex + delta, items.length);
    const nextItem = items[nextIdx];
    if (nextItem) applyEntry(nextItem.slug);
  };

  // Keyboard Left/Right rotates preview focus without prematurely changing URL/filters; Enter applies.
  const rotatePreview = (delta: number, moveFocus = false) => {
    if (items.length === 0) return;
    stopInertia();
    setDragFloatOffset(0);
    const nextIdx = wrapIndex(activeIndex + delta, items.length);
    setPreviewState({ baseCategory: selectedCategory, index: nextIdx });
    if (moveFocus) {
      requestAnimationFrame(() => {
        cardRefs.current[nextIdx]?.focus({ preventScroll: true });
      });
    }
  };

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      rotatePreview(-1, true);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      rotatePreview(1, true);
    } else if (event.key === "Enter") {
      event.preventDefault();
      applyEntry(activeEntry.slug);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    stopInertia();
    suppressNextClickRef.current = false;
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: now,
      velocityCardsPerMs: 0,
      moved: false,
      inertiaRaf: null,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== event.pointerId) return;

    const totalDx = event.clientX - d.startX;
    if (Math.abs(totalDx) > 10 && !d.moved) {
      d.moved = true;
      suppressNextClickRef.current = true;
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if capture is unsupported.
      }
    }

    if (!d.moved) return;

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    const stepDx = event.clientX - d.lastX;
    // ~210px horizontal drag = 1 card step
    const instVel = -stepDx / 210 / dt;
    d.velocityCardsPerMs = d.velocityCardsPerMs * 0.5 + instVel * 0.5;
    d.lastX = event.clientX;
    d.lastTime = now;

    setDragFloatOffset(-totalDx / 210);
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== event.pointerId) return;
    d.active = false;

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore.
      }
    }

    if (!d.moved) {
      suppressNextClickRef.current = false;
      setIsDragging(false);
      return;
    }

    if (event.type === "pointercancel") {
      setIsDragging(false);
      setDragFloatOffset(0);
      suppressNextClickRef.current = false;
      return;
    }

    // Inertia coast + snap to nearest card, then apply on settle
    let floatOffset = -(event.clientX - d.startX) / 210;
    let vel = reducedMotion ? 0 : d.velocityCardsPerMs * 16; // per ~16ms frame
    vel = Math.max(-0.55, Math.min(0.55, vel));

    const finishSnap = (finalOffset: number) => {
      const targetIdx = wrapIndex(Math.round(activeIndex + finalOffset), items.length);
      setIsDragging(false);
      setDragFloatOffset(0);
      setPreviewState(null);
      const target = items[targetIdx];
      if (target) onSelectCategory(target.slug);
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 60);
    };

    if (Math.abs(vel) < 0.025 || reducedMotion) {
      finishSnap(floatOffset);
      return;
    }

    const stepInertia = () => {
      floatOffset += vel;
      vel *= 0.9;
      setDragFloatOffset(floatOffset);
      if (Math.abs(vel) < 0.015) {
        d.inertiaRaf = null;
        finishSnap(floatOffset);
        return;
      }
      d.inertiaRaf = requestAnimationFrame(stepInertia);
    };
    d.inertiaRaf = requestAnimationFrame(stepInertia);
  };

  return (
    <section
      ref={containerRef}
      aria-label={carouselCopy.carouselTitle}
      className="mode-card mt-4 overflow-hidden border border-rule bg-surface/85"
    >
      <div className="flex items-center justify-between border-b border-rule px-3.5 py-2 text-xs">
        <div className="flex items-center gap-2 font-mono">
          <Sparkles className="h-3.5 w-3.5 text-accent-text" aria-hidden />
          <span className="font-medium text-foreground">{carouselCopy.carouselTitle}</span>
          <span className="hidden text-muted sm:inline">·</span>
          <span className="mode-badge hidden border border-accent-border/60 bg-accent-soft px-2 py-0.5 text-xs italic text-accent-text sm:inline">
            {activeTheme.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {isPreviewing ? (
            <button
              type="button"
              onClick={() => applyEntry(activeEntry.slug)}
              className="mr-1 rounded-sm border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent-text hover:bg-accent/20"
            >
              Apply {activeEntry.title}
            </button>
          ) : (
            <span className="mr-1 font-mono text-xs text-muted">
              {activeEntry.title}
            </span>
          )}
          <button
            type="button"
            aria-label="Previous category"
            onClick={() => stepAndApply(-1)}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-sm border border-rule bg-background text-foreground transition-colors hover:border-accent-border hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next category"
            onClick={() => stepAndApply(1)}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-sm border border-rule bg-background text-foreground transition-colors hover:border-accent-border hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* CSS 3D Coverflow Stage (pointer drag + touch swipe + buttons + keyboard) */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Browse category realms. Click any category card to filter, drag or swipe to browse, or use Left and Right arrows with Enter."
        onKeyDown={handleStageKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className="relative flex h-[214px] w-full cursor-grab touch-pan-y select-none items-center justify-center overflow-hidden px-4 active:cursor-grabbing sm:h-[228px]"
      >
        {!reducedMotion ? (
          <AmbientParticleBackdrop
            preset={activeTheme.preset}
            accent={activeTheme.accent}
            secondary={activeTheme.secondary}
            active={inView}
            siteTheme={siteTheme}
          />
        ) : null}

        <div className="relative flex h-full w-full items-center justify-center [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_7%,black_93%,transparent_100%)] [mask-image:linear-gradient(to_right,transparent_0%,black_7%,black_93%,transparent_100%)]">
          {items.map((item, idx) => {
            const delta = circularDelta(idx, visualCenter, items.length);
            const absDelta = Math.abs(delta);
            if (absDelta > 3.2) return null;

            const isCenter = idx === centeredNearestIdx && Math.abs(dragFloatOffset) < 0.35;
            const isApplied = item.slug === selectedCategory;
            const theme = getCategoryTheme(item.slug, mode);

            const sign = delta === 0 ? 0 : Math.sign(delta);
            const tx =
              absDelta <= 1
                ? delta * 276
                : sign * (276 + (absDelta - 1) * 188);
            const scale = isCenter ? 1 : Math.max(0.76, 0.9 - (absDelta - 1) * 0.08);
            const rotY = reducedMotion || isCenter ? 0 : Math.max(-28, Math.min(28, -delta * 16));
            const opacity =
              absDelta < 0.4 ? 1 : absDelta <= 1.2 ? 0.88 : absDelta <= 2.2 ? 0.68 : 0.55;
            const cardTransform = reducedMotion
              ? `translate3d(${tx}px, 0, 0) scale(${scale})`
              : `perspective(1150px) translate3d(${tx}px, 0, 0) rotateY(${rotY}deg) scale(${scale})`;

            return (
              <button
                key={item.slug || "__all"}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                tabIndex={idx === centeredNearestIdx ? 0 : -1}
                aria-pressed={isApplied}
                onClick={(event) => {
                  if (suppressNextClickRef.current) {
                    event.preventDefault();
                    return;
                  }
                  applyEntry(item.slug);
                }}
                style={{
                  transform: cardTransform,
                  zIndex: Math.round(30 - absDelta * 5),
                  opacity,
                  borderTopColor: isCenter || isApplied ? theme.accent : undefined,
                  transition: isDragging
                    ? "none"
                    : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, border-color 180ms ease",
                }}
                className={cn(
                  "inv-slot-card absolute flex cursor-pointer flex-col justify-between rounded-sm border border-t-[3px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                  isCenter
                    ? "h-[176px] w-[300px] bg-surface p-4 shadow-md sm:h-[186px] sm:w-[356px]"
                    : "hidden h-[142px] w-[184px] bg-surface/95 p-3.5 hover:border-rule-strong sm:flex",
                  isApplied
                    ? "border-accent-border ring-1 ring-accent-border/45"
                    : "border-rule",
                )}
              >
                {isCenter ? (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate font-display text-lg font-medium leading-tight text-foreground">
                          {item.title}
                        </h2>
                        <div className="mt-0.5 font-sans text-xs italic text-accent-text">
                          {theme.label}
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className="rounded-sm border border-rule bg-background px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-foreground">
                          {item.count} mods
                        </span>
                        {isPreviewing ? (
                          <span className="font-mono text-xs text-accent-text">
                            Click / Enter
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <p className="line-clamp-1 text-xs text-muted">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="flex items-center gap-1.5">
                        {item.topMods.slice(0, 5).map((mod) => (
                          <span
                            key={mod.file}
                            title={mod.name}
                            className="inv-slot-icon inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-[2px] border border-rule-strong/65 bg-background"
                          >
                            <ModIcon
                              name={mod.name}
                              iconUrl={mod.iconUrl}
                              category={mod.category}
                              size={28}
                              textClassName="text-xs"
                            />
                          </span>
                        ))}
                      </div>
                      {item.count > item.topMods.length ? (
                        <span className="font-mono text-xs text-muted">
                          +{item.count - item.topMods.length}
                        </span>
                      ) : null}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: theme.accent }}
                        aria-hidden
                      />
                      <span className="font-mono text-xs tabular-nums text-muted">
                        {item.count}
                      </span>
                    </div>
                    <div>
                      <div className="line-clamp-2 font-display text-[15px] font-medium leading-tight text-foreground">
                        {item.title}
                      </div>
                      <div className="mt-1.5 truncate font-sans text-xs uppercase tracking-wide text-muted">
                        {theme.label}
                      </div>
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
