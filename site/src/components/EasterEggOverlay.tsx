"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { KONAMI_SEQUENCE, triggerEasterEgg, type EasterEggKind } from "@/lib/easterEggs";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";

type ToastData = {
  id: number;
  kind: EasterEggKind;
  title: string;
  text: string;
};

const EGG_META: Record<EasterEggKind, { title: string; text: string }> = {
  "reality-collision": {
    title: "The two sides collided",
    text: "Nothing is broken. It will settle in a few seconds.",
  },
  "level-30": {
    title: "You reached level 30",
    text: "That is enough for the best row on an enchanting table.",
  },
  overclock: {
    title: "Overclocked",
    text: "You are on the Lead side now. Mind the gears.",
  },
  confluence: {
    title: "The leylines met",
    text: "You are on the Leylines side now. Mind the light.",
  },
  fused: {
    title: "Both sides at once",
    text: "You switched so often that each side kept the other’s blocks.",
  },
};

/** Where each experience orb flies to. */
const ORBS = [[-46, -52], [-12, -84], [30, -64], [64, -92], [96, -46], [140, -70]];

export function EasterEggOverlay() {
  const [toast, setToast] = useState<ToastData | null>(null);
  const [, setMode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const keyIndexRef = useRef(0);

  useEffect(() => {
    const onEgg = (event: Event) => {
      const kind = (event as CustomEvent<EasterEggKind>).detail;
      if (!kind || !EGG_META[kind]) return;
      const meta = EGG_META[kind];

      if (kind === "overclock") setMode("lead");
      if (kind === "confluence") setMode("leyline");

      if ((kind === "reality-collision" || kind === "confluence") && !reducedMotion) {
        document.documentElement.setAttribute("data-collision", "true");
        window.setTimeout(() => {
          document.documentElement.removeAttribute("data-collision");
        }, 2800);
      }

      setToast({ id: Date.now(), kind, ...meta });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      const expected = KONAMI_SEQUENCE[keyIndexRef.current];
      if (key === expected) {
        keyIndexRef.current += 1;
        if (keyIndexRef.current === KONAMI_SEQUENCE.length) {
          keyIndexRef.current = 0;
          triggerEasterEgg("reality-collision");
        }
      } else {
        keyIndexRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener("ll-easter-egg", onEgg);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("ll-easter-egg", onEgg);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion, setMode]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 6000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div className="egg-place" role="status">
      {toast ? (
        <div key={toast.id} className="egg" data-kind={toast.kind}>
          <i aria-hidden="true" />
          {toast.kind === "level-30" && !reducedMotion
            ? ORBS.map(([x, y], i) => (
                <u
                  key={i}
                  aria-hidden="true"
                  style={{ "--x": `${x}px`, "--y": `${y}px`, animationDelay: `${i * 70}ms` } as CSSProperties}
                />
              ))
            : null}
          <div>
            <p className="mode-display">
              <EnchantedText text={toast.title} triggerOnMount duration={520} />
            </p>
            <p>{toast.text}</p>
            {toast.kind === "fused" ? (
              <button
                type="button"
                className="text-btn"
                onClick={() => {
                  document.documentElement.removeAttribute("data-fused");
                  setToast(null);
                }}
              >
                Put them back
              </button>
            ) : null}
          </div>
          <button type="button" aria-label="Dismiss" className="pane-close" onClick={() => setToast(null)}>
            <X aria-hidden />
          </button>
        </div>
      ) : null}
    </div>
  );
}
