export type SpurGearSpec = {
  cx: number;
  cy: number;
  teeth: number;
  pitchR: number;
  boreR: number;
  path: string;
  phaseDeg: number;
  ratio: number;
};

export type GearTrainGeometry = {
  seed: number;
  gears: SpurGearSpec[];
};

const GEAR_CACHE = new Map<number, GearTrainGeometry>();

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Build an exact involute-inspired spur gear SVG silhouette matching pitch circle radius. */
function buildSpurGearPath(teeth: number, pitchR: number, moduleSize: number): string {
  const outerR = pitchR + 0.85 * moduleSize;
  const rootR = Math.max(3, pitchR - 1.05 * moduleSize);
  const segs: string[] = [];

  for (let i = 0; i < teeth; i += 1) {
    const baseAngle = (i / teeth) * Math.PI * 2;
    const step = (Math.PI * 2) / teeth;

    const a0 = baseAngle;
    const a1 = baseAngle + step * 0.16;
    const a2 = baseAngle + step * 0.28;
    const a3 = baseAngle + step * 0.56;
    const a4 = baseAngle + step * 0.68;

    const p0x = round2(rootR * Math.cos(a0));
    const p0y = round2(rootR * Math.sin(a0));
    const p1x = round2(rootR * Math.cos(a1));
    const p1y = round2(rootR * Math.sin(a1));
    const p2x = round2(outerR * Math.cos(a2));
    const p2y = round2(outerR * Math.sin(a2));
    const p3x = round2(outerR * Math.cos(a3));
    const p3y = round2(outerR * Math.sin(a3));
    const p4x = round2(rootR * Math.cos(a4));
    const p4y = round2(rootR * Math.sin(a4));

    segs.push(`${i === 0 ? "M" : "L"}${p0x} ${p0y}`);
    segs.push(`L${p1x} ${p1y}`);
    segs.push(`L${p2x} ${p2y}`);
    segs.push(`L${p3x} ${p3y}`);
    segs.push(`L${p4x} ${p4y}`);
  }
  segs.push("Z");
  return segs.join(" ");
}

/**
 * Generate 2-3 physically meshing gears with exact pitch-distance spacing (`m*(z1+z2)/2`)
 * and inverse teeth velocity ratios (`-z1/z2`) seeded per mod.
 */
export function getGearTrainGeometry(seed: number): GearTrainGeometry {
  const s = seed >>> 0;
  const hit = GEAR_CACHE.get(s);
  if (hit) return hit;

  const moduleSize = 2.5;
  const teethOptions1 = [12, 14, 16];
  const teethOptions2 = [8, 10, 12];
  const teethOptions3 = [8, 10];

  const z1 = teethOptions1[s % teethOptions1.length]!;
  const z2 = teethOptions2[(s >>> 3) % teethOptions2.length]!;
  const hasThird = (s & 1) === 1;
  const z3 = teethOptions3[(s >>> 6) % teethOptions3.length]!;

  const r1 = (moduleSize * z1) / 2;
  const r2 = (moduleSize * z2) / 2;
  const r3 = (moduleSize * z3) / 2;

  const cx1 = 30;
  const cy1 = 44;
  const angle12 = ((-32 + ((s >>> 4) % 24)) * Math.PI) / 180;
  const d12 = r1 + r2 + 0.3;
  const cx2 = round2(cx1 + d12 * Math.cos(angle12));
  const cy2 = round2(cy1 + d12 * Math.sin(angle12));

  // Mesh alignment phase so Gear 2 teeth slot midway between Gear 1 teeth
  const phase2Deg = round2(180 + 180 / z2);

  const gears: SpurGearSpec[] = [
    {
      cx: cx1,
      cy: cy1,
      teeth: z1,
      pitchR: round2(r1),
      boreR: round2(r1 * 0.34),
      path: buildSpurGearPath(z1, r1, moduleSize),
      phaseDeg: 0,
      ratio: 1,
    },
    {
      cx: cx2,
      cy: cy2,
      teeth: z2,
      pitchR: round2(r2),
      boreR: round2(r2 * 0.34),
      path: buildSpurGearPath(z2, r2, moduleSize),
      phaseDeg: phase2Deg,
      ratio: round2(-z1 / z2),
    },
  ];

  if (hasThird) {
    const angle23 = ((45 + ((s >>> 7) % 28)) * Math.PI) / 180;
    const d23 = r2 + r3 + 0.3;
    const cx3 = round2(cx2 + d23 * Math.cos(angle23));
    const cy3 = round2(cy2 + d23 * Math.sin(angle23));
    gears.push({
      cx: cx3,
      cy: cy3,
      teeth: z3,
      pitchR: round2(r3),
      boreR: round2(r3 * 0.34),
      path: buildSpurGearPath(z3, r3, moduleSize),
      phaseDeg: round2(180 / z3),
      ratio: round2(z1 / z3),
    });
  }

  const out: GearTrainGeometry = { seed: s, gears };
  if (GEAR_CACHE.size > 2000) GEAR_CACHE.clear();
  GEAR_CACHE.set(s, out);
  return out;
}
