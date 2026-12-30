"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  Menu,
  Moon,
  Settings,
  Sparkles,
  Sun,
  Tag,
  Volume2,
  VolumeX,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { MorphingEmblem } from "@/components/MorphingEmblem";
import { prefetchAnime } from "@/lib/anime";
import { openReleaseTimeline, triggerEasterEgg } from "@/lib/easterEggs";
import { prefetchModeFonts } from "@/lib/fontLoader";
import { switchModeWithTransition } from "@/lib/modeTransition";
import {
  useModePreference,
  useReducedMotionPreference,
  useThemePreference,
  type DualityMode,
} from "@/lib/preferences";
import { playUiSound, useSoundPreference } from "@/lib/sound";
import type { ReleaseChannel, ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

function channelLabel(channel: ReleaseChannel): string {
  return channel === "prerelease" ? "Pre-release" : "Release";
}

export function HeaderEmblemButton() {
  const clicksRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });
  const [mode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();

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
      aria-label="Lead and Leylines compass emblem"
      className="mode-control h-9 w-9 shrink-0 cursor-pointer border border-rule bg-background/70 p-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-11 sm:w-11"
    >
      <MorphingEmblem mode={mode} reducedMotion={reducedMotion} />
    </button>
  );
}

const NAV = [
  { href: "/", label: "Home" },
  { href: "/mods", label: "Mods" },
  { href: "/reference", label: "Reference" },
  { href: "/#getting-started", label: "Install" },
];

function useNavItems() {
  const pathname = usePathname();
  return NAV.map((item) => ({ ...item, active: pathname === item.href || pathname.startsWith(`${item.href}/`) }));
}

export function HeaderPrimaryNav() {
  const items = useNavItems();
  return (
    <nav aria-label="Primary site navigation" className="ml-3 hidden items-center gap-6 lg:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className="site-nav-link"
        >
          {item.label}
        </Link>
      ))}
      <button type="button" onClick={openReleaseTimeline} className="site-nav-link cursor-pointer">
        Changelog
      </button>
    </nav>
  );
}

export function ThemeToggle({
  official = null,
  prerelease = null,
}: {
  official?: ReleaseInfo | null;
  prerelease?: ReleaseInfo | null;
}) {
  const pathname = usePathname();
  const [theme, setTheme] = useThemePreference();
  const [mode, setMode] = useModePreference();
  const [reducedPref, setReducedPref, effectiveReduced] = useReducedMotionPreference();
  const [soundEnabled, setSoundEnabled] = useSoundPreference();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  const navItems = useNavItems();
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const leadBtnRef = useRef<HTMLButtonElement>(null);
  const leyBtnRef = useRef<HTMLButtonElement>(null);
  const rapidClicksRef = useRef<number[]>([]);

  useEffect(() => {
    if (!menuOpen && !navOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuOpen && menuContainerRef.current && !menuContainerRef.current.contains(target)) {
        setMenuOpen(false);
      }
      if (navOpen && navContainerRef.current && !navContainerRef.current.contains(target)) {
        setNavOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setNavOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, navOpen]);

  const toggleTheme = () => {
    playUiSound(mode, "click");
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleModeButtonClick = (targetMode: DualityMode, buttonEl: HTMLElement | null) => {
    const now = Date.now();
    rapidClicksRef.current = [...rapidClicksRef.current.filter((t) => now - t < 4000), now];
    if (rapidClicksRef.current.length >= 7) {
      rapidClicksRef.current = [];
      const currentlyFused = document.documentElement.getAttribute("data-fused") === "true";
      if (currentlyFused) {
        document.documentElement.removeAttribute("data-fused");
      } else {
        document.documentElement.setAttribute("data-fused", "true");
        triggerEasterEgg("fused");
      }
    }
    playUiSound(targetMode, "click");
    switchModeWithTransition(targetMode, setMode, buttonEl, effectiveReduced);
  };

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
    <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
      {/* Visually dominant Lead / Leyline doctrine switch with View Transitions */}
      <div
        role="group"
        aria-label="Switch side"
        className="mode-control inline-flex h-10 shrink-0 items-center border border-accent-border/80 bg-background p-0.5 text-xs shadow-xs sm:h-9 sm:text-[13px]"
      >
        <button
          ref={leadBtnRef}
          type="button"
          onMouseEnter={() => {
            prefetchModeFonts("lead");
            prefetchAnime();
          }}
          onFocus={() => {
            prefetchModeFonts("lead");
            prefetchAnime();
          }}
          onClick={() => handleModeButtonClick("lead", leadBtnRef.current)}
          aria-pressed={mode === "lead"}
          className={cn(
            "mode-control inline-flex h-full cursor-pointer items-center gap-1 px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-1.5 sm:px-3",
            mode === "lead"
              ? "bg-accent font-semibold text-accent-contrast shadow-xs"
              : "text-muted hover:text-foreground",
          )}
        >
          <Wrench className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span className="max-[479px]:sr-only">Lead</span>
        </button>
        <button
          ref={leyBtnRef}
          type="button"
          onMouseEnter={() => {
            prefetchModeFonts("leyline");
            prefetchAnime();
          }}
          onFocus={() => {
            prefetchModeFonts("leyline");
            prefetchAnime();
          }}
          onClick={() => handleModeButtonClick("leyline", leyBtnRef.current)}
          aria-pressed={mode === "leyline"}
          className={cn(
            "mode-control inline-flex h-full cursor-pointer items-center gap-1 px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-1.5 sm:px-3",
            mode === "leyline"
              ? "bg-accent font-semibold text-accent-contrast shadow-xs"
              : "text-muted hover:text-foreground",
          )}
        >
          <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span className="max-[479px]:sr-only">Leylines</span>
        </button>
      </div>

      {/* Explicit Menu button for <1024px viewports */}
      <div ref={navContainerRef} className="relative shrink-0 lg:hidden">
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            setNavOpen((prev) => !prev);
          }}
          aria-expanded={navOpen}
          aria-controls="mobile-nav-panel"
          className={cn(
            "mode-control inline-flex h-10 cursor-pointer items-center gap-1 border px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-9 sm:px-2.5",
            navOpen
              ? "border-accent-border bg-accent-soft text-accent-text"
              : "border-rule bg-surface text-foreground hover:border-rule-strong",
          )}
        >
          {navOpen ? <X className="h-3.5 w-3.5" aria-hidden="true" /> : <Menu className="h-3.5 w-3.5" aria-hidden="true" />}
          <span className="max-[364px]:sr-only">Menu</span>
        </button>

        {navOpen ? (
          <nav
            id="mobile-nav-panel"
            aria-label="Site navigation"
            className="absolute right-0 top-full z-40 mt-2 w-56 border border-rule-strong bg-surface py-2 shadow-xl"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setNavOpen(false)}
                aria-current={item.active ? "page" : undefined}
                className="block px-5 py-3 text-lg font-medium text-foreground hover:bg-surface-alt aria-[current]:text-accent-text"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setNavOpen(false);
                openReleaseTimeline();
              }}
              className="block w-full cursor-pointer px-5 py-3 text-left text-lg font-medium text-foreground hover:bg-surface-alt"
            >
              Changelog
            </button>
          </nav>
        ) : null}
      </div>

      {/* Theme & motion settings menu (settings only) */}
      <div ref={menuContainerRef} className="relative shrink-0">
        <button
          type="button"
          onClick={() => {
            setNavOpen(false);
            setMenuOpen((prev) => !prev);
          }}
          aria-label="Theme and motion settings"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className={cn(
            "mode-control inline-flex h-10 w-8 cursor-pointer items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-9 sm:w-9",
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
            aria-label="Theme and motion settings"
            className="mode-card absolute right-0 top-full z-40 mt-2 w-60 border border-rule-strong bg-surface p-1.5 shadow-xl"
          >

            <button
              type="button"
              role="menuitem"
              onClick={toggleReducedMotion}
              className="mode-control flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-surface-alt"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <Zap className="h-3.5 w-3.5 text-accent-text" />
                <span>Motion</span>
              </span>
              <span
                className={cn(
                  "mode-badge border px-2 py-0.5 text-xs",
                  effectiveReduced
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-rule bg-background text-muted",
                )}
              >
                {effectiveReduced ? "Reduced" : "Full"}
              </span>
            </button>

            {/* On the homepage the island decides day or night. */}
            {pathname === "/" ? null : (
              <button
                type="button"
                role="menuitem"
                onClick={toggleTheme}
                className="mode-control flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-surface-alt"
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  {theme === "dark" ? (
                    <Sun className="h-3.5 w-3.5 text-accent-text" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-mode-secondary" />
                  )}
                  <span>
                    {theme === "dark" ? "Switch to light" : "Switch to dark"}
                  </span>
                </span>
              </button>
            )}

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playUiSound(mode, "complete");
              }}
              className="mode-control flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-surface-alt"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-accent-text" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-muted" />
                )}
                <span>Sounds</span>
              </span>
              <span
                className={cn(
                  "mode-badge border px-2 py-0.5 text-xs",
                  soundEnabled
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-rule bg-background text-muted",
                )}
              >
                {soundEnabled ? "On" : "Off"}
              </span>
            </button>

            {prerelease || official ? (
              <div>
                <div role="separator" className="my-1.5 border-t border-rule" />
                <div
                  role="presentation"
                  className="px-2.5 pb-1 text-sm text-muted"
                >
                  Releases on GitHub
                </div>
                {prerelease ? (
                  <a
                    role="menuitem"
                    href={prerelease.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="mode-control flex w-full items-center justify-between px-2.5 py-2 text-xs text-foreground transition-colors hover:bg-surface-alt"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Tag className="h-3 w-3 text-mode-signal" />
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
                    className="mode-control flex w-full items-center justify-between px-2.5 py-2 text-xs text-foreground transition-colors hover:bg-surface-alt"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Tag className="h-3 w-3 text-mode-secondary" />
                      <span>v{official.version}</span>
                      <span className="text-muted">{channelLabel(official.channel)}</span>
                    </span>
                    <ExternalLink className="h-3 w-3 text-muted" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
