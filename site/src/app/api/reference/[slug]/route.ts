import { reference } from "@/lib/reference.server";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { bySlug, version } = reference();
  const entry = bySlug.get(slug);
  if (!entry) return Response.json({ error: "Unknown reference" }, { status: 404 });
  const query = new URL(request.url).searchParams;
  const section = query.get("section");
  const id = query.get("id");
  const format = query.get("format") ?? "json";
  if (!["json", "md"].includes(format) || (id && (section || format === "md"))) {
    return Response.json({ error: "Use format=json or md. ID lookups use JSON without a section." }, { status: 400 });
  }

  const { meta, records, sections } = entry;
  const selected = sections.filter(s => !section || s.id === section);
  const matches = id ? records.filter(r => r.data.id === id).map(r => r.data) : [];
  if (!selected.length || (id && !matches.length)) {
    return Response.json({ error: "Unknown section or ID" }, { status: 404 });
  }
  const headers = { "Cache-Control": "public, max-age=300" };
  const url = `/reference/${slug}`;
  if (format === "md") {
    const body = selected.map(s => s.id === "overview" ? s.body : `## ${s.title}\n\n${s.body}`).join("\n\n");
    return new Response(`# ${meta.title}\n\n${body}\n`, {
      headers: { ...headers, "Content-Type": "text/markdown; charset=utf-8" },
    });
  }
  return Response.json({
    ...meta, version, url, recordCount: records.length,
    ...(id ? { records: matches } : {
      sections: selected.map(({ id, title, body }) => ({ id, title, markdown: body, url: `${url}#${id}` })),
    }),
  }, { headers });
}
