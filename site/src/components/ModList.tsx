"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useRef, useState } from "react";

import { linkSummary, modLinkProps, type OpenMod } from "@/components/ModCard";
import { ModIcon } from "@/components/ModIcon";
import { getModDescription } from "@/content/modDescriptions";
import { displayName } from "@/lib/format";
import type { ModCardMeta } from "@/lib/modMeta";
import type { EnrichedMod } from "@/lib/types";

/** Distance from the top of the page, kept fresh when content above the list changes height. */
export function usePageOffset(ref: React.RefObject<HTMLElement | null>): number {
  const [offset, setOffset] = useState(0);
  useLayoutEffect(() => {
    const measure = () => {
      if (ref.current) setOffset(Math.round(ref.current.getBoundingClientRect().top + window.scrollY));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [ref]);
  return offset;
}

type Props = {
  mods: EnrichedMod[];
  cardMetaMap: Map<string, ModCardMeta>;
  selectedFile?: string;
  onOpen: OpenMod;
  onHoverStart?: (mod: EnrichedMod, el: HTMLElement | null) => void;
  onHoverEnd?: () => void;
};

export function ModList({ mods, cardMetaMap, selectedFile, onOpen, onHoverStart, onHoverEnd }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const scrollMargin = usePageOffset(ref);
  const virtualizer = useWindowVirtualizer({
    count: mods.length,
    estimateSize: () => 84,
    getItemKey: (index) => mods[index]!.file,
    overscan: 8,
    scrollMargin,
  });

  return (
    <ul ref={ref} className="mod-list" style={{ height: virtualizer.getTotalSize() }}>
      {virtualizer.getVirtualItems().map((item) => {
        const mod = mods[item.index];
        if (!mod) return null;
        return (
          <li
            key={item.key}
            data-index={item.index}
            ref={virtualizer.measureElement}
            style={{ transform: `translateY(${item.start - scrollMargin}px)` }}
          >
            <a
              {...modLinkProps(mod, onOpen)}
              data-mod-file={mod.file}
              aria-current={selectedFile === mod.file || undefined}
              onPointerEnter={(event) => event.pointerType === "mouse" && onHoverStart?.(mod, event.currentTarget)}
              onPointerLeave={onHoverEnd}
            >
              <span className="item-slot" data-mod-icon>
                <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={44} decorative />
              </span>
              <span className="mod-list-name">
                <strong>{displayName(mod.name)}</strong>
                <span>{getModDescription(mod)}</span>
              </span>
              <span className="mod-list-side">{mod.category_title}</span>
              <span className="mod-list-side">{linkSummary(cardMetaMap.get(mod.file))}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
