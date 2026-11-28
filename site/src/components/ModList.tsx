"use client";

import { memo } from "react";

import { Badge } from "@/components/ui/badge";
import { monogram, sideLabel } from "@/lib/format";
import type { EnrichedMod } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  mods: EnrichedMod[];
  selectedFile?: string;
  onOpen: (mod: EnrichedMod) => void;
  onTagClick?: (tag: string) => void;
};

const SIDE_DOT: Record<string, string> = {
  both: "bg-cossack",
  client: "bg-antwerp",
  server: "bg-ocher",
};

const SIDE_BADGE_VARIANT: Record<string, "cossack" | "antwerp" | "ocher"> = {
  both: "cossack",
  client: "antwerp",
  server: "ocher",
};

const ModListRow = memo(function ModListRow({
  mod,
  selected,
  onOpen,
  onTagClick,
}: {
  mod: EnrichedMod;
  selected: boolean;
  onOpen: (mod: EnrichedMod) => void;
  onTagClick?: (tag: string) => void;
}) {
  const dot = SIDE_DOT[mod.side] ?? "bg-slate";
  const sideVariant = SIDE_BADGE_VARIANT[mod.side] ?? "cossack";

  return (
    <tr
      tabIndex={0}
      onClick={() => onOpen(mod)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(mod);
        }
      }}
      className={cn(
        "cursor-pointer border-t border-rule align-top transition-colors focus-visible:bg-surface-alt focus-visible:outline-none",
        selected ? "bg-antwerp-soft/45" : "hover:bg-surface-alt/55",
      )}
    >
      <td className="px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className={cn("h-2 w-2 shrink-0 rounded-full", dot)} aria-hidden />
          {mod.iconUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mod.iconUrl}
              alt=""
              width={30}
              height={30}
              loading="lazy"
              decoding="async"
              className="h-7.5 w-7.5 shrink-0 rounded-sm border border-rule bg-background object-cover"
            />
          ) : (
            <div className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-sm border border-rule bg-surface-alt font-display text-[11px] font-medium text-foreground">
              {monogram(mod.name)}
            </div>
          )}
          <span className="font-medium text-foreground">{mod.name}</span>
        </div>
      </td>
      <td className="whitespace-nowrap px-3.5 py-2.5 text-muted">{mod.category_title}</td>
      <td className="whitespace-nowrap px-3.5 py-2.5">
        <Badge variant={sideVariant}>{sideLabel(mod.side)}</Badge>
      </td>
      <td className="max-w-md px-3.5 py-2.5 text-muted">
        <span className="line-clamp-2">{mod.blurb || mod.summary || "—"}</span>
      </td>
      <td className="px-3.5 py-2.5">
        <div className="flex flex-wrap gap-1">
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
      </td>
    </tr>
  );
});

export function ModList({ mods, selectedFile, onOpen, onTagClick }: Props) {
  return (
    <div className="overflow-hidden rounded-sm border border-rule bg-surface">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-rule bg-surface-alt/70 font-mono text-[11px] text-muted">
            <tr>
              <th className="px-3.5 py-2.5 font-medium">Mod</th>
              <th className="px-3.5 py-2.5 font-medium">Category</th>
              <th className="px-3.5 py-2.5 font-medium">Side</th>
              <th className="px-3.5 py-2.5 font-medium">Summary</th>
              <th className="px-3.5 py-2.5 font-medium">Tags</th>
            </tr>
          </thead>
          <tbody>
            {mods.map((mod) => (
              <ModListRow
                key={mod.file}
                mod={mod}
                selected={selectedFile === mod.file}
                onOpen={onOpen}
                onTagClick={onTagClick}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
