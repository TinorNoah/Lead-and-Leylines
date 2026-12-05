"use client";

import { useEffect } from "react";

import { useModePreference } from "@/lib/preferences";

export function ModeHeadSync() {
  const [mode] = useModePreference();

  useEffect(() => {
    const href = mode === "leyline" ? "/favicon-leyline.svg" : "/favicon-lead.svg";
    const icons = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="apple-touch-icon"]');
    icons.forEach((link) => {
      if (link.getAttribute("href") !== href) {
        link.setAttribute("href", href);
      }
    });
  }, [mode]);

  return null;
}
