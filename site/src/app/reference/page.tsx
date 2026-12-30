import { BookOpen, Boxes, ChevronLeft, ChevronRight, CodeXml, FileJson, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Islet } from "@/components/mods/Islet";
import { anchor, collections, kindLabel, referenceUrl, topics } from "@/lib/reference";
import { searchReference } from "@/lib/reference.server";
import { FilterSelect, SearchBox } from "./Controls";
import { EntryIcon } from "./EntryIcon";

export const metadata: Metadata = {
  title: "Mod reference",
  description: "Search Lead & Leylines guides for pack changes, bosses, machines, item IDs and recipes.",
  alternates: { types: { "application/json": "/api/reference", "text/plain": "/llms.txt" } },
};

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return text;
  const terms = query.split(" ").map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${terms.join("|")})`, "gi")).map((part, i) =>
    i % 2 ? <mark key={i}>{part}</mark> : part);
}

export default async function ReferencePage({ searchParams }: PageProps<"/reference">) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") params.set(key, value);
  }
  const results = searchReference(params);
  const { q, topic, kind, kinds, total, page, pages, mod, modTitle, guides, records, recordCount } = results;
  const ids = results.view === "ids";
  const filters = { q: results.term, kind, topic, view: ids ? "ids" : params.get("view") ?? "", mod };
  const searchFilters = results.implicit ? { q, mod } : { ...filters, q };
  const label = collections.find(([key]) => key === kind)?.[1];
  const noun = ids ? label ?? "Records" : "Guides";
  const base = referenceUrl({ ...searchFilters, page: page > 1 ? page : undefined, limit: results.limit });
  const filtered = q || topic || kind || mod;
  const count = total.toLocaleString("en");
  const options = ids ? kinds.map(k => [k, kindLabel(k)]) : topics.map(([title]) => [anchor(title), title]);
  const active = ids ? kind : topic;
  const rail = ids ? "kind" : "topic";
  const all = ids ? "All types" : "All topics";
  return (
    <>
      <div className="ref-sky">
        <div className="ref-wrap ref-hero">
          <div className="ref-art" aria-hidden>
            <Islet slug="info" />
            <Islet slug="magic" />
            <Islet slug="automation" />
          </div>
          <h1 className="mode-display">Mod reference</h1>
          <p>Try “all dimensions”, “Twilight Forest bosses” or an item ID.</p>
          <SearchBox filters={searchFilters} />
          <nav className="ref-examples" aria-label="Browse collections">
            {collections.slice(0, 7).map(([key, name]) =>
              <Link key={key} href={referenceUrl({ kind: key, mod })} scroll={false}
                aria-current={ids && kind === key ? "page" : undefined}>{name}</Link>)}
          </nav>
        </div>
      </div>
      <div className="ref-wrap ref-grid">
        <aside className="ref-side">
          <h2 className="mode-display">{ids ? "Record type" : "Topics"}</h2>
          <nav aria-label={ids ? "Record types" : "Guide topics"}>
            {[[ "", all ], ...options].map(([value, title], i) =>
              <Link key={value} prefetch={false} href={referenceUrl({ ...filters, [rail]: value })}
                scroll={false} aria-current={active === value ? "true" : undefined}>
                {!ids && <Islet slug={i ? topics[i - 1][1] : "all"} />}{title}
              </Link>)}
          </nav>
        </aside>
        <section className="ref-results" id="results" aria-label="Reference results">
          <nav className="ref-tabs" aria-label="Search in">
            <Link href={referenceUrl({ q, mod, view: "guides" })} scroll={false} aria-current={!ids ? "page" : undefined}>
              <BookOpen size={20} aria-hidden />Guides
            </Link>
            <Link href={referenceUrl({ q: results.term, mod, view: "ids" })} scroll={false} aria-current={ids ? "page" : undefined}>
              <Boxes size={20} aria-hidden />Items &amp; IDs
            </Link>
            <a className="ref-agents" href="/llms.txt"><CodeXml size={18} aria-hidden />For agents</a>
          </nav>
          <div className="ref-toolbar">
            <p role="status">{count} {total === 1 ? (ids ? label ? kind : "record" : "guide") : noun.toLowerCase()}
              {mod && <> in <strong>{modTitle ?? mod}</strong></>}
              {filtered && <Link href={referenceUrl({ view: ids ? "ids" : "" })} scroll={false}>Clear all <X size={14} aria-hidden /></Link>}
            </p>
            <div className="ref-mobile">
              <FilterSelect filters={filters} name={rail} label={all} options={options} />
            </div>
            {!ids && <FilterSelect filters={filters} name="kind" label="All kinds" options={kinds.map(k => [k])} />}
          </div>
          {ids && kind === "boss" && <p className="ref-note">Tagged bosses and living encounters listed in boss guides. Separate phases may have their own IDs.</p>}
          {ids && kind === "weapon" && <p className="ref-note">Gun packs and weapon tags include some tools that accept weapon enchantments.</p>}
          {records.map((row, index) => (
            <Link className="ref-row ref-record" key={index} href={row.url} prefetch={false}>
              <EntryIcon {...row} />
              <div>
                <span className="ref-meta">{row.title} · {kindLabel(row.kind)}{row.basis && <> · {row.basis}</>}</span>
                <h3><Highlight text={row.label} query={results.term} /></h3>
                <code><Highlight text={row.id} query={results.term} /></code>
                {row.encounter ? <p>{row.encounter}</p> : <>
                  {row.stats && <p>{row.stats}</p>}
                  {row.obtain && <p>{row.obtain}</p>}
                </>}
              </div>
              <ChevronRight aria-hidden />
            </Link>
          ))}
          {!ids && q && recordCount > records.length && !topic && !kind && page === 1 && (
            <Link className="ref-more" href={referenceUrl({ q, mod, view: "ids" })} scroll={false}>
              View {recordCount.toLocaleString("en")} matching {recordCount === 1 ? "ID" : "IDs"} <ChevronRight size={17} aria-hidden />
            </Link>
          )}
          {guides.map(guide => (
            <Link className="ref-row" key={guide.slug} href={guide.url} prefetch={false}>
              <EntryIcon {...guide} />
              <div>
                <h3><Highlight text={guide.title} query={q} /></h3>
                <p><Highlight text={guide.snippet} query={q} /></p>
                <div className="ref-meta">
                  {guide.status === "partial" && <strong>Partial guide</strong>}
                  {kindLabel(guide.kind)}
                  {guide.section !== "Overview" ? <span>{guide.section}</span>
                    : guide.recordCount > 0 && <span>{guide.recordCount.toLocaleString("en")} IDs</span>}
                </div>
              </div>
              <ChevronRight aria-hidden />
            </Link>
          ))}
          {(!total || page > pages) && (
            <div className="ref-none">
              <Islet slug="void" />
              <h2 className="mode-display">{total ? "Page out of range" : ids ? "No matching IDs" : "No matching guides"}</h2>
              <p>Try a shorter name, a mod ID or fewer filters.</p>
              <Link className="text-link" href="/reference">Browse all guides</Link>
            </div>
          )}
          <nav className="ref-pages" aria-label="Result pages">
            {page > 1 && <Link href={referenceUrl({ ...searchFilters, limit: results.limit, page: page - 1 }) + "#results"}><ChevronLeft />Previous</Link>}
            {pages > 1 && page <= pages && <span>Page {page} of {pages.toLocaleString("en")}</span>}
            {page < pages && <Link href={referenceUrl({ ...searchFilters, limit: results.limit, page: page + 1 }) + "#results"}>Next<ChevronRight /></Link>}
          </nav>
          <div className="ref-foot">
            <span>Reference for pack {results.version}</span>
            <a href={`/api${base}`}><FileJson size={16} />JSON results</a>
          </div>
        </section>
      </div>
    </>
  );
}
