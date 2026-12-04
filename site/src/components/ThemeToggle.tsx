"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  History,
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
import { getModeContent } from "@/content/modes";
import { prefetchAnime } from "@/lib/anime";
import { prefetchCardModule } from "@/lib/cardPrefetch";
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

function DesktopReleasePill({ release }: { release: ReleaseInfo }) {
  const isPrerelease = release.channel === "prerelease";
  return (
    <a
      href={release.url}
      target="_blank"
      rel="noreferrer"
      className="mode-control hidden h-8 shrink-0 items-center gap-1.5 whitespace-nowrap border border-rule/80 bg-background/60 px-2.5 font-mono text-xs text-muted transition-colors hover:border-rule-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent xl:inline-flex"
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          isPrerelease ? "bg-mode-signal" : "bg-mode-secondary",
        )}
      />
      <span>v{release.version}</span>
    </a>
  );
}

export function HeaderPrimaryNav() {
  const pathname = usePathname();
  const [mode] = useModePreference();
  const copy = getModeContent(mode);

  const navItems = [
    { href: "/", label: copy.header.navOverview, sub: copy.header.navOverviewSub, active: pathname === "/", tabletVisible: false },
    { href: "/mods", label: copy.header.navMods, sub: copy.header.navModsSub, active: pathname.startsWith("/mods"), tabletVisible: true },
    { href: "/#getting-started", label: copy.header.navInstall, sub: copy.header.navInstallSub, active: false, tabletVisible: true },
  ];

  return (
    <nav aria-label="Primary site navigation" className="hidden items-center gap-1 md:flex">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "mode-control flex-col items-start whitespace-nowrap px-2 py-1 leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:px-2.5",
            item.tabletVisible ? "inline-flex" : "hidden lg:inline-flex",
            item.active
              ? "border border-accent-border bg-accent-soft text-accent-text"
              : "text-muted hover:bg-surface-alt hover:text-foreground",
          )}
        >
          <span className="text-[13px] font-medium leading-none">{item.label}</span>
          <span className="mt-0.5 font-mono text-[10px] leading-none opacity-80">{item.sub}</span>
        </Link>
      ))}
      <button
        type="button"
        onClick={openReleaseTimeline}
        className="mode-control hidden cursor-pointer flex-col items-start whitespace-nowrap px-2 py-1 leading-tight text-muted transition-colors hover:bg-surface-alt hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:inline-flex lg:px-2.5"
      >
        <span className="inline-flex items-center gap-1 text-[13px] font-medium leading-none">
          <History className="h-3 w-3 text-accent-text" aria-hidden="true" />
          <span>{copy.header.navReleases}</span>
        </span>
        <span className="mt-0.5 font-mono text-[10px] leading-none opacity-80">
          {copy.header.navReleasesSub}
        </span>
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

  const copy = getModeContent(mode);
  const isLead = mode === "lead";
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
      {prerelease ? <DesktopReleasePill release={prerelease} /> : null}
      {official ? <DesktopReleasePill release={official} /> : null}

      {/* Visually dominant Lead / Leyline doctrine switch with View Transitions */}
      <div
        role="group"
        aria-label="Identity doctrine"
        className="mode-control inline-flex h-8 shrink-0 items-center border border-accent-border/80 bg-background p-0.5 text-xs shadow-xs sm:h-9 sm:text-[13px]"
      >
        <button
          ref={leadBtnRef}
          type="button"
          onMouseEnter={() => {
            prefetchModeFonts("lead");
            prefetchCardModule("lead");
            prefetchAnime();
          }}
          onFocus={() => {
            prefetchModeFonts("lead");
            prefetchCardModule("lead");
            prefetchAnime();
          }}
          onClick={() => handleModeButtonClick("lead", leadBtnRef.current)}
          aria-pressed={mode === "lead"}
          title="Lead Doctrine — industrial blueprint & ballistics"
          className={cn(
            "mode-control inline-flex h-full cursor-pointer items-center gap-1 px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-1.5 sm:px-3",
            mode === "lead"
              ? "bg-accent font-semibold text-accent-contrast shadow-xs"
              : "text-muted hover:text-foreground",
          )}
        >
          <Wrench className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span>Lead</span>
        </button>
        <button
          ref={leyBtnRef}
          type="button"
          onMouseEnter={() => {
            prefetchModeFonts("leyline");
            prefetchCardModule("leyline");
            prefetchAnime();
          }}
          onFocus={() => {
            prefetchModeFonts("leyline");
            prefetchCardModule("leyline");
            prefetchAnime();
          }}
          onClick={() => handleModeButtonClick("leyline", leyBtnRef.current)}
          aria-pressed={mode === "leyline"}
          title="Leyline Codex — grimoire & astral star chart"
          className={cn(
            "mode-control inline-flex h-full cursor-pointer items-center gap-1 px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-1.5 sm:px-3",
            mode === "leyline"
              ? "bg-accent font-semibold text-accent-contrast shadow-xs"
              : "text-muted hover:text-foreground",
          )}
        >
          <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span>Leyline</span>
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
            "mode-control inline-flex h-8 cursor-pointer items-center gap-1 border px-2 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-9 sm:px-2.5",
            navOpen
              ? "border-accent-border bg-accent-soft text-accent-text"
              : "border-rule bg-surface text-foreground hover:border-rule-strong",
          )}
        >
          {navOpen ? <X className="h-3.5 w-3.5" aria-hidden="true" /> : <Menu className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>Menu</span>
        </button>

        {navOpen ? (
          isLead ? (
            /* Lead: Slide-down Index Tab Drawer */
            <nav
              id="mobile-nav-panel"
              aria-label="Mobile index drawer"
              className="fixed left-3 right-3 top-[60px] z-40 border-2 border-accent-border bg-surface p-3 shadow-2xl sm:left-auto sm:right-6 sm:w-80"
            >
              <div className="mb-2 flex items-center justify-between border-b border-rule pb-1.5 font-mono text-[11px] uppercase tracking-widest text-accent-text">
                <span>INDEX // DIRECTORY</span>
                <span>01–04</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { tab: "01", href: "/", label: copy.header.navOverview, sub: copy.header.navOverviewSub, active: pathname === "/" },
                  { tab: "02", href: "/mods", label: copy.header.navMods, sub: copy.header.navModsSub, active: pathname.startsWith("/mods") },
                  { tab: "03", href: "/#getting-started", label: copy.header.navInstall, sub: copy.header.navInstallSub, active: false },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setNavOpen(false)}
                    className={cn(
                      "flex items-center justify-between border px-3 py-2 text-sm transition-colors",
                      item.active
                        ? "border-accent bg-accent-soft text-accent-text"
                        : "border-rule bg-background text-foreground hover:border-accent-border",
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-accent-text">{item.tab}</span>
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <span className="font-mono text-xs text-muted">{item.sub}</span>
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setNavOpen(false);
                    openReleaseTimeline();
                  }}
                  className="flex cursor-pointer items-center justify-between border border-rule bg-background px-3 py-2 text-left text-sm text-foreground transition-colors hover:border-accent-border"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-accent-text">04</span>
                    <span className="font-medium">{copy.header.navReleases}</span>
                  </span>
                  <span className="font-mono text-xs text-muted">{copy.header.navReleasesSub}</span>
                </button>
              </div>
            </nav>
          ) : (
            /* Leylines: Fade-in Illuminated Serif Overlay */
            <nav
              id="mobile-nav-panel"
              aria-label="Chronicle navigation overlay"
              className="fixed inset-x-3 top-[60px] z-40 mx-auto max-w-md rounded-2xl border border-accent-border/70 bg-surface/98 p-6 shadow-2xl backdrop-blur-md sm:inset-x-auto sm:right-6 sm:w-96"
            >
              <div className="flex items-center justify-between border-b border-rule/80 pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-accent-text">
                  Folio Index
                </span>
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" aria-hidden="true">
                  <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  { num: "I", href: "/", label: copy.header.navOverview, sub: copy.header.navOverviewSub, active: pathname === "/" },
                  { num: "II", href: "/mods", label: copy.header.navMods, sub: copy.header.navModsSub, active: pathname.startsWith("/mods") },
                  { num: "III", href: "/#getting-started", label: copy.header.navInstall, sub: copy.header.navInstallSub, active: false },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setNavOpen(false)}
                    className={cn(
                      "flex items-baseline justify-between rounded-xl border px-4 py-2.5 transition-colors",
                      item.active
                        ? "border-accent-border bg-accent-soft text-accent-text"
                        : "border-rule/70 bg-background/60 text-foreground hover:border-accent-border",
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-ley-display text-lg italic text-accent-text">{item.num}.</span>
                      <span className="font-ley-display text-xl italic">{item.label}</span>
                    </span>
                    <span className="font-mono text-xs text-muted">{item.sub}</span>
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setNavOpen(false);
                    openReleaseTimeline();
                  }}
                  className="flex w-full cursor-pointer items-baseline justify-between rounded-xl border border-rule/70 bg-background/60 px-4 py-2.5 text-left text-foreground transition-colors hover:border-accent-border"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-ley-display text-lg italic text-accent-text">IV.</span>
                    <span className="font-ley-display text-xl italic">{copy.header.navReleases}</span>
                  </span>
                  <span className="font-mono text-xs text-muted">{copy.header.navReleasesSub}</span>
                </button>
              </div>
            </nav>
          )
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
            "mode-control inline-flex h-8 w-8 cursor-pointer items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-9 sm:w-9",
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
                  "mode-badge border px-2 py-0.5 font-mono text-xs",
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
              className="mode-control flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-surface-alt"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5 text-accent-text" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-mode-secondary" />
                )}
                <span>
                  {theme === "dark"
                    ? isLead
                      ? "Blueprint Light"
                      : "Moonstone Light"
                    : isLead
                      ? "Gunmetal Dark"
                      : "Obsidian Dark"}
                </span>
              </span>
              <span className="font-mono text-xs text-muted">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>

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
                <span>UI Sound</span>
              </span>
              <span
                className={cn(
                  "mode-badge border px-2 py-0.5 font-mono text-xs",
                  soundEnabled
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-rule bg-background text-muted",
                )}
              >
                {soundEnabled ? "On" : "Off"}
              </span>
            </button>

            {prerelease || official ? (
              <div className="xl:hidden">
                <div role="separator" className="my-1.5 border-t border-rule" />
                <div
                  role="presentation"
                  className="px-2.5 pb-1 font-mono text-xs uppercase tracking-wider text-muted"
                >
                  GitHub Releases
                </div>
                {prerelease ? (
                  <a
                    role="menuitem"
                    href={prerelease.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="mode-control flex w-full items-center justify-between px-2.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-surface-alt"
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
                    className="mode-control flex w-full items-center justify-between px-2.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-surface-alt"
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
