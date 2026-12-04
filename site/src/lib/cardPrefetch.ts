import type { DualityMode } from "@/lib/preferences";

const prefetchedModes = new Set<DualityMode>();

/** Prefetch the inactive mode's card bundle on idle or toggle hover without importing mod-meta.ts. */
export function prefetchCardModule(mode: DualityMode): void {
  if (prefetchedModes.has(mode)) return;
  prefetchedModes.add(mode);
  if (mode === "leyline") {
    void import("@/components/cards/RunestoneConduitCard");
  } else {
    void import("@/components/cards/MachineModuleCard");
  }
}
