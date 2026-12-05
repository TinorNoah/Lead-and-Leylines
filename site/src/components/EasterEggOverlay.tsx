"use client";

import { Sparkles, Wrench, X, Zap } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { EnchantedText } from "@/components/EnchantedText";
import { loadAnime } from "@/lib/anime";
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
  { x: 18, y: -36, delay: 80 },
  { x: 54, y: -18, delay: 140 },
  { x: -14, y: -42, delay: 180 },
  { x: 36, y: -30, delay: 240 },
];

export function EasterEggOverlay() {
  const [toast, setToast] = useState<ToastData | null>(null);
  const [, setMode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const keyIndexRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const toastRef = useRef<HTMLDivElement>(null);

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

  useLayoutEffect(() => {
    const el = toastRef.current;
    if (!toast || !el || reducedMotion) return;
    let cancelled = false;
    let mainAnim: { pause: () => void } | null = null;
    const orbAnims: Array<{ pause: () => void }> = [];

    void loadAnime().then(({ animate }) => {
      if (cancelled || !el.isConnected) return;
      mainAnim = animate(el, {
        opacity: [0, 1],
        translateY: [16, 0],
        scale: [0.96, 1],
        duration: 240,
        ease: "outCubic",
      });

      const orbs = Array.from(el.querySelectorAll<HTMLElement>("[data-xp-orb]"));
      for (let idx = 0; idx < orbs.length; idx += 1) {
        const orb = orbs[idx]!;
        const spec = XP_ORBS[idx]!;
        orbAnims.push(
          animate(orb, {
            opacity: [0.95, 0],
            translateX: [0, spec.x],
            translateY: [0, spec.y],
            scale: [0.7, 1.25],
            duration: 900,
            delay: spec.delay,
            ease: "outQuad",
          }),
        );
      }
    });

    return () => {
      cancelled = true;
      mainAnim?.pause();
      for (const oa of orbAnims) oa.pause();
    };
  }, [toast, reducedMotion]);

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[70]">
      {toast ? (
        <div
          key={toast.id}
          ref={toastRef}
          className="mc-tooltip pointer-events-auto relative w-[320px] max-w-[calc(100vw-32px)] rounded-[3px] px-4 py-3 text-left"
        >
          {toast.kind === "level-30" && !reducedMotion
            ? XP_ORBS.map((_, idx) => (
                <span
                  key={idx}
                  data-xp-orb=""
                  aria-hidden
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
        </div>
      ) : null}
    </div>
  );
}
