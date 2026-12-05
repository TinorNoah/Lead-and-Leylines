"use client";

import Link from "next/link";
import { ExternalLink, History } from "lucide-react";

import { getModeContent } from "@/content/modes";
import { PACK_CREDITS } from "@/content/credits";
import { openReleaseTimeline } from "@/lib/easterEggs";
import { useModePreference } from "@/lib/preferences";
import type { PackInfo } from "@/lib/types";

type Props = {
  pack: PackInfo;
  modCount: number;
  releaseTag: string;
  source: string;
};

export function SiteFooter({ pack, modCount, releaseTag, source }: Props) {
  const [mode] = useModePreference();
  const copy = getModeContent(mode);

  return (
    <footer className="mt-auto border-t border-rule bg-surface/90">
      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.35fr_1fr_1fr] lg:px-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="mode-badge border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent-text">
              {copy.identity.badge}
            </span>
          </div>
          <p className="mode-display text-2xl text-foreground">Lead &amp; Leylines</p>
          <p className="max-w-md text-[14px] leading-relaxed text-muted">
            {copy.identity.manifesto}
          </p>
          <div className="flex flex-wrap gap-2 font-mono text-xs text-muted">
            <span>MC {pack.minecraft}</span>
            <span aria-hidden>·</span>
            <span>{pack.loader} {pack.loader_version}</span>
            <span aria-hidden>·</span>
            <span>{modCount} mods</span>
          </div>
        </div>

        <div className="space-y-2.5 text-sm">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            {mode === "lead" ? "Index & Navigation" : "Paths & Annals"}
          </h2>
          <ul className="space-y-2 text-muted">
            <li>
              <Link href="/" className="hover:text-accent-text hover:underline">
                {copy.header.navOverview}
              </Link>
            </li>
            <li>
              <Link href="/mods" className="hover:text-accent-text hover:underline">
                {copy.header.navMods} ({modCount})
              </Link>
            </li>
            <li>
              <Link href="/#progression" className="hover:text-accent-text hover:underline">
                Progression Tiers 0–9
              </Link>
            </li>
            <li>
              <Link href="/#getting-started" className="hover:text-accent-text hover:underline">
                Launcher &amp; JVM Guide
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openReleaseTimeline}
                className="inline-flex cursor-pointer items-center gap-1.5 hover:text-accent-text hover:underline"
              >
                <History className="h-3.5 w-3.5" />
                <span>{copy.header.navReleases} &amp; Diff</span>
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            {mode === "lead" ? "Engineering & Pack Credits" : "Keepers & Builders"}
          </h2>
          <ul className="space-y-2 text-muted">
            {PACK_CREDITS.map((credit) => (
              <li key={credit.name}>
                <a
                  href={credit.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-foreground hover:text-accent-text hover:underline"
                >
                  <span>{credit.name}</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
                <p className="text-xs text-muted">{credit.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-rule/80">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-xs text-muted sm:px-6 lg:px-8">
          <span>
            Cached at {releaseTag} ({source}) · Built for two distinct doctrines
          </span>
          <span>Pack files MIT · Installed mods stay under original authors&apos; licenses</span>
        </div>
      </div>
    </footer>
  );
}
