import Link from "next/link";

import { BrandWordmark } from "@/components/BrandWordmark";
import { HeaderEmblemButton, HeaderPrimaryNav, ThemeToggle } from "@/components/ThemeToggle";
import type { ReleaseInfo } from "@/lib/types";

type Props = {
  official: ReleaseInfo | null;
  prerelease: ReleaseInfo | null;
};

export function SiteHeader({ official, prerelease }: Props) {
  return (
    <header className="site-header">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
          <HeaderEmblemButton />
          <Link
            href="/"
            className="mode-display min-w-0 text-lg leading-none text-foreground sm:text-2xl"
          >
            <BrandWordmark text="Lead & Leylines" />
          </Link>
          <HeaderPrimaryNav />
        </div>
        <ThemeToggle official={official} prerelease={prerelease} />
      </div>
      <div className="site-progress" aria-hidden="true" />
    </header>
  );
}
