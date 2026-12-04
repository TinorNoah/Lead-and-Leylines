import precomputedLayout from "@/data/graph-layout.json";
import type { EnrichedMod } from "@/lib/types";

export type DependencyEdgeKind = "library" | "addon" | "compat" | "ecosystem";

export type DependencyEdge = {
  source: string;
  target: string;
  kind: DependencyEdgeKind;
};

export type GraphNode = {
  id: string;
  mod: EnrichedMod;
  x: number;
  y: number;
  z: number;
  constellationX: number;
  constellationY: number;
  constellationZ: number;
  degree: number;
  downstreamCount: number;
};

export type LeylineGraph = {
  nodes: GraphNode[];
  edges: DependencyEdge[];
  nodeIndexById: Map<string, number>;
  upstream: Map<string, string[]>;
  downstream: Map<string, string[]>;
  topHubIds: string[];
  boundingRadius: number;
};

export type DependencyChain = {
  nodeIds: Set<string>;
  edgeIndices: Set<number>;
  upstream: string[];
  downstream: string[];
};

const ALIAS_PATTERNS: Array<{ pattern: RegExp; targetNames: string[] }> = [
  { pattern: /\bae2\b(?!\s+addons?\b)/i, targetNames: ["applied energistics 2"] },
  { pattern: /\bmi\b(?!\s+addons?\b)/i, targetNames: ["modern industrialization"] },
  {
    pattern: /\btacz\b(?!\s+addons?\b)|timeless and classics zero/i,
    targetNames: ["[tacz] timeless and classics zero guns", "timeless and classics zero"],
  },
  { pattern: /\bsbw\b(?!\s+addons?\b)/i, targetNames: ["[sbw] superb warfare", "superb warfare"] },
  { pattern: /\bjei\b(?!\s+addons?\b)/i, targetNames: ["just enough items (jei)", "just enough items"] },
  { pattern: /\bemi\b(?!\s+addons?\b)/i, targetNames: ["emi"] },
  { pattern: /\bjade\b(?!\s+addons?\b)/i, targetNames: ["jade"] },
  { pattern: /\bbomd\b/i, targetNames: ["bosses of mass destruction [forge | neoforge]", "bosses of mass destruction"] },
  { pattern: /\bftb\b/i, targetNames: ["ftb library (neoforge)", "ftb library"] },
  { pattern: /\brs\b(?!\s+addons?\b)/i, targetNames: ["refined storage"] },
  { pattern: /\bmekanism\b(?!\s+addons?\b)/i, targetNames: ["mekanism"] },
  { pattern: /\boritech\b(?!\s+addons?\b)/i, targetNames: ["oritech"] },
  { pattern: /\bcreate\b(?!\s+addons?\b)/i, targetNames: ["create"] },
  { pattern: /\bars nouveau\b(?!\s+addons?\b)/i, targetNames: ["ars nouveau"] },
  { pattern: /\biron'?s spells?\b(?!\s+addons?\b)/i, targetNames: ["iron's spells 'n spellbooks"] },
  { pattern: /\bcataclysm\b/i, targetNames: ["l_ender 's cataclysm", "l_ender's cataclysm"] },
  { pattern: /\bsodium\b/i, targetNames: ["sodium"] },
  { pattern: /\biris\b/i, targetNames: ["iris shaders"] },
  { pattern: /\bcurios\b/i, targetNames: ["curios api"] },
  { pattern: /\bcloth\s+config\b/i, targetNames: ["cloth config api (fabric/forge/neoforge)", "cloth config api"] },
  { pattern: /\bgeckolib\b/i, targetNames: ["geckolib"] },
  { pattern: /\bkubejs\b/i, targetNames: ["kubejs"] },
];

const GENERIC_SKIP_NAMES = new Set([
  "core",
  "plus",
  "extra",
  "more",
  "better",
  "craft",
  "tools",
  "utils",
  "block",
  "items",
  "world",
  "music",
  "sound",
  "client",
  "server",
  "spark",
  "torch",
  "atlas",
  "bridge",
  "vault",
  "frame",
  "guide",
]);

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isLibraryMod(mod: EnrichedMod): boolean {
  if (mod.category === "libraries") return true;
  const text = mod.blurb.toLowerCase();
  return (
    /\b(library|api)\b/.test(text) &&
    /\b(need|needs|use|uses|require|requires|required by|needed by)\b/.test(text)
  );
}

export function parseDependencyEdges(mods: EnrichedMod[]): DependencyEdge[] {
  const byLowerName = new Map<string, EnrichedMod>();
  for (const mod of mods) {
    byLowerName.set(mod.name.toLowerCase(), mod);
  }

  // Sort candidate names longest-first for greedy accurate matching.
  const nameMatchers = mods
    .filter((m) => {
      const lower = m.name.toLowerCase().trim();
      return lower.length >= 4 && !GENERIC_SKIP_NAMES.has(lower);
    })
    .sort((a, b) => b.name.length - a.name.length)
    .map((m) => {
      const lowerName = m.name.toLowerCase();
      return {
        mod: m,
        lowerName,
        regex: new RegExp(`(^|[^a-z0-9])${escapeRegExp(lowerName)}([^a-z0-9]|$)`, "i"),
      };
    });

  const aliasMatchers = ALIAS_PATTERNS.map((entry) => {
    const target = entry.targetNames
      .map((n) => byLowerName.get(n))
      .find((m): m is EnrichedMod => Boolean(m));
    return target ? { pattern: entry.pattern, mod: target } : null;
  }).filter((item): item is { pattern: RegExp; mod: EnrichedMod } => Boolean(item));

  const edges: DependencyEdge[] = [];
  const seen = new Set<string>();

  const addEdge = (source: string, target: string, kind: DependencyEdgeKind) => {
    if (source === target) return;
    const key = `${source}->${target}`;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ source, target, kind });
  };

  for (const mod of mods) {
    const text = `${mod.blurb} ${mod.summary ?? ""}`.trim();
    if (!text) continue;
    const lowerText = text.toLowerCase();
    const modIsLib = isLibraryMod(mod);
    const matchedTargets = new Set<string>();

    for (const alias of aliasMatchers) {
      if (alias.mod.file !== mod.file && alias.pattern.test(lowerText)) {
        matchedTargets.add(alias.mod.file);
        if (modIsLib) {
          addEdge(alias.mod.file, mod.file, "library");
        } else {
          const kind: DependencyEdgeKind = /\b(compat|bridge|integration)\b/i.test(lowerText)
            ? "compat"
            : "addon";
          addEdge(mod.file, alias.mod.file, kind);
        }
      }
    }

    for (const matcher of nameMatchers) {
      if (matcher.mod.file === mod.file || matchedTargets.has(matcher.mod.file)) continue;
      if (!lowerText.includes(matcher.lowerName)) continue;
      if (matcher.regex.test(lowerText)) {
        matchedTargets.add(matcher.mod.file);
        if (modIsLib) {
          addEdge(matcher.mod.file, mod.file, "library");
        } else {
          const kind: DependencyEdgeKind = /\b(compat|bridge|integration)\b/i.test(lowerText)
            ? "compat"
            : /\b(require|needs|library|api)\b/i.test(matcher.mod.blurb)
              ? "library"
              : "addon";
          addEdge(mod.file, matcher.mod.file, kind);
        }
      }
    }
  }

  // Ecosystem links: connect group siblings to their flagship mod if not already linked.
  const byGroup = new Map<string, EnrichedMod[]>();
  for (const mod of mods) {
    const key = `${mod.category}::${mod.group}`;
    if (!byGroup.has(key)) byGroup.set(key, []);
    byGroup.get(key)!.push(mod);
  }

  for (const groupMods of byGroup.values()) {
    if (groupMods.length < 2) continue;
    const sample = groupMods[0]!;
    const groupNameLower = sample.group.toLowerCase();
    const catNameLower = sample.category.replace(/-/g, " ").toLowerCase();
    const aliasForGroup = ALIAS_PATTERNS.find((a) => a.pattern.test(groupNameLower));
    const aliasTarget = aliasForGroup
      ? aliasForGroup.targetNames
          .map((n) => byLowerName.get(n))
          .find((m) => m && groupMods.some((gm) => gm.file === m.file))
      : undefined;

    // Never link catch-all category groups (like "Client" or "Building") to an incidental prefix match.
    const isCategoryBucket = groupNameLower === catNameLower || groupNameLower === sample.category_title.toLowerCase();
    const flagship =
      aliasTarget ??
      (isCategoryBucket
        ? undefined
        : groupMods.find((m) => m.name.toLowerCase() === groupNameLower) ??
          groupMods.find((m) => m.name.toLowerCase().startsWith(`${groupNameLower} `)));
    if (!flagship) continue;

    for (const member of groupMods) {
      if (member.file === flagship.file) continue;
      const forward = `${member.file}->${flagship.file}`;
      const reverse = `${flagship.file}->${member.file}`;
      if (!seen.has(forward) && !seen.has(reverse)) {
        addEdge(member.file, flagship.file, "ecosystem");
      }
    }
  }

  return edges;
}

export function computeLeylineGraph(
  mods: EnrichedMod[],
  options?: { forceRecompute?: boolean },
): LeylineGraph {
  const layout = precomputedLayout as unknown as {
    boundingRadius: number;
    topHubIds: string[];
    edges: Array<[string, string, DependencyEdgeKind]>;
    coords: Record<string, [number, number, number, number, number, number, number, number]>;
  };

  if (
    !options?.forceRecompute &&
    mods.length > 100 &&
    mods.length === Object.keys(layout.coords).length &&
    mods.every((m) => Boolean(layout.coords[m.file]))
  ) {
    const nodeIndexById = new Map<string, number>();
    const upstream = new Map<string, string[]>();
    const downstream = new Map<string, string[]>();

    const nodes: GraphNode[] = mods.map((mod, i) => {
      nodeIndexById.set(mod.file, i);
      const [x, y, z, cx, cy, cz, degree, downstreamCount] = layout.coords[mod.file]!;
      return {
        id: mod.file,
        mod,
        x,
        y,
        z,
        constellationX: cx,
        constellationY: cy,
        constellationZ: cz,
        degree,
        downstreamCount,
      };
    });

    const edges: DependencyEdge[] = layout.edges.map(([source, target, kind]) => {
      if (!upstream.has(source)) upstream.set(source, []);
      upstream.get(source)!.push(target);
      if (!downstream.has(target)) downstream.set(target, []);
      downstream.get(target)!.push(source);
      return { source, target, kind };
    });

    return {
      nodes,
      edges,
      nodeIndexById,
      upstream,
      downstream,
      topHubIds: layout.topHubIds,
      boundingRadius: layout.boundingRadius,
    };
  }

  const edges = parseDependencyEdges(mods);
  const nodeIndexById = new Map<string, number>();
  const upstream = new Map<string, string[]>();
  const downstream = new Map<string, string[]>();

  // Assign deterministic category anchors on a golden-angle ellipsoid.
  const uniqueCategories = [...new Set(mods.map((m) => m.category))].sort();
  const catAnchor = new Map<string, [number, number, number]>();
  const golden = Math.PI * (3 - Math.sqrt(5));
  uniqueCategories.forEach((cat, i) => {
    const y = 1 - (i / Math.max(1, uniqueCategories.length - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const radius = 6.2;
    catAnchor.set(cat, [Math.cos(theta) * r * radius, y * radius * 0.78, Math.sin(theta) * r * radius]);
  });

  const n = mods.length;
  const px = new Float32Array(n);
  const py = new Float32Array(n);
  const pz = new Float32Array(n);
  const vx = new Float32Array(n);
  const vy = new Float32Array(n);
  const vz = new Float32Array(n);
  const anchorX = new Float32Array(n);
  const anchorY = new Float32Array(n);
  const anchorZ = new Float32Array(n);
  const degrees = new Int32Array(n);

  for (let i = 0; i < n; i += 1) {
    const mod = mods[i]!;
    nodeIndexById.set(mod.file, i);
    const anchor = catAnchor.get(mod.category) ?? [0, 0, 0];
    anchorX[i] = anchor[0];
    anchorY[i] = anchor[1];
    anchorZ[i] = anchor[2];

    const h = hashString(mod.file);
    const jx = ((h & 0xff) / 255 - 0.5) * 1.25;
    const jy = (((h >> 8) & 0xff) / 255 - 0.5) * 1.25;
    const jz = (((h >> 16) & 0xff) / 255 - 0.5) * 1.25;
    px[i] = anchor[0] + jx;
    py[i] = anchor[1] + jy;
    pz[i] = anchor[2] + jz;
  }

  const edgePairs: Array<[number, number, boolean]> = [];
  for (const edge of edges) {
    const si = nodeIndexById.get(edge.source);
    const ti = nodeIndexById.get(edge.target);
    if (si === undefined || ti === undefined) continue;
    const sameCategory = mods[si]!.category === mods[ti]!.category;
    edgePairs.push([si, ti, sameCategory]);
    degrees[si] += 1;
    degrees[ti] += 1;

    if (!upstream.has(edge.source)) upstream.set(edge.source, []);
    upstream.get(edge.source)!.push(edge.target);
    if (!downstream.has(edge.target)) downstream.set(edge.target, []);
    downstream.get(edge.target)!.push(edge.source);
  }

  // Deterministic velocity-verlet simulation using a 3D spatial grid bucket (cellSize = 3.5)
  // so repulsion checks stay near O(N) (<15ms for 623 nodes).
  const iterations = 36;
  const cellSize = 3.5;
  const invCell = 1 / cellSize;
  const grid = new Map<number, number[]>();

  for (let iter = 0; iter < iterations; iter += 1) {
    grid.clear();
    for (let i = 0; i < n; i += 1) {
      const cx = Math.floor(px[i]! * invCell);
      const cy = Math.floor(py[i]! * invCell);
      const cz = Math.floor(pz[i]! * invCell);
      // Pack 3 signed 10-bit coords into a single 30-bit integer key.
      const key = ((cx + 512) << 20) | ((cy + 512) << 10) | (cz + 512);
      let bucket = grid.get(key);
      if (!bucket) {
        bucket = [];
        grid.set(key, bucket);
      }
      bucket.push(i);
    }

    for (let i = 0; i < n; i += 1) {
      const cx = Math.floor(px[i]! * invCell);
      const cy = Math.floor(py[i]! * invCell);
      const cz = Math.floor(pz[i]! * invCell);

      for (let ox = -1; ox <= 1; ox += 1) {
        for (let oy = -1; oy <= 1; oy += 1) {
          for (let oz = -1; oz <= 1; oz += 1) {
            const key = ((cx + ox + 512) << 20) | ((cy + oy + 512) << 10) | (cz + oz + 512);
            const bucket = grid.get(key);
            if (!bucket) continue;
            for (let b = 0; b < bucket.length; b += 1) {
              const j = bucket[b]!;
              if (j <= i) continue;
              const dx = px[i]! - px[j]!;
              const dy = py[i]! - py[j]!;
              const dz = pz[i]! - pz[j]!;
              const d2 = dx * dx + dy * dy + dz * dz + 0.08;
              if (d2 > 12.25) continue;
              const rep = 0.048 / d2;
              const fx = dx * rep;
              const fy = dy * rep;
              const fz = dz * rep;
              vx[i] += fx;
              vy[i] += fy;
              vz[i] += fz;
              vx[j] -= fx;
              vy[j] -= fy;
              vz[j] -= fz;
            }
          }
        }
      }
    }

    // Spring attraction along edges: stronger intra-category to preserve ecosystem islands
    for (let e = 0; e < edgePairs.length; e += 1) {
      const [si, ti, sameCategory] = edgePairs[e]!;
      const dx = px[ti]! - px[si]!;
      const dy = py[ti]! - py[si]!;
      const dz = pz[ti]! - pz[si]!;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.001;
      const targetDist = sameCategory ? 1.25 : 2.3;
      const strength = sameCategory ? 0.042 : 0.011;
      const pull = (dist - targetDist) * strength;
      const fx = (dx / dist) * pull;
      const fy = (dy / dist) * pull;
      const fz = (dz / dist) * pull;
      vx[si] += fx;
      vy[si] += fy;
      vz[si] += fz;
      vx[ti] -= fx;
      vy[ti] -= fy;
      vz[ti] -= fz;
    }

    // Strong category cluster pull + gentle center gravity + damping
    for (let i = 0; i < n; i += 1) {
      vx[i] = (vx[i]! + (anchorX[i]! - px[i]!) * 0.068 - px[i]! * 0.004) * 0.76;
      vy[i] = (vy[i]! + (anchorY[i]! - py[i]!) * 0.068 - py[i]! * 0.004) * 0.76;
      vz[i] = (vz[i]! + (anchorZ[i]! - pz[i]!) * 0.068 - pz[i]! * 0.004) * 0.76;
      px[i] += vx[i]!;
      py[i] += vy[i]!;
      pz[i] += vz[i]!;
    }
  }

  // Re-center graph around origin and measure bounding sphere for camera framing.
  let sumX = 0;
  let sumY = 0;
  let sumZ = 0;
  for (let i = 0; i < n; i += 1) {
    sumX += px[i]!;
    sumY += py[i]!;
    sumZ += pz[i]!;
  }
  const cx = n > 0 ? sumX / n : 0;
  const cy = n > 0 ? sumY / n : 0;
  const cz = n > 0 ? sumZ / n : 0;

  let maxR2 = 0;
  for (let i = 0; i < n; i += 1) {
    px[i] -= cx;
    py[i] -= cy;
    pz[i] -= cz;
    const r2 = px[i]! * px[i]! + py[i]! * py[i]! + pz[i]! * pz[i]!;
    if (r2 > maxR2) maxR2 = r2;
  }
  const boundingRadius = Math.sqrt(maxR2) + 0.45;

  const catIndexMap = new Map(uniqueCategories.map((c, idx) => [c, idx]));

  const nodes: GraphNode[] = mods.map((mod, i) => {
    const downCount = downstream.get(mod.file)?.length ?? 0;
    const catIdx = catIndexMap.get(mod.category) ?? 0;
    const h = hashString(mod.file);
    // Distinct celestial spiral constellation layout grouped into arched galactic arms per category.
    const armAngle = (catIdx / Math.max(1, uniqueCategories.length)) * Math.PI * 2;
    const radialNorm = downCount >= 3 ? 0.25 + (h % 30) / 100 : 0.45 + ((h >> 6) % 50) / 100;
    const armRadius = 8.4 * radialNorm;
    const theta = armAngle + armRadius * 0.24 + (((h >> 12) % 100) / 100 - 0.5) * 0.38;
    const waveY = Math.sin(armAngle * 2 + armRadius * 0.45) * 3.1 + (((h >> 18) % 100) / 100 - 0.5) * 1.4;

    return {
      id: mod.file,
      mod,
      x: px[i]!,
      y: py[i]!,
      z: pz[i]!,
      constellationX: Math.cos(theta) * armRadius,
      constellationY: waveY,
      constellationZ: Math.sin(theta) * armRadius,
      degree: degrees[i]!,
      downstreamCount: downCount,
    };
  });

  const topHubIds = [...nodes]
    .sort(
      (a, b) =>
        b.downstreamCount - a.downstreamCount ||
        b.degree - a.degree ||
        a.mod.name.localeCompare(b.mod.name),
    )
    .slice(0, 14)
    .map((node) => node.id);

  return {
    nodes,
    edges,
    nodeIndexById,
    upstream,
    downstream,
    topHubIds,
    boundingRadius,
  };
}

export function getDependencyChain(
  nodeId: string,
  graph: LeylineGraph,
  maxDepth = 2,
): DependencyChain {
  const nodeIds = new Set<string>([nodeId]);
  const upstreamOut: string[] = [];
  const downstreamOut: string[] = [];

  const traverse = (
    adjacency: Map<string, string[]>,
    collector: string[],
  ) => {
    const visited = new Set<string>([nodeId]);
    const queue: Array<{ id: string; depth: number }> = [{ id: nodeId, depth: 0 }];
    while (queue.length > 0) {
      const current = queue.shift()!;
      if (current.depth >= maxDepth) continue;
      for (const next of adjacency.get(current.id) ?? []) {
        nodeIds.add(next);
        if (!visited.has(next)) {
          visited.add(next);
          collector.push(next);
          queue.push({ id: next, depth: current.depth + 1 });
        }
      }
    }
  };

  traverse(graph.upstream, upstreamOut);
  traverse(graph.downstream, downstreamOut);

  const edgeIndices = new Set<number>();
  graph.edges.forEach((edge, idx) => {
    if (nodeIds.has(edge.source) && nodeIds.has(edge.target)) {
      edgeIndices.add(idx);
    }
  });

  return {
    nodeIds,
    edgeIndices,
    upstream: upstreamOut,
    downstream: downstreamOut,
  };
}
