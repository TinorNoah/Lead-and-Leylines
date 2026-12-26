// The changelog's mineshaft: one slab of ground per version, and the lift that hangs in front of it.
// Slab coordinates: x from the left wall, y up from the slab's floor, z = 0 is the face you look at.
import { Builder, Grid, M, hash, noise, mix, shade } from "./voxels.js";

const DAY = [
  { rock: [0x8a6442, 0x7d5839, 0x94704c], fleck: 0xb08a5e },
  { rock: [0xa09580, 0x958a77, 0xaaa08b], fleck: 0xc3b89c },
  { rock: [0x7d776d, 0x736d65, 0x88827a], fleck: 0xa39d92 },
];
const NIGHT = [
  { rock: [0x456068, 0x3b545c, 0x506d74], fleck: 0x6f929a },
  { rock: [0x2f5a5c, 0x28504f, 0x386668], fleck: 0x4c8f8c },
  { rock: [0x2b3f52, 0x263849, 0x33495e], fleck: 0x4a6c88 },
];
const DEPTH = 9,
  OUT = 13;

export function layer({ index, ground, w, h, ores, holes, night, last }) {
  const g = new Grid(w + 2, h + 6, DEPTH + OUT + 2, 1, 1, DEPTH + 1),
    kind = (night ? NIGHT : DAY)[ground % 3],
    top = !index;
  // Every other slab is a shade darker, so versions read apart even where nothing changed.
  const tone = index % 2 ? 0.86 : 1.04;
  const face = (x, y) => {
    const side = Math.min(x, w - 1 - x),
      wall = side < 9 ? Math.round(((9 - side) / 9) ** 1.6 * OUT) : 0;
    return Math.max(wall + Math.round((noise(x * 0.23, (y + index * 40) * 0.23, 2) - 0.5) * 3.4), -3);
  };
  for (let x = 0; x < w; x++)
    for (let y = 0; y < h; y++) {
      const f = Math.min(OUT, face(x, y));
      for (let z = f; z >= Math.max(-DEPTH + 1, f - 5); z--) {
        const seam = y === 0 || (y === h - 1 && !top);
        let c = kind.rock[Math.floor(hash(x, y + index * 50, z) * 3)],
          m = 0;
        if (hash(x >> 1, y + index * 9, z + 4) > 0.95) c = kind.fleck;
        if (top && y > h - 4 - Math.floor(hash(x, 5, z) * 2)) c = (night ? [0x2f7d6c, 0x2a7063, 0x379079] : [0x769438, 0x6b8834, 0x83a040])[Math.floor(hash(x, y, z) * 3)];
        if (last && y < h - 15 + hash(x, 1, z) * 3) c = [0x24262b, 0x33363d, 0x1a1b1f][Math.floor(hash(x, y, z) * 3)];
        c = shade(c, tone * (seam ? 0.62 : 1) * (0.95 + hash(x * 3, y * 5, z * 7) * 0.1));
        g.put(x, y, z, c, m);
      }
    }
  const clear = (x0, y0, x1, y1, deep) => {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = OUT; z > -deep; z--) g.del(x, y, z);
  };
  // A back wall, so a hole is a dark pocket and not a window.
  const back = (x0, y0, x1, y1, deep) => {
    for (let x = x0 - 1; x <= x1 + 1; x++)
      for (let y = y0 - 1; y <= y1 + 1; y++)
        for (let z = -deep; z <= 0; z++)
          if (z === -deep || x < x0 || x > x1 || y < y0 || y > y1) if (!g.get(x, y, z)) g.put(x, y, z, shade(kind.rock[0], 0.5));
  };
  for (const [x, y] of holes) {
    clear(x - 1, y - 1, x + 1, y + 1, 6);
    back(x - 1, y - 1, x + 1, y + 1, 6);
  }
  for (const [x, y, c] of ores) {
    clear(x - 2, y - 2, x + 2, y + 2, 1);
    back(x - 2, y - 2, x + 2, y + 2, 1);
    for (let i = -2; i <= 2; i++)
      for (let j = -2; j <= 2; j++) {
        const far = Math.abs(i) + Math.abs(j);
        if (far > 3 || (far === 3 && hash(x + i, y + j, index) > 0.6)) continue;
        const up = far < 2 ? 2 : far < 3 ? 1 : 0;
        for (let z = 0; z <= up; z++) g.put(x + i, y + j, z, mix(shade(c, 0.8 + hash(x + i, y + j, z) * 0.5), 0xffffff, z === 2 ? 0.28 : 0.06), z === up && far < 2 ? M.lamp : M.metal);
      }
    g.light(x, y, 4, c, night ? 1 : 0.7);
  }
  const b = new Builder(g);
  // The odd timber frame or crystal, so the way down is not all wall.
  if (!top && h > 9 && index % 4 === 1) {
    const wood = night ? [0x35525a, 0x2c464e] : [0x6b4a30, 0x5f4029];
    for (let x = 2; x < w - 2; x++) b.box(x, h - 4, 3, x, h - 3, 4, wood);
    for (const x of [8, w - 10]) b.box(x, 0, 3, x + 1, h - 5, 4, wood);
  }
  if (index % 5 === 3 || (night && index % 3 === 0 && !top))
    for (const [i, s] of [[0, 1], [1, 0.7]]) {
      const left = hash(index, i, 4) > 0.5;
      b.crystal(left ? 5 + i * 4 : w - 6 - i * 4, 7, 0, Math.min(h - 3, 7) * s, 1.3 * s, [left ? 0.2 : -0.2, 0.15], [0x1c6f7d, 0x4fd3cb, 0xd3fff0], 0.35);
    }
  if (top)
    for (let x = 2; x < w - 2; x++) {
      const k = hash(x, 77, 3);
      if (k > 0.8) b.box(x, h, 0, x, h + (k > 0.93 ? 1 : 0), 0, k > 0.93 ? (night ? 0xef8a8f : 0xe0b84c) : night ? 0x3f9a84 : 0x6f8236);
    }
  g.bakeLight();
  return g;
}

export function cage({ night }) {
  const g = new Grid(19, 26, 19, 9, 1, 9),
    b = new Builder(g);
  if (night) {
    // a crystal held in brass hoops
    b.crystal(0, 0, 3, 13, 2.6, [0, 0], [0x1c6f7d, 0x4fd3cb, 0xd3fff0], 0.1);
    b.cyl(0, 0, 4.6, 5, 5, 0xc79a52, M.metal, 3.6);
    b.cyl(0, 0, 4.6, 11, 11, 0xc79a52, M.metal, 3.6);
    for (const [x, w] of [[4, 0], [-4, 0], [0, 4], [0, -4]]) b.box(x, 5, w, x, 18, w, 0xa8732c, M.metal);
    b.cyl(0, 0, 4.2, 18, 19, 0xc79a52, M.metal);
    b.cyl(0, 0, 1.4, 20, 21, 0xa8732c, M.metal);
  } else {
    b.box(-6, 1, -5, 6, 2, 5, [0x9a6f45, 0x8b623b, 0xa97c50]);
    for (const x of [-6, 6]) for (const w of [-5, 5]) b.box(x, 3, w, x, 17, w, 0x565c64, M.metal);
    for (const h of [6, 17]) {
      for (const w of [-5, 5]) b.box(-6, h, w, 6, h, w, 0x7f878e, M.metal);
      for (const x of [-6, 6]) b.box(x, h, -5, x, h, 5, 0x7f878e, M.metal);
    }
    b.box(-7, 18, -6, 7, 19, 6, 0xd8a044, M.metal);
    b.box(-1, 20, -1, 1, 22, 1, 0x363b42, M.metal);
    b.box(-1, 13, -1, 1, 15, 1, 0xffb254, M.lamp);
    b.box(0, 16, 0, 0, 17, 0, 0x363b42);
    for (const [x, w] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) b.light(x, 14, w, 0xffb254, 1.6);
    b.box(-5, 3, -4, -2, 6, -1, 0x9a6f45);
    b.box(-5, 5, 0, -5, 5, 0, 0xc9962b);
  }
  g.bakeLight();
  return g;
}
