"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { loadAnime } from "@/lib/anime";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { playUiSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

type Props = {
  text?: string;
  className?: string;
};

type ActiveAnim = { pause: () => void };

/**
 * Mode-distinct header brand wordmark animation:
 * - Lead: unhurried mechanical split-flap brass reel roll + caliper underline (~1.05s)
 * - Leylines: illuminated ink-gold glyph wave + center-outward astral filament (~1.1s)
 * Layout width stays fixed per glyph so adjacent badges never shift.
 */
export function BrandWordmark({ text = "Lead & Leylines", className }: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const wordAnimRef = useRef<ActiveAnim | null>(null);
  const lineAnimRef = useRef<ActiveAnim | null>(null);

  const [hovered, setHovered] = useState(false);
  const [mode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const hoverTokenRef = useRef(0);

  const chars = useMemo(() => [...text], [text]);

  const stopAnims = useCallback(() => {
    hoverTokenRef.current += 1;
    wordAnimRef.current?.pause();
    lineAnimRef.current?.pause();
  }, []);

  // Reset any mid-flight transforms cleanly when switching Lead <-> Leylines or toggling reduced motion.
  useEffect(() => {
    stopAnims();
    const root = rootRef.current;
    if (!root) return;
    for (const el of root.querySelectorAll<HTMLElement>("[data-brand-reel], [data-brand-glyph]")) {
      el.style.transform = "";
    }
    if (lineRef.current) {
      lineRef.current.style.transform = "scaleX(0)";
    }
  }, [mode, reducedMotion, stopAnims]);

  const playEnter = useCallback(
    (playAudio = true) => {
      setHovered(true);
      if (reducedMotion) return;
      const root = rootRef.current;
      if (!root) return;

      stopAnims();
      const token = hoverTokenRef.current;
      if (playAudio) playUiSound(mode, "click");

      void loadAnime().then(({ animate, stagger }) => {
        if (hoverTokenRef.current !== token || !root.isConnected) return;
        if (mode === "lead") {
          const reels = root.querySelectorAll<HTMLElement>("[data-brand-reel]");
          if (reels.length > 0) {
            wordAnimRef.current = animate(reels, {
              translateY: "-50%",
              duration: 540,
              delay: stagger(42),
              ease: "outBack(1.35)",
            });
          }
          if (lineRef.current) {
            lineAnimRef.current = animate(lineRef.current, {
              scaleX: 1,
              duration: 620,
              ease: "outCubic",
            });
          }
          return;
        }

        const glyphs = root.querySelectorAll<HTMLElement>("[data-brand-glyph]");
        if (glyphs.length > 0) {
          wordAnimRef.current = animate(glyphs, {
            translateY: [
              { to: -3.5, duration: 340, ease: "outSine" },
              { to: 0, duration: 380, ease: "inOutSine" },
            ],
            delay: stagger(50),
          });
        }
        if (lineRef.current) {
          lineAnimRef.current = animate(lineRef.current, {
            scaleX: 1,
            duration: 650,
            ease: "outCubic",
          });
        }
      });
    },
    [mode, reducedMotion, stopAnims],
  );

  const playLeave = useCallback(() => {
    setHovered(false);
    if (reducedMotion) return;
    const root = rootRef.current;
    if (!root) return;

    stopAnims();
    const token = hoverTokenRef.current;

    void loadAnime().then(({ animate, stagger }) => {
      if (hoverTokenRef.current !== token || !root.isConnected) return;
      if (mode === "lead") {
        const reels = root.querySelectorAll<HTMLElement>("[data-brand-reel]");
        if (reels.length > 0) {
          wordAnimRef.current = animate(reels, {
            translateY: "0%",
            duration: 440,
            delay: stagger(24, { from: "last" }),
            ease: "outQuad",
          });
        }
        if (lineRef.current) {
          lineAnimRef.current = animate(lineRef.current, {
            scaleX: 0,
            duration: 380,
            ease: "outQuad",
          });
        }
        return;
      }

      const glyphs = root.querySelectorAll<HTMLElement>("[data-brand-glyph]");
      if (glyphs.length > 0) {
        wordAnimRef.current = animate(glyphs, {
          translateY: 0,
          duration: 360,
          ease: "outQuad",
        });
      }
      if (lineRef.current) {
        lineAnimRef.current = animate(lineRef.current, {
          scaleX: 0,
          duration: 420,
          ease: "outQuad",
        });
      }
    });
  }, [mode, reducedMotion, stopAnims]);

  // Also trigger calmly on keyboard focus of the enclosing header link and on pack easter eggs.
  useEffect(() => {
    const anchor = rootRef.current?.closest("a");
    if (!anchor) return;
    const onFocusIn = () => playEnter(false);
    const onFocusOut = () => playLeave();
    anchor.addEventListener("focusin", onFocusIn);
    anchor.addEventListener("focusout", onFocusOut);
    return () => {
      anchor.removeEventListener("focusin", onFocusIn);
      anchor.removeEventListener("focusout", onFocusOut);
    };
  }, [playEnter, playLeave]);

  useEffect(() => {
    const onEgg = () => {
      playEnter(false);
      window.setTimeout(() => {
        if (!rootRef.current?.matches(":hover")) playLeave();
      }, 1250);
    };
    window.addEventListener("ll-easter-egg", onEgg);
    return () => window.removeEventListener("ll-easter-egg", onEgg);
  }, [playEnter, playLeave]);

  return (
    <span
      ref={rootRef}
      aria-label={text}
      onMouseEnter={() => playEnter(true)}
      onMouseLeave={playLeave}
      className={cn(
        "relative inline-flex items-baseline whitespace-nowrap select-none",
        reducedMotion && "transition-colors duration-150",
        reducedMotion && hovered && "text-accent-text",
        className,
      )}
    >
      <span aria-hidden="true" className="inline-flex items-baseline">
        {mode === "lead"
          ? chars.map((ch, idx) => {
              if (ch === " ") {
                return (
                  <span key={idx} className="inline-block w-[0.26em]">
                    {"\u00A0"}
                  </span>
                );
              }
              const isAmp = ch === "&";
              return (
                <span
                  key={idx}
                  className="relative inline-flex h-[1.22em] items-start justify-center overflow-hidden leading-[1.22]"
                >
                  <span
                    data-brand-reel=""
                    className="flex flex-col will-change-transform"
                  >
                    <span className="flex h-[1.22em] items-center justify-center leading-none text-foreground">
                      {ch}
                    </span>
                    <span
                      className={cn(
                        "flex h-[1.22em] items-center justify-center leading-none",
                        isAmp ? "text-mode-secondary-text" : "text-accent-text",
                      )}
                    >
                      {ch}
                    </span>
                  </span>
                </span>
              );
            })
          : chars.map((ch, idx) => {
              if (ch === " ") {
                return (
                  <span key={idx} className="inline-block w-[0.26em]">
                    {"\u00A0"}
                  </span>
                );
              }
              const isAmp = ch === "&";
              return (
                <span
                  key={idx}
                  data-brand-glyph=""
                  className={cn(
                    "inline-block will-change-transform transition-[color,filter] duration-300",
                    hovered
                      ? isAmp
                        ? "text-mode-signal-text drop-shadow-[0_0_8px_var(--mode-signal-soft)]"
                        : "text-accent-text drop-shadow-[0_0_8px_var(--accent-soft)]"
                      : isAmp
                        ? "text-accent-text"
                        : "text-foreground",
                  )}
                >
                  {ch}
                </span>
              );
            })}
      </span>

      <span
        ref={lineRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className={cn(
          "pointer-events-none absolute -bottom-0.5 left-0 right-0 h-[1.5px] will-change-transform",
          mode === "lead"
            ? "origin-left bg-accent"
            : "origin-center rounded-full bg-gradient-to-r from-transparent via-accent to-mode-secondary",
        )}
      />
    </span>
  );
}
