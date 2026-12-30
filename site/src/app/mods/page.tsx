import type { Metadata } from "next";
import { connection } from "next/server";

import { CatalogBrowser, type InitialQueryParams } from "@/components/CatalogBrowser";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getReleaseSnapshot } from "@/lib/catalog";
import { reference } from "@/lib/reference.server";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Mods",
  description:
    "Search every mod in the Lead and Leylines modpack, browse them by category, and see what each one needs.",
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

  const guides = new Set(reference().pages.map(p => p.meta.file));
  const initialQueryParams: InitialQueryParams = {
    q: firstParam(resolvedParams.q),
    category: firstParam(resolvedParams.category),
    side: firstParam(resolvedParams.side),
    tags: firstParam(resolvedParams.tags),
    view: firstParam(resolvedParams.view),
    sort: firstParam(resolvedParams.sort),
    mod: firstParam(resolvedParams.mod),
    from: firstParam(resolvedParams.from),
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
        official={snapshot.channels.official}
        prerelease={snapshot.channels.prerelease}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <CatalogBrowser
          mods={snapshot.mods}
          missingGuides={snapshot.mods.filter(mod => !guides.has(mod.file)).map(mod => mod.file)}
          categories={snapshot.categories}
          tagVocabulary={snapshot.tags}
          initialQueryParams={initialQueryParams}
        />
      </main>
      <SiteFooter pack={snapshot.pack} />
    </div>
  );
}
