"use client";

import { Eye, Lock, Radar, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { FRACTURED_REALMS, type FracturedRealmNode } from "@/content/packWorld";
import { loadAnime } from "@/lib/anime";
import { useReducedMotionPreference, type DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  showSpoilers: boolean;
  onToggleSpoilers: () => void;
};

type ClusterStar = {
  x: number;
  y: number;
  r: number;
};

function constellationCluster(realm: FracturedRealmNode, idx: number): ClusterStar[] {
  const count = 3 + (idx % 3); // 3-5 stars per constellation cluster
  const stars: ClusterStar[] = [{ x: realm.x, y: realm.y, r: 1.45 }];
  for (let i = 1; i < count; i += 1) {
    const angle = ((idx * 57 + i * 115) * Math.PI) / 180;
    const dist = 2.4 + ((idx + i) % 3) * 1.1;
    stars.push({
      x: Math.round((realm.x + Math.cos(angle) * dist) * 100) / 100,
      y: Math.round((realm.y + Math.sin(angle) * dist) * 100) / 100,
      r: 0.72,
    });
  }
  return stars;
}

function buildCurvedSpiralLinks(realms: FracturedRealmNode[]): string[] {
  const paths: string[] = [];
  for (let i = 0; i < realms.length - 1; i += 1) {
    const a = realms[i]!;
    const b = realms[i + 1]!;
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    // Perpendicular curve pull toward/away from center so links sweep along the spiral
    const cx = Math.round((mx - dy * 0.24) * 100) / 100;
    const cy = Math.round((my + dx * 0.24) * 100) / 100;
    paths.push(`M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`);
  }
  return paths;
}

/**
 * Interactive 21-Realm Map:
 * - Leylines: true spiral star-chart with constellation clusters, scroll-drawn curved ley-lines, and mist-veiled spoiler zones
 * - Lead: tactical sector coordinate map with rotating radar sweep and pinned telemetry dossiers
 */
export function RealmMapSection({ mode, showSpoilers, onToggleSpoilers }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sweepRef = useRef<SVGGElement>(null);
  const hasDrawnRef = useRef(false);

  const [selectedId, setSelectedId] = useState<string>(FRACTURED_REALMS[0]!.id);
  const [veiledExpanded, setVeiledExpanded] = useState(false);
  const [, , reducedMotion] = useReducedMotionPreference();
  const isLead = mode === "lead";

  const realmCount = FRACTURED_REALMS.length; // 21 real dimensions
  const veiledRealms = useMemo(
    () => FRACTURED_REALMS.filter((r) => Boolean(r.spoiler)),
    [],
  );
  const openRealms = useMemo(
    () => FRACTURED_REALMS.filter((r) => !r.spoiler),
    [],
  );
  const selected =
    FRACTURED_REALMS.find((r) => r.id === selectedId) ?? FRACTURED_REALMS[0]!;
  const masked = Boolean(selected.spoiler && !showSpoilers);

  const spiralPaths = useMemo(() => buildCurvedSpiralLinks(FRACTURED_REALMS), []);
  const clusters = useMemo(
    () => FRACTURED_REALMS.map((r, idx) => constellationCluster(r, idx)),
    [],
  );

  // Leylines curved ley-lines draw in when scrolled into view (static under reduced motion)
  useEffect(() => {
    if (isLead || reducedMotion || hasDrawnRef.current) return;
    const el = sectionRef.current;
    const svg = svgRef.current;
    if (!el || !svg) return;

    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || hasDrawnRef.current) return;
        hasDrawnRef.current = true;
        void loadAnime().then(({ animate }) => {
          if (cancelled || !svg.isConnected) return;
          const lines = svg.querySelectorAll<SVGPathElement>("[data-spiral-arc]");
          lines.forEach((line, idx) => {
            const len = line.getTotalLength();
            line.style.strokeDasharray = String(len);
            line.style.strokeDashoffset = String(len);
            animate(line, {
              strokeDashoffset: 0,
              duration: 520,
              delay: idx * 35,
              ease: "outQuad",
            });
          });
        });
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [isLead, reducedMotion]);

  // Lead subtle radar sweep arm (paused on reduced motion)
  useEffect(() => {
    if (!isLead || reducedMotion || !sweepRef.current) return;
    const sweepEl = sweepRef.current;
    let cancelled = false;
    let anim: { pause: () => void } | null = null;
    void loadAnime().then(({ animate }) => {
      if (cancelled || !sweepEl.isConnected) return;
      anim = animate(sweepEl, {
        rotate: 360,
        duration: 9000,
        ease: "linear",
        loop: true,
      });
    });
    return () => {
      cancelled = true;
      anim?.pause();
    };
  }, [isLead, reducedMotion]);

  return (
    <section ref={sectionRef} id="realm-map" aria-labelledby="realm-map-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            {isLead
              ? `SECTOR SURVEY // ${realmCount} REALM COORDINATES`
              : `Astral Star Chart · ${realmCount} Fractured Realms`}
          </p>
          <h2 id="realm-map-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {isLead ? `${realmCount}-Realm Tactical Sector Radar` : `Star Chart of ${realmCount} Realms`}
          </h2>
          <p className="text-[15px] text-muted">
            {isLead
              ? `All ${realmCount} manifest dimensions mapped from Bastion Zero through every orbital sphere. Click a sector pin for Keeper clearance.`
              : `Each of the ${realmCount} real dimensions shines as a constellation along the fractured spiral; Act II–III spheres rest veiled in mist.`}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSpoilers}
          aria-pressed={showSpoilers}
          className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-accent-border bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent-text transition-colors hover:bg-accent/20"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showSpoilers ? `Hide spoiler realms` : `Unseal Acts II–III realms`}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_0.95fr]">
        {/* Interactive Map Canvas */}
        <div
          className={cn(
            "relative overflow-hidden border border-rule bg-surface p-4",
            !isLead && "rounded-2xl",
          )}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 100 100"
            role="img"
            aria-label={isLead ? `Tactical grid map of ${realmCount} realms` : `Spiral constellation star chart of ${realmCount} realms`}
            className="h-[340px] w-full select-none sm:h-[380px]"
          >
            <defs>
              <radialGradient id="realm-mist-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="radar-wedge" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.24" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {isLead ? (
              <>
                {/* Coordinate grid lines & axis ticks */}
                <g opacity="0.24" stroke="currentColor" className="text-muted">
                  {[11, 24, 37, 50, 63, 76, 89].map((x, idx) => (
                    <g key={`cx-${idx}`}>
                      <line x1={x} y1="6" x2={x} y2="92" strokeWidth="0.25" strokeDasharray="1 1.5" />
                      <text x={x} y="97" textAnchor="middle" fontSize="2.7" fill="currentColor" stroke="none">
                        {["A", "B", "C", "D", "E", "F", "G"][idx]}
                      </text>
                    </g>
                  ))}
                  {[22, 50, 78].map((y, idx) => (
                    <g key={`cy-${idx}`}>
                      <line x1="6" y1={y} x2="94" y2={y} strokeWidth="0.25" strokeDasharray="1 1.5" />
                      <text x="3" y={y + 1} textAnchor="middle" fontSize="2.7" fill="currentColor" stroke="none">
                        {idx + 1}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Radar sweep wedge centered at 50,50 */}
                <g ref={sweepRef} style={{ transformOrigin: "50px 50px" }}>
                  <path d="M 50 50 L 50 12 A 38 38 0 0 1 82 30 Z" fill="url(#radar-wedge)" />
                  <line x1="50" y1="50" x2="50" y2="12" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="0.4" />
                </g>

                {/* Tactical sector pins */}
                {FRACTURED_REALMS.map((realm, idx) => {
                  const active = realm.id === selected.id;
                  const veiled = Boolean(realm.spoiler && !showSpoilers);
                  return (
                    <g
                      key={realm.id}
                      tabIndex={0}
                      role="button"
                      aria-label={veiled ? `Classified sector ${realm.gridCoord}` : `${realm.name} (${realm.gridCoord})`}
                      aria-pressed={active}
                      onClick={() => setSelectedId(realm.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(realm.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {active ? (
                        <circle
                          cx={realm.tx}
                          cy={realm.ty}
                          r="4.2"
                          fill="var(--accent-soft)"
                          stroke="var(--accent)"
                          strokeWidth="0.45"
                        />
                      ) : null}
                      <rect
                        x={realm.tx - 1.65}
                        y={realm.ty - 1.65}
                        width="3.3"
                        height="3.3"
                        fill={active ? "var(--accent)" : veiled ? "var(--rule-strong)" : "var(--mode-secondary)"}
                        stroke="var(--surface)"
                        strokeWidth="0.4"
                      />
                      <text
                        x={realm.tx}
                        y={realm.ty + 5.2}
                        textAnchor="middle"
                        fontSize="2.2"
                        fontFamily="var(--font-mono)"
                        fill={active ? "var(--accent-text)" : "var(--ink-muted)"}
                      >
                        {veiled ? `??-${idx + 1}` : realm.gridCoord}
                      </text>
                    </g>
                  );
                })}
              </>
            ) : (
              <>
                {/* Celestial spiral coordinate rings */}
                <g opacity="0.22" stroke="var(--accent)" fill="none">
                  <circle cx="50" cy="50" r="14" strokeWidth="0.3" strokeDasharray="1 2" />
                  <circle cx="50" cy="50" r="28" strokeWidth="0.3" strokeDasharray="1 2" />
                  <circle cx="50" cy="50" r="42" strokeWidth="0.35" />
                </g>

                {/* Curved spiral ley-lines joining realms (drawn smoothly on scroll) */}
                {spiralPaths.map((d, idx) => (
                  <path
                    key={`arc-${idx}`}
                    data-spiral-arc=""
                    d={d}
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.48"
                    strokeWidth="0.45"
                  />
                ))}

                {/* 3-5 Star Constellation Clusters along Spiral */}
                {FRACTURED_REALMS.map((realm, idx) => {
                  const active = realm.id === selected.id;
                  const veiled = Boolean(realm.spoiler && !showSpoilers);
                  const stars = clusters[idx]!;
                  return (
                    <g
                      key={realm.id}
                      tabIndex={0}
                      role="button"
                      aria-label={veiled ? `Veiled realm ${idx + 1} of ${realmCount}` : `${realm.name} (${realm.tier})`}
                      aria-pressed={active}
                      onClick={() => setSelectedId(realm.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(realm.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {/* Mist shroud covering locked spoiler constellations */}
                      {veiled ? (
                        <circle cx={realm.x} cy={realm.y} r="6.5" fill="url(#realm-mist-grad)" />
                      ) : null}

                      {/* Constellation micro-lines connecting stars inside cluster */}
                      {stars.slice(1).map((st, sIdx) => (
                        <line
                          key={`cs-${sIdx}`}
                          x1={stars[0]!.x}
                          y1={stars[0]!.y}
                          x2={st.x}
                          y2={st.y}
                          stroke={veiled ? "var(--rule-strong)" : "var(--mode-secondary)"}
                          strokeOpacity={active ? "0.7" : "0.38"}
                          strokeWidth="0.28"
                        />
                      ))}

                      {active ? (
                        <circle
                          cx={realm.x}
                          cy={realm.y}
                          r="4.2"
                          fill="var(--accent-soft)"
                          stroke="var(--accent)"
                          strokeWidth="0.4"
                        />
                      ) : null}

                      {stars.map((st, sIdx) => (
                        <circle
                          key={`star-${sIdx}`}
                          cx={st.x}
                          cy={st.y}
                          r={sIdx === 0 && active ? 1.85 : st.r}
                          fill={
                            active
                              ? "var(--accent)"
                              : veiled
                                ? "var(--rule-strong)"
                                : sIdx === 0
                                  ? "var(--mode-secondary)"
                                  : "var(--accent-text)"
                          }
                          opacity={veiled ? 0.55 : 0.95}
                        />
                      ))}
                    </g>
                  );
                })}
              </>
            )}
          </svg>

          {/* Compact accessible selector strip: collapse veiled realms into one expandable chip */}
          <div className="mt-2 flex flex-wrap gap-1 border-t border-rule/80 pt-3">
            {(showSpoilers || veiledExpanded ? FRACTURED_REALMS : openRealms).map((realm, idx) => {
              const active = realm.id === selected.id;
              const veiled = Boolean(realm.spoiler && !showSpoilers);
              return (
                <button
                  key={realm.id}
                  type="button"
                  onClick={() => setSelectedId(realm.id)}
                  className={cn(
                    "cursor-pointer border px-1.5 py-0.5 font-mono text-[10px] transition-colors",
                    !isLead && "rounded-full px-2",
                    active
                      ? "border-accent bg-accent text-accent-contrast"
                      : "border-rule bg-background text-muted hover:border-rule-strong hover:text-foreground",
                  )}
                >
                  {veiled ? `Veiled ${idx + 1}` : realm.name.split(" (")[0]}
                </button>
              );
            })}
            {!showSpoilers && veiledRealms.length > 0 ? (
              <button
                type="button"
                aria-expanded={veiledExpanded}
                onClick={() => setVeiledExpanded((prev) => !prev)}
                className={cn(
                  "cursor-pointer border border-dashed border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent-text transition-colors hover:bg-accent/20",
                  !isLead && "rounded-full px-2.5",
                )}
              >
                {veiledExpanded
                  ? "Collapse veiled realms"
                  : `+${veiledRealms.length} veiled realms`}
              </button>
            ) : null}
          </div>
        </div>

        {/* Selected Realm Dossier */}
        <article
          aria-live="polite"
          className={cn(
            "flex flex-col justify-between border border-rule bg-surface p-6",
            !isLead && "rounded-2xl",
          )}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-accent-text">
                {isLead ? <Radar className="h-3.5 w-3.5" aria-hidden="true" /> : <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>
                  {isLead
                    ? `${selected.leadSector} · GRID ${selected.gridCoord}`
                    : `${selected.act} · ${selected.tier}`}
                </span>
              </span>
              <span className="mode-badge border border-rule bg-background px-2 py-0.5 text-muted">
                {selected.tier}
              </span>
            </div>

            {masked ? (
              <div className="space-y-3 border border-dashed border-accent-border bg-background/70 p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-mode-signal-text">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>{isLead ? "CLASSIFIED ORBITAL TELEMETRY" : "Veiled in Astral Mist"}</span>
                </div>
                <p className="text-sm text-muted">
                  This {selected.act} destination remains veiled until you unseal Acts II–III realms.
                </p>
                <button
                  type="button"
                  onClick={onToggleSpoilers}
                  className="mode-control inline-flex cursor-pointer items-center gap-1.5 bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-accent-contrast"
                >
                  Reveal spoiler coordinates
                </button>
              </div>
            ) : (
              <>
                <div>
                  <h3 className="mode-display text-2xl text-foreground sm:text-3xl">{selected.name}</h3>
                  <p className="mt-1 font-mono text-xs text-muted">{selected.dimensionId}</p>
                </div>
                <p className="text-[15px] leading-relaxed text-muted">{selected.summary}</p>
                <div className="border-t border-rule pt-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
                    {isLead ? "Clearance Gate" : "Keeper Seal"}
                  </div>
                  <p className="mt-1 font-mono text-xs text-foreground">{selected.keeperGate}</p>
                </div>
              </>
            )}
          </div>

          <p className="mt-6 border-t border-rule/80 pt-3 font-mono text-[11px] text-muted">
            {realmCount} total dimensions: 10 campaign realities + 11 orbital frontier spheres.
          </p>
        </article>
      </div>
    </section>
  );
}
