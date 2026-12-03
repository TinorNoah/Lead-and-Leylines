"use client";

import { useState } from "react";

import { monogram } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  iconUrl: string | null;
  size: number;
  className?: string;
  textClassName?: string;
};

export function ModIcon({ name, iconUrl, size, className, textClassName }: Props) {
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

  return (
    <span className={cn("font-display font-medium text-foreground", textClassName)}>
      {monogram(name)}
    </span>
  );
}
