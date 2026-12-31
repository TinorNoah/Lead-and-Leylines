import { queryLimit, topics, anchor } from "@/lib/reference";
import { searchReference } from "@/lib/reference.server";

const shared = ["slug", "title", "kind", "url", "api"];
const columns = {
  guides: [...shared, "section", "snippet", "status", "checked", "recordCount"],
  ids: [...shared, "id", "label", "basis", "stats", "encounter", "obtain", "usedIn"],
};
const shortFields = ["id", "label", "slug", "kind", "basis"];

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const view = params.get("view") ?? "guides";
  if (!["guides", "ids"].includes(view) || (params.get("q")?.length ?? 0) > queryLimit) {
    return Response.json({ error: `Use view=guides or view=ids and at most ${queryLimit} characters.` }, { status: 400 });
  }
  const fields = params.get("fields")?.split(",").map(field => field.trim());
  if (fields) {
    if (!params.has("limit")) params.set("limit", "5");
    params.set("compact", fields.every(field => shortFields.includes(field)) ? "1" : "0");
    const { version, view, total, page, pages, guides, records } = searchReference(params);
    if (fields.length === 1 && fields[0] === "count") return Response.json({ version, view, total });
    const allowed = view === "ids" ? columns.ids : columns.guides;
    if (new Set(fields).size !== fields.length || fields.some(field => !allowed.includes(field))) {
      return Response.json({ error: "Use count alone or select distinct fields.", view, allowed }, { status: 400 });
    }
    const hits: Record<string, unknown>[] = view === "ids" ? records : guides;
    const rows = hits.map(hit => fields.length === 1 ? hit[fields[0]] ?? null : fields.map(key => hit[key] ?? null));
    return Response.json({ version, view, total, page, pages, fields, rows });
  }
  const result = searchReference(params);
  if (params.get("compact") === "1" && result.view === "ids") {
    const { version, kind, total, page, pages, limit, records } = result;
    return Response.json({
      version, kind, total, page, pages, limit,
      records: records.map(({ id, label, slug, kind, basis }) => ({ id, label, slug, kind, basis })),
    });
  }
  return Response.json({
    ...result,
    topics: topics.map(([title]) => anchor(title)),
  }, { headers: { "Cache-Control": "public, max-age=300" } });
}
