"use client";

import { useRouter } from "next/navigation";
import { Cog, Dices, ExternalLink, Shuffle, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { ModCard } from "@/components/ModCard";
import { buildModCardMetaMap, type ModCardMeta } from "@/lib/modMeta";
import { useModePreference, useReducedMotionPreference, type DualityMode } from "@/lib/preferences";
import { playUiSound } from "@/lib/sound";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mods: EnrichedMod[];
  cardMetaMap?: Map<string, ModCardMeta>;
  modeOverride?: DualityMode;
  compact?: boolean;
  onSelectMod?: (mod: EnrichedMod) => void;
};

type PullCategory = "all" | "tech" | "magic" | "weapons";

/** Pull-a-Mod randomized discovery engine: Lead brass dispenser vs Leylines tarot draw. */
export function PullAModWidget({
  mods,
  cardMetaMap,
  modeOverride,
  compact = false,
  onSelectMod,
}: Props) {
  const router = useRouter();
  const [siteMode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const mode = modeOverride ?? siteMode;
  const isLead = mode === "lead";
  const resolvedMetaMap = useMemo(
    () => cardMetaMap ?? buildModCardMetaMap(mods),
    [cardMetaMap, mods],
  );

  const [bucket, setBucket] = useState<PullCategory>("all");
  const [rolling, setRolling] = useState(false);
  const timerRef = useRef<number | null>(null);

  const pool = useMemo(() => {
    if (bucket === "all") return mods;
    if (bucket === "tech") {
      return mods.filter((m) => ["automation", "tech", "storage", "logistics"].includes(m.category));
    }
    if (bucket === "magic") {
      return mods.filter((m) => ["magic", "bosses", "dungeons", "worldgen"].includes(m.category));
    }
    return mods.filter((m) => ["weapons", "combat", "armor", "tools"].includes(m.category));
  }, [mods, bucket]);

  const activePool = pool.length > 0 ? pool : mods;

  const initialMod = useMemo(
    () => activePool.find((m) => m.file === "create.pw.toml") ?? activePool[0],
    [activePool],
  );
  const [drawnFile, setDrawnFile] = useState<string>(initialMod?.file ?? "");

  const currentMod =
    activePool.find((m) => m.file === drawnFile) ?? initialMod ?? mods[0];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const pullRandom = () => {
    if (activePool.length === 0) return;
    playUiSound(mode, "pull");

    const pickDifferent = () => {
      if (activePool.length === 1) return activePool[0]!;
      let candidate = activePool[Math.floor(Math.random() * activePool.length)]!;
      if (candidate.file === currentMod?.file) {
        candidate = activePool[(activePool.indexOf(candidate) + 1) % activePool.length]!;
      }
      return candidate;
    };

    const finalPick = pickDifferent();
    if (reducedMotion) {
      setDrawnFile(finalPick.file);
      return;
    }

    setRolling(true);
    let step = 0;
    const tick = () => {
      step += 1;
      if (step < 4) {
        setDrawnFile(activePool[Math.floor(Math.random() * activePool.length)]!.file);
        timerRef.current = window.setTimeout(tick, 75);
      } else {
        setDrawnFile(finalPick.file);
        setRolling(false);
        playUiSound(mode, "complete");
      }
    };
    tick();
  };

  if (!currentMod) return null;

  const openPicked = (m: EnrichedMod) => {
    if (onSelectMod) {
      onSelectMod(m);
    } else {
      router.push(`/mods?mod=${encodeURIComponent(m.file)}`);
    }
  };

  return (
    <div
      className={cn(
        "border border-rule bg-surface",
        isLead ? "p-4 sm:p-5" : "rounded-2xl p-5 sm:p-6",
        compact && "p-4",
      )}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md space-y-3">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent-text">
            {isLead ? <Shuffle className="h-3.5 w-3.5" aria-hidden="true" /> : <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{isLead ? "REQUISITION DISPENSER // RANDOM DRAW" : "Astral Divination // Pull-a-Mod"}</span>
          </div>
          <h3 className="mode-display text-2xl text-foreground">
            {isLead ? "Dispense a Random Pack Component" : "Draw an Unseen Tome"}
          </h3>
          <p className="text-sm text-muted">
            {isLead
              ? `Pull the brass lever to cycle any of ${activePool.length} manifest modules in this filter.`
              : `Draw from ${activePool.length} inscribed artifacts across the pack chronicle.`}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", "All 623"],
                ["tech", "Tech & Factory"],
                ["magic", "Magic & Realms"],
                ["weapons", "Arms & Combat"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setBucket(key)}
                className={cn(
                  "cursor-pointer border px-2 py-0.5 font-mono text-[11px] transition-colors",
                  !isLead && "rounded-full px-2.5",
                  bucket === key
                    ? "border-accent bg-accent-soft text-accent-text"
                    : "border-rule bg-background text-muted hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={pullRandom}
              disabled={rolling}
              className="mode-control inline-flex cursor-pointer items-center gap-2 bg-accent px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-contrast transition-transform active:translate-y-0.5 disabled:opacity-70"
            >
              {isLead ? (
                <Cog className={cn("h-4 w-4", rolling && "animate-spin")} aria-hidden="true" />
              ) : (
                <Dices className={cn("h-4 w-4", rolling && "animate-spin")} aria-hidden="true" />
              )}
              <span>{rolling ? "Cycling..." : isLead ? "Pull Brass Lever" : "Draw Random Card"}</span>
            </button>

            <button
              type="button"
              onClick={() => openPicked(currentMod)}
              className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-background px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
            >
              <span>Inspect</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="w-full max-w-md shrink-0">
          <ModCard
            mod={currentMod}
            meta={resolvedMetaMap.get(currentMod.file)}
            modeOverride={mode}
            density="compact"
            onOpen={openPicked}
          />
        </div>
      </div>
    </div>
  );
}
