"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import type { EnrichedMod } from "@/lib/types";

const ReleaseTimeline = dynamic(
  () => import("@/components/ReleaseTimeline").then((m) => m.ReleaseTimeline),
  { ssr: false },
);

const EasterEggOverlay = dynamic(
  () => import("@/components/EasterEggOverlay").then((m) => m.EasterEggOverlay),
  { ssr: false },
);

export function SiteOverlays({ modsByFile }: { modsByFile?: Map<string, EnrichedMod> }) {
  const router = useRouter();
  const [timelineMounted, setTimelineMounted] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [catalog, setCatalog] = useState(() => new Map<string, EnrichedMod>());

  useEffect(() => {
    const handler = () => {
      if (!modsByFile && !catalog.size) {
        fetch("/api/mods").then(res => res.json()).then(({ mods }: { mods: EnrichedMod[] }) =>
          setCatalog(new Map(mods.map(mod => [mod.file, mod]))),
        ).catch(() => { /* The timeline still has its own release history. */ });
      }
      setTimelineMounted(true);
      setTimelineOpen(true);
    };
    window.addEventListener("ll-open-timeline", handler);
    return () => window.removeEventListener("ll-open-timeline", handler);
  }, [modsByFile, catalog]);

  return (
    <>
      {timelineMounted ? (
        <ReleaseTimeline
          open={timelineOpen}
          onOpenChange={setTimelineOpen}
          modsByFile={modsByFile ?? catalog}
          onSelectMod={(mod) => router.push(`/mods?mod=${encodeURIComponent(mod.file)}`)}
        />
      ) : null}
      <EasterEggOverlay />
    </>
  );
}
