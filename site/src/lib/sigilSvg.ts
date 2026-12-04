import type { LeylineSchool, ModRole } from "@/lib/modMeta";
import { getSgaRunesForText, type SgaGlyph } from "@/lib/sgaGlyphs";

export type SigilNode = {
  x: number;
  y: number;
  angleDeg: number;
};

export type SigilRunePlacement = {
  x: number;
  y: number;
  rotateDeg: number;
  glyph: SgaGlyph;
};

export type SigilGeometry = {
  key: string;
  rings: number[];
  polygonPath: string;
  spiralPath: string | null;
  innerCircleR: number | null;
  nodes: SigilNode[];
  overflowCount: number;
  chords: Array<{ x1: number; y1: number; x2: number; y2: number }>;
  runes: SigilRunePlacement[];
  leyTraces: string[];
  particles: Array<{ x: number; y: number; path: string }>;
};

const SIGIL_CACHE = new Map<string, SigilGeometry>();

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function regularPolygonVertices(cx: number, cy: number, r: number, sides: number, offsetDeg = -90): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < sides; i += 1) {
    const rad = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
    pts.push([round2(cx + r * Math.cos(rad)), round2(cy + r * Math.sin(rad))]);
  }
  return pts;
}

function verticesToClosedPath(pts: Array<[number, number]>): string {
  if (pts.length === 0) return "";
  return (
    pts
      .map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x} ${y}`)
      .join(" ") + " Z"
  );
}

function buildSchoolGeometry(
  school: LeylineSchool,
  seed: number,
): { polygonPath: string; spiralPath: string | null; innerCircleR: number | null } {
  const cx = 100;
  const cy = 100;
  const rotBias = (seed % 18) - 9;

  switch (school) {
    case "Arcana": {
      const pts = regularPolygonVertices(cx, cy, 52, 3, -90 + rotBias);
      return { polygonPath: verticesToClosedPath(pts), spiralPath: null, innerCircleR: null };
    }
    case "Craft": {
      // Hexagram: two interlocking equilateral triangles
      const triA = regularPolygonVertices(cx, cy, 53, 3, -90);
      const triB = regularPolygonVertices(cx, cy, 53, 3, 90);
      return {
        polygonPath: `${verticesToClosedPath(triA)} ${verticesToClosedPath(triB)}`,
        spiralPath: null,
        innerCircleR: null,
      };
    }
    case "Realms": {
      const pts = regularPolygonVertices(cx, cy, 53, 7, -90 + rotBias);
      return { polygonPath: verticesToClosedPath(pts), spiralPath: null, innerCircleR: null };
    }
    case "Relics": {
      const pts = regularPolygonVertices(cx, cy, 46, 4, -45 + rotBias);
      return {
        polygonPath: verticesToClosedPath(pts),
        spiralPath: null,
        innerCircleR: 46,
      };
    }
    case "Wild": {
      // Two-turn Archimedean spiral radiating cleanly around center crystal
      const segs: string[] = [];
      const steps = 36;
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const angle = (-Math.PI / 2) + t * Math.PI * 3.4 + (rotBias * Math.PI) / 180;
        const r = 18 + t * 38;
        const x = round2(cx + r * Math.cos(angle));
        const y = round2(cy + r * Math.sin(angle));
        segs.push(`${i === 0 ? "M" : "L"}${x} ${y}`);
      }
      return { polygonPath: "", spiralPath: segs.join(" "), innerCircleR: null };
    }
  }
}

/** Generate and memoize deterministic Sigil Circuit SVG geometry per mod metadata + seed. */
export function getSigilGeometry(params: {
  seed: number;
  school: LeylineSchool;
  role: ModRole;
  dependencyCount: number;
  dependentCount: number;
  name: string;
}): SigilGeometry {
  const { seed, school, role, dependencyCount, dependentCount, name } = params;
  const cacheKey = `${seed}:${school}:${role}:${dependencyCount}:${dependentCount}:${name}`;
  const hit = SIGIL_CACHE.get(cacheKey);
  if (hit) return hit;

  const rings =
    role === "core" ? [76, 60, 40] : role === "addon" ? [74, 44] : [70];

  const schoolGeo = buildSchoolGeometry(school, seed);

  // Outer nodes correspond 1:1 to dependents up to 12, then +N overflow badge.
  const outerR = rings[0]!;
  const nodeCount = Math.min(dependentCount, 12);
  const overflowCount = Math.max(0, dependentCount - 12);
  const nodes: SigilNode[] = [];
  const startDeg = -90 + (seed % 30);

  for (let i = 0; i < nodeCount; i += 1) {
    const angleDeg = startDeg + (360 / nodeCount) * i;
    const rad = (angleDeg * Math.PI) / 180;
    nodes.push({
      x: round2(100 + outerR * Math.cos(rad)),
      y: round2(100 + outerR * Math.sin(rad)),
      angleDeg,
    });
  }

  // Chords represent dependency links; use node anchors when >=2 nodes, otherwise seeded ring anchors.
  const totalLinkCount = Math.min(18, dependencyCount + dependentCount);
  const anchorPoints: Array<[number, number]> =
    nodes.length >= 2
      ? nodes.map((n) => [n.x, n.y])
      : regularPolygonVertices(100, 100, outerR, Math.max(4, Math.min(8, totalLinkCount + 2)), -90 + (seed % 45));

  const chords: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
  if (totalLinkCount > 0 && anchorPoints.length >= 2) {
    const chordCount = Math.min(totalLinkCount, Math.max(1, Math.min(10, totalLinkCount)));
    for (let i = 0; i < chordCount; i += 1) {
      const a = anchorPoints[i % anchorPoints.length]!;
      const step = 2 + ((seed + i) % Math.max(1, anchorPoints.length - 2));
      const b = anchorPoints[(i + step) % anchorPoints.length]!;
      if (a[0] !== b[0] || a[1] !== b[1]) {
        chords.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] });
      }
    }
  }

  // Radial SGA runes spelling mod name around ring perimeter.
  const sgaGlyphs = getSgaRunesForText(name, 12);
  const runeOrbitR = outerR - 9;
  const runes: SigilRunePlacement[] = sgaGlyphs.map((glyph, idx) => {
    const angleDeg = -90 + (360 / sgaGlyphs.length) * idx;
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: round2(100 + runeOrbitR * Math.cos(rad)),
      y: round2(100 + runeOrbitR * Math.sin(rad)),
      rotateDeg: round2(angleDeg + 90),
      glyph,
    };
  });

  // 2-4 curved filament ley-traces from outer circle toward card borders (0..200 box).
  const traceCount = 2 + (seed % 3); // 2, 3, or 4
  const edgeTargets: Array<[number, number]> = [
    [12, 16],
    [188, 18],
    [186, 184],
    [14, 182],
    [100, 4],
    [196, 102],
  ];
  const leyTraces: string[] = [];
  for (let i = 0; i < traceCount; i += 1) {
    const startAngle = (((seed % 60) + i * (360 / traceCount)) * Math.PI) / 180;
    const sx = round2(100 + outerR * Math.cos(startAngle));
    const sy = round2(100 + outerR * Math.sin(startAngle));
    const [ex, ey] = edgeTargets[(seed + i * 2) % edgeTargets.length]!;
    const cx1 = round2((sx + ex) / 2 + (((seed >> (i + 1)) & 15) - 7) * 2.2);
    const cy1 = round2((sy + ey) / 2 - (((seed >> (i + 3)) & 15) - 7) * 2.2);
    leyTraces.push(`M${sx} ${sy} Q${cx1} ${cy1} ${ex} ${ey}`);
  }

  const particles = sgaGlyphs.slice(0, 3).map((g, i) => ({
    x: round2(52 + i * 44 + ((seed >>> i) % 12)),
    y: round2(86 - (i % 2) * 18),
    path: g.path,
  }));

  const geometry: SigilGeometry = {
    key: cacheKey,
    rings,
    polygonPath: schoolGeo.polygonPath,
    spiralPath: schoolGeo.spiralPath,
    innerCircleR: schoolGeo.innerCircleR,
    nodes,
    overflowCount,
    chords,
    runes,
    leyTraces,
    particles,
  };

  if (SIGIL_CACHE.size > 2000) {
    SIGIL_CACHE.clear();
  }
  SIGIL_CACHE.set(cacheKey, geometry);
  return geometry;
}
