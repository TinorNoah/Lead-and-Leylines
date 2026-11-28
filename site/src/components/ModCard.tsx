"use client";

import { memo } from "react";

import { Badge } from "@/components/ui/badge";
import { monogram, sideLabel } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mod: EnrichedMod;
  selected?: boolean;
  onOpen: (mod: EnrichedMod) => void;
  onTagClick?: (tag: string) => void;
};

const SIDE_RAIL: Record<string, string> = {
  both: "border-l-[3px] border-l-cossack",
  client: "border-l-[3px] border-l-antwerp",
  server: "border-l-[3px] border-l-ocher",
};

const SIDE_BADGE_VARIANT: Record<string, "cossack" | "antwerp" | "ocher"> = {
  both: "cossack",
  client: "antwerp",
  server: "ocher",
};

export const ModCard = memo(function ModCard({ mod, selected, onOpen, onTagClick }: Props) {
  const rail = SIDE_RAIL[mod.side] ?? "border-l-[3px] border-l-slate";
  const sideVariant = SIDE_BADGE_VARIANT[mod.side] ?? "cossack";
  const description = mod.blurb || mod.summary || "No description provided.";

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(mod)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(mod);
        }
      }}
      className={cn(
        "group flex h-full w-full min-w-0 cursor-pointer flex-col gap-3 overflow-hidden rounded-sm border border-rule bg-surface p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antwerp",
        rail,
        selected
          ? "border-antwerp bg-antwerp-soft/45"
          : "hover:border-rule-strong hover:bg-surface-alt/45",
      )}
    >
      <div className="flex items-start gap-3">
        {mod.iconUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mod.iconUrl}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            className="h-10 w-10 shrink-0 rounded-sm border border-rule bg-background object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-rule bg-surface-alt font-display text-sm font-medium text-foreground">
            {monogram(mod.name)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-[17px] font-medium leading-snug text-foreground group-hover:text-antwerp">
            {mod.name}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <Badge variant={sideVariant}>{sideLabel(mod.side)}</Badge>
            <Badge variant="outline">{mod.category_title}</Badge>
          </div>
        </div>
      </div>

      <p className="line-clamp-2 text-[13.5px] leading-relaxed text-muted">{description}</p>

      {mod.manual_tags.length > 0 ? (
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {mod.manual_tags.slice(0, 3).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onTagClick?.(tag);
              }}
              className="rounded-sm border border-rule bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-antwerp hover:text-antwerp"
            >
              #{tag}
            </button>
          ))}
        </div>
      ) : null}
    </article>
  );
});
