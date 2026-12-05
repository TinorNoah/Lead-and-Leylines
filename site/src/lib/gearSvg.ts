import { GEAR_SPRITE_DEFS } from "@/data/gear-sprite-paths";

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
const DEF_BY_TEETH = new Map(GEAR_SPRITE_DEFS.map((d) => [d.teeth, d]));

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Assemble 2-3 physically meshing gears referencing precomputed sprite paths in `GEAR_SPRITE_DEFS`.
 */
export function getGearTrainGeometry(seed: number): GearTrainGeometry {
  const s = seed >>> 0;
  const hit = GEAR_CACHE.get(s);
  if (hit) return hit;

  const teethOptions1 = [12, 14, 16];
  const teethOptions2 = [8, 10, 12];
  const teethOptions3 = [8, 10];

  const z1 = teethOptions1[s % teethOptions1.length]!;
  const z2 = teethOptions2[(s >>> 3) % teethOptions2.length]!;
  const hasThird = (s & 1) === 1;
  const z3 = teethOptions3[(s >>> 6) % teethOptions3.length]!;

  const def1 = DEF_BY_TEETH.get(z1)!;
  const def2 = DEF_BY_TEETH.get(z2)!;
  const def3 = DEF_BY_TEETH.get(z3)!;

  const cx1 = 30;
  const cy1 = 44;
  const angle12 = ((-32 + ((s >>> 4) % 24)) * Math.PI) / 180;
  const d12 = def1.pitchR + def2.pitchR + 0.3;
  const cx2 = round2(cx1 + d12 * Math.cos(angle12));
  const cy2 = round2(cy1 + d12 * Math.sin(angle12));
  const phase2Deg = round2(180 + 180 / z2);

  const gears: SpurGearSpec[] = [
    {
      cx: cx1,
      cy: cy1,
      teeth: z1,
      pitchR: def1.pitchR,
      boreR: def1.boreR,
      path: def1.path,
      phaseDeg: 0,
      ratio: 1,
    },
    {
      cx: cx2,
      cy: cy2,
      teeth: z2,
      pitchR: def2.pitchR,
      boreR: def2.boreR,
      path: def2.path,
      phaseDeg: phase2Deg,
      ratio: round2(-z1 / z2),
    },
  ];

  if (hasThird) {
    const angle23 = ((45 + ((s >>> 7) % 28)) * Math.PI) / 180;
    const d23 = def2.pitchR + def3.pitchR + 0.3;
    const cx3 = round2(cx2 + d23 * Math.cos(angle23));
    const cy3 = round2(cy2 + d23 * Math.sin(angle23));
    gears.push({
      cx: cx3,
      cy: cy3,
      teeth: z3,
      pitchR: def3.pitchR,
      boreR: def3.boreR,
      path: def3.path,
      phaseDeg: round2(180 / z3),
      ratio: round2(z1 / z3),
    });
  }

  const out: GearTrainGeometry = { seed: s, gears };
  if (GEAR_CACHE.size > 2000) GEAR_CACHE.clear();
  GEAR_CACHE.set(s, out);
  return out;
}
