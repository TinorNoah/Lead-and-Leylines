import { readFileSync, readdirSync } from "node:fs";

import { displayName } from "../src/lib/format";
import type { CatalogPayload } from "../src/lib/types";

const root = "../docs/mods/reference";
const read = (file: string) => readFileSync(`${root}/${file}`, "utf8");
const coverage = JSON.parse(read("coverage.json"));
const catalog: CatalogPayload = JSON.parse(read("../../installed/catalog.json"));
const mods = new Map(catalog.mods.map(mod => [mod.file, mod]));
const tags = JSON.parse(read("data/search-tags.json"));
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
    const encounters = new Map<string, string>();
    const section = markdown.split(/^## Bosses, raids and events\s*$/m)[1]?.split(/^## /m)[0] ?? "";
    for (const line of section.split("\n")) {
      const cells = line.split("|").map(cell => cell.trim());
      const id = cells[2]?.match(/^`([\w.-]+:[\w./-]+)`$/)?.[1];
      if (id) encounters.set(id, cells.slice(3).filter(Boolean).join(" · ").replaceAll("`", "").replaceAll("**", ""));
    }
    const rows = [];
    if (tables.delete(table)) {
      const [columns, ...lines] = read(`data/${table}`).trimEnd().split("\n");
      if (columns !== "kind\tid\tname\tstats\tobtain\tused_in") throw Error(`Unknown columns: ${table}`);
      for (const line of lines) {
        const fields = line.split("\t");
        if (fields.length > 6 || !fields[1]) throw Error(`Invalid record in ${table}`);
        const [type, id] = fields;
        const entity = type === "entity" || type === "entity-other";
        const tag = entity ? tags.entity[id] : type === "item" ? tags.item[id] : undefined;
        const encounter = type === "entity" && fields[3]?.includes("health ") ? encounters.get(id) : undefined;
        const group = type === "gun" || (type === "item" && tag) ? "weapon"
          : entity && (tag || encounter !== undefined) ? "boss" : "";
        if (group) {
          while (fields.length < 6) fields.push("");
          fields[6] = group;
          fields[7] = tag ?? (entity ? "Guide encounter" : "Gun record");
          fields[8] = encounter ?? "";
        }
        if (type === "dimension") {
          fields[4] = fields[4].replace(/^1 biomes$/, "1 biome");
          fields[3] = fields[3].split(" (")[0];
        }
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
