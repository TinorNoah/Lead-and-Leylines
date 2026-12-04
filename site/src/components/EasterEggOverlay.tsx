"use client";

import { Sparkles, Wrench, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { KONAMI_SEQUENCE, triggerEasterEgg, type EasterEggKind } from "@/lib/easterEggs";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";

type ToastData = {
  id: number;
  kind: EasterEggKind;
  title: string;
  subtitle: string;
};

const EGG_META: Record<EasterEggKind, { title: string; subtitle: string }> = {
  "reality-collision": {
    title: "Reality Collision Detected",
    subtitle: "Leyline resonance destabilized across 623 pack signatures",
  },
  "level-30": {
    title: "Level 30 Enchantment Unlocked",
    subtitle: "Three bookshelves of Standard Galactic runes aligned",
  },
  overclock: {
    title: "Brass Overclock Engaged",
    subtitle: "Rotational kinetic pressure boosted to 256 RPM",
  },
  confluence: {
    title: "Leyline Confluence Achieved",
    subtitle: "Act III astral conduits synchronized",
  },
  fused: {
    title: "Fused Doctrine Unlocked",
    subtitle: "Lead brass plates and Leyline luminescence merged across components.",
  },
};

const XP_ORBS = [
  { x: -32, y: -22, delay: 0 },
  { x: 18, y: -36, delay: 0.08 },
  { x: 54, y: -18, delay: 0.14 },
  { x: -14, y: -42, delay: 0.18 },
  { x: 36, y: -30, delay: 0.24 },
];

export function EasterEggOverlay() {
  const [toast, setToast] = useState<ToastData | null>(null);
  const [, setMode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const keyIndexRef = useRef(0);
  const timerRef = useRef<number | null>(null);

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

      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      setToast({ id: Date.now(), kind, ...meta });
      timerRef.current = window.setTimeout(() => setToast(null), 4200);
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
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      window.removeEventListener("ll-easter-egg", onEgg);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion, setMode]);

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[70]">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            className="mc-tooltip pointer-events-auto relative w-[320px] max-w-[calc(100vw-32px)] rounded-[3px] px-4 py-3 text-left"
          >
            {toast.kind === "level-30" && !reducedMotion
              ? XP_ORBS.map((orb, idx) => (
                  <motion.span
                    key={idx}
                    aria-hidden
                    initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.7 }}
                    animate={{ opacity: 0, x: orb.x, y: orb.y, scale: 1.25 }}
                    transition={{ duration: 0.9, delay: orb.delay }}
                    className="pointer-events-none absolute left-6 top-2 h-2.5 w-2.5 rounded-full bg-[#80ff20] shadow-[0_0_8px_#80ff20]"
                  />
                ))
              : null}

            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {toast.kind === "overclock" ? (
                  <Wrench className="h-4 w-4 text-[#f0c65a]" />
                ) : toast.kind === "level-30" ? (
                  <Zap className="h-4 w-4 text-[#80ff20]" />
                ) : (
                  <Sparkles className="h-4 w-4 text-[#c4b5fd]" />
                )}
                <span className="font-display text-sm font-semibold text-[#ffe082]">
                  <EnchantedText text={toast.title} triggerOnMount duration={520} />
                </span>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setToast(null)}
                className="rounded-sm p-0.5 text-white/60 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1 font-mono text-xs text-[#e8e6df]">{toast.subtitle}</p>
            {toast.kind === "fused" ? (
              <div className="mt-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    document.documentElement.removeAttribute("data-fused");
                    setToast(null);
                  }}
                  className="cursor-pointer rounded-sm border border-[#4fdcc7]/60 bg-[#4fdcc7]/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#4fdcc7] hover:bg-[#4fdcc7]/25"
                >
                  Reset mode
                </button>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
