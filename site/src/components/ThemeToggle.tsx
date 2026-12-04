"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

import { MorphingEmblem } from "@/components/MorphingEmblem";
import { getModeContent } from "@/content/modes";
import { openReleaseTimeline, triggerEasterEgg } from "@/lib/easterEggs";
import { switchModeWithTransition } from "@/lib/modeTransition";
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
    { href: "/", label: copy.header.navOverview, sub: copy.header.navOverviewSub, active: pathname === "/" },
    { href: "/mods", label: copy.header.navMods, sub: copy.header.navModsSub, active: pathname.startsWith("/mods") },
    { href: "/#getting-started", label: copy.header.navInstall, sub: copy.header.navInstallSub, active: false },
  ];

  return (
    <nav aria-label="Primary site navigation" className="hidden items-center gap-1 lg:flex">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "mode-control inline-flex flex-col items-start whitespace-nowrap px-2 py-1 leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:px-2.5",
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
        className="mode-control inline-flex cursor-pointer flex-col items-start whitespace-nowrap px-2 py-1 leading-tight text-muted transition-colors hover:bg-surface-alt hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:px-2.5"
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
  const [menuOpen, setMenuOpen] = useState(false);

  const copy = getModeContent(mode);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const leadBtnRef = useRef<HTMLButtonElement>(null);
  const leyBtnRef = useRef<HTMLButtonElement>(null);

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
          onClick={() => switchModeWithTransition("lead", setMode, leadBtnRef.current, effectiveReduced)}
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
          onClick={() => switchModeWithTransition("leyline", setMode, leyBtnRef.current, effectiveReduced)}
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

      {/* Settings & narrow-screen drawer menu */}
      <div ref={menuContainerRef} className="relative shrink-0">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Navigation, theme, and motion settings"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          className={cn(
            "mode-control inline-flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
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
            aria-label="Site settings and navigation"
            className="mode-card absolute right-0 top-full z-40 mt-2 w-60 border border-rule-strong bg-surface p-1.5 shadow-xl"
          >
            {/* Mobile & tablet primary nav links */}
            <div className="lg:hidden">
              <div
                role="presentation"
                className="px-2.5 pb-1 pt-1 font-mono text-xs uppercase tracking-wider text-muted"
              >
                Navigate
              </div>
              <Link
                role="menuitem"
                href="/"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "mode-control flex w-full items-center justify-between px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-surface-alt",
                  pathname === "/" ? "text-accent-text" : "text-foreground",
                )}
              >
                <span>{copy.header.navOverview}</span>
                <span className="font-mono text-xs text-muted">{copy.header.navOverviewSub}</span>
              </Link>
              <Link
                role="menuitem"
                href="/mods"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "mode-control flex w-full items-center justify-between px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-surface-alt",
                  pathname.startsWith("/mods") ? "text-accent-text" : "text-foreground",
                )}
              >
                <span>{copy.header.navMods}</span>
                <span className="font-mono text-xs text-muted">{copy.header.navModsSub}</span>
              </Link>
              <Link
                role="menuitem"
                href="/#getting-started"
                onClick={() => setMenuOpen(false)}
                className="mode-control flex w-full items-center justify-between px-2.5 py-2 text-[13px] font-medium text-foreground transition-colors hover:bg-surface-alt"
              >
                <span>{copy.header.navInstall}</span>
                <span className="font-mono text-xs text-muted">{copy.header.navInstallSub}</span>
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  openReleaseTimeline();
                }}
                className="mode-control flex w-full items-center justify-between px-2.5 py-2 text-left text-[13px] font-medium text-foreground transition-colors hover:bg-surface-alt"
              >
                <span>{copy.header.navReleases}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <span>{copy.header.navReleasesSub}</span>
                  <History className="h-3.5 w-3.5 text-accent-text" />
                </span>
              </button>
              <div role="separator" className="my-1.5 border-t border-rule" />
            </div>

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
                <span>{theme === "dark" ? "Paper (Light)" : "Dark Slate"}</span>
              </span>
              <span className="font-mono text-xs text-muted">
                {theme === "dark" ? "Light" : "Dark"}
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
