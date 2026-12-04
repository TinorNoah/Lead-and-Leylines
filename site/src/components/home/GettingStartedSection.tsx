"use client";

import { Check, Copy, Cpu, HardDrive, MessageSquare, Server, Terminal } from "lucide-react";
import { useState } from "react";

import type { ModeHomeCopy } from "@/content/homeModes";
import { CAMPAIGN_METRICS, JVM_ARGS_SNIPPET, LAUNCHER_GUIDES } from "@/content/packStory";
import type { DualityMode } from "@/lib/preferences";
import type { PackInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mode: DualityMode;
  copy: ModeHomeCopy["gettingStarted"];
  pack: PackInfo;
};

export function GettingStartedSection({ mode, copy, pack }: Props) {
  const [launcherId, setLauncherId] = useState<"atlauncher" | "prism" | "curseforge">("atlauncher");
  const [copiedJvm, setCopiedJvm] = useState(false);

  const selectedLauncher =
    LAUNCHER_GUIDES.find((l) => l.id === launcherId) ?? LAUNCHER_GUIDES[0]!;
  const isLead = mode === "lead";

  async function copyJvmArgs() {
    try {
      await navigator.clipboard.writeText(JVM_ARGS_SNIPPET);
      setCopiedJvm(true);
      window.setTimeout(() => setCopiedJvm(false), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts.
    }
  }

  return (
    <section id="getting-started" aria-labelledby="getting-started-heading" className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{copy.kicker}</p>
        <h2 id="getting-started-heading" className="mode-display text-3xl text-foreground sm:text-4xl">
          {copy.title}
        </h2>
        <p className="text-[15px] leading-relaxed text-muted">{copy.intro}</p>
      </div>

      {/* Hardware & Runtime Specification Strip (boxed blueprint in Lead, open column rules in Leylines) */}
      <div
        className={cn(
          "grid grid-cols-1 gap-4 md:grid-cols-3",
          !isLead && "divide-y divide-rule/80 border-y border-rule/80 py-5 md:divide-x md:divide-y-0",
        )}
      >
        <div className={cn(isLead ? "mode-card border border-rule bg-surface p-5" : "py-2 md:pr-5")}>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-text">
            <HardDrive className="h-4 w-4" aria-hidden="true" />
            <span>Measured Heap Allocation</span>
          </div>
          <p className="mode-display mt-2 text-3xl text-foreground">
            {CAMPAIGN_METRICS.ramStandard} <span className="text-lg text-muted">/ {CAMPAIGN_METRICS.ramHigh}</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Allocate <strong>8–9 GB</strong> on 16 GB PCs and <strong>10–12 GB</strong> on 24–32 GB+ systems or with shaders. Never set 12 GB on a 16 GB machine—the JVM needs ~2 GB native headroom.
          </p>
        </div>

        <div className={cn(isLead ? "mode-card border border-rule bg-surface p-5" : "py-2 md:px-5")}>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-text">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <span>Runtime &amp; Loader</span>
          </div>
          <p className="mode-display mt-2 text-3xl text-foreground">
            {CAMPAIGN_METRICS.javaVersion} · MC {pack.minecraft}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Requires <strong>{pack.loader} {pack.loader_version}</strong> on a fresh 1.21.1 instance with G1GC enabled (`user_jvm_args.txt`). Do not reuse old 1.20.1 Forge worlds.
          </p>
        </div>

        <div
          id="server-info"
          className={cn(isLead ? "mode-card border border-rule bg-surface p-5" : "py-2 md:pl-5")}
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-text">
            <Server className="h-4 w-4" aria-hidden="true" />
            <span>Multiplayer &amp; Community</span>
          </div>
          <p className="mode-display mt-2 text-2xl text-foreground">Dedicated Server &amp; Discord</p>
          <div className="mt-2 space-y-2.5 text-sm text-muted">
            <p>
              Self-hosted dedicated server zips ship with `server/run.sh` (G1GC, 2 GB headroom, 5x sync timeout).
            </p>
            <div className="mode-control space-y-1.5 border border-rule bg-background/70 px-3 py-2.5 font-mono text-xs text-foreground">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted">Public Server IP</span>
                <span className="mode-badge border border-accent-border bg-accent-soft px-2 py-0.5 text-accent-text">
                  Coming soon
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <MessageSquare className="h-3 w-3 text-accent-text" aria-hidden="true" />
                  <span>Official Discord</span>
                </span>
                <span className="mode-badge border border-accent-border bg-accent-soft px-2 py-0.5 text-accent-text">
                  Coming soon
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Launcher tabs + Copyable G1GC JVM Arguments */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="mode-card border border-rule bg-surface p-5 sm:p-6">
          <div role="tablist" aria-label="Launcher install instructions" className="flex flex-wrap gap-1.5 border-b border-rule pb-4">
            {LAUNCHER_GUIDES.map((launcher) => {
              const active = launcher.id === launcherId;
              return (
                <button
                  key={launcher.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setLauncherId(launcher.id)}
                  className={cn(
                    "mode-control cursor-pointer px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active
                      ? "bg-accent text-accent-contrast"
                      : "border border-rule bg-background text-muted hover:text-foreground",
                  )}
                >
                  {launcher.name}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="mode-display text-2xl text-foreground">{selectedLauncher.name}</h3>
              <span className="mode-badge border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent-text">
                {selectedLauncher.badge}
              </span>
            </div>
            <p className="text-sm text-muted">{selectedLauncher.statusNote}</p>
            <ol className="space-y-2.5 pt-1 text-[15px] leading-relaxed text-foreground">
              {selectedLauncher.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mode-badge mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center border border-rule bg-background font-mono text-xs font-semibold text-accent-text">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mode-card flex flex-col justify-between border border-rule bg-surface p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-foreground">
                <Terminal className="h-4 w-4 text-accent-text" aria-hidden />
                <span>pack/user_jvm_args.txt (G1GC)</span>
              </div>
              <button
                type="button"
                onClick={copyJvmArgs}
                className="mode-control inline-flex cursor-pointer items-center gap-1.5 border border-rule bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-accent-border hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {copiedJvm ? <Check className="h-3.5 w-3.5 text-mode-secondary" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedJvm ? "Copied" : "Copy Flags"}</span>
              </button>
            </div>
            <p className="mt-2 text-xs text-muted">
              {mode === "lead"
                ? "Tuned for steady frame pacing and 5x registry-sync join timeout protection. Heap (-Xms/-Xmx) remains in your launcher slider."
                : "Balances chunk weaving across twenty realms while guarding multiplayer joins against registry sync timeouts."}
            </p>
            <pre className="mode-control mt-3 max-h-[210px] overflow-auto border border-rule bg-background p-3 font-mono text-xs leading-relaxed text-foreground">
              {JVM_ARGS_SNIPPET}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
