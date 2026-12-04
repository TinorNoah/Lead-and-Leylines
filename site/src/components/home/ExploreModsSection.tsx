"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { LeylineGraph2D } from "@/components/LeylineGraph2D";
import { ModCard } from "@/components/ModCard";
import { Button } from "@/components/ui/button";
import type { ModeCopy } from "@/content/modes";
import type { LeylineGraph } from "@/lib/dependencies";
import { displayName } from "@/lib/format";
import { buildModCardMetaMap } from "@/lib/modMeta";
import { useMediaQuery, useReducedMotionPreference, useThemePreference } from "@/lib/preferences";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

const LeylineGraphScene = dynamic(
  () => import("@/components/LeylineGraphScene").then((m) => m.LeylineGraphScene),
  { ssr: false },
);

type Props = {
  mode: DualityMode;
  copy: ModeCopy["home"]["explore"];
  modsPageCopy: ModeCopy["modsPage"];
  graph: LeylineGraph;
  modsByFile: Map<string, EnrichedMod>;
  modCount: number;
};

export function ExploreModsSection({
  mode,
  copy,
  modsPageCopy,
  graph,
  modsByFile,
  modCount,
}: Props) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{
    mod: EnrichedMod;
    upstream: number;
    downstream: number;
  } | null>(null);

  const [siteTheme] = useThemePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const canUseWebGL = useMediaQuery("(min-width: 700px)", false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
        }
      },
      { rootMargin: "240px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show3D = nearViewport && canUseWebGL && !reducedMotion;

  const featuredMods = useMemo(
    () =>
      modsPageCopy.featuredModFiles
        .map((file) => modsByFile.get(file))
        .filter((m): m is EnrichedMod => Boolean(m)),
    [modsByFile, modsPageCopy.featuredModFiles],
  );

  const cardMetaMap = useMemo(
    () => buildModCardMetaMap(Array.from(modsByFile.values()), graph),
    [modsByFile, graph],
  );

  return (
    <section ref={sectionRef} aria-labelledby="explore-mods-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
          <h2 id="explore-mods-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
            {copy.title}
          </h2>
          <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
        </div>

        <Button asChild size="default">
          <Link href="/mods">
            <span>{copy.catalogCta}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Showpiece Dependency Graph (lazy-mounted when scrolled near viewport) */}
      <div className="mode-card hero-graph-stage relative h-[360px] overflow-hidden border border-rule sm:h-[420px]">
        {nearViewport ? (
          <>
            <div className={show3D && sceneReady ? "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" : "absolute inset-0"}>
              <LeylineGraph2D
                graph={graph}
                mode={mode}
                siteTheme={siteTheme}
                onSelectMod={(mod) => {
                  router.push(`/mods?mod=${encodeURIComponent(mod.file)}`);
                }}
                onHoverMod={(mod) =>
                  setHoveredInfo(
                    mod
                      ? {
                          mod,
                          upstream: graph.upstream.get(mod.file)?.length ?? 0,
                          downstream: graph.downstream.get(mod.file)?.length ?? 0,
                        }
                      : null,
                  )
                }
              />
            </div>

            {show3D ? (
              <div className={sceneReady ? "absolute inset-0 opacity-100 transition-opacity duration-300" : "pointer-events-none absolute inset-0 opacity-0"}>
                <LeylineGraphScene
                  graph={graph}
                  mode={mode}
                  siteTheme={siteTheme}
                  active={nearViewport}
                  onSelectMod={(mod) => {
                    router.push(`/mods?mod=${encodeURIComponent(mod.file)}`);
                  }}
                  onHoverChange={setHoveredInfo}
                  onReady={() => setSceneReady(true)}
                />
              </div>
            ) : null}
          </>
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-xs text-muted">
            Loading {modCount}-node dependency graph…
          </div>
        )}

        <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-sm border border-rule bg-surface/90 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur-xs">
          {hoveredInfo
            ? `${displayName(hoveredInfo.mod.name)} · ${hoveredInfo.upstream} upstream · ${hoveredInfo.downstream} downstream`
            : modsPageCopy.graphHint}
        </div>
      </div>

      {/* Featured Mode-Specific Signature Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featuredMods.map((mod) => (
          <ModCard
            key={mod.file}
            mod={mod}
            meta={cardMetaMap.get(mod.file)}
            modeOverride={mode}
            onOpen={(m) => {
              router.push(`/mods?mod=${encodeURIComponent(m.file)}`);
            }}
          />
        ))}
      </div>
    </section>
  );
}
