"use client";

import Link from "next/link";
import { ArrowRight, Download, Layers, Sparkles, Terminal } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { DualityMode } from "@/lib/preferences";
import type { PackInfo } from "@/lib/types";

type Props = {
  mode: DualityMode;
  pack: PackInfo;
  modCount: number;
};

/**
 * Full-bleed closing CTA band immediately above SiteFooter:
 * - Lead: "Launch sequence" countdown panel with Install and Launch
 * - Leylines: "Step through the rift" portal ring with Begin Your Campaign
 */
export function ClosingSceneSection({ mode, pack, modCount }: Props) {
  const isLead = mode === "lead";

  if (isLead) {
    return (
      <section
        id="closing-scene"
        aria-labelledby="closing-scene-heading"
        className="cv-section mode-card relative overflow-hidden border-2 border-accent-border/75 bg-surface p-6 sm:p-10"
      >
        {/* Top hazard chevron trim */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-2 opacity-75"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, var(--accent) 0 10px, transparent 10px 20px)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-accent-text">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>T-00:00 // LAUNCH SEQUENCE ARMED</span>
            </div>
            <h2 id="closing-scene-heading" className="mode-display text-3xl text-foreground sm:text-5xl">
              Launch Sequence Ready
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
              Every NeoForge runtime, JVM flag, and {modCount}-module dependency manifest is verified for Bastion Zero deployment. Initialize your launcher and break orbit.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg">
                <a href="#getting-started">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Install &amp; Launch</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/mods">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Inspect {modCount} Modules</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 border border-rule bg-background/85 p-4 font-mono">
            <div className="border border-rule bg-surface p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted">Loader</div>
              <div className="mt-1 text-sm font-bold text-accent-text">NeoForge</div>
              <div className="text-[11px] text-foreground">{pack.loader_version}</div>
            </div>
            <div className="border border-rule bg-surface p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted">Runtime</div>
              <div className="mt-1 text-sm font-bold text-mode-secondary-text">Java 21</div>
              <div className="text-[11px] text-foreground">MC {pack.minecraft}</div>
            </div>
            <div className="border border-rule bg-surface p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted">Manifest</div>
              <div className="mt-1 text-sm font-bold text-foreground">{modCount}</div>
              <div className="text-[11px] text-accent-text">v{pack.version}</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="closing-scene"
      aria-labelledby="closing-scene-heading"
      className="cv-section runestone-slab relative overflow-hidden rounded-2xl border p-7 sm:p-12"
    >
      <div aria-hidden="true" className="runestone-grain pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 82% 50%, var(--ley-soft), transparent 68%), radial-gradient(ellipse 45% 55% at 18% 50%, var(--mode-secondary-soft), transparent 72%)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-3 py-0.5 font-mono text-xs text-accent-text">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Final Threshold · Bastion Zero</span>
          </div>
          <h2 id="closing-scene-heading" className="mode-display text-3xl text-foreground sm:text-5xl">
            Step Through the Rift
          </h2>
          <p className="max-w-2xl font-ley-display text-[17px] not-italic leading-relaxed text-muted">
            Twenty fractured dimensions, ten Armageddon Keepers, and {modCount} intertwined works await beyond the threshold. Prepare your vessel and claim the first Keystone.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg">
              <a href="#getting-started">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Begin Your Campaign</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/mods">
                <span>Browse {modCount}-Mod Compendium</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Luminous Portal Ring */}
        <div className="flex items-center justify-center">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 180 180" aria-hidden="true" className="h-full w-full">
              <circle
                cx="90"
                cy="90"
                r="76"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeDasharray="6 4"
                opacity="0.7"
              />
              <circle
                cx="90"
                cy="90"
                r="60"
                fill="var(--accent-soft)"
                stroke="var(--mode-secondary)"
                strokeWidth="1.4"
              />
              <polygon
                points="90,22 146,90 90,158 34,90"
                fill="none"
                stroke="var(--metal)"
                strokeWidth="1"
                opacity="0.7"
              />
            </svg>
            <div className="absolute flex flex-col items-center text-center">
              <span className="font-sga text-base tracking-[0.22em] text-accent-text">
                RIFT
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                v{pack.version} · {pack.minecraft}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
