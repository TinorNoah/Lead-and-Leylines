"use client";

import { ExternalLink, History, ScrollText, Sparkles, Terminal } from "lucide-react";
import { useState } from "react";

import type { ModeHomeCopy } from "@/content/homeModes";
import { CHANGELOG_ENTRIES } from "@/content/packWorld";
import { openReleaseTimeline } from "@/lib/easterEggs";
import type { DualityMode } from "@/lib/preferences";
import type { ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeHomeCopy["whatsNew"];
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
};

/** Pack changelog showcase: Lead Telemetry Dispatch Log vs Leylines Illuminated Annals. */
export function WhatsNewSection({ mode, copy, official, prerelease }: Props) {
  const [selectedVer, setSelectedVer] = useState<string>(CHANGELOG_ENTRIES[0]!.version);
  const isLead = mode === "lead";

  const activeEntry =
    CHANGELOG_ENTRIES.find((e) => e.version === selectedVer) ?? CHANGELOG_ENTRIES[0]!;

  const dispatchLines: Array<{ tag: string; tone: string; text: string }> = [
    ...activeEntry.added.map((text) => ({ tag: "ADD", tone: "text-mode-secondary-text", text })),
    ...activeEntry.changed.map((text) => ({ tag: "CHG", tone: "text-accent-text", text })),
    ...activeEntry.fixed.map((text) => ({ tag: "FIX", tone: "text-mode-signal-text", text })),
    ...activeEntry.removed.map((text) => ({ tag: "REM", tone: "text-muted", text })),
  ];

  return (
    <section
      id="whats-new"
      aria-labelledby="whats-new-heading"
      className={cn(
        "cv-section",
        isLead
          ? "mode-card border border-rule bg-surface p-6 sm:p-8"
          : "rounded-2xl border border-accent-border/45 bg-surface/80 p-6 sm:p-8",
      )}
    >
      <div
        className={cn(
          "grid grid-cols-1 gap-6",
          isLead ? "lg:grid-cols-[0.88fr_1.12fr]" : "lg:grid-cols-[0.85fr_1.15fr] lg:gap-10",
        )}
      >
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
          <h2 id="whats-new-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {copy.title}
          </h2>
          <p
            className={cn(
              "text-[15px] leading-relaxed text-muted",
              !isLead && "border-l-2 border-accent pl-4 italic text-foreground/90",
            )}
          >
            {copy.intro}
          </p>

          {/* Version selector */}
          <div className="flex flex-wrap gap-1.5 pt-1" role="tablist" aria-label="Changelog versions">
            {CHANGELOG_ENTRIES.map((entry) => {
              const active = entry.version === activeEntry.version;
              return (
                <button
                  key={entry.version}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedVer(entry.version)}
                  className={cn(
                    "cursor-pointer border px-2.5 py-1 font-mono text-xs transition-colors",
                    !isLead && "rounded-full",
                    active
                      ? "border-accent bg-accent text-accent-contrast"
                      : "border-rule bg-background text-muted hover:text-foreground",
                  )}
                >
                  v{entry.version}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={openReleaseTimeline}
              className="mode-control inline-flex cursor-pointer items-center gap-2 bg-accent px-4 py-2 text-sm font-medium text-accent-contrast transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <History className="h-4 w-4" aria-hidden="true" />
              <span>{copy.diffCta}</span>
            </button>
            {prerelease ? (
              <a
                href={prerelease.url}
                target="_blank"
                rel="noreferrer"
                className="mode-control inline-flex items-center gap-1.5 border border-rule bg-background px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
              >
                <span>GitHub v{prerelease.version} (Pre-release)</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
            {official ? (
              <a
                href={official.url}
                target="_blank"
                rel="noreferrer"
                className="mode-control inline-flex items-center gap-1.5 border border-rule bg-background px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-accent-border hover:text-foreground"
              >
                <span>Latest Stable v{official.version}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div
          className={cn(
            "border-t border-rule pt-5 lg:border-l lg:border-t-0 lg:pt-0",
            isLead ? "lg:pl-8" : "lg:pl-10",
          )}
        >
          {isLead ? (
            /* Lead Telemetry Terminal Dispatch Log */
            <div className="overflow-hidden border border-rule-strong bg-background/85">
              <div className="flex items-center justify-between border-b border-rule bg-surface-alt/80 px-3.5 py-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-accent-text">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>DISPATCH // v{activeEntry.version} · {activeEntry.date}</span>
                </span>
                <span className="truncate text-muted">{activeEntry.headline}</span>
              </div>
              <ul className="divide-y divide-rule/70 font-mono text-xs">
                {dispatchLines.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5 px-3.5 py-2.5">
                    <span className={cn("shrink-0 border border-current/40 px-1.5 py-0.2 text-[10px] font-bold", line.tone)}>
                      {line.tag}
                    </span>
                    <span className="leading-relaxed text-foreground/90">{line.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            /* Leylines Illuminated Annals Scroll */
            <div className="space-y-3 rounded-xl border border-rule/80 bg-background/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule/70 pb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-text">
                  <ScrollText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Annals v{activeEntry.version} · {activeEntry.date}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-display italic text-base text-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {activeEntry.headline}
                </span>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-foreground">
                {dispatchLines.map((line, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-1 text-xs text-accent">✦</span>
                    <span className="text-foreground/90">{line.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
