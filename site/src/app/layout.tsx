import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";

import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://leadandlines.brainafk.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Lead & Leylines · Mod Index",
  description:
    "Interactive mod index, dependency constellation, and release diff for the Lead & Leylines NeoForge modpack.",
  icons: {
    icon: [{ url: "/emblem.svg", type: "image/svg+xml" }],
    apple: [{ url: "/emblem.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    title: "Lead & Leylines · Mod Index",
    description:
      "Browse all installed NeoForge mods, trace library/addon dependencies, and inspect release diffs.",
    siteName: "Lead & Leylines",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead & Leylines · Mod Index",
    description:
      "Browse all installed NeoForge mods, trace library/addon dependencies, and inspect release diffs.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("ll-theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme:dark)").matches)){d.setAttribute("data-theme","dark");}var m=localStorage.getItem("ll-mode");d.setAttribute("data-mode",m==="leyline"?"leyline":"lead");var rm=localStorage.getItem("ll-reduced-motion");if(rm==="on"){d.setAttribute("data-reduced-motion","true");}else if(rm==="off"){d.setAttribute("data-reduced-motion","false");}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://media.forgecdn.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.modrinth.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
