import { redirect } from "next/navigation";
import { connection } from "next/server";

import { HomeShowcase } from "@/components/home/HomeShowcase";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getReleaseSnapshot } from "@/lib/catalog";
import { detectAvailableMediaSlots } from "@/lib/mediaSlots.server";

export const revalidate = 600;

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ searchParams }: PageProps) {
  await connection();
  const [resolvedParams, snapshot] = await Promise.all([searchParams, getReleaseSnapshot()]);
  const availableMedia = detectAvailableMediaSlots();

  // Preserve legacy root bookmarks (?category=, ?q=, ?mod=, etc.) by forwarding cleanly to /mods.
  const queryKeys = ["q", "category", "side", "tags", "view", "sort", "mod"];
  const forwardParams = new URLSearchParams();
  let hasFilterParams = false;
  for (const key of queryKeys) {
    const val = resolvedParams[key];
    const single = typeof val === "string" ? val : Array.isArray(val) ? val[0] : undefined;
    if (single) {
      forwardParams.set(key, single);
      hasFilterParams = true;
    }
  }
  if (hasFilterParams) {
    redirect(`/mods?${forwardParams.toString()}`);
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:border focus:border-accent-border focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <SiteHeader
        pack={snapshot.pack}
        modCount={snapshot.mods.length}
        official={snapshot.channels.official}
        prerelease={snapshot.channels.prerelease}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <HomeShowcase
          pack={snapshot.pack}
          mods={snapshot.mods}
          official={snapshot.channels.official}
          prerelease={snapshot.channels.prerelease}
          availableMedia={availableMedia}
        />
      </main>
      <SiteFooter
        pack={snapshot.pack}
        modCount={snapshot.mods.length}
        releaseTag={snapshot.releaseTag}
        source={snapshot.source}
      />
    </div>
  );
}
