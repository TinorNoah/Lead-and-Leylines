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
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <HeaderEmblemButton />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="truncate font-display text-lg font-medium leading-[1.2] tracking-tight text-foreground sm:text-[26px]">
                <EnchantedText
                  text="Lead & Leylines"
                  triggerOnHover
                  scrambleOnEasterEgg
                  duration={620}
                />
              </span>
              <span className="hidden text-sm text-muted xl:inline">Installed mod index</span>
            </div>
            {/* Compact single metadata line on mobile (keeps mobile header <= 120px) */}
            <div className="mt-1 flex flex-wrap items-center gap-1 overflow-hidden font-mono text-xs text-muted sm:gap-1.5">
              <span className="hidden items-center gap-1 sm:inline-flex" aria-hidden title="Sanzo Wada Combinations #140 & #5">
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#34454c]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#007190]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#e2b540]" />
                <span className="h-2.5 w-2.5 rounded-[1px] bg-[#437742]" />
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5 text-foreground">
                MC {pack.minecraft}
              </span>
              <span className="hidden rounded-sm border border-rule bg-background px-1.5 py-0.5 sm:inline-block">
                {pack.loader} {pack.loader_version}
              </span>
              <span className="rounded-sm border border-rule bg-background px-1.5 py-0.5">
                {modCount} mods
              </span>
            </div>
          </div>
        </div>

        <ThemeToggle official={official} prerelease={prerelease} />
      </div>
    </header>
  );
}
