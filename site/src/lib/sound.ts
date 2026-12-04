"use client";

import { useSyncExternalStore } from "react";

import type { DualityMode } from "@/lib/preferences";

const SOUND_STORAGE_KEY = "ll-sound";
const SOUND_EVENT = "ll-sound-change";

export type UiSoundKind = "click" | "flip" | "pull" | "complete";

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

export function useSoundPreference(): [boolean, (next: boolean) => void] {
  const enabled = useSyncExternalStore<boolean>(
    (cb) => {
      window.addEventListener(SOUND_EVENT, cb);
      window.addEventListener("storage", cb);
      return () => {
        window.removeEventListener(SOUND_EVENT, cb);
        window.removeEventListener("storage", cb);
      };
    },
    () => isSoundEnabled(),
    () => false,
  );

  function setEnabled(next: boolean) {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
    window.dispatchEvent(new Event(SOUND_EVENT));
  }

  return [enabled, setEnabled];
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === "suspended") {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/** Play subtle, opt-in tactile Web Audio feedback tailored to the active doctrine. */
export function playUiSound(mode: DualityMode, kind: UiSoundKind = "click"): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (mode === "lead") {
    // Crisp brass switch click / mechanical latch.
    osc.type = "triangle";
    const startFreq = kind === "complete" ? 520 : kind === "pull" ? 310 : 420;
    const endFreq = kind === "complete" ? 780 : 180;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.055);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.start(now);
    osc.stop(now + 0.065);
    return;
  }

  // Soft arcane sine chime / interval.
  osc.type = "sine";
  const freq =
    kind === "complete" ? 659.25 : kind === "flip" ? 587.33 : kind === "pull" ? 493.88 : 523.25;
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + 0.14);
  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  osc.start(now);
  osc.stop(now + 0.17);
}
