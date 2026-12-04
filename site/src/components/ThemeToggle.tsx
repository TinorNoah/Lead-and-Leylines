"use client";

import Image from "next/image";
import {
  ExternalLink,
  History,
  Moon,
  Settings,
  Sparkles,
  Sun,
  Tag,
  Wrench,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { openReleaseTimeline, triggerEasterEgg } from "@/lib/easterEggs";
import {
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
} from "@/lib/preferences";
import type { ReleaseChannel, ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

function channelLabel(channel: ReleaseChannel): string {
  return channel === "prerelease" ? "Pre-release" : "Release";
}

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
      className="h-9 w-9 shrink-0 rounded-sm transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-11 sm:w-11"
    >
      <Image src="/emblem.svg" alt="" width={44} height={44} priority className="h-full w-full" />
    </button>
  );
}

function DesktopReleasePill({ release }: { release: ReleaseInfo }) {
  const isPrerelease = release.channel === "prerelease";
  return (
    <a
      href={release.url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-rule/75 bg-background/60 px-2.5 font-mono text-xs text-muted transition-colors hover:border-rule-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          isPrerelease ? "bg-ocher" : "bg-cossack",
        )}
      />
      <span>v{release.version}</span>
      <span className="hidden xl:inline opacity-85">{channelLabel(release.channel)}</span>
      <ExternalLink className="h-3 w-3 shrink-0 opacity-65" />
    </a>
  );
}

export function ThemeToggle({
  official = null,
  prerelease = null,
}: {
  official?: ReleaseInfo | null;
  prerelease?: ReleaseInfo | null;
}) {
  const [theme, setTheme] = useThemePreference();
  const [mode, setMode] = useModePreference();
  const [reducedPref, setReducedPref, effectiveReduced] = useReducedMotionPreference();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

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
    <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
      {/* Cluster 1: Single Releases modal button + desktop release pills */}
      <div className="hidden items-center gap-1.5 md:flex">
        <button
          type="button"
          onClick={openReleaseTimeline}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-rule bg-background/80 px-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-rule-strong hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <History className="h-3.5 w-3.5 text-accent-text" />
          <span>Releases</span>
        </button>
        <div className="hidden items-center gap-1.5 lg:flex">
          {prerelease ? <DesktopReleasePill release={prerelease} /> : null}
          {official ? <DesktopReleasePill release={official} /> : null}
        </div>
      </div>

      {/* Cluster 2: Visually dominant Lead / Leyline duality toggle */}
      <div
        role="group"
        aria-label="Duality mode"
        className="inline-flex h-9 shrink-0 items-center rounded-sm border border-accent-border/80 bg-background p-0.5 text-[13px] shadow-xs"
      >
        <button
          type="button"
          onClick={() => setMode("lead")}
          aria-pressed={mode === "lead"}
          title="Lead mode — industrial brass & blueprint grid"
          className={cn(
            "inline-flex h-full items-center gap-1 rounded-[2px] px-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-1.5 sm:px-3",
            mode === "lead"
              ? "bg-accent font-semibold text-accent-contrast shadow-xs"
              : "text-muted hover:text-foreground",
          )}
        >
          <Wrench className="h-3.5 w-3.5" />
          <span>Lead</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("leyline")}
          aria-pressed={mode === "leyline"}
          title="Leyline mode — arcane violet & astral glow"
          className={cn(
            "inline-flex h-full items-center gap-1 rounded-[2px] px-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-1.5 sm:px-3",
            mode === "leyline"
              ? "bg-accent font-semibold text-accent-contrast shadow-xs"
              : "text-muted hover:text-foreground",
          )}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Leyline</span>
        </button>
      </div>

      {/* Cluster 3: Far-right settings menu (Motion, Paper/Slate, + <1024px Releases) */}
      <div ref={menuContainerRef} className="relative shrink-0">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Settings and tools"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          title="Settings: Motion, Paper/Slate"
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            menuOpen
              ? "border-accent-border bg-accent-soft text-accent-text"
              : "border-rule bg-surface text-muted hover:border-rule-strong hover:text-foreground",
          )}
        >
          <Settings className="h-4 w-4" />
        </button>

        {menuOpen ? (
          <div
            role="menu"
            aria-label="Header settings menu"
            className="absolute right-0 top-full z-40 mt-2 w-56 rounded-sm border border-rule-strong bg-surface p-1.5 shadow-xl"
          >
            <button
              type="button"
              role="menuitem"
              onClick={toggleReducedMotion}
              className="flex w-full items-center justify-between rounded-sm px-2.5 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-surface-alt"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <Zap className="h-3.5 w-3.5 text-accent-text" />
                <span>Motion</span>
              </span>
              <span
                className={cn(
                  "rounded-sm border px-1.5 py-0.5 font-mono text-xs",
                  effectiveReduced
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-rule bg-background text-muted",
                )}
              >
                {effectiveReduced ? "Reduced" : "Full"}
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={toggleTheme}
              className="flex w-full items-center justify-between rounded-sm px-2.5 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-surface-alt"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5 text-ocher" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-antwerp" />
                )}
                <span>{theme === "dark" ? "Paper" : "Slate"}</span>
              </span>
              <span className="font-mono text-xs text-muted">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>

            <div role="separator" className="my-1.5 border-t border-rule lg:hidden" />
            <div
              role="presentation"
              className="px-2.5 pb-1 font-mono text-xs uppercase tracking-wider text-muted lg:hidden"
            >
              Releases
            </div>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                openReleaseTimeline();
              }}
              className="flex w-full items-center justify-between rounded-sm px-2.5 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-surface-alt md:hidden"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <History className="h-3.5 w-3.5 text-accent-text" />
                <span>Release diff</span>
              </span>
            </button>
            {prerelease ? (
              <a
                role="menuitem"
                href={prerelease.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-between rounded-sm px-2.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-surface-alt lg:hidden"
              >
                <span className="inline-flex items-center gap-2">
                  <Tag className="h-3 w-3 text-ocher" />
                  <span>v{prerelease.version}</span>
                  <span className="text-muted">{channelLabel(prerelease.channel)}</span>
                </span>
                <ExternalLink className="h-3 w-3 text-muted" />
              </a>
            ) : null}
            {official ? (
              <a
                role="menuitem"
                href={official.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-between rounded-sm px-2.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-surface-alt lg:hidden"
              >
                <span className="inline-flex items-center gap-2">
                  <Tag className="h-3 w-3 text-cossack" />
                  <span>v{official.version}</span>
                  <span className="text-muted">{channelLabel(official.channel)}</span>
                </span>
                <ExternalLink className="h-3 w-3 text-muted" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
