import { M, hash, noise, mix, shade, Builder, Grid } from "./voxels.js";
// Tiny dioramas for the ring. Facts (names, tiers, gates) come from packWorld.ts.
const mk = (f) => {
  const g = new Grid(27, 27, 27, 13, 13, 13),
    b = new Builder(g);
  f(b, (...a) => b.set(...a));
  return g;
};
const isle = (b, top, under, r = 9.4, h0 = -3) => {
  for (let y = 0; y < 7; y++)
    for (let x = -11; x <= 11; x++)
      for (let z = -11; z <= 11; z++) {
        const d = Math.hypot(x, z) + (noise(x * 0.4, y * 0.4, z * 0.4) - 0.5) * 3;
        if (d < r - y * y * 0.19) b.set(x, h0 - y, z, y === 0 ? top : under);
      }
};
const rnd = (n, f) => {
  for (let k = 0; k < n; k++)
    f(Math.round((hash(k, 1, 9) - 0.5) * 15), Math.round((hash(k, 2, 9) - 0.5) * 15), hash(k, 3, 9), k);
};
const G = {
  overworld: (b, S) => {
    isle(b, [0x8f9a4c, 0x9ba656], [0x8a6442, 0x958a77]);
    for (const [x, z, h] of [
      [-4, -3, 9],
      [3, -4, 6],
    ]) {
      b.walls(x - 2, -2, z - 2, x + 2, h - 3, z + 2, [0xb0a68f, 0x9d947f]);
      rnd(9, (i, j, r, k) => b.cut(x - 2 + (k % 5), h - 3 - (k % 3), z + 2 - (k % 2) * 4));
      for (let y = 0; y < h - 4; y += 3) S(x, y, z + 2, 0xffc46a, M.lamp);
    }
    for (let x = -8; x < 9; x++) S(x, -3, 3, [0x6c6a68, 0x747270]);
    b.box(5, -2, 5, 5, 0, 5, 0x6b4a30);
    b.ball(5, 2, 5, 2.4, [0xd98236, 0xe59a48], M.leaf);
    S(-5, -2, 6, 0x3f7f86);
    S(-4, -2, 6, 0xc9853a);
  },
  twilight: (b, S) => {
    isle(b, [0x2f6b60, 0x3a7a62], [0x4a3b38, 0x2b4147]);
    for (const [x, z, h, r] of [
      [-4, -4, 9, 5],
      [5, -2, 7, 4],
      [-1, 5, 4, 2.6],
      [-7, 3, 5, 2.8],
    ]) {
      b.box(x, -2, z, x + (r > 3.5 ? 1 : 0), h - 3, z + (r > 3.5 ? 1 : 0), [0x54413a, 0x42343a]);
      b.ball(x, h - 2, z, r, [0x3b7f5c, 0x2f6d56, 0x4a9068], M.leaf, 0.6, 1.6);
    }
    rnd(16, (x, z, r) => S(x, 0 + Math.round(r * 5), z, 0xffe08a, M.glow));
  },
  nether: (b, S) => {
    isle(b, [0x7a2e2b, 0x6a2726], [0x54201f, 0x6a2726]);
    rnd(70, (x, z, r) => {
      if (Math.hypot(x, z) < 9)
        b.box(x, -2, z, x, -2 + Math.round(r * r * 6), z, [0x7a2e2b, 0x8a3831, 0x5a2222]);
    });
    for (let z = -8; z <= 9; z++)
      for (let x = -1; x <= 1; x++) {
        for (let y = -2; y < 6; y++) b.cut(x, y, z);
        S(x, -3, z, x ? 0xff7a22 : 0xffb347, M.glow);
      }
    for (let y = -9; y < -3; y++) S(0, y, 9, 0xff8a2a, M.glow);
    for (let x = -7; x <= 7; x++)
      for (let z = -6; z <= -3; z++) S(x, Math.round(7 - x * x * 0.09), z, [0x5a2222, 0x6a2726]);
    b.box(-7, -2, -5, -6, 3, -4, 0x5a2222);
    b.box(6, -2, -5, 7, 3, -4, 0x5a2222);
  },
  "demon-dungeon": (b, S) => {
    isle(b, [0x3a3036, 0x453840], [0x2e272c, 0x3a3036]);
    for (let x = -7; x <= 7; x++)
      for (let z = -7; z <= 7; z++) {
        const wall =
          (x % 4 === 1 && z % 5 !== 0) ||
          (z % 5 === 2 && x % 4 !== 0) ||
          Math.max(Math.abs(x), Math.abs(z)) === 7;
        if (wall)
          for (let y = -2; y <= 1 + (Math.abs(x) === 7 && Math.abs(z) === 7 ? 4 : 0); y++)
            S(x, y, z, [0x5a444c, 0x4c3a42]);
        else if (hash(x, 1, z) > 0.8) S(x, -3, z, 0xd0303a, M.lamp);
      }
    b.cyl(0, 0, 2, -2, -1, 0x2e272c);
    b.cyl(0, 0, 1, -1, -1, 0xe0303a, M.glow);
    b.box(0, 1, 0, 0, 3, 0, 0xff5a50, M.glow);
  },
  "deeper-down": (b) => {
    isle(b, [0x3b3f48, 0x474c57], [0x2d3038, 0x3b3f48]);
    const C = [
      [0x2f8fd0, 0x9fe0ff],
      [0xe0559a, 0xffc0dc],
      [0xf0c040, 0xfff0b0],
      [0xeeeeee, 0xffffff],
      [0x30333c, 0x6a7080],
    ];
    for (const [x, z, k, h] of [
      [-5, -4, 0, 9],
      [0, -6, 1, 7],
      [5, -3, 2, 8],
      [-2, 2, 3, 5],
      [4, 4, 0, 4],
      [-7, 2, 4, 6],
      [7, 1, 1, 4],
    ])
      for (let y = 0; y < h; y++)
        b.cyl(
          x,
          z,
          y > h - 3 ? 0.5 : h > 6 ? 1.4 : 1,
          y - 2,
          y - 2,
          mix(...C[k], y / h),
          k === 4 ? M.metal : M.lamp,
        );
  },
  otherside: (b, S) => {
    isle(b, [0x0f3540, 0x123f49], [0x0c2730, 0x0a2028]);
    rnd(50, (x, z) => {
      if (Math.hypot(x, z) < 8.5) S(x, -3, z, 0x35d6d0, M.lamp);
    });
    for (const [x, z, h] of [
      [-5, -3, 9],
      [4, -5, 11],
      [6, 3, 5],
      [-3, 5, 4],
    ]) {
      b.box(x, -2, z, x, h - 3, z, [0x0f3540, 0x174a55]);
      for (const [i, j] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        b.set(x + i, h - 3, z + j, 0x174a55);
        b.set(x + 2 * i, h - 2, z + 2 * j, 0x9ff5e8, M.glow);
      }
    }
    b.walls(-2, -2, -1, 2, 4, 0, [0x2a3a42, 0x34464e]);
    b.clear(-1, -2, -1, 1, 3, 0);
    for (let y = -2; y <= 3; y++)
      for (let x = -1; x <= 1; x++) S(x, y, -1, (x + y) & 1 ? 0x1e8f98 : 0x35d6d0, M.lamp);
  },
  "the-end": (b, S) => {
    isle(b, [0xe2dfa6, 0xd6d398], [0xcfcb8e, 0xbdb97e]);
    for (const [x, z, h] of [
      [-6, -2, 10],
      [-1, -6, 13],
      [5, -4, 11],
      [6, 3, 7],
    ]) {
      b.cyl(x, z, 1.2, -2, h - 3, [0x2b2438, 0x352c46]);
      S(x, h - 2, z, 0xffd0f0, M.glow);
    }
    for (const [x, z, h] of [
      [-3, 4, 5],
      [2, 1, 6],
    ]) {
      b.box(x, -2, z, x, h - 3, z, 0x8a6a90);
      b.box(x - 1, h - 3, z, x + 1, h - 3, z, 0x8a6a90);
      S(x - 1, h - 2, z, 0xe8d0f0);
      S(x + 1, h - 2, z, 0xe8d0f0);
    }
  },
  starlight: (b, S) => {
    isle(b, [0x9fc0dd, 0xb4d0e6], [0x3c5a86, 0x324b74]);
    for (const [x, z, h] of [
      [-5, -3, 8],
      [4, -5, 10],
      [3, 4, 5],
    ]) {
      b.box(x, -2, z, x, h - 4, z, 0x33446a);
      b.ball(x, h - 2, z, h * 0.33, [0x6f9fe0, 0x5a88cc, 0x88b4ee], M.leaf, 0.7, 1.2);
    }
    rnd(22, (x, z, r) => S(x, Math.round(r * 13), z, 0xf2f8ff, M.glow));
  },
  conservatory: (b, S) => {
    isle(b, [0x6d9a5a, 0x5d8a50], [0x8d8880, 0x7b766f]);
    for (let x = -7; x <= 7; x++)
      for (let z = -7; z <= 7; z++)
        for (let y = 0; y <= 7; y++) {
          const d = Math.hypot(x, y, z);
          if (Math.abs(d - 7) < 0.5 && (x % 3 === 0 || z % 3 === 0 || y === 0)) S(x, y - 2, z, 0xeee6d0);
        }
    for (const [x, z, c] of [
      [0, 0, 0x2f8fd0],
      [3, 2, 0xe0559a],
      [-3, 2, 0xf0c040],
      [1, -3, 0xffffff],
    ]) {
      b.box(x, -2, z, x, 0, z, 0x5b7a48);
      b.ball(x, 1, z, 1, c, M.lamp);
    }
  },
  "hbm-orbit": (b, S) => {
    b.cyl(0, 0, 2, -7, 7, [0xd9dcdc, 0xc6caca]);
    b.box(-11, -1, 0, 11, 1, 0, null);
    for (const s of [-1, 1]) {
      for (let x = 4; x <= 11; x++)
        for (let y = -3; y <= 3; y++) S(s * x, y, 0, x % 3 === 0 || y === 0 ? 0xc79a52 : 0x2f5f9a, M.metal);
      b.box(s * 3, 0, 0, s * 3, 0, 0, 0x7f868a);
    }
    for (let k = 0; k < 40; k++) {
      const a = (k / 40) * 6.283;
      for (const z of [0, 1])
        S(Math.cos(a) * 6, 5 + z, Math.sin(a) * 6, k % 4 ? 0xe6e8e6 : 0xffc873, k % 4 ? 0 : M.lamp);
    }
    b.line(-6, 5, 0, 6, 5, 0, 0x9aa2a6);
    b.line(0, 5, -6, 0, 5, 6, 0x9aa2a6);
    b.box(0, 8, 0, 0, 11, 0, 0x9aa2a6);
    S(0, 12, 0, 0xff5a40, M.glow);
  },
};
// The planetary bodies are round, cratered and differ by ground, sea and haze.
const planet = (r, cols, o = {}) =>
  mk((b, S) => {
    const cr = Array.from({ length: o.craters ?? 7 }, (_, k) => {
      const y = 1 - 2 * hash(k, 5, r),
        q = Math.sqrt(1 - y * y),
        a = hash(k, 6, r) * 6.283;
      return [Math.cos(a) * q, y, Math.sin(a) * q, 0.2 + hash(k, 7, r) * 0.25];
    });
    for (let x = -12; x <= 12; x++)
      for (let y = -12; y <= 12; y++)
        for (let z = -12; z <= 12; z++) {
          const d = Math.hypot(x, y, z) || 1,
            n = noise(x * 0.28 + 5, y * 0.28 + r, z * 0.28);
          let R = r + (n - 0.5) * (o.rough ?? 1.6),
            c = cols[n > 0.55 ? 1 : 0],
            m = 0;
          for (const [i, j, k, s] of cr) {
            const q = Math.hypot(x / d - i, y / d - j, z / d - k);
            if (q < s) {
              R -= 0.9;
              c = shade(cols[0], 0.8);
            } else if (q < s + 0.1) c = shade(cols[1], 1.12);
          }
          if (o.sea && n < 0.6) {
            c = o.sea;
            m = M.water;
            R = r;
          }
          if (o.lava && Math.abs(n - 0.5) < 0.035) {
            c = 0xff8a2a;
            m = M.glow;
          }
          if (o.cap && Math.abs(y) > r * 0.78) c = 0xf0f4f2;
          if (o.band) c = cols[Math.floor((y + 20 + n * 2) / 2) % cols.length];
          if (d <= R && d > R - 2.2) S(x, y, z, c, m);
          if (o.cloud && d > r + 1 && d < r + 2.1 && noise(x * 0.3, y * 0.7 + 40, z * 0.3) > 0.66)
            S(x, y, z, o.cloud);
        }
  });
const P = {
  "hbm-mun": [8.6, [0x8f8e8a, 0xa9a7a1], { craters: 12 }],
  "hbm-minmus": [5.6, [0x9fd8c4, 0xc4eedd], { craters: 2, rough: 2.6 }],
  "hbm-duna": [8.2, [0xb5532f, 0xcf7142], { cap: 1, craters: 5 }],
  "hbm-ike": [6.2, [0x6b6a6c, 0x7d7b7c], { craters: 9, rough: 2.4 }],
  "hbm-dres": [6.8, [0x8c7f72, 0xa3968a], { craters: 10 }],
  "hbm-eve": [9.4, [0x5a3f78, 0x745496], { sea: 0x3d2a5a, cloud: 0xb9a2d0, craters: 0 }],
  "hbm-laythe": [8.4, [0xcdbb86, 0xb5a46f], { sea: 0x2f6fa8, cloud: 0xf0f4f2, cap: 1, craters: 0 }],
  "hbm-moho": [6.6, [0x6a4a3a, 0x83604a], { lava: 1, craters: 6 }],
  "hbm-tekto": [8.4, [0xb08a3a, 0xc9a04a], { cloud: 0xe6c878, craters: 2 }],
  "hbm-thatmo": [7, [0xbfd6de, 0xe2eef0], { craters: 4, rough: 2.8 }],
};
export function diorama(id) {
  const g = P[id] ? planet(...P[id]) : mk(G[id] ?? G.overworld),
    out = [];
  for (let z = 1; z < 26; z++)
    for (let y = 1; y < 26; y++)
      for (let x = 1; x < 26; x++) {
        const i = x + y * g.Y + z * g.Z,
          c = g.col[i];
        if (c && [1, -1, g.Y, -g.Y, g.Z, -g.Z].some((d) => !g.col[i + d])) {
          let o = 0;
          for (const d of [g.Y, g.Y + 1, g.Y - 1, g.Y + g.Z, g.Y - g.Z]) if (g.col[i + d]) o++;
          const m = (c >>> 24) - 1;
          out.push([
            x - 13,
            y - 13,
            z - 13,
            shade(c & 0xffffff, 1 - o * 0.075),
            m === M.glow ? 1 : m === M.lamp ? 0.55 : 0,
          ]);
        }
      }
  return out;
}
