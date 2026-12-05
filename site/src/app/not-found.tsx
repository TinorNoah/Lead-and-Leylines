"use client";

import Link from "next/link";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";

import { useModePreference } from "@/lib/preferences";

export default function NotFound() {
  const [mode] = useModePreference();
  const isLead = mode === "lead";

  return (
    <main className="mx-auto flex min-h-[75vh] w-full max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <div
        className={
          isLead
            ? "mode-card w-full border-2 border-rule-strong bg-surface p-8 sm:p-12"
            : "w-full rounded-2xl border border-accent-border/60 bg-surface/90 p-8 shadow-xl sm:p-12"
        }
      >
        <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center border border-accent-border bg-accent-soft text-accent-text">
          {isLead ? (
            <Compass className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Sparkles className="h-6 w-6" aria-hidden="true" />
          )}
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
          {isLead ? "ERR 404 // UNCHARTED SECTOR" : "Folio Missing // Tear in the Archive"}
        </p>
        <h1 className="mode-display mt-3 text-4xl text-foreground sm:text-5xl">
          {isLead ? "Telemetry Route Not Found" : "This Page Slipped Beyond the Leyline"}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted">
          {isLead
            ? "No manifest sector or mod index entry maps to this URL. Return to Bastion Zero overview or open the 623-mod Parts Catalog."
            : "No chronicle chapter or star chart matches these coordinates. Return to the main codex or consult the full mod library."}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="mode-control inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent-contrast transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isLead ? "Return to Bastion Zero" : "Return to Chronicle"}</span>
          </Link>
          <Link
            href="/mods"
            className="mode-control inline-flex items-center gap-2 border border-rule bg-background px-5 py-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent-text"
          >
            <span>{isLead ? "Browse 623 Modules" : "Explore Mod Codex"}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
