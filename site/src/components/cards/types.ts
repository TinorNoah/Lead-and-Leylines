import type { ModCardMeta } from "@/lib/modMeta";
import type { EnrichedMod } from "@/lib/types";

export type HoverTriggerKind = "hover" | "focus" | "touch";

export type CardProps = {
  mod: EnrichedMod;
  meta: ModCardMeta;
  selected?: boolean;
  density?: "comfortable" | "compact";
  replaySignal?: number;
  onOpen: (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;
  onTagClick?: (tag: string) => void;
  onHoverStart?: (
    mod: EnrichedMod,
    el: HTMLElement | null,
    kind?: HoverTriggerKind,
  ) => void;
  onHoverEnd?: () => void;
};
