"use client";

import Image from "next/image";
import { History, Moon, Sparkles, Sun, Wrench, Zap } from "lucide-react";
import { useRef } from "react";

import { openReleaseTimeline, triggerEasterEgg } from "@/lib/easterEggs";
import {
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
} from "@/lib/preferences";
import { cn } from "@/lib/utils";

export function HeaderEmblemButton() {
  const clicksRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });

  const handleClick = () => {
    const now = Date.now();
    if (now - clicksRef.current.lastAt > 2500) {
      clicksRef.current.count = 1;
    } else {
      clicksRef.current.count += 1;
    }
    clicksRef.current.lastAt = now;

    if (clicksRef.current.count >= 5) {
      clicksRef.current.count = 0;
      triggerEasterEgg("level-30");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Lead and Leylines emblem"
      className="mt-0.5 shrink-0 rounded-sm transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:mt-0"
    >
      <Image src="/emblem.svg" alt="" width={44} height={44} priority />
    </button>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useThemePreference();
  const [mode, setMode] = useModePreference();
  const [reducedPref, setReducedPref, effectiveReduced] = useReducedMotionPreference();

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const toggleReducedMotion = () => {
    if (reducedPref === "on") {
      setReducedPref("off");
    } else if (reducedPref === "off") {
      setReducedPref("on");
    } else {
      setReducedPref(effectiveReduced ? "off" : "on");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {/* Lead / Leyline duality toggle */}
      <div
        role="group"
        aria-label="Duality mode"
        className="inline-flex h-8 items-center rounded-sm border border-rule bg-background p-0.5 font-mono text-xs"
      >
        <button
          type="button"
          onClick={() => setMode("lead")}
          aria-pressed={mode === "lead"}
          title="Lead mode — industrial brass & blueprint grid"
          className={cn(
            "inline-flex h-full items-center gap-1 rounded-[2px] px-2 transition-colors",
            mode === "lead"
              ? "bg-accent font-medium text-accent-contrast"
              : "text-muted hover:text-foreground",
          )}
        >
          <Wrench className="h-3 w-3" />
          <span>Lead</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("leyline")}
          aria-pressed={mode === "leyline"}
          title="Leyline mode — arcane violet & astral glow"
          className={cn(
            "inline-flex h-full items-center gap-1 rounded-[2px] px-2 transition-colors",
            mode === "leyline"
              ? "bg-accent font-medium text-accent-contrast"
              : "text-muted hover:text-foreground",
          )}
        >
          <Sparkles className="h-3 w-3" />
          <span>Leyline</span>
        </button>
      </div>

      {/* Release timeline button */}
      <button
        type="button"
        onClick={openReleaseTimeline}
        title="Open release timeline & mod diff"
        className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-rule bg-surface px-2.5 font-mono text-xs text-muted transition-colors hover:border-accent-border hover:text-foreground"
      >
        <History className="h-3.5 w-3.5 text-accent-text" />
        <span className="hidden sm:inline">Timeline</span>
      </button>

      {/* Reduced motion toggle */}
      <button
        type="button"
        onClick={toggleReducedMotion}
        aria-pressed={effectiveReduced}
        aria-label={effectiveReduced ? "Disable reduced motion" : "Enable reduced motion"}
        title={effectiveReduced ? "Reduced motion: ON" : "Reduced motion: OFF"}
        className={cn(
          "inline-flex h-8 items-center gap-1 rounded-sm border px-2 font-mono text-xs transition-colors",
          effectiveReduced
            ? "border-accent-border bg-accent-soft text-accent-text"
            : "border-rule bg-surface text-muted hover:border-rule-strong hover:text-foreground",
        )}
      >
        <Zap className="h-3.5 w-3.5" />
        <span className="hidden md:inline">{effectiveReduced ? "Still" : "Motion"}</span>
      </button>

      {/* Paper / Slate light-dark toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to Paper light mode" : "Switch to Slate dark mode"}
        title={theme === "dark" ? "Switch to Paper mode" : "Switch to Slate dark mode"}
        className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-rule bg-surface px-2.5 font-mono text-xs text-muted transition-colors hover:border-rule-strong hover:text-foreground"
      >
        {theme === "dark" ? (
          <Sun className="h-3.5 w-3.5 text-ocher" />
        ) : (
          <Moon className="h-3.5 w-3.5 text-antwerp" />
        )}
        <span>{theme === "dark" ? "Paper" : "Slate"}</span>
      </button>
    </div>
  );
}
