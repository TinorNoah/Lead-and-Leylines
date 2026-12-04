"use client";

import dynamic from "next/dynamic";
import { memo, useMemo } from "react";

import type { CardProps, HoverTriggerKind } from "@/components/cards/types";
import { buildModCardMetaMap, type ModCardMeta } from "@/lib/modMeta";
import { useModePreference, type DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

const MachineModuleCard = dynamic<CardProps>(() =>
  import("@/components/cards/MachineModuleCard").then((m) => m.MachineModuleCard),
);

const RunestoneConduitCard = dynamic<CardProps>(() =>
  import("@/components/cards/RunestoneConduitCard").then((m) => m.RunestoneConduitCard),
);

const prefetchedModes = new Set<DualityMode>();

/** Prefetch the inactive mode's card bundle on idle or toggle hover. */
export function prefetchCardModule(mode: DualityMode): void {
  if (prefetchedModes.has(mode)) return;
  prefetchedModes.add(mode);
  if (mode === "leyline") {
    void import("@/components/cards/RunestoneConduitCard");
  } else {
    void import("@/components/cards/MachineModuleCard");
  }
}

export type CardDensity = "comfortable" | "compact";

type Props = {
  mod: EnrichedMod;
  meta?: ModCardMeta;
  modeOverride?: DualityMode;
  selected?: boolean;
  density?: CardDensity;
  replaySignal?: number;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null, kind?: HoverTriggerKind) => void;
  onHoverEnd?: () => void;
};

export const ModCard = memo(function ModCard({
  mod,
  meta,
  modeOverride,
  selected = false,
  density = "comfortable",
  replaySignal = 0,
  onOpen,
  onTagClick,
  onHoverStart,
  onHoverEnd,
}: Props) {
  const [siteMode] = useModePreference();
  const mode = modeOverride ?? siteMode;

  const resolvedMeta = useMemo(
    () => meta ?? buildModCardMetaMap([mod]).get(mod.file)!,
    [meta, mod],
  );

  const cardProps: CardProps = {
    mod,
    meta: resolvedMeta,
    selected,
    density,
    replaySignal,
    onOpen,
    onTagClick,
    onHoverStart,
    onHoverEnd,
  };

  if (mode === "leyline") {
    return <RunestoneConduitCard {...cardProps} />;
  }
  return <MachineModuleCard {...cardProps} />;
});
