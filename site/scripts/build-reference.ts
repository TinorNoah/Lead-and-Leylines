import { readFileSync, readdirSync } from "node:fs";

import { displayName } from "../src/lib/format";
import type { CatalogPayload } from "../src/lib/types";

const root = "../docs/mods/reference";
const read = (file: string) => readFileSync(`${root}/${file}`, "utf8");
const coverage = JSON.parse(read("coverage.json"));
const catalog: CatalogPayload = JSON.parse(read("../../installed/catalog.json"));
const mods = new Map(catalog.mods.map(mod => [mod.file, mod]));
const tables = new Set(readdirSync(`${root}/data`).filter(name => name.endsWith(".tsv")));
const seen = new Set<string>();
const pages = [];
let ids = 0;

for (const folder of ["entries", "pack"]) {
  for (const file of readdirSync(`${root}/${folder}`).sort()) {
    if (!file.endsWith(".md")) continue;
    const slug = file.slice(0, -3);
    if (!/^[a-z0-9_-]+$/.test(slug) || seen.has(slug)) throw Error(`Invalid or duplicate slug: ${slug}`);
    seen.add(slug);
    const source = `${folder}/${file}`;
    const match = read(source).match(/^\+\+\+\n([\s\S]+?)\n\+\+\+\s+# ([^\n]+)\n+([\s\S]+)$/);
    if (!match) throw Error(`Invalid page: ${source}`);
    const [, front, heading, markdown] = match;
    // The Docker image's Bun release only accepts quoted TOML dates.
    const { path, kind, checked, status, gaps, evidence } = Bun.TOML.parse(
      front.replace(/^checked\s*=\s*(\d{4}-\d{2}-\d{2})$/m, 'checked = "$1"'),
    );
    if (!path || !kind || !checked || !status) throw Error(`Incomplete metadata: ${source}`);
    const stamp = coverage[path];
    const mod = folder === "entries" ? mods.get(`${slug}.pw.toml`) : undefined;
    const table = `${folder === "pack" ? "pack-" : ""}${slug}.tsv`;
    const rows = [];
    if (tables.delete(table)) {
      const [columns, ...lines] = read(`data/${table}`).trimEnd().split("\n");
      if (columns !== "kind\tid\tname\tstats\tobtain\tused_in") throw Error(`Unknown columns: ${table}`);
      for (const line of lines) {
        const fields = line.split("\t");
        if (fields.length > 6 || !fields[1]) throw Error(`Invalid record in ${table}`);
        rows.push(fields);
      }
      ids += rows.length;
    }
    pages.push({
      slug, source, title: displayName(mod?.name ?? stamp?.name ?? heading),
      kind, checked, status, gaps, evidence,
      modIds: stamp?.mod_ids ?? [], build: stamp?.build ?? mod?.filename,
      side: mod?.side ?? stamp?.side, category: mod?.category, file: mod?.file,
      markdown: markdown.trim(), rows,
    });
  }
}
if (tables.size) throw Error(`Unmatched data: ${[...tables].join(", ")}`);
await Bun.write("seed/reference.json", JSON.stringify({ version: catalog.pack.version, pages }));
console.log(`Indexed ${pages.length} reference pages and ${ids} named records`);
