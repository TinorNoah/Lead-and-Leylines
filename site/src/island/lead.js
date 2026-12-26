import { M, hash, noise, shade, Builder, Grid } from "./voxels.js";
import { coast, trackR, inPads, LEAD_PADS, RING } from "./terrain.js";

const BRICK = [0xa8503a, 0x9c4634, 0xb35c42, 0x8f3f30],
  BRICK2 = [0x8a4a3b, 0x7c4035, 0x965443];
const BRASS = 0xd8a044,
  BRASSD = 0xa8732c,
  COPPER = 0xb9663c,
  VERD = [0x5a9a86, 0x4f8c7b, 0x67a893];
const IRON = 0x4b5057,
  IRONL = 0x737a81,
  IROND = 0x32363c,
  STEEL = 0x9aa2a6;
const CONC = [0xb9b2a2, 0xafa898, 0xc3bcad],
  WOOD = [0x9a6f45, 0x8b623b, 0xa97c50],
  WOODD = [0x6b4a30, 0x5f4029];
const LAMP = 0xffb254,
  HOT = 0xff8a2a;

// keep trees out of the camera's way: [x, w, yaw]
const SIGHT = [
  [23, 17, 35],
  [-4, -31, 184],
  [22, 0, -36],
  [-22, 19, 42],
  [1, 19, 20],
];
export const sight = ([sx, sw, yaw], x, w, half = 9) => {
  const a = (yaw * Math.PI) / 180,
    dx = -Math.sin(a),
    dw = Math.cos(a),
    X = x - sx,
    Z = w - sw,
    along = X * dx + Z * dw;
  return along > 4 && Math.abs(X * dw - Z * dx) < half;
};

export function buildLead(g) {
  const b = new Builder(g, 1, 0),
    S = (...a) => b.set(...a);

  // --- ground -------------------------------------------------------------
  const free = [];
  for (let x = -56; x <= 56; x++)
    for (let w = -56; w <= 56; w++) {
      const r = Math.hypot(x, w),
        a = Math.atan2(w, x),
        R = coast(a);
      if (r > R || !b.has(x, 0, w)) continue;
      const pad = inPads(LEAD_PADS, x, w, 1),
        dt = Math.abs(r - trackR(a));
      const river = x < -36 && Math.abs(w - 2 - Math.sin(x * 0.25) * 1.6) < 2.6;
      if (river) {
        b.cut(x, 0, w);
        S(x, -1, w, 0x4f9fb0, M.water);
        if (r > R - 1.6)
          for (let y = -2; y > -7; y--) if (hash(w, y, 1) > 0.12 * -y) S(x, y, w, 0x6fb6c2, M.water);
        continue;
      }
      if (pad || dt < 4 || x > 40) {
        const g1 = [0x8f9a5c, 0x879256, 0x98a064];
        S(x, 0, w, g1, 0);
        if (dt < 4) continue;
        if (hash(x, 1, w) > 0.985) S(x, 1, w, 0x7d8a40);
        continue;
      }
      const n = noise(x * 0.085 + 7, 0, w * 0.085 + 3),
        hgt = Math.max(0, Math.round((n - 0.42) * 9));
      for (let h = 0; h <= hgt; h++)
        S(x, h, w, h === hgt ? [0x8d9a58, 0x828f50, 0x9aa364] : [0x8a6442, 0x7d5839]);
      if (hash(x, 5, w) > 0.955) S(x, hgt + 1, w, [0x7f8c3e, 0xc9b04e, 0xd97b4a, 0xe8dcc0]);
      free.push([x, hgt, w, r]);
    }
  // grass fringe hanging over the rim
  for (let k = 0; k < 900; k++) {
    const a = (k / 900) * Math.PI * 2,
      r = coast(a) - 0.4,
      x = Math.round(Math.cos(a) * r),
      w = Math.round(Math.sin(a) * r);
    const l = Math.floor(noise(k * 0.07, 3, 1) ** 1.5 * 7 * (0.45 + hash(k, 3, 1) * 0.6));
    if (b.has(x, 0, w)) for (let h = 1; h <= l; h++) S(x, -h, w, [0x808d44, 0x748040]);
  }

  // --- railway ------------------------------------------------------------
  const done = new Set();
  for (let k = 0; k < 720; k++) {
    const a = (k / 720) * Math.PI * 2,
      r = trackR(a),
      ca = Math.cos(a),
      sa = Math.sin(a);
    for (let o = -2.6; o <= 2.6; o += 0.5) {
      const x = Math.round(ca * (r + o)),
        w = Math.round(sa * (r + o)),
        key = x + "," + w;
      if (!done.has(key)) {
        done.add(key);
        if (!b.has(x, 0, w)) S(x, 0, w, WOODD);
        S(x, 1, w, [0x8d877b, 0x7f796e, 0x99938a, 0x746e64]);
      }
    }
  }
  for (let k = 0; k < 135; k++) {
    const a = (k / 135) * Math.PI * 2,
      r = trackR(a);
    for (let o = -2.2; o <= 2.2; o += 0.5) S(Math.cos(a) * (r + o), 1, Math.sin(a) * (r + o), WOODD);
  }
  for (let k = 0; k < 1400; k++) {
    const a = (k / 1400) * Math.PI * 2,
      r = trackR(a);
    for (const o of [-1.4, 1.4])
      S(Math.round(Math.cos(a) * (r + o)), 2, Math.round(Math.sin(a) * (r + o)), IRONL, M.metal);
  }
  // bridge parapets over the river
  for (let x = -46; x <= -38; x++)
    for (const w of [-3, 6]) if (hash(x, w, 0) > 0.1 && x % 3 === 0) b.box(x, 0, w, x, 2, w, WOODD);

  // --- roads ----------------------------------------------------------------
  const road = (x0, w0, x1, w1, t = 1) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(w1 - w0));
    for (let i = 0; i <= n; i++)
      for (let p = -t; p <= t; p++)
        for (let q = -t; q <= t; q++) {
          const x = Math.round(x0 + ((x1 - x0) * i) / n) + p,
            w = Math.round(w0 + ((w1 - w0) * i) / n) + q;
          if (b.has(x, 0, w) && !b.has(x, 1, w)) S(x, 0, w, [0xc4b18c, 0xb8a582, 0xcdbb97]);
        }
  };
  road(11, -30, 11, 38);
  road(-30, 9, 34, 9);
  road(-11, 9, -11, 38);
  road(6, -10, 13, -10);

  // --- foundry --------------------------------------------------------------
  b.box(-26, 0, -20, 4, 0, 6, CONC);
  for (let x = -26; x <= 4; x += 5) for (let w = -20; w <= 6; w++) if (!b.has(x, 1, w)) S(x, 0, w, 0x9d9687);
  const X0 = -25,
    X1 = -5,
    W0 = -18,
    W1 = -4,
    H = 12;
  b.walls(X0, 1, W0, X1, H, W1, BRICK);
  b.box(X0, 1, W0, X1, 1, W1, 0x5d5148);
  b.walls(X0, 1, W0, X1, 2, W1, [0x837b6e, 0x776f63]);
  b.walls(X0, H, W0, X1, H, W1, [0xc9b893, 0xbdac88]);
  for (let x = X0; x <= X1; x += 5) b.box(x, 1, W1 + 1, x, H, W1 + 1, BRICK2);
  for (let w = W0; w <= W1; w += 7) b.box(X0 - 1, 1, w, X0 - 1, H, w, BRICK2);
  // arched windows, front and left
  for (let k = 0; k < 4; k++) {
    const x = X0 + 1 + k * 5;
    if (k === 2) continue;
    for (let i = 1; i <= 3; i++)
      for (let h = 4; h <= (i === 2 ? 10 : 9); h++)
        b.lamp(
          x - 1 + i,
          h,
          W1,
          (h + i) % 3 === 0 ? 0x5a4433 : [0xffc46a, 0xffb04e][Math.floor(hash(x + i, h, 1) * 2)],
          (h + i) % 3 === 0 ? 0 : 0.5,
        );
  }
  for (const w of [-15, -14, -13, -9, -8, -7])
    for (let h = 4; h <= 9; h++) b.lamp(X0, h, w, h % 3 === 0 ? 0x5a4433 : 0xffb95c, h % 3 === 0 ? 0 : 0.5);
  // sawtooth roof with glazed faces
  for (let t = 0; t < 4; t++)
    for (let i = 0; i < 5; i++) {
      const x = X0 + t * 5 + i,
        top = H + 5 - i;
      for (let w = W0 - 0; w <= W1; w++) {
        S(x, top, w, VERD);
        if (w === W0 || w === W1) for (let h = H + 1; h < top; h++) S(x, h, w, BRICK);
        if (i === 0)
          for (let h = H + 1; h < top; h++)
            S(x, h, w, w % 4 === 0 ? 0x4c5d58 : 0x9ed0cf, M.glass === 2 && w % 4 ? M.metal : 0);
      }
    }
  b.box(X1, H + 1, W0, X1, H + 1, W1, VERD);
  // casting door: lit bay with a pour
  b.clear(-15, 1, W1 - 1, -11, 8, W1 + 1);
  b.box(-16, 1, W1 + 1, -16, 9, W1 + 1, IRON, M.metal);
  b.box(-10, 1, W1 + 1, -10, 9, W1 + 1, IRON, M.metal);
  b.box(-16, 9, W1 + 1, -10, 9, W1 + 1, BRASS, M.metal);
  b.cyl(-13, -8, 3, 4, 8, IROND, M.metal, 2);
  b.cyl(-13, -8, 2, 4, 7, HOT, M.glow);
  b.light(-13, 9, -8, 0xff9a3c, 2.2);
  b.box(-13, 2, -5, -13, 7, -5, 0xffa53a, M.glow);
  b.light(-13, 5, -4, 0xff8f30, 2);
  for (let w = -5; w <= 2; w++) {
    S(-13, 0, w, 0xffa53a, M.glow);
    b.light(-13, 1, w, 0xff7a20, 1.1);
    S(-14, 1, w, IROND);
    S(-12, 1, w, IROND);
  }
  for (let k = 0; k < 4; k++) {
    b.box(-19 + k * 4 - (k > 1 ? -1 : 0), 1, 1, -17 + k * 4 - (k > 1 ? -1 : 0), 1, 3, IROND);
    const x = -18 + k * 4 + (k > 1 ? 1 : 0);
    S(x, 1, 2, 0xffb24a, M.glow);
    b.light(x, 2, 2, 0xff8a2a, 0.8);
  }

  // blast furnace
  const fx = 0,
    fw = -12;
  b.cyl(fx, fw, 5, 1, 3, [0x837b6e, 0x776f63]);
  for (let h = 4; h <= 21; h++) {
    const r = h < 9 ? 4 : h < 15 ? 4 - (h - 9) * 0.12 : 3.1;
    b.cyl(
      fx,
      fw,
      r,
      h,
      h,
      h % 5 === 0 ? BRASS : [IRON, 0x44494f, 0x52585f],
      M.metal,
      h > 6 && h < 21 ? r - 1.4 : -1,
    );
  }
  b.cyl(fx, fw, 3.6, 21, 22, IROND, M.metal, 2);
  b.cyl(fx, fw, 2, 20, 20, 0xff7a22, M.glow);
  b.light(fx, 22, fw, 0xff8428, 2);
  for (let x = -1; x <= 1; x++)
    for (let h = 4; h <= 6; h++) {
      S(x, h, fw + 4, 0xff9630, M.glow);
      b.light(x, h, fw + 5, 0xff8a2a, 1.8);
    }
  for (const s of [-2, 2]) b.box(s, 4, fw + 4, s, 7, fw + 4, BRASSD, M.metal);
  b.box(-2, 7, fw + 4, 2, 7, fw + 4, BRASS, M.metal);
  for (let w = fw + 5; w <= 4; w++) {
    S(0, 0, w, 0xff9a34, M.glow);
    if (w % 2) b.light(0, 1, w, 0xff7a20, 1);
  }
  // skip hoist to the throat
  for (let k = 0; k <= 22; k++) {
    const x = fx + 4 + Math.round((22 - k) * 0.28);
    S(x, k, fw - 2, IRONL, M.metal);
    S(x, k, fw + 1, IRONL, M.metal);
    if (k % 3 === 0) b.box(x, k, fw - 2, x, k, fw + 1, IROND, M.metal);
  }
  b.box(fx + 5, 13, fw - 1, fx + 7, 15, fw, 0xb5522f);
  // hot-blast pipe to the hall
  b.box(-5, 15, -13, -3, 16, -12, COPPER, M.metal);
  b.box(-5, 11, -13, -4, 15, -12, COPPER, M.metal);
  for (const x of [-22, -16, -9]) {
    b.box(x, 11, W1 + 1, x + 1, 11, W1 + 1, COPPER, M.metal);
  }
  b.box(X0, 11, W1 + 1, X1, 11, W1 + 1, COPPER, M.metal);
  b.box(X1 + 1, 6, W1 + 1, X1 + 1, 11, W1 + 1, COPPER, M.metal);
  b.box(X1 + 1, 1, W1 + 1, X1 + 1, 6, W1 + 1, COPPER, M.metal);

  // chimneys
  const chimneys = [
    [-22, -22, 30],
    [-16, -22, 26],
    [-10, -21, 33],
  ];
  for (const [x, w, h] of chimneys) {
    b.box(x - 3, 0, w - 2, x + 3, 5, w + 3, BRICK2);
    for (let y = 6; y <= h; y++) {
      const r = 2.6 - y * 0.025;
      b.cyl(
        x,
        w,
        r,
        y,
        y,
        y > h - 3 ? [0x5b4a44, 0x4f403b] : y % 9 === 0 ? [0xd8c8a4, 0xcbbb98] : BRICK,
        0,
        y > h - 4 ? 1 : -1,
      );
    }
    b.cyl(x, w, 3, h - 1, h - 1, [0xc0a884], 0, 2);
  }

  // conveyor: foundry -> warehouse
  const belts = [
    [
      [-3, 3, 5],
      [-22, 3, 5],
      [-22, 3, 13],
    ],
    [
      [8, 3, -20],
      [8, 3, 5],
      [-1, 3, 5],
    ],
  ];
  for (const pts of belts)
    for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, , aw] = pts[k],
        [bx, , bw] = pts[k + 1],
        along = ax !== bx,
        n = Math.max(Math.abs(bx - ax), Math.abs(bw - aw));
      for (let i = 0; i <= n; i++) {
        const x = ax + Math.sign(bx - ax) * i,
          w = aw + Math.sign(bw - aw) * i;
        for (let o = -1; o <= 1; o++) S(along ? x : x + o, 3, along ? w + o : w, i % 2 ? 0x3a3a3e : 0x46464b);
        for (const o of [-2, 2]) {
          S(along ? x : x + o, 3, along ? w + o : w, BRASSD, M.metal);
          if (i % 5 === 2)
            b.box(
              along ? x : x + o,
              1,
              along ? w + o : w,
              along ? x : x + o,
              2,
              along ? w + o : w,
              IROND,
              M.metal,
            );
        }
      }
    }
  // ore drill at the head of the second belt
  b.box(5, 1, -25, 11, 1, -20, [0x7a5236, 0x8a6442]);
  b.box(6, 1, -24, 10, 8, -22, IRON, M.metal);
  b.box(6, 8, -24, 10, 9, -22, 0xe0a92e);
  b.box(7, 10, -23, 9, 13, -23, IROND, M.metal);
  b.lamp(8, 6, -21, 0xffc26a, 0.7);
  for (const [x, w, h] of [
    [4, -26, 2],
    [12, -23, 2],
    [5, -21, 1],
    [11, -26, 3],
    [12, -26, 1],
    [10, -27, 2],
  ])
    b.ball(x, h, w, h, [0x77685c, 0xb4623a, 0x877768, 0xd9a441]);

  // --- pond & water wheel dock ------------------------------------------------
  for (let x = -40; x <= -28; x++)
    for (let w = -7; w <= 9; w++) {
      const d = Math.hypot((x + 34) / 1, (w - 1) / 1.35);
      if (d < 5.6) {
        b.cut(x, 0, w);
        b.cut(x, 1, w);
        S(x, -1, w, 0x4f9fb0, M.water);
      } else if (d < 6.7 && !b.has(x, 1, w)) S(x, 0, w, [0xb8a888, 0xc8b898]);
    }
  b.box(-31, 0, -5, -30, 6, -5, WOODD);
  b.box(-31, 0, 5, -30, 6, 5, WOODD);
  for (const [x, w] of [
    [-37, -4],
    [-38, 5],
    [-36, 7],
  ])
    for (let h = 0; h < 3 + (x & 1); h++) S(x, h, w, h > 2 ? 0x7a4a2a : 0x7f9042);

  // --- ruined highway & piers ---------------------------------------------------
  const deck = (x0, x1, h) => {
    for (let x = x0; x <= x1; x++)
      for (let w = -35; w <= -28; w++) {
        const e = Math.min(x - x0, x1 - x);
        if (e < 3 && hash(x, 2, w) > 0.35 + e * 0.2) continue;
        S(
          x,
          h,
          w,
          w === -32 || w === -31 ? (x % 4 < 2 ? 0xe5c55a : 0x6c6a68) : [0x6c6a68, 0x62605f, 0x747270],
        );
        S(x, h - 1, w, CONC);
        if (w === -35 || w === -28) {
          if (hash(x, 3, w) > 0.18) S(x, h + 1, w, CONC);
          if (x % 4 === 0) S(x, h + 2, w, STEEL, M.metal);
        }
      }
  };
  const pier = (x, h) => {
    b.box(x - 1, 0, -33, x + 1, h, -30, CONC);
    b.box(x - 1, h - 2, -35, x + 1, h, -28, [0xa39c8d, 0x99927f]);
    for (let k = 0; k < 9; k++) S(x + 2, 1 + k, -33 + (k % 3), [0x6f8a3a, 0x7d9444]);
  };
  deck(-21, -11, 13);
  deck(3, 9, 13);
  pier(-17, 11);
  pier(6, 11);
  pier(-1, 4);
  b.line(-10, 13, -33, -6, 9, -33, 0x8a5a3a);
  b.line(2, 13, -30, -1, 10, -30, 0x8a5a3a);
  b.box(-19, 14, -30, -15, 15, -29, 0xb8452f);
  b.box(-18, 16, -30, -16, 16, -29, 0x9bc2c8, M.metal); // abandoned car
  for (let k = 0; k < 40; k++) {
    const x = -20 + Math.floor(hash(k, 1, 1) * 28),
      w = -36 + Math.floor(hash(k, 2, 1) * 11);
    if (!b.has(x, 1, w)) b.box(x, 1, w, x + (k % 3 === 0 ? 1 : 0), 1 + (k % 5 === 0 ? 1 : 0), w, CONC);
  }

  // --- warehouse, containers -------------------------------------------------------
  b.box(-32, 0, 11, -13, 0, 26, CONC);
  const corr = (x, h, w) => ((x + w) & 1 ? 0x8fa3a3 : 0x7d9292);
  b.walls(-31, 1, 13, -19, 9, 22, corr);
  for (let w = 12; w <= 23; w++) {
    const h = 10 + Math.round(2.6 * Math.cos(((w - 17.5) / 5.5) * 1.45));
    b.box(-31, h, w, -19, h, w, [0xb8563a, 0xab4e35]);
    for (const x of [-31, -19]) for (let y = 9; y < h; y++) S(x, y, w, corr);
  }
  b.clear(-23, 1, 13, -21, 5, 13);
  b.box(-24, 6, 12, -20, 6, 12, 0xe5b53a);
  for (let x = -30; x <= -20; x++)
    for (let h = 1; h <= 6; h++)
      if (x % 4 !== 0) {
        const on = hash(x, h, 4);
        b.lamp(
          x,
          h,
          22,
          h === 6 ? 0x3d4548 : on > 0.5 ? 0x74e2d6 : on > 0.25 ? 0xf0b65a : 0x35606a,
          h === 6 || on < 0.25 ? 0 : 0.34,
        );
      }
  b.box(-31, 7, 23, -19, 7, 23, 0xe5b53a);
  const cont = (x, h, w, c, l = 7) => {
    b.box(x, h, w, x + l, h + 2, w + 2, (a, y, z) => ((a + z) & 1 ? c : shade(c, 0.86)));
    b.box(x, h, w, x, h + 2, w + 2, shade(c, 0.75));
  };
  cont(-30, 1, 24, 0x3f7f86);
  cont(-21, 1, 24, 0xc9853a);
  cont(-28, 4, 24, 0xb9473a);
  cont(-17, 1, 13, 0x5c7a4a, 4);
  cont(-17, 1, 17, 0x3f7f86, 4);
  cont(-17, 4, 15, 0xd2a03e, 4);
  // crane mast
  for (let h = 1; h <= 27; h++)
    for (const [x, w] of [
      [-34, 12],
      [-32, 12],
      [-34, 14],
      [-32, 14],
    ])
      S(x, h, w, 0xd9a033);
  for (let h = 2; h <= 27; h += 2) {
    const o = (h >> 1) & 1;
    for (const w of [12, 14]) S(-33, h + o, w, 0xc9922a);
    for (const x of [-34, -32]) S(x, h + 1 - o, 13, 0xc9922a);
  }
  b.box(-35, 0, 11, -31, 1, 15, [0x8d877b, 0x7f796e]);

  // --- farm ---------------------------------------------------------------------
  for (let x = -9; x <= 3; x++)
    for (let w = 12; w <= 27; w++) {
      const row = (x + 9) % 4;
      if (row === 3) {
        S(x, 0, w, 0x4f9fb0, M.water);
        continue;
      }
      S(x, 0, w, [0x6b4a33, 0x5f402b]);
      if (w > 21) {
        if (row === 1 && w % 3 === 0) {
          S(x, 1, w, 0xe0812f);
          if (hash(x, 1, w) > 0.4) {
            b.box(x, 1, w, x + 1, 2, w + 1, [0xe0812f, 0xd4762a]);
          }
        } else if (hash(x, 9, w) > 0.3) S(x, 1, w, [0x5f8a3a, 0x6d983f]);
      } else {
        const h = 2 + (hash(x, 2, w) > 0.5 ? 1 : 0);
        for (let y = 1; y <= h; y++)
          S(x, y, w, y === h ? [0xecc35a, 0xf2d06c, 0xe0b34c] : [0xc9a448, 0xb8963e]);
      }
    }
  // barn
  b.walls(5, 1, 19, 10, 6, 27, [0xa63f31, 0x98382c]);
  for (let i = 0; i <= 3; i++) {
    b.box(4 + i, 7 + i, 18, 4 + i, 7 + i, 28, [0x5e666a, 0x555d61]);
    b.box(11 - i, 7 + i, 18, 11 - i, 7 + i, 28, [0x5e666a, 0x555d61]);
    for (const w of [19, 27]) b.box(5 + i, 7 + i - 1, w, 10 - i, 7 + i - 1, w, [0xa63f31, 0x98382c]);
  }
  b.box(7, 1, 28, 8, 4, 28, 0xe8dcc0);
  b.lamp(6, 6, 28, LAMP, 0.8);
  for (const h of [1, 6]) b.box(5, h, 27, 10, h, 27, 0xe8dcc0);
  // windmill tower (sails are a moving part)
  for (let h = 1; h <= 15; h++)
    b.cyl(7, 13, 3 - h * 0.09, h, h, h < 3 ? [0x9c9484, 0x8f8777] : [0xe9dfc8, 0xe0d5bc]);
  for (let h = 0; h < 4; h++) b.cyl(7, 13, 2.6 - h * 0.8, 16 + h, 16 + h, [0xb8563a, 0xab4e35]);
  b.box(6, 1, 16, 8, 4, 16, WOODD);
  b.lamp(7, 9, 15, LAMP, 0.5);

  // --- range ----------------------------------------------------------------------
  b.box(14, 0, 11, 32, 0, 26, [0xcbb78f, 0xc0ac85, 0xd5c29b]);
  for (let w = 11; w <= 26; w++)
    for (let x = 30; x <= 33; x++) {
      const h = Math.round((x - 29) * 1.6 + noise(x * 0.4, 1, w * 0.3) * 2);
      for (let y = 1; y <= h; y++) S(x, y, w, y === h ? [0x97a04e, 0x8c9648] : [0x8a6442, 0x7d5839]);
    }
  for (let w = 12; w <= 26; w += 5) {
    b.box(14, 1, w - 1, 28, 1, w - 1, w === 12 || w === 26 ? WOODD : 0xe9e2d0);
  }
  // firing stalls
  for (const w of [11, 16, 21, 26]) (b.box(14, 1, w, 14, 7, w, WOODD), b.box(18, 1, w, 18, 2, w, WOODD));
  for (let w = 10; w <= 27; w++) {
    b.box(13, 8, w, 15, 8, w, (w >> 1) & 1 ? 0xeadfc4 : 0x6f8f6a);
    S(16, 7, w, (w >> 1) & 1 ? 0xeadfc4 : 0x6f8f6a);
  }
  for (const w of [12, 17, 22]) {
    b.box(18, 1, w, 19, 2, w + 3, (x, h, z) => ((z + h) & 1 ? 0xc9b183 : 0xb9a174));
    b.line(17, 3, w + 1, 21, 3, w + 1, IROND, M.metal);
    S(18, 4, w + 1, IRON, M.metal);
    b.lamp(15, 7, w + 2, LAMP, 0.9);
  }
  b.box(14, 1, 24, 15, 2, 25, 0x5c6b43);
  b.box(14, 1, 12, 15, 1, 13, 0x5c6b43);

  // --- hangar, apron, jet, tank ------------------------------------------------------
  b.box(10, 0, -27, 32, 0, -11, [0x8f8d88, 0x86847f, 0x98958f]);
  for (let x = 11; x <= 31; x += 1) if (x % 4 < 2) S(x, 0, -14, 0xf0e8d2);
  for (let x = 14; x <= 30; x++)
    for (let k = -8; k <= 8; k++) {
      const h = Math.round(Math.sqrt(Math.max(0, 81 - k * k)) * 0.95);
      for (let y = Math.max(1, h - 1); y <= h; y++)
        if (Math.abs(k) < 9)
          S(x, y, -23 + 0 + k * 0.62, x === 14 || x === 30 || x % 5 === 0 ? 0x6b7d74 : [0x8aa095, 0x7f958a]);
    }
  b.box(14, 1, -28, 30, 7, -28, 0x7f958a);
  for (let x = 16; x <= 28; x += 4) b.lamp(x, 6, -17, 0xffd48a, 0.9);
  const jet = jetModel();
  jet.g.stamp(b, 22, 2, -13);
  // tank
  b.box(26, 1, -9, 34, 2, -9, IROND);
  b.box(26, 1, -5, 34, 2, -5, IROND);
  b.box(26, 2, -9, 34, 3, -5, [0x7b8450, 0x6f7848]);
  b.box(28, 4, -8, 32, 5, -6, [0x858e58, 0x7b8450]);
  b.line(27, 5, -7, 21, 6, -7, 0x5c6340, M.metal);
  b.box(30, 6, -7, 31, 6, -7, IROND);

  // --- gem workshop -------------------------------------------------------------------
  b.box(13, 0, -9, 31, 0, 7, (x, h, w) => (((x >> 1) + (w >> 1)) & 1 ? 0xb7a98e : 0xa99b81));
  for (let h = 1; h <= 14; h++)
    b.cyl(
      21,
      0,
      h > 11 ? 5 : 4.4,
      h,
      h,
      h === 1 || h === 12 ? [0xc9b893, 0xbdac88] : BRICK2,
      0,
      h < 14 ? 3.2 : -1,
    );
  for (let h = 0; h <= 5; h++)
    b.cyl(
      21,
      0,
      Math.sqrt(Math.max(0, 27 - h * h * 1.05)),
      15 + h,
      15 + h,
      h === 0 ? BRASS : VERD,
      h ? 0 : M.metal,
    );
  b.box(21, 21, 0, 21, 25, 0, BRASS, M.metal);
  b.lamp(21, 25, 0, 0xffe0a0, 0.8, M.glow);
  for (const [dx, dw] of [
    [0, 1],
    [1, 0],
    [-1, 0],
    [0, -1],
  ])
    for (let h = 5; h <= 9; h++)
      for (let k = -1; k <= 1; k++)
        b.lamp(
          21 + dx * 5 * (1 - 0) - dx * 1 + dw * k,
          h,
          dw * 4 + dx * k,
          h === 7 ? 0x5a4433 : 0xffc777,
          h === 7 ? 0 : 0.5,
        );
  b.walls(14, 1, -8, 19, 6, -3, WOOD);
  b.box(13, 7, -9, 20, 7, -2, VERD);
  b.box(14, 8, -8, 19, 8, -3, VERD);
  for (let w = -7; w <= -4; w++)
    for (let h = 2; h <= 5; h++) b.set(13, h, w, [0xb8452f, 0x3f7f86, 0xd2a03e, 0x5c7a4a, 0xe8dcc0]);
  b.cyl(27, 3, 3, 1, 1, [0x8d877b, 0x7f796e]);
  b.box(26, 2, 3, 28, 2, 3, IRON, M.metal);
  b.box(25, 3, 2, 29, 4, 4, IROND, M.metal);
  b.set(24, 4, 3, IROND, M.metal);
  b.light(27, 7, 3, 0x7fe0d4, 1.1);
  b.box(15, 1, 3, 17, 2, 5, WOODD);
  b.lamp(16, 3, 4, 0xff9a4a, 0.7);

  // --- depot --------------------------------------------------------------------------
  b.box(-9, 0, 30, 13, 1, 38, WOOD);
  b.box(-9, 1, 39, 13, 1, 39, 0xf0e2bd);
  for (let x = -9; x <= 13; x += 1) for (let w = 30; w <= 38; w++) if (x % 3 === 0) S(x, 1, w, 0x8b623b);
  b.walls(-8, 2, 31, -2, 7, 35, [0xe6d9b8, 0xdccfae]);
  b.box(-9, 8, 30, -1, 8, 37, [0xb8563a, 0xab4e35]);
  b.box(-8, 9, 31, -2, 9, 35, [0xb8563a, 0xab4e35]);
  b.box(-6, 10, 32, -4, 10, 34, [0xab4e35]);
  b.box(-6, 2, 35, -4, 5, 35, 0x3f7f86);
  b.lamp(-7, 5, 35, 0xffd48a, 0.7);
  b.lamp(-3, 5, 35, 0xffd48a, 0.7);
  for (const x of [-9, -1]) b.box(x, 2, 37, x, 7, 37, IROND, M.metal);
  b.box(1, 2, 32, 13, 3, 37, [0x8d877b, 0x7f796e]);
  for (let x = 1; x <= 13; x++) S(x, 3, 37, x % 2 ? 0xe0a92e : 0x3a3a3e);
  b.box(0, 2, 31, 0, 9, 31, IROND, M.metal);
  b.box(-1, 9, 31, 1, 11, 31, 0xf4ecd8);
  S(0, 10, 32, IROND);
  S(0, 11, 32, IROND);
  S(1, 10, 32, IROND); // clock

  // --- ring, brass half (lead) and basalt half (ley) ---------------------------------------
  for (let x = -19; x <= 19; x++)
    for (let y = -19; y <= 19; y++) {
      const d = Math.hypot(x, y);
      if (d > 17.6 || d < 13.6) continue;
      const a = Math.atan2(y, x),
        seg = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 32);
      for (let z = -2; z <= 2; z++) {
        const rim = d > 16.4 || d < 14.6,
          edge = Math.abs(z) === 2;
        if (edge && !rim && d > 14.6) continue;
        if (y >= 0) {
          const c = rim ? (edge ? BRASS : BRASSD) : seg % 2 ? 0x5a4a3a : IRON;
          g.put(RING.x + x, RING.y + y, z, seg % 4 === 0 && rim ? IROND : c, M.metal, 128);
          if (!rim && Math.abs(z) === 1 && seg % 4 === 2)
            g.put(RING.x + x, RING.y + y, z, 0xffb254, M.lamp, 128);
        } else {
          if (rim && hash(x, y, z) > 0.93) continue;
          const ru = !rim && Math.abs(z) === 1 && seg % 3 === 1;
          g.put(
            RING.x + x,
            RING.y + y,
            z,
            ru ? 0x7ff5df : shade(rim ? 0x5a6d78 : 0x3a4a56, 0.85 + hash(x, y, z) * 0.3),
            ru ? M.glow : 0,
            128,
          );
          if (ru) g.light(RING.x + x, RING.y + y, z + Math.sign(z), 0x5fe8d2, 0.8);
        }
      }
    }
  // ring lugs: clamps & crystals
  for (const a of [0.35, 0.8, 1.57, 2.34]) {
    const x = RING.x + Math.cos(a) * 18,
      y = RING.y + Math.sin(a) * 18;
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (let k = -3; k <= 3; k++)
          g.put(Math.round(x + i), Math.round(y + j), k, Math.abs(k) === 3 ? BRASS : IROND, M.metal, 128);
  }
  // gangway from the workshop to the ring
  b.box(32, 0, -2, 43, 0, 2, WOOD);
  for (const w of [-3, 3])
    for (let x = 32; x <= 42; x++) {
      if (x > 38 || x < 31) {
        S(x, 2, w, BRASSD, M.metal);
        if (x % 3 === 0) b.box(x, 0, w, x, 2, w, IROND, M.metal);
      }
    }

  // --- lamp posts, people, trees ----------------------------------------------------------
  for (const [x, w] of [
    [13, -10],
    [9, 9],
    [-12, 9],
    [9, 29],
    [-13, 28],
    [33, 8],
    [12, 29],
    [34, -11],
  ]) {
    b.box(x, 1, w, x, 6, w, IROND, M.metal);
    b.lamp(x, 7, w, 0xffc873, 1.2);
    S(x, 8, w, IROND, M.metal);
  }
  const person = (x, w, body, hat, h = 1) => {
    S(x, h, w, 0x3d4656);
    S(x, h + 1, w, body);
    S(x + 1, h + 1, w, body);
    S(x + 1, h, w, 0x3d4656);
    S(x, h + 2, w, body);
    S(x + 1, h + 2, w, body);
    S(x, h + 3, w, 0xd9a57c);
    S(x + 1, h + 3, w, 0xd9a57c);
    S(x, h + 4, w, hat);
    S(x + 1, h + 4, w, hat);
  };
  for (const p of [
    [-9, 2, 0xc9853a, 0xd9a033],
    [2, 8, 0x3f7f86, 0xd9a033],
    [-16, 28, 0xb8452f, 0xd9a033],
    [15, 14, 0x5c6b43, 0x46502f],
    [15, 19, 0x5c6b43, 0x46502f],
    [18, -14, 0x5a6f7a, 0xf0e8d2],
    [24, 5, 0x6d4a7a, 0xd8a044],
    [4, 34, 0x3f7f86, 0xb8452f, 2],
    [7, 36, 0xc9853a, 0x5b4a44, 2],
    [-4, 11, 0x8a6442, 0xe0b34c],
    [11, 0, 0x7a5236, 0xd9a033],
  ])
    person(...p);
  const tree = (x, h, w, big) => {
    const pal = [
      [0xd98236, 0xc96f2c, 0xe59a48],
      [0xc65a30, 0xb44c29, 0xd46d3c],
      [0xd6a548, 0xc6953e, 0xe2b862],
      [0x7d8f42, 0x70823a, 0x8c9e4e],
    ][Math.floor(hash(x, 7, w) * 4)];
    const H = big ? 7 : 4;
    for (let y = 1; y <= H; y++) S(x, h + y, w, WOODD);
    b.ball(x, h + H + 2, w, big ? 3.4 : 2.3, pal, M.leaf, 0.85, 1.5);
    if (big) {
      b.ball(x + 2, h + H, w + 1, 2.2, pal, M.leaf, 0.8, 1.2);
      b.ball(x - 2, h + H + 1, w - 1, 2, pal, M.leaf, 0.9, 1.2);
    }
  };
  const pine = (x, h, w) => {
    const H = 9 + Math.floor(hash(x, 1, w) * 4);
    for (let y = 1; y <= H; y++) {
      S(x, h + y, w, WOODD);
      if (y > 2) {
        const r = (H - y + 1) * 0.42 * (y % 2 ? 1 : 0.68);
        b.cyl(x, w, r, h + y, h + y, [0x5b7a48, 0x4e6d40, 0x678650], M.leaf);
      }
    }
  };
  const used = [];
  let k = 0;
  for (const [x, h, w, r] of free
    .map((f) => [f, hash(f[0], 11, f[2])])
    .sort((p, q) => p[1] - q[1])
    .map((p) => p[0])) {
    if (used.length > 62) break;
    const a = Math.atan2(w, x),
      gap = 4.2;
    if (
      Math.abs(r - trackR(a)) < 6.5 ||
      r > coast(a) - 2.4 ||
      used.some((u) => Math.hypot(u[0] - x, u[1] - w) < gap)
    )
      continue;
    if (inPads(LEAD_PADS, x, w, 3) || SIGHT.some((s) => sight(s, x, w))) continue;
    used.push([x, w]);
    k++ % 3 === 2 ? pine(x, h, w) : tree(x, h, w, hash(x, 2, w) > 0.45);
  }
  return { chimneys, belts };
}

// --- moving parts: each returns {g: Grid} centred on its pivot -------------------------------
const part = (sx, sy, sz, f) => {
  const g = new Grid(sx + 4, sy + 4, sz + 4, (sx >> 1) + 2, (sy >> 1) + 2, (sz >> 1) + 2);
  f(new Builder(g));
  g.stamp = (b, X, H, W) => {
    for (let x = 0; x < g.sx; x++)
      for (let y = 0; y < g.sy; y++)
        for (let z = 0; z < g.sz; z++) {
          const c = g.col[x + y * g.Y + z * g.Z];
          if (c) b.set(X + x - g.ox, H + y - g.oy, W + z - g.oz, c & 0xffffff, (c >>> 24) - 1);
        }
  };
  return { g };
};
export { part };

export const gear = (r, th = 2, c = BRASS) =>
  part(2 * r + 6, 2 * r + 6, th, (b) => {
    const teeth = Math.round(r * 2.2);
    for (let x = -r - 2; x <= r + 2; x++)
      for (let y = -r - 2; y <= r + 2; y++) {
        const d = Math.hypot(x, y),
          a = Math.atan2(y, x),
          tooth = Math.sin(a * teeth) > 0;
        if (d > r + (tooth ? 1.6 : 0) + 0.2) continue;
        if (d < r - 2.1 && d > 1.8 && Math.abs(x) > 0.8 && Math.abs(y) > 0.8) continue;
        for (let z = 0; z < th; z++)
          b.set(x, y, z, d < 1.9 ? IROND : d > r - 1 ? c : shade(c, 0.82), M.metal);
      }
  });
export const waterWheel = () =>
  part(5, 21, 21, (b) => {
    for (let y = -9; y <= 9; y++)
      for (let z = -9; z <= 9; z++) {
        const d = Math.hypot(y, z),
          a = Math.atan2(y, z),
          sp = Math.abs(Math.sin(a * 4)) < (0.32 / Math.max(1, d)) * 2;
        for (let x = -1; x <= 1; x++) {
          if (d > 6.2 && d < 7.7 && x) b.set(x, y, z, WOOD);
          else if (d < 6.3 && x && (sp || d < 1.6)) b.set(x, y, z, WOODD);
          else if (d > 5.5 && d < 9.2 && Math.abs(Math.sin(a * 6)) < 0.24) b.set(x, y, z, 0xb08455);
        }
      }
  });
export const sails = () =>
  part(27, 27, 3, (b) => {
    for (let k = 2; k <= 12; k++)
      for (const [dx, dy, px, py] of [
        [1, 0, 0, 1],
        [-1, 0, 0, -1],
        [0, 1, -1, 0],
        [0, -1, 1, 0],
      ]) {
        b.set(dx * k, dy * k, 0, WOODD);
        if (k > 3)
          for (let o = 1; o <= 3; o++)
            b.set(dx * k + px * o, dy * k + py * o, 0, (k + o) % 4 === 0 ? 0xc9b893 : 0xf4ecd8);
      }
    b.box(-1, -1, 0, 1, 1, 1, WOODD);
  });
export const craneJib = () =>
  part(43, 21, 5, (b) => {
    b.box(-1, -1, -1, 1, 2, 1, 0xd9a033);
    for (let x = -9; x <= 20; x++) {
      b.set(x, 3, -1, 0xd9a033);
      b.set(x, 3, 1, 0xd9a033);
      if (x % 2 === 0) b.set(x, 5, 0, 0xc9922a);
      else {
        b.set(x, 4, 0, 0xc9922a);
      }
    }
    b.box(-9, 0, -1, -6, 3, 1, 0x7f796e);
    b.box(0, 5, 0, 0, 9, 0, 0xd9a033);
    b.line(0, 9, 0, 18, 5, 0, IROND);
    b.line(0, 9, 0, -8, 4, 0, IROND);
    b.box(2, 0, -1, 4, 2, 1, 0x9bc2c8, M.metal);
    b.box(16, -3, 0, 16, 3, 0, IROND);
    b.box(13, -7, -1, 19, -4, 1, (x) => (x & 1 ? 0x3f7f86 : 0x356e74));
  });
export const jetModel = () =>
  part(17, 9, 19, (b) => {
    const G = [0x9aa5a9, 0x909b9f],
      D = 0x6f7a80;
    for (let z = -9; z <= 8; z++) {
      const t = z < -5 ? (z + 10) / 5 : 1;
      const w = Math.round(1.6 * t);
      for (let x = -w; x <= w; x++) {
        b.set(x, 0, z, G);
        if (Math.abs(x) < w || z > -3) b.set(x, 1, z, G);
      }
    }
    for (let z = -2; z <= 7; z++) {
      const sp = z < 3 ? 1 + (z + 2) * 1.35 : 8 - (z - 3) * 0.7;
      for (let x = 2; x <= sp; x++) {
        b.set(x, 0, z, z < 0 || x > 6 ? D : G);
        b.set(-x, 0, z, z < 0 || x > 6 ? D : G);
      }
    }
    b.box(-1, 2, -5, 1, 2, -2, 0xe0a640, M.metal);
    b.set(0, 2, -6, 0xe0a640, M.metal);
    b.box(-1, 2, -1, 1, 2, 3, D);
    for (let k = 0; k < 4; k++)
      for (let z = 4 + (k >> 1); z <= 8; z++) {
        b.set(3 + (k >> 1), 1 + k, z, D);
        b.set(-3 - (k >> 1), 1 + k, z, D);
      }
    for (const x of [-1, 1]) (b.set(x, 0, 9, 0xff9a3c, M.glow), b.set(x, 1, 9, IROND));
    b.set(5, 1, 2, 0xb8452f);
    b.set(-5, 1, 2, 0xb8452f);
  });
export const loco = () =>
  part(7, 13, 15, (b) => {
    b.box(-2, 0, -7, 2, 0, 7, IROND);
    for (const z of [-5, -2, 1, 5])
      for (const x of [-2, 2]) {
        b.box(x, -1, z, x, 0, z + 1, 0xb8452f);
      }
    for (let z = -7; z <= 1; z++)
      for (let x = -2; x <= 2; x++)
        for (let y = 1; y <= 5; y++)
          if (Math.hypot(x, y - 3) < 2.5) b.set(x, y, z, z % 4 === 0 ? BRASS : 0x3f7468, M.metal);
    b.box(-1, 6, -5, 1, 8, -5, IROND);
    b.box(-1, 6, -6, 1, 8, -4, IROND);
    b.box(0, 8, -5, 0, 8, -5, 0x111111);
    b.set(0, 6, -1, BRASS, M.metal);
    b.set(0, 7, -1, BRASS, M.metal);
    b.box(-2, 1, 2, 2, 7, 6, 0xb8452f);
    b.box(-2, 4, 3, 2, 6, 5, 0xffd28a, M.lamp);
    b.box(-1, 4, 2, 1, 6, 6, 0xffd28a, M.lamp);
    b.box(-3, 8, 1, 3, 8, 7, 0x2f3338);
    b.set(0, 3, -8, 0xffe0a0, M.glow);
    b.box(-2, 0, -8, 2, 0, -8, BRASSD, M.metal);
  });
export const wagon = (k) =>
  part(7, 11, 13, (b) => {
    b.box(-2, 0, -5, 2, 0, 5, IROND);
    for (const z of [-4, 3]) for (const x of [-2, 2]) b.box(x, -1, z, x, 0, z + 1, 0x5b5b60);
    if (k === 0) {
      b.walls(-2, 1, -5, 2, 3, 5, 0x5b4a44);
      b.box(-1, 2, -4, 1, 3, 4, [0x2b2a2c, 0x38363a]);
      b.box(-1, 4, -2, 1, 4, 2, [0x2b2a2c, 0x38363a]);
    }
    if (k === 1) {
      b.walls(-2, 1, -5, 2, 2, 5, 0x8a6442);
      b.box(-1, 2, -4, 1, 3, 4, [0xd9a441, 0xb4623a, 0xe5b85a], M.metal);
      b.box(-1, 4, -3, 0, 4, 1, [0xd9a441], M.metal);
    }
    if (k === 2) b.box(-2, 1, -5, 2, 5, 5, (x, h, z) => (z & 1 ? 0xc9853a : 0xb8752f));
    if (k === 3) {
      b.box(-2, 1, -5, 2, 5, 5, 0xe6d9b8);
      b.box(-2, 1, -5, 2, 2, 5, 0x3f7f86);
      for (const z of [-3, 0, 3]) b.box(-2, 3, z, 2, 4, z, 0xffd28a, M.lamp);
      b.box(-3, 6, -6, 3, 6, 6, 0xb8563a);
    }
  });
export const colossusBody = () =>
  part(23, 27, 13, (b) => {
    const P = [0x6a7075, 0x5f656a, 0x757b80],
      D = 0x3d4247;
    for (const s of [-1, 1]) {
      b.box(s * 4 - 2, -13, -2, s * 4 + 2, -11, 3, D);
      b.box(s * 4 - 1, -10, -1, s * 4 + 1, -4, 1, P, M.metal);
      b.box(s * 4 - 2, -8, -2, s * 4 + 2, -7, 2, BRASSD, M.metal);
    }
    b.box(-6, -4, -2, 6, -2, 2, D);
    b.box(-6, -1, -3, 6, 7, 3, P, M.metal);
    b.box(-8, 4, -3, 8, 8, 3, P, M.metal);
    b.box(-6, 8, -2, 6, 9, 2, D);
    b.box(-2, 1, 3, 2, 5, 4, BRASSD, M.metal);
    b.box(-1, 2, 4, 1, 4, 4, 0xff8a2a, M.glow);
    for (const s of [-1, 1]) {
      b.box(s * 10 - 1, 3, -2, s * 10 + 1, 8, 2, BRASS, M.metal);
      b.box(s * 10 - 1, -4, -1, s * 10 + 1, 2, 1, P, M.metal);
      b.box(s * 10 - 2 + (s < 0 ? 1 : 0), -10, -2, s * 10 + 1 + (s < 0 ? 1 : 0), -5, 2, D, M.metal);
    }
    b.line(-6, 7, 4, 5, -1, 4, 0x8a5a3a);
    b.line(6, 7, 4, -5, -1, 4, 0x8a5a3a);
    for (let k = 0; k < 14; k++)
      b.set(-7 + Math.floor(hash(k, 1, 2) * 14), 9, -2 + Math.floor(hash(k, 2, 2) * 5), [0x6f8a3a, 0x7d9444]);
  });
export const colossusHead = () =>
  part(9, 9, 9, (b) => {
    const P = [0x757b80, 0x6a7075];
    b.box(-2, 0, -2, 2, 4, 2, P, M.metal);
    b.box(-3, 1, -1, 3, 3, 1, 0x3d4247);
    b.box(-2, 3, 3, 2, 3, 3, BRASSD, M.metal);
    b.set(-1, 2, 2, 0xffa63a, M.glow);
    b.set(1, 2, 2, 0xffa63a, M.glow);
    b.box(-1, 5, -2, 1, 5, 2, BRASS, M.metal);
  });
export const target = () =>
  part(3, 9, 7, (b) => {
    b.box(0, -3, 0, 0, 0, 0, 0x6b4a30);
    for (let y = 0; y <= 5; y++)
      for (let z = -2; z <= 3; z++) {
        const d = Math.hypot(y - 2.5, z - 0.5);
        if (d < 3.2) b.set(0, y, z, d < 1 ? 0xd0402f : d < 2.2 ? 0xf6efdd : 0xd0402f);
      }
  });
export const gem = () =>
  part(7, 9, 7, (b) => {
    for (let y = -3; y <= 3; y++) {
      const r = 2.6 - Math.abs(y) * 0.75;
      for (let x = -3; x <= 3; x++)
        for (let z = -3; z <= 3; z++)
          if (Math.abs(x) + Math.abs(z) <= r + 0.4)
            b.set(x, y, z, [0x8ff0e0, 0x5fd6cc, 0xc6fff2][(x + z + y + 12) % 3], M.glow);
    }
  });
