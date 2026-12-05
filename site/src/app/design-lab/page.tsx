import { notFound } from "next/navigation";

import { DesignLabClient } from "@/components/DesignLabClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getReleaseSnapshot } from "@/lib/catalog";
import { detectAvailableMediaSlots } from "@/lib/mediaSlots.server";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  return { title: "Pass 6 Design Lab" };
}

export default async function DesignLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const snapshot = await getReleaseSnapshot();
  const availableMedia = detectAvailableMediaSlots();

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <SiteHeader
        pack={snapshot.pack}
        modCount={snapshot.mods.length}
        official={snapshot.channels.official}
        prerelease={snapshot.channels.prerelease}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <DesignLabClient
          pack={snapshot.pack}
          mods={snapshot.mods}
          tagVocabulary={snapshot.tags}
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
