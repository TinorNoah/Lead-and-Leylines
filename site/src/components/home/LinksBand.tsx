"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { countMods, LinkMini, LinkTree, litMod, needsLine, neededBy, tapLine, useWidth } from "@/components/mods/LinkTree";
import { getModDescription } from "@/content/modDescriptions";
import { displayName } from "@/lib/format";
import { buildModCardMetaMap, FEATURED_PILLAR_FILES } from "@/lib/modMeta";
import type { DualityMode } from "@/lib/preferences";
import type { EnrichedMod } from "@/lib/types";

const FIRST = { lead: "create.pw.toml", leyline: "ars-nouveau.pw.toml" };

type Props = { mode: DualityMode; mods: EnrichedMod[]; modsByFile: ReadonlyMap<string, EnrichedMod> };

/** Homepage: one main mod at a time, with the mods that need it. */
export function LinksBand({ mode, mods, modsByFile }: Props) {
  const lead = mode === "lead";
  const links = useMemo(() => buildModCardMetaMap(mods), [mods]);
  const data = { mods: modsByFile, links };
  const row = useMemo(() => [...FEATURED_PILLAR_FILES].filter((file) => modsByFile.has(file)), [modsByFile]);
  /** The tree on show, and the place in the row it was reached from. Until something is picked, each side has its own. */
  const [pick, setPick] = useState<{ file: string; at: number } | null>(() => {
    // Kept with this visit to the page, for the way back from a mod.
    const was = window.history.state?.linkTree;
    return modsByFile.has(was?.file) ? was : null;
  });
  const [lit, setLit] = useState<string | null>(null);
  const [ref, width] = useWidth();

  const first = row.includes(FIRST[mode]) ? FIRST[mode] : row[0];
  const { file, at } = pick ?? { file: first, at: row.indexOf(first!) };
  const phone = width < 1024;
  const root = file ? modsByFile.get(file) : undefined;
  const beside = useMemo(() => {
    // After following a branch, the way back is the main mod it hangs from.
    const back = row[at] !== file ? at : (at - 1 + row.length) % row.length;
    return [back, (at + 1) % row.length].flatMap((to) => modsByFile.get(row[to] ?? "") ?? []);
  }, [row, at, file, modsByFile]);
  if (!root) return null;

  const name = displayName(root.name);
  const count = links.get(root.file)!.dependents.length;
  const go = (next: string) => {
    setLit(null);
const to = { file: next, at: row.includes(next) ? row.indexOf(next) : at };
    setPick(to);
    window.history.replaceState({ ...window.history.state, linkTree: to }, "");
  };
  const seen = litMod(lit?.replace("go:", "") ?? null, modsByFile);

  return (
    <section id="explore-mods" aria-labelledby="explore-mods-heading" className="lb">
      <div className="lb-in">
        <div className="lb-say">
          <h2 id="explore-mods-heading" className="mode-display">
            {lead ? "Small mods run on big ones" : "Small mods grow from big ones"}
          </h2>
          <p>
            Every mod hanging here needs {name}. Without {name}, {count === 1 ? "it won’t" : "none of them"} work.
          </p>
          <Link href={`/mods?view=map&from=${encodeURIComponent(root.file)}#links`} className="isl-btn alt">
            See all the links
          </Link>
        </div>
        <div className="lb-info">
          <strong>{displayName((seen ?? root).name)}</strong>
          <p className="lb-rel">{seen ? needsLine(seen.file, data) : neededBy(count)}</p>
          <p className="lb-blurb">{getModDescription(seen ?? root)}</p>
          {seen ? <p className="lt-tap">{tapLine(seen.file, links)}</p> : null}
        </div>
      </div>
      <div ref={ref} className="lb-stage">
        {width ? (
          <LinkTree
            {...data}
            root={root}
            mode={mode}
            width={width}
            height={phone ? undefined : 830}
            clear={phone ? 0 : Math.max(316, (width - 1420) / 2 + 316)}
            cap={width < 700 ? 7 : width < 1250 ? 9 : 11}
            tight={!phone}
            beside={beside}
            lit={lit}
            onLight={setLit}
            href={(f, more) => (more ? `/mods?view=map&from=${encodeURIComponent(f)}#links` : `/mods?mod=${encodeURIComponent(f)}`)}
            onPick={(f, more) => {
              if (more || f === root.file || !links.get(f)!.dependents.length) return false;
              go(f);
              return true;
            }}
          />
        ) : null}
      </div>
      {phone ? (
        <div className="lb-sides">
          {beside.map((mod) => (
            <button key={mod.file} type="button" onClick={() => go(mod.file)} aria-label={`Show ${displayName(mod.name)}`}>
              <LinkMini mod={mod} mode={mode} />
              <span>{displayName(mod.name)}</span>
              <small>{countMods(links.get(mod.file)!.dependents.length)} need it</small>
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
