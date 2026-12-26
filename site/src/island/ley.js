import { M, hash, noise, shade, mix, Builder } from "./voxels.js";
import { coast, BASE } from "./terrain.js";
import { part, sight } from "./lead.js";
const SIGHT = [
  [-25, -23, 118],
  [23, -21, -72],
  [-23, 21, 45],
  [23, 20, -45],
  [29, -3, -26],
  [1, 22, -14],
  [3, 35, -12],
];

const STONE = [0x3d4f5a, 0x354650, 0x465965],
  STONED = [0x2a3843, 0x25323c],
  PALE = [0x9fb4b4, 0x8fa5a7, 0xaec1bf];
const MOSS = [0x2f6b60, 0x2a6158, 0x35776a],
  SOIL = [0x2b4147, 0x263a41],
  WOOD = [0x5f4a40, 0x54413a],
  WOODD = [0x42343a, 0x3a2e35];
const LAN = 0xffb765,
  FLOW = 0x63f0d4,
  GOLD = 0xf0a454;
const CRY = [0x1c6f7d, 0x4fd3cb, 0xd3fff0],
  BLUE = [0x26418a, 0x5e93e6, 0xd3ecff],
  ROSE = [0x8a3c58, 0xef8a8f, 0xffe0cf];

// [x0,w0,x1,w1] footprints, w toward the viewer when this side is up
export const LEY_PADS = [
  [-17, -20, 17, 12],
  [-36, -34, -14, -15],
  [14, -33, 33, -16],
  [-33, 12, -13, 30],
  [-11, 15, 11, 29],
  [13, 12, 33, 29],
  [20, -9, 38, 7],
  [-9, 30, 11, 41],
];
const inP = (x, w, m) =>
  LEY_PADS.some((p) => x >= p[0] - m && x <= p[2] + m && w >= p[1] - m && w <= p[3] + m);

// Leyline rivers as polylines, source (0,0) outward. First one meets the lead river at the rim.
const RIVERS = [
  [
    [-12, 0],
    [-22, -4],
    [-30, 3],
    [-39, -1],
    [-54, -2],
  ],
  [
    [12, 2],
    [18, 9],
    [28, 9],
    [38, 9],
    [44, 3],
  ],
  [
    [-3, 11],
    [-12, 13],
    [-12, 24],
    [-13, 34],
    [-18, 40],
    [-20, 56],
  ],
  [
    [4, 12],
    [12, 14],
    [12, 28],
    [16, 36],
    [26, 40],
    [32, 50],
  ],
  [
    [2, -20],
    [6, -28],
    [2, -38],
    [8, -56],
  ],
];
export const riverPaths = RIVERS;

export function buildLey(g) {
  const b = new Builder(g, -1, BASE),
    S = (...a) => b.set(...a);
  // distance to river + arclength
  const pts = [];
  for (const r of RIVERS) {
    let L = 0;
    for (let k = 0; k + 1 < r.length; k++) {
      const [ax, aw] = r[k],
        [bx, bw] = r[k + 1],
        n = Math.ceil(Math.hypot(bx - ax, bw - aw) * 1.5);
      for (let i = 0; i < n; i++) {
        const t = i / n;
        pts.push([
          ax + (bx - ax) * t + Math.sin((L + i / 1.5) * 0.35) * 1.1,
          aw + (bw - aw) * t + Math.cos((L + i / 1.5) * 0.3) * 1.1,
          L + i / 1.5,
        ]);
      }
      L += n / 1.5;
    }
  }
  const riv = new Map();
  for (const [x, w, l] of pts)
    for (let i = -4; i <= 4; i++)
      for (let j = -4; j <= 4; j++) {
        const X = Math.round(x) + i,
          W = Math.round(w) + j,
          d = Math.hypot(X - x, W - w),
          k = X + "," + W;
        if (!riv.has(k) || riv.get(k)[0] > d) riv.set(k, [d, l]);
      }

  const free = [];
  for (let x = -56; x <= 56; x++)
    for (let w = -56; w <= 56; w++) {
      const r = Math.hypot(x, w),
        a = Math.atan2(-w, x),
        R = coast(a);
      if (r > R || !b.has(x, 0, w)) continue;
      const rv = riv.get(x + "," + w),
        cd = Math.hypot(x, w + 4);
      if (rv && rv[0] < 1.9 && cd > 13) {
        b.cut(x, 0, w);
        S(x, -1, w, rv[0] < 0.9 ? 0x9dffe6 : FLOW, M.ley, Math.round(rv[1] * 4) & 255);
        if ((x + w) % 2 === 0) b.light(x, 0, w, 0x5fdcc8, 0.5);
        if (r > R - 1.8)
          for (let k = 2; k < 9; k++)
            if (hash(w, k, x) > 0.1 * k) {
              S(x, -k, w, FLOW, M.ley, (Math.round(rv[1] * 4) + k * 5) & 255);
            }
        continue;
      }
      const bank = rv && rv[0] < 3.1;
      if (bank) {
        S(x, 0, w, PALE[Math.floor(hash(x, 0, w) * 3)]);
        continue;
      }
      if (inP(x, w, 1) || x > 41) {
        S(x, 0, w, MOSS);
        if (hash(x, 2, w) > 0.97) S(x, 1, w, [0x4fa58f, 0x78e0c8]);
        continue;
      }
      const n = noise(x * 0.08 + 17, 5, w * 0.08 + 9),
        hg = Math.max(0, Math.round((n - 0.4) * 12 * Math.min(1, (R - r) / 6)));
      for (let h = 0; h <= hg; h++) S(x, h, w, h === hg ? MOSS : hg - h < 2 ? SOIL : STONE);
      if (hash(x, 5, w) > 0.95) S(x, hg + 1, w, [0x4fa58f, 0x7be8d0, 0x3f8a7c, 0xef9a94]);
      free.push([x, hg, w, r]);
    }
  for (let k = 0; k < 900; k++) {
    const a = (k / 900) * Math.PI * 2,
      r = coast(-a) - 0.4,
      x = Math.round(Math.cos(a) * r),
      w = Math.round(Math.sin(a) * r),
      l = Math.floor(noise(k * 0.07, 8, 1) ** 1.5 * 8 * (0.4 + hash(k, 8, 1) * 0.7));
    if (b.has(x, 0, w))
      for (let h = 1; h <= l; h++)
        S(x, -h, w, h === l && l > 3 ? 0x7be8d0 : [0x2a6158, 0x347265], h === l && l > 3 ? M.lamp : 0);
  }

  // --- crystal citadel --------------------------------------------------------
  const cx = 0,
    cw = -4;
  for (let t = 0; t < 5; t++) {
    const r = 15 - t * 2.1;
    b.cyl(cx, cw, r, t, t, t % 2 ? STONED : STONE);
    for (let k = 0; k < 90; k++) {
      const a = (k / 90) * 6.283;
      if (k % 6 === 0) S(cx + Math.cos(a) * r, t + 1, cw + Math.sin(a) * r, PALE);
    }
  }
  // grand stair
  for (let s = 0; s < 6; s++) b.box(-3, 0, 12 - s * 1 - 1, 3, s, 12 - s - 1, PALE);
  for (let s = 0; s < 6; s++) for (const x of [-4, 4]) b.box(x, 0, 11 - s, x, s + 1, 11 - s, STONED);
  // keep
  const tower = (x, w, r, h0, h1, wins, roof, rl) => {
    for (let h = h0; h <= h1; h++)
      b.cyl(
        x,
        w,
        h === h1 || h === h0 ? r + 0.7 : r,
        h,
        h,
        h === h1 ? PALE : h % 7 === 0 ? PALE : STONE,
        0,
        r - 1.5,
      );
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 6.283;
      if (k % 2)
        b.box(
          Math.round(x + Math.cos(a) * (r + 0.7)),
          h1 + 1,
          Math.round(w + Math.sin(a) * (r + 0.7)),
          Math.round(x + Math.cos(a) * (r + 0.7)),
          h1 + 1,
          Math.round(w + Math.sin(a) * (r + 0.7)),
          PALE,
        );
    }
    for (const [h, a] of wins)
      for (let y = 0; y < 3; y++) {
        const X = Math.round(x + Math.cos(a) * r),
          W = Math.round(w + Math.sin(a) * r);
        b.lamp(X, h + y, W, y === 2 ? 0xff9f4a : LAN, 0.75);
      }
    if (roof) b.crystal(x, w, h1 + 1, rl, r * 0.82, [0, 0], roof, 0.5);
  };
  const HP = Math.PI / 2;
  tower(
    0,
    -4,
    7,
    5,
    19,
    [
      [8, HP],
      [8, HP - 0.6],
      [8, HP + 0.6],
      [13, HP],
      [13, HP - 0.5],
      [13, HP + 0.5],
      [10, 0],
      [10, Math.PI],
      [14, 0.3],
      [14, Math.PI - 0.3],
      [10, -HP],
    ],
    null,
  );
  b.box(-2, 5, 3, 2, 10, 3, GOLD, M.metal);
  b.box(-1, 5, 3, 1, 9, 4, null);
  b.clear(-1, 5, 3, 1, 9, 4);
  for (let h = 5; h <= 9; h++) for (let x = -1; x <= 1; x++) b.lamp(x, h, 2, h > 8 ? 0xffd9a0 : 0xffb765, 1);
  b.crystal(0, -4, 18, 29, 5.2, [0.02, 0], CRY, 0.4);
  b.crystal(-4, -2, 18, 15, 2.6, [-0.2, 0.1], CRY, 0.5);
  b.crystal(4, -3, 18, 18, 2.8, [0.17, 0.08], CRY, 0.5);
  b.crystal(1, -9, 18, 14, 2.6, [0.05, -0.22], CRY, 0.5);
  b.crystal(1, 1, 18, 9, 1.8, [0.05, 0.22], CRY, 0.45);
  for (const [x, w, r, h, l] of [
    [-11, 3, 2.8, 13, 9],
    [11, 3, 2.8, 15, 10],
    [-11, -11, 3, 18, 11],
    [11, -11, 3, 16, 12],
    [-7, 6, 1.8, 8, 6],
    [7, 6, 1.8, 8, 6],
  ])
    tower(
      x,
      w,
      r,
      0,
      h,
      [
        [Math.max(4, h - 5), HP],
        [Math.max(3, h - 10), HP],
        [h - 5, x < 0 ? Math.PI : 0],
        [h - 5, -HP],
      ],
      CRY,
      l,
    );
  // flying arches
  for (const [x, w] of [
    [-11, 3],
    [11, 3],
    [-11, -11],
    [11, -11],
  ])
    for (let k = 0; k <= 12; k++) {
      const t = k / 12,
        X = x * (1 - t * 0.55),
        W = w + (cw - w) * t * 0.55,
        h = 10 + Math.round(Math.sin(t * Math.PI * 0.7) * 4);
      S(X, h, W, PALE);
      S(X, h - 1, W, STONED);
      if (k % 4 === 2) b.lamp(Math.round(X), h - 2, Math.round(W), LAN, 0.8);
    }

  // --- orrery (automation) -------------------------------------------------------
  b.cyl(-25, -24, 9, 0, 0, STONE);
  b.cyl(-25, -24, 7, 1, 1, PALE);
  b.cyl(-25, -24, 5, 2, 2, STONED);
  b.cyl(-25, -24, 2, 3, 6, GOLD, M.metal);
  b.cyl(-25, -24, 1, 7, 9, GOLD, M.metal);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * 6.283 + 0.39,
      x = Math.round(-25 + Math.cos(a) * 8.6),
      w = Math.round(-24 + Math.sin(a) * 8.6),
      h = [9, 9, 4, 9, 7, 9, 9, 3][k];
    b.box(x, 1, w, x + 1, h, w + 1, PALE);
    if (h > 8) {
      b.box(x - 1, h + 1, w - 1, x + 2, h + 1, w + 2, STONE);
    }
    b.lamp(x, 1, w + 2, LAN, 0.7);
  }

  // --- watch post, cannon, dragon perch (firearms) ----------------------------------
  b.cyl(24, -24, 8, 0, 0, STONE);
  for (let h = 1; h <= 17; h++)
    for (let k = 0; k < 40; k++) {
      const a = (k / 40) * 6.283,
        lim = 17 - Math.max(0, Math.sin(a + 2.4)) * 11 + hash(k, 1, 1) * 2;
      if (h < lim)
        for (const r of [4.6, 5.2])
          S(24 + Math.cos(a) * r, h, -26 + Math.sin(a) * r, h % 6 === 0 ? PALE : STONE);
    }
  for (let h = 4; h <= 6; h++) {
    b.lamp(24, h, -21, LAN, 0.8);
    b.lamp(20, h + 4, -24, LAN, 0.6);
  }
  b.cyl(24, -26, 4.4, 9, 9, WOOD);
  b.box(31, 1, -21, 32, 3, -14, 0x8a5f42);
  b.line(31, 4, -20, 31, 7, -10, 0x8796a2, M.metal, 1);
  b.box(30, 3, -21, 33, 6, -19, 0x8796a2, M.metal);
  b.box(30, 6, -10, 33, 9, -9, GOLD, M.metal);
  for (const x of [29, 34])
    for (let i = -3; i <= 3; i++)
      for (let j = -2; j <= 3; j++) {
        const d = Math.hypot(i, j);
        if (d < 3.3 && (d > 2.1 || d < 1 || !i || !j)) b.set(x, 3 + j, -16 + i, d < 1 ? GOLD : 0xa87850);
      }
  b.light(35, 6, -13, 0xffb765, 1.6);
  for (const [x, w] of [
    [34, -10],
    [35, -10],
    [34, -9],
  ])
    b.set(x, 1, w, 0x7d8c98, M.metal);
  b.set(34, 2, -10, 0x7d8c98, M.metal);
  b.box(27, 1, -13, 28, 3, -12, 0x8a5f42);
  b.box(30, 1, -12, 31, 2, -11, 0x8a5f42);
  for (let h = 2; h <= 6; h++) for (const w of [-27, -26, -25]) b.lamp(29, h, w, h > 5 ? 0xff9f4a : LAN, 1);
  for (const h of [11, 12, 13]) b.lamp(29, h, -26, LAN, 0.9);
  b.lamp(33, 1, -26, 0xff8a3c, 2, M.glow);
  b.lamp(33, 2, -26, 0xffc36a, 1.6, M.glow);
  for (const [x, w] of [
    [32, -26],
    [34, -26],
    [33, -25],
    [33, -27],
  ])
    S(x, 1, w, STONED);

  // --- sword in the arena (combat) ---------------------------------------------------
  const ax = -23,
    aw = 21;
  b.cyl(ax, aw, 9.4, 0, 0, STONED);
  b.cyl(ax, aw, 8.2, 0, 0, (x, h, w) => {
    const d = Math.hypot(x - ax, w - aw);
    return Math.abs(d - 6) < 0.6
      ? 0x74e9d3
      : d < 3.4
        ? 0x9fb4b4
        : [0x3d4f5a, 0x465965][Math.floor(hash(x >> 1, 0, w >> 1) * 2)];
  });
  for (let k = 0; k < 44; k++) {
    const a = (k / 44) * 6.283;
    if (k % 4 === 0) b.light(ax + Math.cos(a) * 6, 1, aw + Math.sin(a) * 6, 0x58ddc6, 0.5);
  }
  for (let h = 1; h <= 3; h++) b.cyl(ax, aw, 3.4 - h * 0.7, h, h, STONE);
  for (let h = 4; h <= 17; h++) {
    b.box(ax - 1, h, aw, ax + 1, h, aw, h % 1 === 0 ? [0xa9c4c8, 0x9ab6bb] : 0, M.metal);
    if (h % 3 !== 0 && h > 5) {
      b.lamp(ax, h, aw, 0x8ffbe5, 0.8, M.glow);
      S(ax, h, aw, 0x8ffbe5, M.glow);
    }
  }
  b.box(ax - 4, 18, aw - 1, ax + 4, 19, aw + 1, GOLD, M.metal);
  b.box(ax - 5, 17, aw, ax - 4, 18, aw, GOLD, M.metal);
  b.box(ax + 4, 17, aw, ax + 5, 18, aw, GOLD, M.metal);
  b.box(ax, 20, aw, ax, 24, aw, 0x7a3b45);
  b.ball(ax, 25, aw, 1, GOLD, M.metal);
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * 6.283 + 0.2,
      x = Math.round(ax + Math.cos(a) * 9.4),
      w = Math.round(aw + Math.sin(a) * 9.4),
      h = 3 + Math.floor(hash(k, 4, 4) * 7);
    b.box(x, 1, w, x + 1, h, w + 1, PALE);
    if (h < 6) b.lamp(x, h + 1, w, 0xff9a48, 1.3, M.glow);
  }
  for (const [x, w, l] of [
    [-17, 27, 4],
    [-29, 16, 3],
    [-28, 27, 3],
  ]) {
    b.box(x, 1, w, x, l, w, 0xa9c4c8, M.metal);
    b.box(x - 1, l, w, x + 1, l, w, GOLD, M.metal);
    b.box(x, l + 1, w, x, l + 1, w, 0x7a3b45);
  }

  // --- cottage & glowing terraces (farming) ----------------------------------------------
  for (let t = 0; t < 3; t++)
    for (let x = -10; x <= 1; x++)
      for (let w = 16 + t * 4; w <= 19 + t * 4; w++) {
        const h = 3 - t;
        for (let y = 1; y < h; y++) S(x, y, w, STONE);
        S(x, h - (h > 0 ? 1 : 0), w, SOIL);
        if (w === 19 + t * 4) {
          S(x, h - 1, w, PALE);
          continue;
        }
        if ((x + 10) % 3 < 2 && hash(x, 3, w) > 0.15) {
          const cc = [
            [0x6fd9a8, 0x4fb98e],
            [0xf0b765, 0xe0a24f],
            [0xef8a8f, 0xd97480],
          ][t];
          S(x, h, w, 0x3f8a7c);
          S(x, h + 1, w, cc, hash(x, 4, w) > 0.5 ? M.lamp : 0);
          if (hash(x, 6, w) > 0.75) b.light(x, h + 2, w, cc[0], 0.6);
        }
      }
  b.walls(4, 1, 17, 11, 6, 24, [0xb0a58c, 0xa4997f]);
  for (const [x, w] of [
    [4, 17],
    [11, 17],
    [4, 24],
    [11, 24],
    [7, 24],
    [8, 24],
  ])
    b.box(x, 1, w, x, 6, w, WOODD);
  b.box(4, 4, 24, 11, 4, 24, WOODD);
  for (let i = 0; i <= 5; i++) {
    b.box(2 + i, 6 + i, 15, 3 + i, 6 + i, 26, [0x7a5c4e, 0x6c5146]);
    b.box(12 - i, 6 + i, 15, 13 - i, 6 + i, 26, [0x7a5c4e, 0x6c5146]);
    for (const w of [17, 24]) b.box(4 + i, 7 + i, w, 11 - i, 7 + i, w, [0xb0a58c, 0xa4997f]);
  }
  b.box(7, 1, 25, 8, 3, 25, 0x7a3b45);
  for (const x of [5, 6, 9, 10]) b.lamp(x, 3, 24, LAN, 0.9);
  b.lamp(7, 8, 24, LAN, 0.8);
  for (const w of [19, 20, 22]) b.lamp(4, 3, w, LAN, 0.7);
  b.box(10, 8, 19, 11, 14, 20, STONE);
  for (let x = -9; x <= 3; x += 4) {
    b.box(x, 1, 28, x, 5, 28, WOODD);
    b.lamp(x, 6, 28, LAN, 1);
  }
  for (let x = -9; x <= 3; x++)
    if (x % 4 !== 3) S(x, 5 - (Math.abs(((x + 9) % 4) - 2) < 1 ? 1 : 0), 28, WOODD);

  // --- rune circle for the grimoire (magic) -------------------------------------------------
  b.cyl(23, 20, 8.6, 0, 0, STONE);
  b.cyl(23, 20, 7, 1, 1, PALE);
  for (let k = 0; k < 120; k++) {
    const a = (k / 120) * 6.283,
      x = Math.round(23 + Math.cos(a) * 5.6),
      w = Math.round(20 + Math.sin(a) * 5.6);
    S(x, 1, w, 0x8ffbe5, M.ley, (k * 6) & 255);
    if (k % 10 === 0) b.light(x, 2, w, 0x58ddc6, 0.9);
  }
  for (let k = -5; k <= 5; k++) {
    S(23 + k, 1, 20 + Math.round(k * 0.5), 0x8ffbe5, M.ley, (k * 9) & 255);
    S(23 + k, 1, 20 - Math.round(k * 0.5), 0x8ffbe5, M.ley, (k * 9) & 255);
    S(23, 1, 20 + k, 0x8ffbe5, M.ley, (k * 9) & 255);
  }
  b.cyl(23, 20, 1.4, 2, 3, GOLD, M.metal);
  b.light(23, 7, 20, 0xffe0a8, 1.5);
  for (const [x, w] of [
    [15, 14],
    [31, 14],
    [31, 27],
    [15, 27],
  ]) {
    b.box(x, 1, w, x, 5, w, STONED);
    b.lamp(x, 6, w, 0x9ffbe6, 1.2, M.glow);
    S(x, 7, w, GOLD, M.metal);
  }
  // bookshelves half sunk in moss
  for (const [x, w, l] of [
    [17, 11, 6],
    [27, 11, 5],
  ]) {
    b.box(x, 1, w, x + l, 6, w + 1, WOODD);
    for (let i = 1; i < l; i++)
      for (const h of [2, 3, 5]) S(x + i, h, w + 1, [0x7a3b45, 0x3f8a8a, 0xc79a52, 0x9fb4b4, 0x2f5f7a]);
  }

  // --- vault shrine (storage) -------------------------------------------------------------
  for (let t = 0; t < 3; t++) b.box(22 + t, t, -9 + t, 36 - t, t, 6 - t, t % 2 ? STONED : STONE);
  b.box(24, 3, -6, 34, 10, -4, STONED);
  b.box(23, 11, -7, 35, 11, -3, PALE);
  b.box(25, 12, -6, 33, 12, -4, STONE);
  for (let r = 0; r < 2; r++)
    for (let k = 0; k < 4; k++) {
      const x = 25 + k * 2 + (k > 1 ? 1 : 0),
        h = 4 + r * 3;
      b.box(x, h, -3, x + 1, h + 1, -3, GOLD, M.metal);
      b.lamp(x + (k % 2), h, -3, hash(k, r, 1) > 0.3 ? 0x7fb6ff : 0xffb765, 0.6, M.lamp);
    }
  b.crystal(29, -5, 12, 11, 2, [0, 0], BLUE, 0.35);
  b.crystal(25, -5, 12, 6, 1.2, [-0.12, 0], BLUE, 0.35);
  b.crystal(33, -5, 12, 7, 1.3, [0.12, 0], BLUE, 0.35);
  for (const [x, w] of [
    [23, 4],
    [35, 4],
  ]) {
    b.box(x, 1, w, x, 4, w, STONED);
    b.crystal(x, w, 5, 4, 0.8, [0, 0], BLUE, 0.2);
  }

  // --- altar (install) --------------------------------------------------------------------
  b.box(-8, 0, 31, 10, 0, 40, STONE);
  b.box(-7, 1, 32, 9, 1, 39, PALE);
  for (let x = -7; x <= 9; x++)
    for (const w of [32, 39])
      if (x % 2) {
        S(x, 1, w, FLOW, M.ley, (x * 8) & 255);
        b.light(x, 2, w, 0x4fe6cc, 0.5);
      }
  b.box(-7, 2, 33, -5, 7, 33, STONED);
  b.box(-8, 8, 32, -4, 8, 34, PALE);
  b.lamp(-6, 7, 34, LAN, 1.2);
  b.box(-7, 2, 34, -5, 4, 35, WOODD);
  b.box(-7, 5, 34, -5, 5, 35, 0xe8dcc0);
  b.crystal(-7, 37, 2, 7, 1.2, [0, 0], CRY, 0.3);

  // --- twilight trees, mushrooms, crystals ----------------------------------------------------
  const tree = (x, h, w, big) => {
    const s = hash(x, 7, w),
      pal =
        s < 0.46
          ? [0x3fae9e, 0x35998e, 0x55c4ae]
          : s < 0.8
            ? [0x2f7f92, 0x276f84, 0x3d95a5]
            : [0xe88a86, 0xd87478, 0xf4a59a];
    const H0 = big ? 13 : 7,
      lx = (hash(x, 1, w) - 0.5) * 4,
      lw = (hash(x, 2, w) - 0.5) * 4;
    for (let y = 1; y <= H0; y++) {
      const t = y / H0,
        X = x + lx * t * t,
        W = w + lw * t * t;
      S(X, h + y, W, WOODD);
      if (big) {
        S(X + 1, h + y, W, WOODD);
        if (y < 4) {
          S(X, h + y, W + 1, WOODD);
          S(X - 1, h + 1, W, WOODD);
        }
      }
    }
    const X = Math.round(x + lx),
      W = Math.round(w + lw),
      R = big ? 5.6 : 3.2;
    b.ball(X, h + H0 + 1, W, R, pal, M.leaf, 0.5, 1.8);
    b.ball(X + (big ? 3 : 1), h + H0 + (big ? 4 : 2), W - 1, R * 0.62, pal, M.leaf, 0.6, 1.4);
    if (big) b.ball(X - 4, h + H0 - 1, W + 2, 3, pal, M.leaf, 0.6, 1.2);
    for (let k = 0; k < (big ? 9 : 3); k++) {
      const a = k * 2.4,
        q = R * 0.75,
        vx = Math.round(X + Math.cos(a) * q),
        vw = Math.round(W + Math.sin(a) * q),
        l = 2 + Math.floor(hash(k, x, w) * 4);
      let y = h + H0 + 1;
      while (y > h && b.has(vx, y, vw)) y--;
      for (let i = 0; i < l; i++)
        if (y - i > h + 1 && !b.has(vx, y - i, vw))
          S(vx, y - i, vw, i === l - 1 ? shade(pal[2], 1.25) : pal[1], i === l - 1 ? M.glow : 0);
      if (k % 3 === 0 && y - l > h) b.light(vx, y - l, vw, pal[2], 1);
    }
  };
  const shroom = (x, h, w) => {
    const H0 = 3 + Math.floor(hash(x, 3, w) * 6);
    for (let y = 1; y <= H0; y++) S(x, h + y, w, [0xcfd8c8, 0xbfcabb]);
    const c = hash(x, 9, w) > 0.5 ? [0xef8a7f, 0xe07568] : [0x4cc0c8, 0x3fa9b4];
    b.cyl(x, w, 2.6, h + H0 + 1, h + H0 + 1, c);
    b.cyl(x, w, 1.6, h + H0 + 2, h + H0 + 2, c);
    for (const [i, j] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      S(x + i, h + H0, w + j, 0xffe3b0, M.lamp);
    }
    b.light(x + 1, h + H0 - 1, w + 1, 0xffd9a0, 0.8);
  };
  const used = [];
  let k = 0;
  for (const [x, h, w, r] of free
    .map((f) => [f, hash(f[0], 21, f[2])])
    .sort((p, q) => p[1] - q[1])
    .map((p) => p[0])) {
    if (used.length > 62) break;
    const big = k % 3 === 0;
    const rv = riv.get(x + "," + w);
    if (
      r > coast(Math.atan2(-w, x)) - (big ? 4 : 2) ||
      (rv && rv[0] < 3.6) ||
      inP(x, w, big ? 3 : 1.5) ||
      x > 38 ||
      SIGHT.some((s) => sight(s, x, w, 13)) ||
      used.some((u) => Math.hypot(u[0] - x, u[1] - w) < 4.6)
    )
      continue;
    used.push([x, w]);
    const q = k++ % 6;
    q === 2 || q === 4
      ? shroom(x, h, w)
      : q === 5
        ? (b.crystal(x, w, h, 6, 1.4, [0.15, 0.05], hash(x, 4, w) > 0.7 ? ROSE : CRY, 0.3),
          b.crystal(x + 1, w + 1, h, 4, 0.9, [0.2, 0.2], CRY, 0.3))
        : tree(x, h, w, big);
  }
  return {};
}

// --- moving parts --------------------------------------------------------------------------
export const hoop = (r, th, c, beads) =>
  part(2 * r + 3, 2 * r + 3, 3, (b) => {
    for (let x = -r - 1; x <= r + 1; x++)
      for (let y = -r - 1; y <= r + 1; y++) {
        const d = Math.hypot(x, y);
        if (Math.abs(d - r) < th) {
          const a = Math.atan2(y, x);
          b.set(x, y, 0, Math.abs(Math.sin(a * 6)) < 0.1 ? shade(c, 1.25) : c, M.metal);
        }
      }
    for (const [a, col, s] of beads)
      b.ball(Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r), 0, s, col, M.glow);
  });
export const orb = (r, cols) =>
  part(2 * r + 3, 2 * r + 3, 2 * r + 3, (b) =>
    b.ball(
      0,
      0,
      0,
      r + 0.2,
      (x, y, z) => (noise(x * 0.6 + 9, y * 0.6, z * 0.6) > 0.5 ? cols[0] : cols[1]),
      M.glow,
    ),
  );
export const book = () =>
  part(19, 9, 13, (b) => {
    for (let x = -8; x <= 8; x++) {
      const ax = Math.abs(x),
        h = ax === 0 ? 0 : Math.round(1.6 * Math.sin((ax / 8) * 2.4) + ax * 0.12);
      for (let z = -5; z <= 5; z++) {
        b.set(x, h - 2, z, 0x7a3b45);
        if (ax < 8 && Math.abs(z) < 5) {
          b.set(x, h - 1, z, 0xd9cdb0);
          const ink = ax > 1 && ax < 7 && z % 2 === 0 && Math.abs(z) < 4 && hash(x, 1, z) > 0.2;
          b.set(x, h, z, ink ? (hash(x, 2, z) > 0.75 ? 0xc06a4a : 0x6d6a70) : 0xf6eccf);
        }
      }
    }
    for (const x of [-8, 8]) for (const z of [-5, 5]) b.set(x, 1, z, GOLD, M.metal);
    b.box(0, -2, 5, 0, -2, 6, 0xef8a8f);
  });
export const dragonBody = () =>
  part(9, 9, 29, (b) => {
    const C = [0x3f9f96, 0x358c86, 0x4bb0a4],
      BL = 0xcdebd2;
    for (let z = -13; z <= 9; z++) {
      const t = z < -5 ? 1.1 : z < 4 ? 2.4 - Math.abs(z + 1) * 0.16 : Math.max(0.4, 1.5 - (z - 4) * 0.22),
        y = z < -5 ? Math.round((-5 - z) * 0.28) : 0;
      for (let x = -2; x <= 2; x++)
        for (let h = -2; h <= 2; h++) if (Math.hypot(x, h) <= t) b.set(x, y + h, z, h < 0 && z < 5 ? BL : C);
      if (z % 2 === 0) b.set(0, y + Math.round(t) + 1, z, 0xf0b765);
    }
    for (let z = 10; z <= 13; z++) b.set(0, 0, z, C);
    b.box(-1, 0, 13, 1, 0, 13, 0xf0b765);
    b.box(-1, 2, -14, 1, 4, -11, C);
    b.set(-1, 4, -13, 0xffd98a, M.glow);
    b.set(1, 4, -13, 0xffd98a, M.glow);
    b.set(-1, 5, -11, 0xe8dcc0);
    b.set(1, 5, -11, 0xe8dcc0);
    b.set(-1, 5, -10, 0xe8dcc0);
    b.set(1, 5, -10, 0xe8dcc0);
  });
export const dragonWing = (s) =>
  part(27, 5, 13, (b) => {
    for (let x = 0; x <= 12; x++) {
      const back = Math.round(6 - x * 0.25 + (x % 4 === 0 ? 1 : 0));
      for (let z = -Math.min(2, 12 - x); z <= back; z++)
        b.set(
          s * x,
          0,
          z,
          z === -Math.min(2, 12 - x) ? 0x2f7a76 : x % 4 === 0 ? 0x358c86 : [0x8fdcc6, 0x7fccb8],
        );
    }
  });
export const isletA = () =>
  part(13, 15, 13, (b) => {
    for (let y = -6; y <= 0; y++) b.cyl(0, 0, 4.6 + y * 0.62, y, y, y === 0 ? MOSS : STONE);
    for (let k = 0; k <= 7; k++) {
      const r = k < 5 ? 1.2 : 0.7;
      b.cyl(0, 0, r, k, k, mix(CRY[1], CRY[2], k / 7), M.lamp);
    }
    b.box(2, 1, 1, 2, 3, 1, mix(CRY[1], CRY[2], 0.4), M.lamp);
  });
