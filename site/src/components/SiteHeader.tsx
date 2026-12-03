import { AnimatedCounter } from "@/components/AnimatedCounter";
import { EnchantedText } from "@/components/EnchantedText";
import { HeaderEmblemButton, ThemeToggle } from "@/components/ThemeToggle";
import type { PackInfo, ReleaseInfo } from "@/lib/types";

type Props = {
  pack: PackInfo;
  modCount: number;
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
};

export function SiteHeader({ pack, modCount, official, prerelease }: Props) {
  return (
    <header className="border-b border-rule bg-surface">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-4 lg:px-8">
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          <HeaderEmblemButton />
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h1 className="font-display text-2xl font-medium leading-[1.2] tracking-tight text-foreground sm:text-[28px]">
                <EnchantedText
                  text="Lead & Leylines"
                  triggerOnHover
                  scrambleOnEasterEgg
                  duration={620}
                />
              </h1>
              <span className="hidden text-sm text-muted xl:inline">Installed mod index</span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-1" aria-hidden title="Sanzo Wada Combinations #140 & #5">
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#34454c]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#007190]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#e2b540]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#437742]" />
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5 text-foreground">
                MC {pack.minecraft}
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5">
                {pack.loader} {pack.loader_version}
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5">
                <AnimatedCounter value={modCount} animateOnMount duration={700} /> mods
              </span>
            </div>
          </div>
        </div>

        <ThemeToggle official={official} prerelease={prerelease} />
      </div>
    </header>
  );
}
