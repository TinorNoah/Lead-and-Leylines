import { Suspense } from "react";
import { connection } from "next/server";

import { CatalogBrowser } from "@/components/CatalogBrowser";
import { SiteHeader } from "@/components/SiteHeader";
import { getReleaseSnapshot } from "@/lib/catalog";

export const revalidate = 600;

export default async function HomePage() {
  await connection();
  const snapshot = await getReleaseSnapshot();

  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader
        pack={snapshot.pack}
        modCount={snapshot.mods.length}
        official={snapshot.channels.official}
        prerelease={snapshot.channels.prerelease}
      />
      <Suspense fallback={<div className="mx-auto max-w-[1440px] p-8 text-sm text-muted">Loading mod index…</div>}>
        <CatalogBrowser
          mods={snapshot.mods}
          categories={snapshot.categories}
          tagVocabulary={snapshot.tags}
          releaseTag={snapshot.releaseTag}
          source={snapshot.source}
        />
      </Suspense>
    </div>
  );
}
