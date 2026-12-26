/**
 * Saves the store logo of every mod in the catalog to public/icons, so the site never waits for a store.
 * `bun run gen:icons` gets the missing ones, `--all` gets them again. Without CURSEFORGE_API_KEY it asks
 * curse.tools, a public copy of the CurseForge API. A mod without a store page keeps the icon that is there.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { Glob } from "bun";
import sharp from "sharp";

import { curseforgeRequestBodies, modrinthRequestUrls } from "../src/lib/chunks";
import type { CatalogMod } from "../src/lib/types";

const site = path.join(import.meta.dir, "..");
const dir = path.join(site, "public", "icons");
const slug = (file: string) => file.replace(/\.pw\.toml$/, "");
const target = (file: string) => path.join(dir, `${slug(file)}.webp`);
const agent = { "User-Agent": "Mozilla/5.0 (mod icon fetch)" };

const { mods } = (await Bun.file(path.join(site, "..", "docs", "installed", "catalog.json")).json()) as { mods: CatalogMod[] };
mkdirSync(dir, { recursive: true });
const wanted = mods.filter((m) => process.argv.includes("--all") || !existsSync(target(m.file)));
const json = async (url: string, init?: RequestInit) => {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return res.json();
};

const key = process.env.CURSEFORGE_API_KEY;
const curseforge = async (where: string, body: object) =>
  (
    await json(`${key ? "https://api.curseforge.com" : "https://api.curse.tools"}/v1/${where}`, {
      method: "POST",
      headers: { ...agent, "Content-Type": "application/json", Accept: "application/json", ...(key ? { "x-api-key": key } : {}) },
      body: JSON.stringify(body),
    })
  ).data;

// Mods added by a plain link: the CurseForge file number is in the link, and the store knows whose file that is.
const pack = path.join(site, "..", "pack");
const tomls = new Map([...new Glob("**/*.pw.toml").scanSync(pack)].map((f) => [path.basename(f), path.join(pack, f)]));
const fileIds = new Map<number, CatalogMod>();
for (const mod of wanted.filter((m) => m.project_id == null)) {
  const link = tomls.has(mod.file) && (await Bun.file(tomls.get(mod.file)!).text()).match(/forgecdn\.net\/files\/(\d+)\/(\d+)\//);
  if (link) fileIds.set(Number(link[1]) * 1000 + Number(link[2]), mod);
}
const project = new Map(wanted.filter((m) => m.project_id != null).map((m) => [m.file, `${m.source}:${m.project_id}`]));
if (fileIds.size) for (const f of await curseforge("mods/files", { fileIds: [...fileIds.keys()] })) project.set(fileIds.get(f.id)!.file, `curseforge:${f.modId}`);
const ids = (source: string) => [...project.values()].filter((p) => p.startsWith(`${source}:`)).map((p) => p.slice(source.length + 1));

const logos = new Map<string, string>();
for (const body of curseforgeRequestBodies(ids("curseforge"))) {
  for (const m of await curseforge("mods", body)) if (m.logo) logos.set(`curseforge:${m.id}`, m.logo.thumbnailUrl || m.logo.url);
}
for (const url of modrinthRequestUrls(ids("modrinth"))) {
  for (const p of await json(url, { headers: agent })) if (p.icon_url) logos.set(`modrinth:${p.id}`, p.icon_url);
}

const failed: string[] = [];
const queue = [...wanted];
const work = async () => {
  for (let mod = queue.pop(); mod; mod = queue.pop()) {
    try {
      const url = logos.get(project.get(mod.file) ?? "");
      if (!url) throw new Error("no logo in the store");
      const res = await fetch(url, { headers: agent });
      if (!res.ok) throw new Error(String(res.status));
      await sharp(await res.arrayBuffer()).resize(128, 128, { fit: "contain", background: "#0000" }).webp({ quality: 82 }).toFile(target(mod.file));
    } catch (error) {
      failed.push(`${mod.file}: ${(error as Error).message}`);
    }
  }
};
await Promise.all(Array.from({ length: 8 }, work));

const have = new Set(readdirSync(dir));
const stored = mods.map((m) => slug(m.file)).filter((s) => have.has(`${s}.webp`)).sort();
writeFileSync(path.join(site, "src", "data", "mod-icons.json"), `${JSON.stringify(stored, null, 0).replaceAll(",", ",\n")}\n`);
console.log(`${stored.length} of ${mods.length} mods have an icon.`, failed);
console.log("Without one:", mods.filter((m) => !have.has(`${slug(m.file)}.webp`)).map((m) => `${m.folder}/${slug(m.file)}`).join(", "));
