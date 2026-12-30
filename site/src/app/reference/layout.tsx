import { connection } from "next/server";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteOverlays } from "@/components/SiteOverlays";
import { getReleaseSnapshot } from "@/lib/catalog";
import "./reference.css";

export default async function ReferenceLayout({ children }: { children: React.ReactNode }) {
  await connection();
  const snapshot = await getReleaseSnapshot();
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a href="#reference" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-surface focus:p-3">
        Skip to reference
      </a>
      <SiteHeader {...snapshot.channels} />
      <main className="ref flex-1" id="reference" tabIndex={-1}>{children}</main>
      <SiteFooter pack={snapshot.pack} />
      <SiteOverlays />
    </div>
  );
}
