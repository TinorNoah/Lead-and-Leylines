import { queryLimit, topics, anchor } from "@/lib/reference";
import { searchReference } from "@/lib/reference.server";

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const view = params.get("view") ?? "guides";
  if (!["guides", "ids"].includes(view) || (params.get("q")?.length ?? 0) > queryLimit) {
    return Response.json({ error: `Use view=guides or view=ids and at most ${queryLimit} characters.` }, { status: 400 });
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
