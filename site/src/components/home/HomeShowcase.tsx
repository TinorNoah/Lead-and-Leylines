"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { MotionConfig } from "motion/react";
import { useEffect, useMemo, useState } from "react";

import { ExploreModsSection } from "@/components/home/ExploreModsSection";
import { FaqCreditsSection } from "@/components/home/FaqCreditsSection";
import { GettingStartedSection } from "@/components/home/GettingStartedSection";
import { HeroSection } from "@/components/home/HeroSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { ProgressionSection } from "@/components/home/ProgressionSection";
import { TwoPathsSection } from "@/components/home/TwoPathsSection";
import { WhatsNewSection } from "@/components/home/WhatsNewSection";
import { MODE_CONTENT, getModeContent } from "@/content/modes";
import { computeLeylineGraph } from "@/lib/dependencies";
import type { AvailableMediaMap } from "@/lib/mediaSlots";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import type { EnrichedMod, PackInfo, ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

const ReleaseTimeline = dynamic(
  () => import("@/components/ReleaseTimeline").then((m) => m.ReleaseTimeline),
  { ssr: false },
);

const EasterEggOverlay = dynamic(
  () => import("@/components/EasterEggOverlay").then((m) => m.EasterEggOverlay),
  { ssr: false },
);

type Props = {
  pack: PackInfo;
  mods: EnrichedMod[];
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
  availableMedia: AvailableMediaMap;
};

export function HomeShowcase({ pack, mods, official, prerelease, availableMedia }: Props) {
  const router = useRouter();
  const [mode, setMode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const [timelineMounted, setTimelineMounted] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);

  const copy = getModeContent(mode);
  const graph = useMemo(() => computeLeylineGraph(mods), [mods]);
  const modsByFile = useMemo(() => new Map(mods.map((m) => [m.file, m])), [mods]);

  useEffect(() => {
    const handler = () => {
      setTimelineMounted(true);
      setTimelineOpen(true);
    };
    window.addEventListener("ll-open-timeline", handler);
    return () => window.removeEventListener("ll-open-timeline", handler);
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1440px] flex-col px-4 py-8 sm:px-6 lg:px-8",
          mode === "lead" ? "gap-14 sm:gap-16" : "gap-16 sm:gap-20",
        )}
      >
        <HeroSection
          mode={mode}
          copy={copy.home.hero}
          pack={pack}
          modCount={mods.length}
          availableMedia={availableMedia}
        />

        <TwoPathsSection
          mode={mode}
          copy={copy.home.twoPaths}
          setMode={setMode}
          reducedMotion={reducedMotion}
          modsByFile={modsByFile}
          leadFeaturedFiles={MODE_CONTENT.lead.modsPage.featuredModFiles}
          leylineFeaturedFiles={MODE_CONTENT.leyline.modsPage.featuredModFiles}
          availableMedia={availableMedia}
        />

        <PillarsSection
          mode={mode}
          copy={copy.home.pillars}
          modsByFile={modsByFile}
          availableMedia={availableMedia}
          reducedMotion={reducedMotion}
        />

        <ProgressionSection mode={mode} copy={copy.home.progression} />

        <GettingStartedSection mode={mode} copy={copy.home.gettingStarted} pack={pack} />

        <WhatsNewSection copy={copy.home.whatsNew} official={official} prerelease={prerelease} />

        <ExploreModsSection
          mode={mode}
          copy={copy.home.explore}
          modsPageCopy={copy.modsPage}
          graph={graph}
          modsByFile={modsByFile}
          modCount={mods.length}
        />

        <FaqCreditsSection copy={copy.home.faq} />

        {timelineMounted ? (
          <ReleaseTimeline
            open={timelineOpen}
            onOpenChange={setTimelineOpen}
            modsByFile={modsByFile}
            onSelectMod={(mod) => {
              router.push(`/mods?mod=${encodeURIComponent(mod.file)}`);
            }}
          />
        ) : null}

        <EasterEggOverlay />
      </div>
    </MotionConfig>
  );
}
