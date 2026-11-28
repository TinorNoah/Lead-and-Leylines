import Image from "next/image";
import { ExternalLink, Tag } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { channelLabel } from "@/lib/release";
import type { PackInfo, ReleaseInfo } from "@/lib/types";

type Props = {
  pack: PackInfo;
  modCount: number;
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
};

function ReleaseLink({ release }: { release: ReleaseInfo }) {
  const isPrerelease = release.channel === "prerelease";
  return (
    <a
      href={release.url}
      target="_blank"
      rel="noreferrer"
      className={
        isPrerelease
          ? "inline-flex h-8 items-center gap-1.5 rounded-sm border border-ocher/55 bg-ocher-soft px-2.5 font-mono text-xs text-ocher-deep transition-colors hover:border-ocher"
          : "inline-flex h-8 items-center gap-1.5 rounded-sm border border-cossack/40 bg-cossack-soft px-2.5 font-mono text-xs text-cossack transition-colors hover:border-cossack"
      }
    >
      <Tag className="h-3 w-3 shrink-0" />
      <span className="font-medium">v{release.version}</span>
      <span className="opacity-75">{channelLabel(release.channel)}</span>
      <ExternalLink className="h-3 w-3 shrink-0 opacity-65" />
    </a>
  );
}

export function SiteHeader({ pack, modCount, official, prerelease }: Props) {
  return (
    <header className="border-b border-rule bg-surface">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-start gap-3.5 sm:items-center">
          <Image
            src="/emblem.svg"
            alt=""
            width={44}
            height={44}
            className="mt-0.5 shrink-0 sm:mt-0"
            priority
          />
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-[28px]">
                Lead &amp; Leylines
              </h1>
              <span className="text-sm text-muted">Installed mod index</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-1" aria-hidden title="Sanzo Wada Combinations #140 & #5">
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#34454c]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#007190]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#e2b540]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#437742]" />
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5 text-foreground">
                MC {pack.minecraft}
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5">
                {pack.loader} {pack.loader_version}
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5">
                {modCount} mods
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {prerelease ? <ReleaseLink release={prerelease} /> : null}
          {official ? <ReleaseLink release={official} /> : null}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
