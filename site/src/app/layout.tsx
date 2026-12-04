import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
} from "next/font/google";

import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { ModeHeadSync } from "@/components/ModeHeadSync";
import { ModeTransitionLayer } from "@/components/ModeTransitionLayer";

import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-lead-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-ley-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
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

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("ll-theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme:dark)").matches)){d.setAttribute("data-theme","dark");}var m=localStorage.getItem("ll-mode")==="leyline"?"leyline":"lead";d.setAttribute("data-mode",m);var rm=localStorage.getItem("ll-reduced-motion");if(rm==="on"){d.setAttribute("data-reduced-motion","true");}else if(rm==="off"){d.setAttribute("data-reduced-motion","false");}var ic=document.querySelector('link[rel="icon"]');if(ic){ic.setAttribute("href",m==="leyline"?"/favicon-leyline.svg":"/favicon-lead.svg");}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${barlowCondensed.variable} ${cormorantGaramond.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://media.forgecdn.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.modrinth.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <AmbientBackdrop />
        <ModeHeadSync />
        <ModeTransitionLayer />
        {children}
      </body>
    </html>
  );
}
