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

export const metadata: Metadata = {
  title: "Lead and Leylines · Mod Index",
  description: "Browse, search, and filter every mod in the Lead and Leylines pack.",
  icons: {
    icon: [{ url: "/emblem.svg", type: "image/svg+xml" }],
    apple: [{ url: "/emblem.svg", type: "image/svg+xml" }],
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
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
