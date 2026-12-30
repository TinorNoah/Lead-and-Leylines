"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

import { FaqCreditsSection } from "@/components/home/FaqCreditsSection";
import { IslandHome } from "@/components/home/IslandHome";
import { SiteOverlays } from "@/components/SiteOverlays";
import { openReleaseTimeline } from "@/lib/easterEggs";
import type { AvailableMediaMap } from "@/lib/mediaSlots";
import { useModePreference } from "@/lib/preferences";
import type { EnrichedMod, PackInfo, ReleaseInfo } from "@/lib/types";

const LinksBand = dynamic(() => import("@/components/home/LinksBand").then((m) => m.LinksBand), {
  ssr: false,
  loading: () => <section id="explore-mods" className="lb" aria-hidden="true" />,
});

const ScreenshotGallerySection = dynamic(
  () =>
    import("@/components/home/ScreenshotGallerySection").then((m) => m.ScreenshotGallerySection),
  { ssr: false, loading: () => <div className="cv-section min-h-[340px]" aria-hidden="true" /> },
);

type Props = {
  pack: PackInfo;
  mods: EnrichedMod[];
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
  availableMedia: AvailableMediaMap;
};

export function HomeShowcase({ pack, mods, official, prerelease, availableMedia }: Props) {
  const [mode] = useModePreference();
  const modsByFile = useMemo(() => new Map(mods.map((m) => [m.file, m])), [mods]);
  const release = [official, prerelease].find((r) => r?.version === pack.version) ?? null;

  return (
    <>
      <IslandHome pack={pack} mods={mods} modsByFile={modsByFile} releaseUrl={release?.url} />
      <div className="isl-after">
        <LinksBand mode={mode} mods={mods} modsByFile={modsByFile} />
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-24 px-5 py-20 sm:px-8 sm:gap-32 sm:py-28">
          <section aria-labelledby="release-heading">
            <h2 id="release-heading" className="mode-display text-5xl text-foreground sm:text-6xl">
              Version {pack.version} is out
            </h2>
            <p className="mt-4 flex flex-wrap gap-x-7 gap-y-3 text-lg">
              <button
                type="button"
                onClick={openReleaseTimeline}
                className="cursor-pointer font-medium underline underline-offset-4 hover:text-accent-text"
              >
                See what changed
              </button>
              {release ? (
                <a
                  href={release.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline underline-offset-4 hover:text-accent-text"
                >
                  Full notes on GitHub
                </a>
              ) : null}
            </p>
          </section>

          <ScreenshotGallerySection mode={mode} availableMedia={availableMedia} />
          <FaqCreditsSection />
        </div>

        <SiteOverlays modsByFile={modsByFile} />
      </div>
    </>
  );
}
