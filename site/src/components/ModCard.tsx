"use client";

import { memo } from "react";

import { ModIcon } from "@/components/ModIcon";
import { getModDescription } from "@/content/modDescriptions";
import { cardArt } from "@/lib/cardArt";
import { displayName } from "@/lib/format";
import type { ModCardMeta } from "@/lib/modMeta";
import type { EnrichedMod } from "@/lib/types";

export type OpenMod = (mod: EnrichedMod, originRect?: DOMRect | null, triggerEl?: HTMLElement | null) => void;

/** Props for a real link to a mod that opens the sheet in place on a plain click. */
export function modLinkProps(mod: EnrichedMod, onOpen: OpenMod) {
  return {
    href: `/mods?mod=${encodeURIComponent(mod.file)}`,
    onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const icon = event.currentTarget.querySelector("[data-mod-icon]");
      onOpen(mod, icon?.getBoundingClientRect() ?? null, event.currentTarget);
    },
  };
}

export function linkSummary(meta: ModCardMeta | undefined): string {
  const needs = meta?.dependsOn.length ?? 0;
  const neededBy = meta?.dependents.length ?? 0;
  const parts = [];
  if (needs) parts.push(`Needs ${needs} ${needs === 1 ? "mod" : "mods"}`);
  if (neededBy) parts.push(`${needs ? "n" : "N"}eeded by ${neededBy}`);
  return parts.join(", ");
}

function artStyle(mod: EnrichedMod): React.CSSProperties {
  const { machine, stone } = cardArt(mod);
  const url = (name: string) => `url(/props/${name}.webp)`;
  return {
    "--machine": url(machine), "--machine-on": url(`${machine}-on`),
    "--stone": url(stone), "--stone-on": url(`${stone}-on`),
    "--slim": url(`${stone}-s`), "--slim-on": url(`${stone}-s-on`),
  } as React.CSSProperties;
}

type Props = {
  mod: EnrichedMod;
  meta?: ModCardMeta;
  selected?: boolean;
  onOpen: OpenMod;
  onHoverStart?: () => void;
};

/** A machine on a rack in Lead, a carved stone in Leylines: the same parts, placed by mods.css. */
export const ModCard = memo(function ModCard({ mod, meta, selected, onOpen, onHoverStart }: Props) {
  const name = displayName(mod.name);
  const links = linkSummary(meta).split(", ");
  return (
    <a
      {...modLinkProps(mod, onOpen)}
      data-mod-file={mod.file}
      data-name={name.length > 27 ? "long" : name.length > 13 ? "mid" : undefined}
      aria-current={selected || undefined}
      onPointerEnter={onHoverStart}
      className="mod-card"
      style={artStyle(mod)}
    >
      <i className="mc-gear" />
      <i className="mc-body" />
      <i className="mc-lit" />
      <span className="mc-icon" data-mod-icon>
        <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={80} decorative />
      </span>
      <span className="mc-text">
        <span className="mc-name">
          <strong>{name}</strong>
          <span>{mod.category_title}</span>
        </span>
        <span className="mc-desc">{mod.blurb || getModDescription(mod)}</span>
      </span>
      {links[0] ? (
        <span className="mc-links">
          {links.map((part, i) => (
            <span key={part}>
              {part}
              {i < links.length - 1 ? <b>, </b> : null}
            </span>
          ))}
        </span>
      ) : null}
    </a>
  );
});
