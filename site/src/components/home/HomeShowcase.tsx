"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { ClosingSceneSection } from "@/components/home/ClosingSceneSection";
import { FaqCreditsSection } from "@/components/home/FaqCreditsSection";
import { GettingStartedSection } from "@/components/home/GettingStartedSection";
import { HeroSection } from "@/components/home/HeroSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { ProgressionSection } from "@/components/home/ProgressionSection";
import { SectionOrnament } from "@/components/home/SectionOrnament";
import { SectionProgressRail } from "@/components/home/SectionProgressRail";
import { TwoPathsSection } from "@/components/home/TwoPathsSection";
import { WhatsNewSection } from "@/components/home/WhatsNewSection";
import { getHomeModeContent } from "@/content/homeModes";
import { MODE_CONTENT, getModeContent } from "@/content/modes";
import type { AvailableMediaMap } from "@/lib/mediaSlots";
import { switchModeWithTransition } from "@/lib/modeTransition";
import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import type { EnrichedMod, PackInfo, ReleaseInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

const ExploreModsSection = dynamic(
  () => import("@/components/home/ExploreModsSection").then((m) => m.ExploreModsSection),
  {
    ssr: false,
    loading: () => <div id="explore-mods" className="cv-section min-h-[540px]" aria-hidden="true" />,
  },
);

const DoctrineQuizSection = dynamic(
  () => import("@/components/home/DoctrineQuizSection").then((m) => m.DoctrineQuizSection),
  { ssr: false, loading: () => <div className="cv-section min-h-[380px]" aria-hidden="true" /> },
);

const RealmMapSection = dynamic(
  () => import("@/components/home/RealmMapSection").then((m) => m.RealmMapSection),
  { ssr: false, loading: () => <div className="cv-section min-h-[420px]" aria-hidden="true" /> },
);

const KeeperBestiarySection = dynamic(
  () => import("@/components/home/KeeperBestiarySection").then((m) => m.KeeperBestiarySection),
  { ssr: false, loading: () => <div className="cv-section min-h-[420px]" aria-hidden="true" /> },
);

const PullAModWidget = dynamic(
  () => import("@/components/PullAModWidget").then((m) => m.PullAModWidget),
  {
    ssr: false,
    loading: () => <div className="min-h-[260px]" aria-hidden="true" />,
  },
);

const ScreenshotGallerySection = dynamic(
  () =>
    import("@/components/home/ScreenshotGallerySection").then((m) => m.ScreenshotGallerySection),
  { ssr: false, loading: () => <div className="cv-section min-h-[340px]" aria-hidden="true" /> },
);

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
  const [showSpoilers, setShowSpoilers] = useState(false);

  const copy = getModeContent(mode);
  const homeCopy = getHomeModeContent(mode);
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
    <div
      className={cn(
        "mx-auto flex w-full max-w-[1440px] flex-col py-8",
        mode === "lead"
          ? "gap-10 px-4 sm:gap-12 sm:px-6 lg:px-8 lg:pr-14 min-[1560px]:pr-8"
          : "gap-12 px-5 sm:gap-16 sm:px-8 lg:px-14 lg:pr-16 min-[1560px]:pr-14",
      )}
    >
      <SectionProgressRail mode={mode} />
        <HeroSection
          mode={mode}
          copy={homeCopy.hero}
          pack={pack}
          modCount={mods.length}
          availableMedia={availableMedia}
          reducedMotion={reducedMotion}
        />

        <SectionOrnament mode={mode} code="01" />

        <TwoPathsSection
          mode={mode}
          copy={homeCopy.twoPaths}
          setMode={setMode}
          reducedMotion={reducedMotion}
          modsByFile={modsByFile}
          leadFeaturedFiles={MODE_CONTENT.lead.modsPage.featuredModFiles}
          leylineFeaturedFiles={MODE_CONTENT.leyline.modsPage.featuredModFiles}
          availableMedia={availableMedia}
        />

        <SectionOrnament mode={mode} code="02" />

        <PillarsSection
          mode={mode}
          copy={homeCopy.pillars}
          modsByFile={modsByFile}
          availableMedia={availableMedia}
          reducedMotion={reducedMotion}
        />

        <SectionOrnament mode={mode} code="03" />

        <ProgressionSection
          mode={mode}
          copy={homeCopy.progression}
          showSpoilers={showSpoilers}
          onToggleSpoilers={() => setShowSpoilers((prev) => !prev)}
        />

        <DoctrineQuizSection
          mode={mode}
          modsByFile={modsByFile}
          onApplyDoctrine={(recMode) =>
            switchModeWithTransition(recMode, setMode, null, reducedMotion)
          }
        />

        <RealmMapSection
          mode={mode}
          showSpoilers={showSpoilers}
          onToggleSpoilers={() => setShowSpoilers((prev) => !prev)}
        />

        <KeeperBestiarySection
          mode={mode}
          showSpoilers={showSpoilers}
          onToggleSpoilers={() => setShowSpoilers((prev) => !prev)}
        />

        <ScreenshotGallerySection mode={mode} availableMedia={availableMedia} />

        <SectionOrnament mode={mode} code="04" />

        <GettingStartedSection mode={mode} copy={homeCopy.gettingStarted} pack={pack} />

        <SectionOrnament mode={mode} code="05" />

        <WhatsNewSection
          mode={mode}
          copy={homeCopy.whatsNew}
          official={official}
          prerelease={prerelease}
        />

        <SectionOrnament mode={mode} code="06" />

        <ExploreModsSection
          mode={mode}
          copy={homeCopy.explore}
          modsPageCopy={copy.modsPage}
          mods={mods}
          modCount={mods.length}
        />

        <PullAModWidget mods={mods} modeOverride={mode} />

        <SectionOrnament mode={mode} code="07" />

        <FaqCreditsSection mode={mode} copy={homeCopy.faq} />

        <ClosingSceneSection mode={mode} pack={pack} modCount={mods.length} />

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
  );
}
