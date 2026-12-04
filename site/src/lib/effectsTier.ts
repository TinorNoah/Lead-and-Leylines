"use client";

import { useSyncExternalStore } from "react";

import { useReducedMotionPreference } from "@/lib/preferences";

export type EffectsTier = "full" | "lite";

const noopSubscribe = () => () => {};

function detectLowCapability(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    hardwareConcurrency?: number;
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) {
    return true;
  }
  return false;
}

/**
 * Returns `"lite"` when reduced-motion, Save-Data, or low-core hardware (`<= 4` threads) applies,
 * disabling heavy particle loops and interactive graph physics while keeping full visual layout.
 */
export function useEffectsTier(): EffectsTier {
  const [, , reducedMotion] = useReducedMotionPreference();
  const lowCapability = useSyncExternalStore(noopSubscribe, detectLowCapability, () => false);
  return reducedMotion || lowCapability ? "lite" : "full";
}
