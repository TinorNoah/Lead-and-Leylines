import type { Metadata } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";

import { ModeHeadSync } from "@/components/ModeHeadSync";
import { ModeTransitionLayer } from "@/components/ModeTransitionLayer";
import { ModeFontPrefetcher } from "@/lib/fontLoader";
import { fontUrl, LEAD_FONT_CSS, LEYLINE_FONT_CSS } from "@/lib/fonts";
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
    default: "Lead & Leylines · Minecraft modpack",
    template: "%s · Lead & Leylines",
  },
  description:
    "A Minecraft modpack with two sides: machines and guns on one, magic on the other. More than 700 mods and 20 realms.",
  icons: {
    icon: [{ url: "/favicon-lead.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon-lead.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    title: "Lead & Leylines · Minecraft modpack",
    description:
      "Turn the island over, see what is on each side, and browse more than 700 mods.",
    siteName: "Lead & Leylines",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead & Leylines · Minecraft modpack",
    description:
      "Turn the island over, see what is on each side, and browse more than 700 mods.",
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
            "Jersey, var(--font-plex-sans), system-ui",
          "--font-ley-display":
            "Jacquard, var(--font-plex-sans), system-ui",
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
          href={fontUrl(initialMode)}
        />
        <link rel="preconnect" href="https://media.forgecdn.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.modrinth.com" crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{ __html: activeFontCss }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <PreferencesProvider initialMode={initialMode} initialTheme={initialTheme}>
          <ModeHeadSync />
          <ModeFontPrefetcher initialMode={initialMode} />
          <ModeTransitionLayer />
          {children}
        </PreferencesProvider>
      </body>
    </html>
  );
}
