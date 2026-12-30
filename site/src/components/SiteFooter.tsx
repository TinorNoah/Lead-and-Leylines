"use client";

import Link from "next/link";

import { openReleaseTimeline } from "@/lib/easterEggs";
import type { PackInfo } from "@/lib/types";

const REPO = "https://github.com/TinorNoah/Lead-and-Leylines";

export function SiteFooter({ pack }: { pack: PackInfo }) {
  return (
    <footer className="relative z-[6] mt-auto border-t border-rule bg-background">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 px-5 py-12 sm:px-6 md:flex-row lg:px-8">
        <div className="max-w-md">
          <p className="mode-display text-4xl text-foreground">Lead &amp; Leylines</p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Version {pack.version} for Minecraft {pack.minecraft} on NeoForge. Fan-made, and not affiliated with
            Mojang or Microsoft. Every mod belongs to its own author.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-12 gap-y-1 text-[15px] font-medium text-foreground [&_a]:block [&_a]:py-1.5 [&_a:hover]:underline [&_button:hover]:underline">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/#realms">Realms</Link>
          </li>
          <li>
            <Link href="/mods">Mods</Link>
          </li>
          <li>
            <Link href="/reference">Reference</Link>
          </li>
          <li>
            <a href="/llms.txt">Agent guide</a>
          </li>
          <li>
            <button type="button" onClick={openReleaseTimeline} className="cursor-pointer py-1.5">
              Changelog
            </button>
          </li>
          <li>
            <Link href="/#getting-started">Install</Link>
          </li>
          <li>
            <a href={REPO} target="_blank" rel="noreferrer">
              Source on GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
