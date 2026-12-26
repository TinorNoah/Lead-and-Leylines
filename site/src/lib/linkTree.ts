import art from "@/data/link-art.json";
import type { DualityMode } from "@/lib/preferences";

/** Which mods each mod needs, and which need it. `buildModCardMetaMap` makes one. */
export type Links = ReadonlyMap<string, { dependsOn: readonly string[]; dependents: readonly string[] }>;

export type Point3 = readonly [number, number, number];
/** One picture made by scripts/render-links.mjs: its size and origin in pixels, and the places on it that something hangs from or moves at, in blocks. */
export type Art = {
  w: number;
  h: number;
  ox: number;
  oy: number;
  yaws?: number[];
  states?: number;
  face?: Point3;
  sign?: number[];
  hang?: Point3[];
  pts?: Point3[];
  len?: number;
  vent?: Point3;
  gear?: Point3;
  vents?: Point3[];
  glass?: Point3[];
  gauges?: number[][];
  glow?: number;
};
export const ART = art as unknown as Record<string, Art>;

/** Pixels per block. */
export const PX = 4;
const TILT = (14 * Math.PI) / 180;
const [COS, SIN] = [Math.cos(TILT), Math.sin(TILT)];
/** Where a point of a model lies on the picture, in pixels from its origin, when the model is turned by `yaw`. */
export const at = ([x, h, w]: readonly number[], yaw = 0): [number, number] => {
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)];
  return [(x! * c + w! * s) * PX, -(h! * COS - (w! * c - x! * s) * SIN) * PX];
};
/** The same number from 0 to 1 for the same words, so a tree looks the same on every visit. */
export const rnd = (seed: string | number) => {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
};

/** One thing hanging on a tree: a mod, or "+N more". */
export type Pod = { id: string; file?: string; more?: number; needBy: number; kin: readonly string[] };
type Hook = { arm: number; i: number; row: number; side: "L" | "R"; rope: number };
export type Slot = Hook & {
  pod: Pod;
  kind: string;
  /** Pixels from the hook down to the name, and the name's own height. */
  reach: number;
  tag: number;
  hx: number;
  hy: number;
};
export type Arm = { art: string; dir: 1 | -1; y: number; seed: number };
/** Pixels, y down from the ground the tree stands on. */
export type TreePlan = { root: string; mode: DualityMode; arms: Arm[]; slots: Slot[]; top: number };

export const MORE = "+";
/** How far each kind of thing reaches below its hook. */
const KINDS: Record<DualityMode, Record<string, number>> = {
  lead: { "l-drum": 122, "l-crate": 112, "l-tank": 132, "l-oven": 136, "l-gears": 120, "l-tower": 154, "l-press": 148, "l-lift": 140 },
  leyline: { "n-house": 134, "n-moon": 134, "n-crystal": 148, "n-acorn": 146, "n-cage": 144, "n-mush": 148, "n-gate": 148, "n-shrine": 150 },
};
const BIG: Record<string, number> = { "l-hub": 156, "l-more": 144, "n-hub": 172, "n-more": 152 };
/** How many hooks the branches have, from the ground up, so that the two sides never match. */
const ROWS = [
  [4, 4, 3, 4, 2, 4, 3, 2, 4],
  [4, 3, 4, 2, 4, 3, 4, 3, 2],
];
/** Room the foot itself takes: up to this far from the middle, this high. */
const FOOT = { lead: [[96, 218], [170, 186], [280, 78]], leyline: [[84, 214], [250, 96], [290, 78]] } as const;

type Options = {
  mode: DualityMode;
  /** Most hooks on one branch, 1 to 4. */
  per: number;
  /** Most mods to hang before the rest become "+N more". */
  cap: number;
  /** Mods that must be shown, such as search results. */
  hot?: ReadonlySet<string>;
  /** Lower comes first when not everything fits. */
  rank: (file: string) => number;
  /** Height of a pod's name. */
  tag: (pod: Pod) => number;
  /** Shorter ropes, for a place with little height. */
  tight?: boolean;
};

/** Who hangs where on the tree of one mod. Every mod that needs `root` is on it, or counted in "+N more". */
export function planTree(root: string, links: Links, { mode, per, cap, hot, rank, tag, tight }: Options): TreePlan {
  const by = (file: string) => links.get(file)?.dependents ?? [];
  const p = mode === "lead" ? "l" : "n";
  const order = (f: string) => (hot?.has(f) ? -1e6 : 0) - by(f).length * 100 + rank(f);
  const kids = [...by(root)].sort((a, b) => order(a) - order(b));
  // "+1 more" would take the place of that one mod.
  const shown = kids.length > cap + 1 ? kids.slice(0, cap) : kids;
  const pods: Pod[] = shown.map((file) => ({ id: file, file, needBy: by(file).length, kin: [...links.get(file)!.dependsOn, ...by(file)] }));
  if (shown.length < kids.length) pods.push({ id: MORE, more: kids.length - shown.length, needBy: 0, kin: [] });

  // The branches, and how long a rope hangs from each hook.
  const arms: Arm[] = [];
  const hooks: Hook[] = [];
  const flip = rnd(`${root}side`) > 0.5;
  const left = flip ? Math.ceil(pods.length / 2) : Math.floor(pods.length / 2);
  for (const side of ["L", "R"] as const) {
    let count = side === "L" ? left : pods.length - left;
    const rows = ROWS[(side === "L") === flip ? 1 : 0]!;
    for (let row = 0; count > 0; row++) {
      // The foot is in the way of the lowest branch's inner hook.
      const skip = !row && per > 2 ? 1 : 0;
      const use = Math.min(count, Math.min(per, Math.max(rows[row % rows.length]!, skip + 2)) - skip);
      const seed = root + side + row;
      const mine = Array.from({ length: use }, (_, i) => i + skip);
      const long = [...mine].sort((a, b) => rnd(seed + a) - rnd(seed + b));
      for (const i of mine) {
        const rope = i || per === 1 ? [8, 44, 74, 26][long.indexOf(i)]! + Math.round(rnd(`${seed}${i}r`) * 14) : 6;
        hooks.push({ arm: arms.length, i, row, side, rope: tight ? Math.round(rope * 0.45) : rope });
      }
      // Branches of the same length take turns between a few looks.
      const plain = `${p}-arm${use + skip}${side}`;
      const looks = ["b", "", "c"].map((x) => plain + x).filter((x) => ART[x]);
      const art = looks[(row + (side === "R" ? 1 : 0)) % looks.length]!;
      arms.push({ art, dir: side === "L" ? -1 : 1, y: 0, seed: rnd(seed) });
      count -= use;
    }
  }

  // The best mods hang low and near the middle, where the eye is. Mods with a tree of their own spread over the branches.
  const far = (h: Hook) => h.row * 10 + h.i * 3 + rnd(`${root}${h.arm}${h.i}`) * 6;
  const free = [...hooks].sort((a, b) => far(a) - far(b));
  const put = new Map<Hook, Pod>();
  const hang = (pod: Pod, hook: Hook) => {
    put.set(hook, pod);
    free.splice(free.indexOf(hook), 1);
  };
  const busy = (h: Hook) => [...put].filter(([o, pod]) => o.arm === h.arm && pod.needBy).length;
  const last = pods.at(-1);
  if (last?.more) hang(last, free.filter((h) => h.side === "R").sort((a, b) => a.row - b.row || a.i - b.i).at(-1) ?? free.at(-1)!);
  for (const pod of pods.filter((q) => q.needBy)) {
    const cost = (h: Hook) => busy(h) * 100 + far(h) + (h.i === 0 && per > 1 ? 1000 : 0);
    hang(pod, free.reduce((best, h) => (cost(h) < cost(best) ? h : best)));
  }
  for (const pod of pods.filter((q) => !q.needBy && !q.more)) hang(pod, free[0]!);

  // What each one looks like: never the same as its neighbours.
  const slots: Slot[] = [];
  for (const [i, hook] of hooks.entries()) {
    const pod = put.get(hook)!;
    const near = slots.filter((s) => s.side === hook.side && Math.abs(s.arm - hook.arm) <= 1).slice(-5).map((s) => s.kind);
    const kinds = Object.keys(KINDS[mode]).sort((a, b) => rnd(root + a + i) - rnd(root + b + i));
    const kind = pod.more ? `${p}-more` : pod.needBy ? `${p}-hub` : (kinds.find((k) => !near.includes(k)) ?? kinds[0]!);
    const [hx, hy] = at(ART[arms[hook.arm]!.art]!.hang![hook.i]!);
    slots.push({ ...hook, pod, kind, reach: KINDS[mode][kind] ?? BIG[kind]!, tag: tag(pod), hx: hx + (mode === "lead" ? 0 : 2 * arms[hook.arm]!.dir), hy });
  }

  // Heights, from the ground up: each branch goes as low as what hangs on it allows.
  const ground = (x: number) => Math.max(20, ...FOOT[mode].map(([r, h]) => (Math.abs(x) - 62 < r ? h : 0)));
  for (const side of ["L", "R"] as const) {
    let low: number | undefined;
    const below: Slot[] = [];
    for (const [a, arm] of arms.entries()) {
      if (arm.dir !== (side === "L" ? -1 : 1)) continue;
      const own = slots.filter((s) => s.arm === a);
      let y = low === undefined ? -250 : low - 112;
      for (const s of own) {
        const tops = below.filter((o) => Math.abs(o.hx - s.hx) < 122).map((o) => arms[o.arm]!.y + o.hy + o.rope - (o.kind === "l-hub" ? 34 : 6));
        y = Math.min(y, Math.min(-ground(s.hx), ...tops) - 8 - s.tag - s.reach - s.rope - s.hy);
      }
      arm.y = low = Math.round(y);
      below.push(...own);
    }
  }
  const crest = (a: Arm) => (mode === "lead" ? Math.max(60, ART[a.art]!.oy - 24) : 40);
  return { root, mode, arms, slots, top: Math.min(mode === "lead" ? -400 : -430, ...arms.map((a) => a.y - crest(a))) };
}
