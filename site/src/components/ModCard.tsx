"use client";

import { memo, useMemo } from "react";

import { LeadSpecPlateCard, type CardProps } from "@/components/cards/LeadSpecPlateCard";
import { LeylineArcanaCard } from "@/components/cards/LeylineArcanaCard";
import { buildModCardMetaMap, type ModCardMeta } from "@/lib/modMeta";
import { useModePreference, type DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

export type CardDensity = "comfortable" | "compact";

type Props = {
  mod: EnrichedMod;
  meta?: ModCardMeta;
  modeOverride?: DualityMode;
  selected?: boolean;
  featured?: boolean;
  tiltEnabled?: boolean;
  density?: CardDensity;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

export const ModCard = memo(function ModCard({
  mod,
  meta,
  modeOverride,
  selected = false,
  featured = false,
  tiltEnabled = true,
  density = "comfortable",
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
    featured,
    density,
    tiltEnabled,
    onOpen,
    onTagClick,
    onHoverStart,
    onHoverEnd,
  };

  return mode === "lead" ? (
    <LeadSpecPlateCard {...cardProps} />
  ) : (
    <LeylineArcanaCard {...cardProps} />
  );
});
