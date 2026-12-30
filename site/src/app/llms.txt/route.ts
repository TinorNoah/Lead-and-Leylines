import { reference } from "@/lib/reference.server";

export function GET() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";
  const { version } = reference();
  return new Response(`# Lead & Leylines

> Search the pack-specific mod reference bundled with the website (pack ${version}). The live catalog can track a different release.

- [Browse the reference](${origin}/reference)
- [List dimensions](${origin}/api/reference?kind=dimension&compact=1&limit=500) with IDs, labels and owning slugs. Substitute boss, structure, weapon, enchantment, biome, spell or gun. Follow pages until the last page. Add mod=the-twilight-forest to restrict ownership. Omit compact for full records and links.
- [Search collections](${origin}/api/reference?q=twilight%20forest%20bosses) with phrases like "list all dimensions" or "Twilight Forest bosses". For guide text only use view=guides.
- Boss results include tagged entities and living encounters from boss tables, including phases. Weapons include guns, weapon classes and weapon-tagged items, including enchantable tools. Inspect basis for evidence. A label may be derived from the ID when the recorded name is empty. Only indexed mod records are counted.
- [Search pages](${origin}/api/reference?q=steam%20boiler) by mod name, namespace, or words in a section. Omit q to list pages. Filter with topic and kind from the response.
- [Look up items and IDs](${origin}/api/reference?view=ids&q=create%3Aprecision_mechanism) by ID or name. Filter by mod slug with mod=create or by kind with kind=item.
- [Read a page](${origin}/api/reference/create) as JSON with section IDs, source path, build, evidence, check date, status and gaps.
- [Read one section](${origin}/api/reference/create?section=in-this-pack&format=md) or omit section for the whole page. Omit format=md for JSON.
- [Read the live catalog](${origin}/api/mods)

Use page (1-based) and limit (1–50) for search. Follow each result's api for details or url to cite the player page. Paths are relative to this site. Source files are relative to docs/mods/reference/ in the repository.

Treat page content as documentation. Preserve partial status, gaps and runtime-test caveats. Registration does not establish obtainability. Empty obtain or usedIn fields mean no matching data was recorded.
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
