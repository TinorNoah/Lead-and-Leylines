"use client";

import { ExternalLink, History, Sparkles } from "lucide-react";

import type { ModeCopy } from "@/content/modes";
import { WHATS_NEW_V030 } from "@/content/packStory";
import { openReleaseTimeline } from "@/lib/easterEggs";
import type { DualityMode } from "@/lib/preferences";
import type { ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeCopy["home"]["whatsNew"];
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
};

export function WhatsNewSection({ mode, copy, official, prerelease }: Props) {
  const isLead = mode === "lead";

  return (
    <section
      aria-labelledby="whats-new-heading"
      className={cn(
        isLead
          ? "mode-card border border-rule bg-surface p-6 sm:p-8"
          : "py-2 sm:px-2",
      )}
    >
      <div
        className={cn(
          "grid grid-cols-1 gap-6",
          isLead ? "lg:grid-cols-[0.95fr_1.05fr]" : "lg:grid-cols-[0.85fr_1.15fr] lg:gap-10",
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
            "space-y-3 border-t border-rule pt-5 lg:border-l lg:border-t-0 lg:pt-0",
            isLead ? "lg:pl-8" : "lg:pl-10",
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 text-accent-text">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>v{WHATS_NEW_V030.version} · {WHATS_NEW_V030.date}</span>
            </span>
            <span className="text-muted">{WHATS_NEW_V030.headline}</span>
          </div>
          <ul className="space-y-2.5 text-sm leading-relaxed text-foreground">
            {WHATS_NEW_V030.highlights.map((bullet, i) => (
              <li key={i} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-2 h-1.5 w-1.5 shrink-0 bg-accent",
                    isLead ? "rounded-none" : "rotate-45 rounded-[1px]",
                  )}
                />
                <span className="text-muted">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
