import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { computeLeylineGraph } from "../src/lib/dependencies.ts";
import type { CatalogPayload, EnrichedMod } from "../src/lib/types.ts";

function resolveRepoRoot(): string {
  const candidates = [process.cwd(), path.resolve(process.cwd(), "..")];
  for (const dir of candidates) {
    if (existsSync(path.join(dir, "docs", "installed", "catalog.json"))) {
      return dir;
    }
  }
  throw new Error("Could not locate repo root containing docs/installed/catalog.json");
}

function r3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

function main() {
  const root = resolveRepoRoot();
  const catalogPath = path.join(root, "docs", "installed", "catalog.json");
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8")) as CatalogPayload;

  const mods: EnrichedMod[] = catalog.mods.map((m) => ({
    ...m,
    iconUrl: null,
    summary: null,
    storeUrl: null,
  }));

  const graph = computeLeylineGraph(mods, { forceRecompute: true });

  const coords: Record<string, [number, number, number, number, number, number, number, number]> = {};
  for (const node of graph.nodes) {
    coords[node.id] = [
      r3(node.x),
      r3(node.y),
      r3(node.z),
      r3(node.constellationX),
      r3(node.constellationY),
      r3(node.constellationZ),
      node.degree,
      node.downstreamCount,
    ];
  }

  const out = {
    boundingRadius: r3(graph.boundingRadius),
    topHubIds: graph.topHubIds,
    edges: graph.edges.map((e) => [e.source, e.target, e.kind] as const),
    coords,
  };

  const outPath = path.join(root, "site", "src", "data", "graph-layout.json");
  writeFileSync(outPath, JSON.stringify(out), "utf8");
  console.log(
    `Wrote precomputed graph layout (${graph.nodes.length} nodes, ${graph.edges.length} edges) -> ${path.relative(root, outPath)}`,
  );
}

main();
