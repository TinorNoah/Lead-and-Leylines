import { ArrowLeft, Boxes, FileJson, FileText, Search } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getReleaseSnapshot } from "@/lib/catalog";
import { kindLabel, queryLimit, referenceUrl } from "@/lib/reference";
import { reference } from "@/lib/reference.server";
import { renderSection } from "@/lib/referenceMarkdown";
import { EntryIcon } from "../EntryIcon";
import { Contents, CopyLink } from "./Contents";

type Props = PageProps<"/reference/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = reference().bySlug.get(slug);
  if (!page) notFound();
  return {
    title: page.meta.title,
    description: page.summary.slice(0, 175),
    alternates: { canonical: `/reference/${slug}`, types: {
      "application/json": `/api/reference/${slug}`,
      "text/markdown": `/api/reference/${slug}?format=md`,
    } },
  };
}

export default async function Guide({ params, searchParams }: Props) {
  const { slug } = await params;
  const { find, id } = await searchParams;
  const query = typeof find === "string" ? find.slice(0, queryLimit) : "";
  const { bySlug, version } = reference();
  const page = bySlug.get(slug);
  if (!page) notFound();
  const { meta, sections, records } = page;
  const live = meta.file ? (await getReleaseSnapshot()).mods.find(mod => mod.file === meta.file) : undefined;
  const selected = id ? records.filter(r => r.data.id === id) : [];
  const api = `/api/reference/${slug}`;
  const ids = referenceUrl({ view: "ids", mod: slug });
  return (
    <div className="ref-wrap ref-guide">
      <div className="ref-back">
        <Link href={referenceUrl({ q: query || (typeof id === "string" ? id : "") })}><ArrowLeft size={18} />Mod reference</Link>
        <Link href="/reference"><Search size={18} />New search</Link>
      </div>
      <header>
        <EntryIcon {...meta} />
        <div>
          <h1 className="mode-display">{meta.title}</h1>
          <div className="ref-meta">
            {kindLabel(meta.kind)}
            {meta.side && meta.side !== meta.kind && <span>{meta.side === "both" ? "Client and server" : kindLabel(meta.side) + " only"}</span>}
            <span>Pack {version}</span>
            <span>Checked {meta.checked}</span>
          </div>
        </div>
      </header>
      <div className="ref-grid">
        <aside className="ref-side">
          <h2 className="mode-display">On this page</h2>
          <Contents sections={sections.map(({ id, title }) => ({ id, title }))} />
          <div className="ref-formats">
            {records.length > 0 && <Link href={ids}><Boxes size={18} />Browse {records.length.toLocaleString("en")} IDs</Link>}
            <a href={api}><FileJson size={18} />JSON</a>
            <a href={api + "?format=md"}><FileText size={18} />Markdown</a>
          </div>
        </aside>
        <article>
          {query && <p className="ref-notice">Highlighted matches for <strong>{query}</strong>. <Link href={`/reference/${slug}`}>Clear highlights</Link></p>}
          {meta.file && !live && <p className="ref-notice">This guide covers a mod outside the current release catalog.</p>}
          {live && meta.build !== live.filename && (
            <p className="ref-notice">This guide covers <code>{meta.build}</code>. The release catalog lists <code>{live.filename}</code>.</p>
          )}
          {meta.status === "partial" && (
            <div className="ref-notice">
              <strong>Partial guide</strong>
              {meta.gaps.map(gap => <div key={gap} dangerouslySetInnerHTML={{ __html: renderSection(gap) }} />)}
            </div>
          )}
          {id && !selected.length && <p className="ref-notice">This guide has no record for that ID. <Link href={ids}>Check its index</Link>.</p>}
          {selected.map(({ data }, index) => (
            <div className="ref-notice" key={index}>
              <strong>{data.name || data.id}</strong> · {kindLabel(data.kind)}
              {data.name && <p><code>{data.id}</code></p>}
              {data.basis && <p>{kindLabel(data.group)} · {data.basis}</p>}
              {data.encounter && <p>{data.encounter}</p>}
              {data.stats && <p>{data.stats}</p>}
              <p><b>How to get it</b> {data.obtain || "No source recorded. It may still be available in play."}</p>
              {data.usedIn && <p><b>Used in</b> {data.usedIn}</p>}
              <Link href={ids}>More IDs from {meta.title}</Link>
            </div>
          ))}
          {sections.map(({ id, title, body }) => (
            <section key={id} id={id}>
              {id !== "overview" && (
                <h2 className="mode-display">{title}<CopyLink section={id} /></h2>
              )}
              <div className="ref-prose" dangerouslySetInnerHTML={{ __html: renderSection(body, query) }} />
            </section>
          ))}
          <div className="ref-foot">
            <span>{meta.build}</span>
            <a href={`https://github.com/TinorNoah/Lead-and-Leylines/blob/main/docs/mods/reference/${meta.source}`}>Source on GitHub</a>
            {live && <Link href={`/mods?mod=${encodeURIComponent(live.file)}`}>View in Mods</Link>}
          </div>
        </article>
      </div>
    </div>
  );
}
