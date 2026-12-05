import type { Metadata } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";

import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { CardSvgSprite } from "@/components/CardSvgSprite";
import { ModeHeadSync } from "@/components/ModeHeadSync";
import { ModeTransitionLayer } from "@/components/ModeTransitionLayer";
import { SiteTooltipLayer } from "@/components/SiteTooltipLayer";
import {
  LEAD_FONT_CSS,
  LEYLINE_FONT_CSS,
  ModeFontPrefetcher,
} from "@/lib/fontLoader";
import { PreferencesProvider, type DualityMode, type SiteTheme } from "@/lib/preferences";

import "./globals.css";

const plexSans = localFont({
  src: "../fonts/ibm-plex-sans-latin.woff2",
  variable: "--font-plex-sans",
  weight: "400 600",
  style: "normal",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-500-latin.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://leadandlines.brainafk.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lead & Leylines · NeoForge 1.21.1 Campaign Modpack",
    template: "%s · Lead & Leylines",
  },
  description:
    "Two doctrines collide across twenty fractured realms: rotary gearwork & firearms meet arcane spellcraft in a 10-tier NeoForge 1.21.1 campaign.",
  icons: {
    icon: [{ url: "/favicon-lead.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon-lead.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    title: "Lead & Leylines · NeoForge 1.21.1 Modpack",
    description:
      "623 mods forged into one 10-tier campaign: progression roadmap, install guide, release diffs, and full searchable mod index.",
    siteName: "Lead & Leylines",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead & Leylines · NeoForge 1.21.1 Modpack",
    description:
      "Explore the Lead & Leylines two-identity campaign, install requirements, progression tiers, and full mod index.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var c=document.cookie;var hasT=/(?:^|;\\s*)ll-theme=/.test(c);var hasM=/(?:^|;\\s*)ll-mode=/.test(c);if(!hasT){var t=localStorage.getItem("ll-theme");if(!t){t=window.matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";}d.setAttribute("data-theme",t);document.cookie="ll-theme="+t+"; Path=/; Max-Age=31536000; SameSite=Lax";}if(!hasM){var m=localStorage.getItem("ll-mode")==="leyline"?"leyline":"lead";d.setAttribute("data-mode",m);document.cookie="ll-mode="+m+"; Path=/; Max-Age=31536000; SameSite=Lax";}var rm=localStorage.getItem("ll-reduced-motion");if(rm==="on"){d.setAttribute("data-reduced-motion","true");}else if(rm==="off"){d.setAttribute("data-reduced-motion","false");}var curM=d.getAttribute("data-mode")==="leyline"?"leyline":"lead";var ic=document.querySelector('link[rel="icon"]');if(ic){ic.setAttribute("href",curM==="leyline"?"/favicon-leyline.svg":"/favicon-lead.svg");}}catch(e){}})();`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const initialMode: DualityMode =
    cookieStore.get("ll-mode")?.value === "leyline" ? "leyline" : "lead";
  const initialTheme: SiteTheme =
    cookieStore.get("ll-theme")?.value === "light" ? "light" : "dark";

  const activeFontCss =
    initialMode === "leyline" ? LEYLINE_FONT_CSS : LEAD_FONT_CSS;

  return (
    <html
      lang="en"
      data-mode={initialMode}
      data-theme={initialTheme}
      suppressHydrationWarning
      style={
        {
          "--font-lead-display":
            '"Barlow Condensed", "Barlow Condensed Fallback", ui-sans-serif, system-ui, sans-serif',
          "--font-ley-display":
            '"Cormorant Garamond", "Cormorant Garamond Fallback", Georgia, serif',
        } as React.CSSProperties
      }
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href={
            initialMode === "leyline"
              ? "/fonts/cormorant-garamond-latin.woff2"
              : "/fonts/barlow-condensed-700-latin.woff2"
          }
        />
        <link rel="preconnect" href="https://media.forgecdn.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.modrinth.com" crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{ __html: activeFontCss }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <PreferencesProvider initialMode={initialMode} initialTheme={initialTheme}>
          <CardSvgSprite />
          <AmbientBackdrop />
          <ModeHeadSync />
          <ModeFontPrefetcher initialMode={initialMode} />
          <ModeTransitionLayer />
          <SiteTooltipLayer />
          {children}
        </PreferencesProvider>
      </body>
    </html>
  );
}
