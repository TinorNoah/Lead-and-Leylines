import { notFound } from "next/navigation";

import { MotionLabClient } from "@/components/MotionLabClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getReleaseSnapshot } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  return { title: "Motion Lab" };
}

export default async function MotionLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const snapshot = await getReleaseSnapshot();

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <SiteHeader
        pack={snapshot.pack}
        modCount={snapshot.mods.length}
        official={snapshot.channels.official}
        prerelease={snapshot.channels.prerelease}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <MotionLabClient />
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
