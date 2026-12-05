import type { Metadata } from "next";
import { connection } from "next/server";

import { CatalogBrowser, type InitialQueryParams } from "@/components/CatalogBrowser";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getReleaseSnapshot } from "@/lib/catalog";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Mod Spec & Compendium",
  description:
    "Search all 623 installed NeoForge 1.21.1 mods, filter by realm, tag, or loader side, and trace dependency schematics.",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(val: string | string[] | undefined): string | null {
  if (typeof val === "string") return val;
  if (Array.isArray(val) && typeof val[0] === "string") return val[0];
  return null;
}

export default async function ModsPage({ searchParams }: PageProps) {
  await connection();
  const [snapshot, resolvedParams] = await Promise.all([getReleaseSnapshot(), searchParams]);

  const initialQueryParams: InitialQueryParams = {
    q: firstParam(resolvedParams.q),
    category: firstParam(resolvedParams.category),
    side: firstParam(resolvedParams.side),
    tags: firstParam(resolvedParams.tags),
    view: firstParam(resolvedParams.view),
    sort: firstParam(resolvedParams.sort),
    mod: firstParam(resolvedParams.mod),
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:border focus:border-accent-border focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg"
      >
        Skip to mod catalog
      </a>
      <SiteHeader
        pack={snapshot.pack}
        modCount={snapshot.mods.length}
        official={snapshot.channels.official}
        prerelease={snapshot.channels.prerelease}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <CatalogBrowser
          mods={snapshot.mods}
          categories={snapshot.categories}
          tagVocabulary={snapshot.tags}
          initialQueryParams={initialQueryParams}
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
