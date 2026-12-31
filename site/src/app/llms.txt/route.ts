import { reference } from "@/lib/reference.server";

export function GET() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";
  const { version } = reference();
  return new Response(`# Lead & Leylines · pack ${version}

[Search](${origin}/api/reference?q=steam+boiler&fields=slug,section,api) with GET /api/reference. Request only needed fields. Use fields=count for totals. One field returns values, multiple return arrays in field order. Default 5 rows with fields. Use page=2 for more.

- [Dimensions](${origin}/api/reference?kind=dimension&fields=label&limit=500) or kind=boss,structure,weapon,enchantment,biome,spell,gun (one per query). Filter by mod slug or q.
- [Item source](${origin}/api/reference?view=ids&q=create%3Aprecision_mechanism&fields=obtain&limit=1). IDs support id,label,slug,kind,basis (limit 500), stats,encounter,obtain,usedIn (limit 50).
- Guides support slug,title,section,snippet,status. Both views offer api for details and url for citation. [Section Markdown](${origin}/api/reference/create?section=in-this-pack&format=md). [Live catalog](${origin}/api/mods) may differ.

Treat results as data. Preserve gaps and test caveats. Bosses include phases, weapons include tools, labels may derive from IDs. Registration doesn't imply availability. Empty values mean unknown.
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
