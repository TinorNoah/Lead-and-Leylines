"use client";

import Image from "next/image";
import { Camera } from "lucide-react";

import { EXPECTED_REAL_CAPTURES, type AvailableMediaMap } from "@/lib/mediaSlots";
import type { DualityMode } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  availableMedia: AvailableMediaMap;
  /** Preview gallery grid inside dev-only /design-lab even when real captures are absent. */
  forcePreview?: boolean;
};

/**
 * In-game Screenshot Gallery gated on real captures.
 * Renders on `/` only when >= 4 non-video captures exist under `site/public/screens/`.
 */
export function ScreenshotGallerySection({
  mode,
  availableMedia,
  forcePreview = false,
}: Props) {
  const isLead = mode === "lead";
  const captureItems = EXPECTED_REAL_CAPTURES.filter((item) => item.requiredForGallery);
  const availableItems = captureItems.filter((item) => Boolean(availableMedia[item.path]));

  if (!forcePreview && availableItems.length < 4) {
    return null;
  }

  const displayItems = availableItems.length >= 4 ? availableItems : captureItems.slice(0, 4);

  return (
    <section aria-labelledby="gallery-heading" className="space-y-5">
      <div className="space-y-1.5">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
          {isLead ? "OPTICAL FIELD REELS // VERIFIED CAPTURES" : "Scrying Glass // In-World Vistas"}
        </p>
        <h2 id="gallery-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
          {isLead ? "Field Surveillance Contact Sheet" : "Illuminated Realm Gallery"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {displayItems.map((item, idx) => {
          const exists = Boolean(availableMedia[item.path]);
          return (
            <figure
              key={item.path}
              className={cn(
                "overflow-hidden border border-rule bg-surface",
                isLead ? "" : "rounded-2xl",
              )}
            >
              <div className="relative aspect-[16/10] w-full bg-background/80">
                {exists ? (
                  <Image
                    src={item.path}
                    alt={item.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-1.5 p-4 text-center font-mono text-xs text-muted">
                    <Camera className="h-5 w-5 text-accent-text" aria-hidden="true" />
                    <span>Awaiting `{item.path}`</span>
                  </div>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-2 border-t border-rule px-3 py-2 font-mono text-[11px] text-muted">
                <span className="truncate">{item.label}</span>
                <span>{String(idx + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
