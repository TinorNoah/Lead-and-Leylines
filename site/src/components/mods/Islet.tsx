"use client";

import { useState } from "react";

import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { cn } from "@/lib/utils";

/** A category's little voxel island (scripts/render-islets.mjs). With `turn` it spins like an item on the ground. */
export function Islet({ slug, turn = false, className }: { slug: string; turn?: boolean; className?: string }) {
  const [mode] = useModePreference();
  const [, , reduced] = useReducedMotionPreference();
  const [loadedStrip, setLoadedStrip] = useState("");
  // The catalog updates without a site release, so a new category may not have its own island yet.
  const [missing, setMissing] = useState("");
  const base = `/islets/${mode === "lead" ? "day" : "night"}/${missing === slug ? "all" : slug}`;
  const strip = `${base}-turn.webp`;
  const wanted = turn && !reduced;

  return (
    <span aria-hidden className={cn("islet", className)} data-turning={wanted && loadedStrip === strip ? "" : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        // The picture can fail before React is listening, so look once on mount too.
        ref={(img) => {
          if (img?.complete && !img.naturalWidth && img.currentSrc) setMissing(slug);
        }}
        loading="lazy"
        src={`${base}.webp`}
        alt=""
        width={320}
        height={320}
        decoding="async"
        draggable={false}
        onError={() => setMissing(slug)}
      />
      {wanted ? (
        <span className="islet-strip">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={strip} alt="" decoding="async" draggable={false} onLoad={() => setLoadedStrip(strip)} />
        </span>
      ) : null}
    </span>
  );
}
