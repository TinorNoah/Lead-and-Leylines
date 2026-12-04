"use client";

import { Eye, Lock, Radar, Sparkles } from "lucide-react";
import { useState } from "react";

import { FRACTURED_REALMS } from "@/content/packWorld";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  showSpoilers: boolean;
  onToggleSpoilers: () => void;
};

/** Interactive 20-realm map rendering Lead tactical sector radar vs Leylines celestial chart. */
export function RealmMapSection({ mode, showSpoilers, onToggleSpoilers }: Props) {
  const [selectedId, setSelectedId] = useState<string>(FRACTURED_REALMS[0]!.id);
  const isLead = mode === "lead";

  const selected =
    FRACTURED_REALMS.find((r) => r.id === selectedId) ?? FRACTURED_REALMS[0]!;
  const masked = Boolean(selected.spoiler && !showSpoilers);

  return (
    <section id="realm-map" aria-labelledby="realm-map-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            {isLead
              ? `SECTOR SURVEY // ${FRACTURED_REALMS.length} REALM NODES`
              : `Astral Atlas // ${FRACTURED_REALMS.length} Fractured Spheres`}
          </p>
          <h2 id="realm-map-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {isLead ? "20-Realm Gate & Orbital Telemetry" : "Map of the Twenty Realms"}
          </h2>
          <p className="text-[15px] text-muted">
            {isLead
              ? "From Bastion Zero at 0m to the Omniversal Ark across 11 planetary orbits—click any sector ping to inspect its Keeper clearance."
              : "Every dimension sealed by a Keeper rests along the fractured leyline spiral; later Hardmode spheres stay veiled until unveiled."}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSpoilers}
          aria-pressed={showSpoilers}
          className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-accent-border bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent-text transition-colors hover:bg-accent/20"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showSpoilers ? "Hide spoiler realms" : "Unseal Acts II–III realms"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_0.95fr]">
        {/* Interactive SVG Coordinate Map */}
        <div
          className={cn(
            "relative overflow-hidden border border-rule bg-surface p-4",
            !isLead && "rounded-2xl",
          )}
        >
          <svg
            viewBox="0 0 100 100"
            role="img"
            aria-label="Interactive coordinate chart of 20 fractured realms"
            className="h-[320px] w-full select-none sm:h-[360px]"
          >
            {isLead ? (
              <g opacity="0.22" stroke="currentColor" className="text-muted">
                {[20, 40, 60, 80].map((pos) => (
                  <g key={pos}>
                    <line x1={pos} y1="4" x2={pos} y2="96" strokeWidth="0.3" strokeDasharray="1 1.5" />
                    <line x1="4" y1={pos} x2="96" y2={pos} strokeWidth="0.3" strokeDasharray="1 1.5" />
                  </g>
                ))}
                <circle cx="50" cy="50" r="38" fill="none" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
              </g>
            ) : (
              <g opacity="0.24" stroke="currentColor" fill="none" className="text-accent">
                <circle cx="50" cy="50" r="22" strokeWidth="0.35" strokeDasharray="1 2" />
                <circle cx="50" cy="50" r="34" strokeWidth="0.35" strokeDasharray="1.5 2.5" />
                <circle cx="50" cy="50" r="45" strokeWidth="0.35" />
              </g>
            )}

            {/* Path linking consecutive tiers */}
            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeOpacity={isLead ? "0.45" : "0.35"}
              strokeWidth={isLead ? "0.45" : "0.55"}
              strokeDasharray={isLead ? "1.5 1" : undefined}
              points={FRACTURED_REALMS.map((r) => `${r.x},${r.y}`).join(" ")}
            />

            {FRACTURED_REALMS.map((realm, idx) => {
              const active = realm.id === selected.id;
              const veiled = Boolean(realm.spoiler && !showSpoilers);
              return (
                <g
                  key={realm.id}
                  tabIndex={0}
                  role="button"
                  aria-label={veiled ? `Sealed realm ${idx + 1}` : `${realm.name} (${realm.tier})`}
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
                      cx={realm.x}
                      cy={realm.y}
                      r={isLead ? 3.8 : 4.2}
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="0.45"
                    />
                  ) : null}
                  {isLead ? (
                    <rect
                      x={realm.x - 1.5}
                      y={realm.y - 1.5}
                      width="3"
                      height="3"
                      fill={active ? "var(--accent)" : veiled ? "var(--rule-strong)" : "var(--mode-secondary)"}
                      stroke="var(--surface)"
                      strokeWidth="0.4"
                    />
                  ) : (
                    <circle
                      cx={realm.x}
                      cy={realm.y}
                      r={active ? 2.1 : 1.55}
                      fill={active ? "var(--accent)" : veiled ? "var(--rule-strong)" : "var(--mode-secondary)"}
                      stroke="var(--surface)"
                      strokeWidth="0.45"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Compact accessible selector strip */}
          <div className="mt-2 flex flex-wrap gap-1 border-t border-rule/80 pt-3">
            {FRACTURED_REALMS.map((realm, idx) => {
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
                  {veiled ? `??-${String(idx + 1).padStart(2, "0")}` : realm.name.split(" (")[0]}
                </button>
              );
            })}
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
                <span>{isLead ? selected.leadSector : `${selected.act} · ${selected.tier}`}</span>
              </span>
              <span className="mode-badge border border-rule bg-background px-2 py-0.5 text-muted">
                {selected.tier}
              </span>
            </div>

            {masked ? (
              <div className="space-y-3 border border-dashed border-accent-border bg-background/70 p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-mode-signal">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>{isLead ? "CLASSIFIED ORBITAL TELEMETRY" : "Veiled Realm Coordinates"}</span>
                </div>
                <p className="text-sm text-muted">
                  This {selected.act} realm stays masked until you unveil post-Act I Hardmode destinations.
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
            Coordinates map all 9 FTB Quest campaign acts + 11 orbital ReikaTech spheres.
          </p>
        </article>
      </div>
    </section>
  );
}
