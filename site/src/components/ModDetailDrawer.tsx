"use client";

import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import type { LinkData } from "@/components/mods/LinkTree";
import { ModScene } from "@/components/mods/ModScene";
import { getModDescription } from "@/content/modDescriptions";
import { cardArt } from "@/lib/cardArt";
import { displayName } from "@/lib/format";
import type { ModCardMeta } from "@/lib/modMeta";
import { useReducedMotionPreference } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

export type ModConnections = {
  upstream: EnrichedMod[];
  downstream: EnrichedMod[];
};

type Props = {
  mod: EnrichedMod;
  hasGuide: boolean;
  meta: ModCardMeta | null;
  originRect?: { left: number; top: number; width: number; height: number } | null;
  returnFocusEl?: HTMLElement | null;
  /** The mods opened from each other so far, this one last. */
  breadcrumb: EnrichedMod[];
  onBreadcrumbClick: (mod: EnrichedMod, index: number) => void;
  onClose: () => void;
  tagVocabulary: Record<string, string>;
  connections: ModConnections | null;
  data: LinkData;
  /** Every island and how many mods it has. */
  islands: Array<{ slug: string; count: number }>;
  onSelectMod: (mod: EnrichedMod) => void;
  onShowLinks: () => void;
  onTagClick: (tag: string) => void;
  onCategoryClick: (slug: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  positionLabel?: string;
};

const RUNS_ON: Record<string, string> = {
  both: "Client and server",
  client: "Client only",
  server: "Server only",
};
const SHORT_LIST = 12;

function LinkedMods({ title, mods, onSelect }: { title: string; mods: EnrichedMod[]; onSelect: (mod: EnrichedMod) => void }) {
  const [all, setAll] = useState(false);
  if (mods.length === 0) return null;
  return (
    <section>
      <h3>
        {title} <span className="filter-count">{mods.length}</span>
      </h3>
      <ul className="sheet-mods">
        {(all ? mods : mods.slice(0, SHORT_LIST)).map((mod) => (
          <li key={mod.file}>
            <button type="button" onClick={() => onSelect(mod)}>
              <span className="item-slot">
                <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={36} decorative />
              </span>
              <span>{displayName(mod.name)}</span>
            </button>
          </li>
        ))}
      </ul>
      {!all && mods.length > SHORT_LIST ? (
        <button type="button" className="text-link mt-3" onClick={() => setAll(true)}>
          Show all {mods.length}
        </button>
      ) : null}
    </section>
  );
}

export function ModDetailDrawer({
  mod,
  hasGuide,
  meta,
  originRect,
  returnFocusEl = null,
  breadcrumb,
  onBreadcrumbClick,
  onClose,
  tagVocabulary,
  connections,
  data,
  islands,
  onSelectMod,
  onShowLinks,
  onTagClick,
  onCategoryClick,
  onPrev,
  onNext,
  positionLabel,
}: Props) {
  const [copied, setCopied] = useState("");
  const [, , reducedMotion] = useReducedMotionPreference();
  const bodyRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const description = getModDescription(mod);
  const store = mod.source === "modrinth" ? "Modrinth" : "CurseForge";
  const previous = breadcrumb.length > 1 ? breadcrumb[breadcrumb.length - 2] : undefined;

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // Alt and arrow is the browser's own Back and Forward.
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as HTMLElement | null)?.closest("input, textarea, select")) return;
      const step = event.key === "ArrowLeft" ? onPrev : event.key === "ArrowRight" ? onNext : undefined;
      if (!step) return;
      event.preventDefault();
      step();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onPrev, onNext]);

  useEffect(() => {
    // Side by side the panel scrolls; stacked, on a phone, the whole sheet does.
    bodyRef.current?.scrollTo(0, 0);
    sheetRef.current?.scrollTo(0, 0);
  }, [mod.file]);

  // The icon you clicked jumps out of its slot into the sheet, like an item picked up.
  useLayoutEffect(() => {
    const icon = iconRef.current;
    if (!icon || !originRect || reducedMotion) return;
    const to = icon.getBoundingClientRect();
    const dx = originRect.left - to.left;
    const dy = originRect.top - to.top;
    const scale = originRect.width / to.width;
    const flight = icon.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 60}px) scale(1.15)`, offset: 0.55 },
        { transform: "none" },
      ],
      { duration: 460, easing: "cubic-bezier(0.3, 0.7, 0.3, 1)" },
    );
    return () => flight.cancel();
  }, [originRect, reducedMotion]);

  async function copyFilename() {
    try {
      await navigator.clipboard.writeText(mod.filename);
      setCopied(mod.file);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      // The clipboard can be blocked; the name is on screen to select by hand.
    }
  }

  return (
    <DialogPrimitive.Root open onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Content
          ref={sheetRef}
          className="sheet"
          data-make={cardArt(mod).machine.split("-")[1]}
          onCloseAutoFocus={(event) => {
            if (!returnFocusEl?.isConnected) return;
            event.preventDefault();
            returnFocusEl.focus({ preventScroll: true });
          }}
        >
          <div className="sheet-bar">
            <button type="button" disabled={!onPrev} onClick={onPrev} aria-label="Previous mod">
              <ChevronLeft />
            </button>
            {positionLabel ? <span>{positionLabel}</span> : null}
            <button type="button" disabled={!onNext} onClick={onNext} aria-label="Next mod">
              <ChevronRight />
            </button>
            <DialogPrimitive.Close aria-label="Close" className="ml-auto">
              <X />
            </DialogPrimitive.Close>
          </div>

          <ModScene
            mod={mod}
            data={data}
            islands={islands}
            onSelect={onSelectMod}
            onShowLinks={onShowLinks}
            onLeave={onClose}
          />

          <div ref={bodyRef} className="sheet-scroll">
            <div className="sheet-body">
              {previous ? (
                <button
                  type="button"
                  className="text-link sheet-back"
                  onClick={() => onBreadcrumbClick(previous, breadcrumb.length - 2)}
                >
                  Back to {displayName(previous.name)}
                </button>
              ) : null}
              <div className="sheet-head">
                <span ref={iconRef} className="item-slot sheet-icon">
                  <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={96} decorative />
                </span>
                <DialogPrimitive.Title className="mode-display sheet-title" data-long={displayName(mod.name).length > 26 || undefined} data-caps={/[A-Z]{2}/.test(mod.name) || undefined}>
                  {displayName(mod.name)}
                </DialogPrimitive.Title>
              </div>
              <div className="sheet-about">
                <DialogPrimitive.Description className="sheet-lead">{description}</DialogPrimitive.Description>
                {mod.summary && mod.summary !== mod.blurb && mod.summary !== description ? (
                  <p className="sheet-summary">{mod.summary}</p>
                ) : null}
              </div>

              <div className="sheet-actions">
                {hasGuide && (
                  <Link className="isl-btn" href={`/reference/${mod.file.replace(/\.pw\.toml$/, "")}`}>
                    Read guide
                  </Link>
                )}
                {mod.storeUrl ? (
                  <a className="isl-btn" href={mod.storeUrl} target="_blank" rel="noreferrer">
                    Open on {store}
                  </a>
                ) : null}
                <button type="button" className="isl-btn alt" onClick={copyFilename}>
                  <span aria-live="polite">{copied === mod.file ? "Copied" : "Copy file name"}</span>
                </button>
              </div>

              <dl className="sheet-facts">
                <div>
                  <dt>Category</dt>
                  <dd>
                    <button type="button" className="text-link" onClick={() => onCategoryClick(mod.category)}>
                      {mod.category_title}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt>Runs on</dt>
                  <dd>{RUNS_ON[mod.side] ?? mod.side}</dd>
                </div>
                {meta && meta.version !== "unversioned" ? (
                  <div>
                    <dt>Version</dt>
                    <dd>{meta.version}</dd>
                  </div>
                ) : null}
                <div className="sheet-file">
                  <dt>File</dt>
                  <dd>{mod.filename}</dd>
                </div>
              </dl>

              <LinkedMods key={`${mod.file}-up`} title="Needs" mods={connections?.upstream ?? []} onSelect={onSelectMod} />
              <LinkedMods
                key={`${mod.file}-down`}
                title="Needed by"
                mods={connections?.downstream ?? []}
                onSelect={onSelectMod}
              />

              {connections && connections.upstream.length + connections.downstream.length > 0 ? (
                <button type="button" className="isl-btn alt sheet-links" onClick={onShowLinks}>
                  See its links
                </button>
              ) : null}

              {mod.manual_tags.length > 0 ? (
                <section>
                  <h3>Tags</h3>
                  <div className="filter-tags">
                    {mod.manual_tags.map((tag) => (
                      <button key={tag} type="button" title={tagVocabulary[tag]} onClick={() => onTagClick(tag)} className="tag">
                        {tag}
                      </button>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
