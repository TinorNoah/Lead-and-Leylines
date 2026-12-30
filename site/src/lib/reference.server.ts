import { readFileSync } from "node:fs";
import path from "node:path";

import { CURATED_MOD_DESCRIPTIONS } from "@/content/modDescriptions";
import { FEATURED_PILLAR_FILES } from "./modMeta";
import { anchor, collectionQuery, queryLimit, recordLabel } from "./reference";

type Source = {
  slug: string;
  title: string;
  source: string;
  kind: string;
  status: string;
  checked: string;
  evidence: string[];
  gaps: string[];
  modIds: string[];
  build?: string;
  side?: string;
  category?: string;
  file?: string;
  markdown: string;
  rows: string[][];
};

function plain(markdown: string) {
  return markdown.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\x60|\*\*|^#+ |\|[-:| ]+\|/gm, "")
    .replace(/\s*\|\s*/g, " · ").replace(/\s+/g, " ").trim();
}

function indexPage({ markdown, rows, ...meta }: Source) {
  const sections = markdown.split(/^## /m).map((part, index) => {
    const split = index ? part.indexOf("\n") : -1;
    const title = index ? part.slice(0, split) : "Overview";
    const body = part.slice(split + 1).trim();
    const text = plain(body);
    return { title, id: anchor(title), body, text, lower: text.toLowerCase() };
  });
  const aliases = [meta.title.toLowerCase(), meta.slug, ...meta.modIds];
  const records = rows.map(([kind, id, name, stats = "", obtain = "", usedIn = "", group, basis, encounter]) => ({
    data: { kind, id, name, stats, obtain, usedIn, group, basis, encounter },
    lower: `${id} ${name} ${encounter ?? ""}`.toLowerCase(),
  }));
  const summary = CURATED_MOD_DESCRIPTIONS[meta.file ?? ""] ?? sections[0].text;
  return { meta, summary, aliases, sections, records };
}

function loadReference() {
  const file = path.join(process.cwd(), "seed", "reference.json");
  const data: { version: string; pages: Source[] } =
    JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf8"));
  const pages = data.pages.map(indexPage).sort((a, b) => a.meta.title.localeCompare(b.meta.title, "en"));
  const bySlug = new Map(pages.map(page => [page.meta.slug, page]));
  const kinds = [...new Set(pages.map(p => p.meta.kind))].sort();
  const types = new Set<string>();
  for (const page of pages) for (const { data } of page.records) {
    types.add(data.kind);
    if (data.group) types.add(data.group);
  }
  return { version: data.version, pages, bySlug, kinds, types: [...types].sort() };
}

const shared = globalThis as typeof globalThis & { __llReference?: ReturnType<typeof loadReference> };
export function reference() {
  return shared.__llReference ??= loadReference();
}

type Page = ReturnType<typeof indexPage>;
type Section = Page["sections"][number];
type RecordRow = Page["records"][number]["data"];

function snippet(text: string, position = 0) {
  const start = position > 40 ? Math.max(position - 36, text.lastIndexOf(" ", position - 14) + 1) : 0;
  const end = start + 220;
  const excerpt = text.slice(start, end).trim().replace(/,(?=[a-z_])/g, ", ");
  return (start ? "…" : "") + excerpt + (end < text.length ? "…" : "");
}

function guideHit(page: Page, section: Section, pos: number, query: string) {
  const { slug, title, kind, category, checked, status, modIds, source } = page.meta;
  const overview = section === page.sections[0];
  const find = query && pos >= 0 ? `?find=${encodeURIComponent(query)}` : "";
  return {
    slug, title, kind, category, checked, status, modIds, source,
    section: section.title, snippet: snippet(overview && pos < 0 ? page.summary : section.text, pos),
    url: `/reference/${slug}${find}${overview ? "" : "#" + section.id}`,
    api: overview && !find ? `/api/reference/${slug}` : `/api/reference/${slug}?section=${section.id}`,
    recordCount: page.records.length,
  };
}

function recordHit(page: Page, data: RecordRow) {
  const { slug, title, category } = page.meta;
  return {
    ...data, label: data.name || recordLabel(data.id), slug, title, category,
    url: `/reference/${slug}?id=${encodeURIComponent(data.id)}`,
    api: `/api/reference/${slug}?id=${encodeURIComponent(data.id)}`,
  };
}

function matchGuide(page: Page, query: string, words: string[], topic: string) {
  const { sections, aliases } = page;
  const first = sections.find(s => s.id === topic) ?? sections[0];
  const overview = { section: first, position: -1, find: "" };
  if (!query) return { ...overview, score: FEATURED_PILLAR_FILES.has(page.meta.file ?? "") ? 2 : 1 };
  if (aliases.includes(query)) return { ...overview, score: 100 };

  // Let a mod name qualify a search, e.g. "Create steam engine".
  const terms = words.filter(word => !aliases.some(alias => alias.includes(word)));
  if (!terms.length) return { ...overview, score: aliases.some(a => a.startsWith(query)) ? 85 : 70 };
  const phrase = terms.join(" ");
  const identifier = terms.join("_");
  let best = { ...overview, score: 0 };
  for (const section of sections) {
    if (topic && section.id !== topic) continue;
    const heading = section.title.toLowerCase().includes(phrase);
    const find = section.lower.includes(phrase) ? phrase : identifier;
    const pos = section.lower.indexOf(find);
    if (pos < 0 && !heading && !terms.every(t => section.lower.includes(t))) continue;
    const score = (pos >= 0 ? 35 : 10) + (heading ? 18 : 0) + (terms.length < words.length ? 15 : 0)
      + (section === sections[0] ? 8 : 0) - (section.id === "evidence" ? 5 : 0);
    if (score > best.score) {
      best = pos >= 0 ? { section, score, position: pos, find }
        : { section, score, position: section.lower.indexOf(terms[0]), find: terms[0] };
    }
  }
  return best;
}

export function searchReference(params: URLSearchParams) {
  const { pages, bySlug, version, kinds, types } = reference();
  const q = (params.get("q") ?? "").slice(0, queryLimit).trim().replace(/\s+/g, " ");
  const requested = params.get("kind") ?? "";
  const implicit = !requested && !params.has("topic") && params.get("view") !== "guides"
    ? collectionQuery(q) : undefined;
  const filter = collectionQuery(requested);
  const kind = implicit?.kind ?? (filter?.term === "" ? filter.kind : requested);
  const query = implicit?.term ?? q.toLowerCase();
  const words = query.split(" ");
  const qualifiedId = query.replace(" ", ":").replaceAll(" ", "_");
  const ids = params.get("view") === "ids" || (!params.has("view") && types.includes(kind) && !kinds.includes(kind));
  const topic = ids ? "" : params.get("topic") ?? "";
  const mod = params.get("mod") ?? "";
  const limit = Math.min(params.get("compact") === "1" && ids ? 500 : 50, Math.max(1, Number.parseInt(params.get("limit") ?? "") || 15));
  const current = Math.min(1_000_000, Math.max(1, Number.parseInt(params.get("page") ?? "") || 1));
  const start = (current - 1) * limit;
  const guides = [];
  const records = [];
  let recordCount = 0;
  const ownerMatch = implicit && query && pages.find(p =>
    p.aliases.some(a => a.replace(/^the /, "") === query));
  for (const page of pages) {
    if (ownerMatch && !mod && page !== ownerMatch) continue;
    if (mod && page.meta.slug !== mod) continue;
    if (!ids && kind && page.meta.kind !== kind) continue;
    if (topic && !page.sections.some(s => s.id === topic)) continue;

    let owner = 0;
    const recordWords = kind && ids ? words.filter(word => !page.aliases.some(a => a.includes(word))) : words;
    if (!query && !ids) {
      recordCount += page.records.length;
    } else {
      for (const { data, lower } of page.records) {
        if (ids && kind && data.kind !== kind && data.group !== kind && !(kind === "gun" && data.basis === "Gun class")) continue;
        const pos = lower.indexOf(query);
        if (pos < 0 && !recordWords.every(word => lower.includes(word))) continue;
        recordCount++;
        if (!query && (recordCount <= start || recordCount > start + limit)) continue;
        const exactId = query === data.id;
        const exactName = query && (query === data.name.toLowerCase() || data.id === qualifiedId);
        if (exactId || exactName) owner = Math.max(owner, exactId ? 95 : 60);
        if (ids || exactId || exactName) {
          const score = exactId || exactName ? 4 : pos === 0 ? 3 : pos > 0 ? 2 : 1;
          records.push({ page, data, score });
        }
      }
    }
    if (!ids) {
      const match = matchGuide(page, query, words, topic);
      if (!topic && owner > match.score) {
        match.score = owner;
        if (match.position < 0 || (match.find === words[0] && words.length > 1)) {
          match.section = page.sections[0];
          match.position = -1;
        }
      }
      if (match.score) guides.push({ page, ...match });
    }
  }
  guides.sort((a, b) => b.score - a.score);
  records.sort((a, b) => b.score - a.score);
  const total = ids ? recordCount : guides.length;
  // Unfiltered record browsing was paginated above to avoid allocating the whole registry.
  const shown = ids ? (query ? records.slice(start, start + limit) : records) : records.slice(0, current === 1 ? 3 : 0);
  return {
    version, q, implicit: Boolean(implicit), term: query, view: ids ? "ids" : "guides", kind, topic, mod, modTitle: bySlug.get(mod)?.meta.title,
    kinds: ids ? types : kinds, total, page: current, limit, pages: Math.ceil(total / limit),
    guides: guides.slice(start, start + limit).map(hit => guideHit(hit.page, hit.section, hit.position, hit.find)),
    records: shown.map(hit => recordHit(hit.page, hit.data)), recordCount,
  };
}
