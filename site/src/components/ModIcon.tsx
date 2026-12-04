"use client";

import { useState } from "react";

import { getCategoryTheme } from "@/lib/categoryThemes";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  iconUrl: string | null;
  category?: string;
  size: number;
  className?: string;
  textClassName?: string;
};

export function ModIcon({ name, iconUrl, category = "", size, className, textClassName }: Props) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = Boolean(iconUrl) && failedUrl !== iconUrl;

  if (showImage && iconUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={iconUrl}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        onError={() => setFailedUrl(iconUrl)}
        className={cn("h-full w-full object-cover", className)}
      />
    );
  }

  const theme = getCategoryTheme(category);
  const initial = name.replace(/[\[\]\|]/g, " ").trim().slice(0, 1).toUpperCase() || "?";

  return (
    <span
      aria-hidden
      style={{
        backgroundColor: `${theme.accent}1a`,
        borderColor: `${theme.accent}44`,
      }}
      className={cn(
        "relative flex h-full w-full items-center justify-center border font-display font-semibold text-foreground",
        textClassName,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden
      >
        <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke={theme.accent} strokeWidth="1.5" />
        <path d="M12 5v4M12 15v4M5 12h4M15 12h4" stroke={theme.secondary} strokeWidth="1.2" />
      </svg>
      <span className="relative z-10">{initial}</span>
    </span>
  );
}
