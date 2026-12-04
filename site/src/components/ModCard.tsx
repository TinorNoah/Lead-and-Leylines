"use client";

import { memo, useMemo } from "react";

import { MachineModuleCard } from "@/components/cards/MachineModuleCard";
import { SigilCircuitCard } from "@/components/cards/SigilCircuitCard";
import type { CardProps, HoverTriggerKind } from "@/components/cards/types";
import { buildModCardMetaMap, type ModCardMeta } from "@/lib/modMeta";
import { useModePreference, type DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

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
    return <SigilCircuitCard {...cardProps} />;
  }
  return <MachineModuleCard {...cardProps} />;
});
