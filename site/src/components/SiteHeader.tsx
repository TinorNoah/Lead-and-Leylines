import Link from "next/link";

import { EnchantedText } from "@/components/EnchantedText";
import { ScrollProgressIndicator } from "@/components/ScrollProgressIndicator";
import {
  HeaderEmblemButton,
  HeaderPrimaryNav,
  ThemeToggle,
} from "@/components/ThemeToggle";
import type { PackInfo, ReleaseInfo } from "@/lib/types";

type Props = {
  pack: PackInfo;
  modCount: number;
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
};

export function SiteHeader({ pack, modCount, official, prerelease }: Props) {
  return (
    <header className="relative z-30 border-b border-rule bg-surface/95">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
          <HeaderEmblemButton />
          <div className="min-w-0">
            <Link
              href="/"
              className="group flex min-w-0 items-baseline gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="mode-display truncate text-sm leading-[1.15] text-foreground min-[400px]:text-base sm:text-lg lg:text-2xl">
                <EnchantedText
                  text="Lead & Leylines"
                  triggerOnHover
                  scrambleOnEasterEgg
                  duration={480}
                />
              </span>
              <span className="mode-badge hidden border border-rule bg-background px-1.5 py-0.5 font-mono text-xs text-muted xl:inline-block">
                v{pack.version} · {pack.minecraft}
              </span>
            </Link>
            <div className="mt-0.5 hidden items-center gap-2 font-mono text-xs text-muted xl:flex">
              <span>{pack.loader} {pack.loader_version}</span>
              <span aria-hidden>·</span>
              <span>{modCount} mods</span>
            </div>
          </div>

          <div className="ml-1 hidden border-l border-rule pl-2 md:block lg:ml-2 lg:pl-3">
            <HeaderPrimaryNav />
          </div>
        </div>

        <ThemeToggle official={official} prerelease={prerelease} />
      </div>
      <ScrollProgressIndicator />
    </header>
  );
}
