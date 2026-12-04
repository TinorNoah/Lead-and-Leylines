"use client";

import Image from "next/image";
import { Camera } from "lucide-react";
import type { ReactNode } from "react";

import { ModIcon } from "@/components/ModIcon";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  hasAsset?: boolean;
  mode: DualityMode;
  variant?: "hero" | "pillar" | "banner";
  label: string;
  caption?: string;
  mods?: EnrichedMod[];
  maxHeightClass?: string;
  sizes?: string;
  priority?: boolean;
  compact?: boolean;
  className?: string;
  children?: ReactNode;
};

export function MediaSlotFrame({
  src,
  alt,
  hasAsset = false,
  mode,
  variant = "hero",
  label,
  caption,
  mods = [],
  maxHeightClass = "max-h-[260px]",
  sizes = "(max-width: 1024px) 100vw, 48vw",
  priority = false,
  compact = false,
  className,
  children,
}: Props) {
  const isLead = mode === "lead";
  const isCompactEmptyPillar = !hasAsset && variant === "pillar";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border bg-background",
        isCompactEmptyPillar
          ? compact
            ? "h-[76px]"
            : "h-[98px] sm:h-[108px]"
          : cn("aspect-[16/9]", maxHeightClass),
        isLead ? "rounded-[2px] border-rule-strong" : "rounded-[12px] border-rule",
        className,
      )}
    >
      {hasAsset ? (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0",
              isLead
                ? "bg-gradient-to-tr from-black/65 via-black/15 to-black/15"
                : "bg-gradient-to-t from-[#0c0b18]/75 via-transparent to-[#4fdcc7]/10",
            )}
          />
        </>
      ) : (
        <div
          aria-label={alt}
          role="img"
          className={cn(
            "relative flex h-full w-full flex-col justify-between overflow-hidden",
            isLead ? "bg-background" : "bg-surface-alt/70",
          )}
        >
          {/* Intentional designed technical/astral plate when real in-game screenshot isn't dropped yet */}
          {isLead ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-65"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--grid-major) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-major) 1px, transparent 1px), linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
                  backgroundSize: "48px 48px, 48px 48px, 12px 12px, 12px 12px",
                }}
              />
              <svg
                viewBox="0 0 320 180"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full text-accent/35"
              >
                <circle cx="160" cy="90" r="54" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="160" cy="90" r="28" fill="none" stroke="currentColor" strokeWidth="0.9" />
                <path d="M160 16 V164 M28 90 H292" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" />
                <path d="M14 26 V14 H26 M306 26 V14 H294 M14 154 V166 H26 M306 154 V166 H294" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 80% 60% at 24% 28%, var(--ley-soft), transparent 68%), radial-gradient(ellipse 70% 55% at 80% 72%, var(--mode-secondary-soft), transparent 65%)",
                }}
              />
              <svg
                viewBox="0 0 320 180"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full text-accent/35"
              >
                <circle cx="160" cy="90" r="58" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx="160" cy="90" r="40" fill="none" stroke="var(--mode-secondary)" strokeOpacity="0.4" strokeWidth="1" />
                <path d="M72 118 Q160 36 248 70" fill="none" stroke="var(--mode-signal)" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 3" />
                <circle cx="72" cy="118" r="2.5" fill="currentColor" />
                <circle cx="160" cy="60" r="3" fill="var(--mode-secondary)" />
                <circle cx="248" cy="70" r="2.5" fill="var(--mode-signal)" />
              </svg>
            </>
          )}

          {/* Top bar */}
          <div className={cn("relative z-10 flex items-center justify-between gap-2", compact ? "p-2.5" : "p-3")}>
            <span className="mode-badge inline-flex items-center gap-1.5 border border-rule-strong bg-surface/90 px-2 py-0.5 font-mono text-[11px] text-foreground backdrop-blur-xs">
              <span>{label}</span>
            </span>
            <span className="mode-badge inline-flex items-center gap-1 border border-accent-border/60 bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent-text">
              <Camera className="h-3 w-3" aria-hidden="true" />
              <span>Screenshot coming</span>
            </span>
          </div>

          {/* Center quiet caption if provided and not compact */}
          {!compact && caption ? (
            <div className="relative z-10 hidden px-4 text-center sm:block">
              <p className="mx-auto max-w-[34ch] text-xs text-muted">{caption}</p>
            </div>
          ) : null}

          {/* Bottom bar: mod icon strip */}
          <div className={cn("relative z-10 flex items-center justify-between gap-2", compact ? "p-2.5" : "p-3")}>
            {mods.length > 0 ? (
              <div className="flex items-center gap-1.5">
                {mods.map((mod) => (
                  <span
                    key={mod.file}
                    className={cn(
                      "inv-slot-icon inline-flex items-center justify-center overflow-hidden border border-rule-strong bg-surface",
                      compact ? "h-7 w-7" : "h-8 w-8",
                    )}
                  >
                    <ModIcon
                      name={mod.name}
                      iconUrl={mod.iconUrl}
                      category={mod.category}
                      size={compact ? 28 : 32}
                      textClassName="text-xs"
                    />
                  </span>
                ))}
              </div>
            ) : (
              <span />
            )}
          </div>
        </div>
      )}

      {/* When asset IS loaded, keep compact icon strip + label overlay cleanly */}
      {hasAsset && (mods.length > 0 || label) ? (
        <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {mods.map((mod) => (
              <span
                key={mod.file}
                className="inv-slot-icon inline-flex h-8 w-8 items-center justify-center overflow-hidden border border-white/25 bg-black/75 backdrop-blur-xs"
              >
                <ModIcon
                  name={mod.name}
                  iconUrl={mod.iconUrl}
                  category={mod.category}
                  size={32}
                  textClassName="text-xs"
                />
              </span>
            ))}
          </div>
          <span className="mode-badge border border-white/25 bg-black/70 px-2 py-0.5 font-mono text-xs text-white/95 backdrop-blur-xs">
            {label}
          </span>
        </div>
      ) : null}

      {children}
    </div>
  );
}
