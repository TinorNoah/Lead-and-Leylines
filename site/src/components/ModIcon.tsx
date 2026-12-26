"use client";

import { useState } from "react";

import { getCategoryTheme } from "@/lib/categoryThemes";
import { displayName } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  iconUrl: string | null;
  category?: string;
  size: number;
  decorative?: boolean;
  className?: string;
  textClassName?: string;
};

export function ModIcon({ name, iconUrl, category = "", size, decorative = false, className, textClassName }: Props) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (iconUrl && failedUrl !== iconUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={iconUrl}
        alt={decorative ? "" : `${displayName(name)} icon`}
        aria-hidden={decorative ? true : undefined}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        onError={() => setFailedUrl(iconUrl)}
        className={cn("h-full w-full object-cover", className)}
      />
    );
  }

  // No icon: a plain block in the category's colour, with the mod's first letter on it.
  return (
    <span
      aria-hidden
      style={{ "--block": getCategoryTheme(category).accent } as React.CSSProperties}
      className={cn("icon-block", textClassName)}
    >
      {displayName(name).replace(/[^\p{L}\p{N}]/gu, "").slice(0, 1).toUpperCase() || "?"}
    </span>
  );
}
