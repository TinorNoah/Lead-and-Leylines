// One small floating islet per mod category, plus "all" and "void". Front is +w, ground is h=0.
// scripts/render-islets.mjs turns these into public/islets/{day,night}/*.webp.
import { M, hash, noise, shade, Builder, Grid } from "./voxels.js";
import { gear } from "./lead.js";

const GRASS = [0x769438, 0x6b8834, 0x83a040],
  DIRT = [0x8a6442, 0x7d5839, 0x94704c],
  ROCK = [0x8d877b, 0x7f796e, 0x9b958a, 0x746e64],
  MOSS = [0x2f7d6c, 0x2a7063, 0x379079],
  SLATE = [0x456068, 0x3b545c, 0x506d74];
const WOOD = [0x9a6f45, 0x8b623b, 0xa97c50],
  WOODD = [0x6b4a30, 0x5f4029],
  BRICK = [0xa8503a, 0x9c4634, 0xb35c42],
  STONE = [0xb9b2a2, 0xafa898, 0xc3bcad];
const BRASS = 0xd8a044,
  BRASSD = 0xa8732c,
  COPPER = 0xb9663c,
  STEEL = 0xb4bcc0,
  IRONL = 0x7f878e,
  IRON = 0x565c64,
  IROND = 0x363b42,
  OBS = [0x2a2b38, 0x343647, 0x23242f],
  PAPER = 0xf6eccf,
  RED = 0xc8432f;
const LAMP = 0xffb254,
  CRY = [0x1c6f7d, 0x4fd3cb, 0xd3fff0];

const R = [9, 9, 8.8, 8.3, 7.5, 6.5, 5.3, 4, 2.7, 1.6];
const ground = (b, n, top = n ? MOSS : GRASS, dirt = n ? SLATE : DIRT, rock = n ? SLATE : ROCK) => {
  const inside = (x, k, w) =>
    k < R.length &&
    Math.hypot(x, w) * 0.72 + Math.max(Math.abs(x), Math.abs(w)) * 0.32 <
      R[k] - noise(x * 0.4 + 9, k * 0.5, w * 0.4 + 4) * (k ? 1.7 : 1);
  for (let k = 0; k < R.length; k++)
    for (let x = -10; x <= 10; x++)
      for (let w = -10; w <= 10; w++) {
        if (!inside(x, k, w)) continue;
        const rim = !inside(x + 1, k, w) || !inside(x - 1, k, w) || !inside(x, k, w + 1) || !inside(x, k, w - 1);
        const hang = k > 0 && k < 3 && rim && hash(x, 2, w) > k * 0.38;
        b.set(x, -k, w, k === 0 || hang ? top : k < 3 ? dirt : rock);
        if (k > 2 && rim && !n && hash(x, k, w) > 0.94) b.set(x, -k, w, k & 1 ? BRASS : COPPER);
      }
  if (n) {
    // crystals growing out of the flanks; the flipped builder hangs them
    const under = new Builder(b.g, -1, b.base - 3);
    for (const [x, w, len, r] of [[0, 0, 9, 2], [5, -4, 4, 1.1], [-6, -3, 3, 1], [-3, 6, 3, 1], [6, 4, 3, 0.9]])
      under.crystal(x, w, 0, len, r, [x * 0.02, w * 0.02], CRY, 0.35);
  }
};
// flowers by day, glowing sprouts by night, only on free ground
const dress = (b, n, p = 0.9) => {
  for (let x = -8; x <= 8; x++)
    for (let w = -8; w <= 8; w++) {
      if (!b.has(x, 0, w) || b.has(x, 1, w) || hash(x, 77, w) < p) continue;
      const k = Math.floor(hash(x, 78, w) * 4);
      if (n && k < 2) b.lamp(x, 1, w, 0x7ff0dc, 0.5);
      else b.set(x, 1, w, (n ? [0x3f9a84, 0x3f9a84, 0x2f7d6c, 0xef8a8f] : [0xe8dcc0, 0xd97b4a, 0x6f8236, 0xe0b84c])[k]);
    }
};
// disc facing the front
const disc = (b, cx, ch, w0, w1, r, c, mat = 0, inner = -1) => {
  for (let x = -Math.ceil(r); x <= r + 1; x++)
    for (let h = -Math.ceil(r); h <= r + 1; h++) {
      const d = Math.hypot(x, h);
      if (d <= r + 0.25 && d > inner) for (let w = w0; w <= w1; w++) b.set(cx + x, ch + h, w, c, mat);
    }
};
// pixel art facing the front; pal maps a character to [colour, material]
const art = (b, x0, top, w0, w1, pal, rows) =>
  rows.forEach((row, j) =>
    [...row].forEach((q, i) => {
      if (pal[q]) for (let w = w0; w <= w1; w++) b.set(x0 + i, top - j, w, ...pal[q]);
    }),
  );
const stamp = (b, p, X, H, W, turn) => {
  const g = p.g;
  for (let x = 0; x < g.sx; x++)
    for (let y = 0; y < g.sy; y++)
      for (let z = 0; z < g.sz; z++) {
        const c = g.col[x + y * g.Y + z * g.Z],
          [i, k] = turn ? [-(z - g.oz), x - g.ox] : [x - g.ox, z - g.oz];
        if (c) b.set(X + i, H + y - g.oy, W + k, c & 0xffffff, (c >>> 24) - 1);
      }
};

const SUBJECTS = {
  weapons(b, n) {
    // revolver, muzzle to the right
    for (let x = 0; x <= 11; x++) {
      b.box(x, 11, -1, x, 13, 1, x > 9 ? STEEL : IRONL, M.metal);
      if (x < 9) b.box(x, 10, 0, x, 10, 0, IRON, M.metal);
    }
    b.box(11, 12, 0, 11, 12, 0, 0x15171a);
    b.box(10, 14, 0, 11, 14, 0, BRASS, M.metal);
    b.box(-7, 8, -1, 0, 14, 1, IRONL, M.metal);
    b.box(-7, 14, 0, -5, 15, 0, IROND, M.metal);
    b.box(-9, 13, 0, -8, 15, 0, STEEL, M.metal);
    for (let x = -5; x <= -1; x++)
      for (let h = -3; h <= 3; h++)
        for (let w = -3; w <= 3; w++)
          if (Math.hypot(h, w) <= 3.2)
            b.set(x, 11 + h, w, x === -1 || x === -5 ? BRASS : (h + w) & 1 && Math.hypot(h, w) > 2.4 ? IROND : STEEL, M.metal);
    for (let h = 1; h <= 9; h++) {
      const x = -7 - Math.round((9 - h) * 0.42);
      b.box(x - 2, h, -1, x + 1, h, 1, h === 1 ? BRASS : [0x8a4527, 0x7a3a20, 0x9a5230], h === 1 ? M.metal : 0);
      if (h === 5) for (const w of [-2, 2]) b.set(x, h, w, BRASS, M.metal);
    }
    for (const [x, h] of [[-5, 7], [-5, 6], [-4, 5], [-3, 5], [-2, 5], [-1, 6], [-1, 7], [-3, 7], [-3, 6]])
      b.set(x, h, 0, BRASS, M.metal);
    b.box(5, 1, -2, 7, 1, 2, WOODD);
    b.box(6, 2, 0, 6, 9, 0, WOOD);
    b.box(6, 9, -2, 6, 11, -2, WOOD);
    b.box(6, 9, 2, 6, 10, 2, WOOD);
    b.box(6, 9, -2, 6, 9, 2, WOOD);
    disc(b, 1, 4, 6, 6, 2.6, (x, h) => (Math.hypot(x - 1, h - 4) < 1 ? RED : Math.hypot(x - 1, h - 4) < 2 ? PAPER : RED));
    if (n) b.lamp(-3, 1, 5, LAMP, 1.2);
  },
  combat(b, n) {
    // broadsword planted in a rock, round shield leaning in front of it
    b.box(1, 1, -4, 8, 1, 1, n ? SLATE : ROCK);
    b.box(2, 2, -3, 7, 2, 0, n ? SLATE : ROCK);
    b.box(3, 3, -2, 6, 9, -1, 0xaab6bc, M.metal);
    b.box(4, 3, -2, 5, 9, 0, 0xe6edf0, M.metal);
    b.box(0, 10, -2, 9, 11, 0, BRASS, M.metal);
    for (const x of [0, 9]) b.box(x, 9, -2, x, 12, 0, BRASSD, M.metal);
    b.box(4, 12, -2, 5, 15, -1, [0x7a3a20, 0x8a4527]);
    b.box(3, 16, -2, 6, 17, 0, BRASS, M.metal);
    disc(b, -3, 6, 3, 4, 4.6, (x, h, w) => (w === 3 ? WOODD : x < -3 === h < 6 ? [0xb83a2a, 0xad3626] : PAPER));
    disc(b, -3, 6, 3, 5, 5.7, IRON, M.metal, 4.4);
    disc(b, -3, 6, 5, 6, 1.4, BRASS, M.metal);
    b.box(-4, 1, 1, -2, 3, 2, WOODD);
  },
  bosses(b, n) {
    const BONE = [0xe9dfc4, 0xddd2b4, 0xf3ead2];
    b.ball(0, 8, 0, 6, BONE, 0, 0.92);
    b.box(-4, 2, -2, 4, 5, 4, BONE);
    b.clear(-4, 7, 4, -2, 9, 7);
    b.clear(2, 7, 4, 4, 9, 7);
    for (const s of [-1, 1]) {
      b.box(s * 3 - 1, 7, 3, s * 3 + 1, 9, 3, 0x1c1613);
      b.box(s * 3 - 1, 7, 4, s * 3 + 1, 8, 4, 0xff5a2a, M.glow);
      b.light(s * 3, 8, 5, 0xff5a2a, 1.4);
      const horn = [[6, 10], [7, 10], [8, 11], [9, 12], [9, 13], [9, 14], [8, 15]];
      horn.forEach(([x, h], i) => b.box(s * x - (i < 4 ? 1 : 0), h - 1, -1, s * x + (i < 3 ? 1 : 0), h, i < 4 ? 1 : 0, i > 4 ? 0xf3ead2 : [0x5a4a40, 0x4c3e36]));
    }
    b.box(0, 5, 5, 0, 6, 7, 0x1c1613);
    for (let x = -4; x <= 4; x++) if (x & 1) b.box(x, 2, 4, x, 3, 4, 0x2a211c);
    b.cyl(0, 0, 4.2, 13, 14, BRASS, M.metal, 3);
    for (const [x, w] of [[4, 0], [-4, 0], [0, 4], [0, -4], [3, 3], [-3, 3], [3, -3], [-3, -3]]) b.box(x, 15, w, x, 16, w, 0xf0be55, M.metal);
    b.set(0, 14, 5, RED, M.lamp);
    if (n) for (const x of [-7, 7]) b.lamp(x, 1, 5, LAMP, 1);
  },
  mobs(b, n) {
    // small red dragon, wings open
    const C = [0xb8412f, 0xa83828, 0xc64d38],
      B = 0xe9c98a;
    if (n) for (const w of [6, -7]) b.light(0, 6, w, 0xff9a50, 1.4);
    b.ball(0, 6, -1, 3.4, (x, h) => (h < 5 ? B : C), 0, 1);
    b.box(-2, 3, -4, 2, 7, 2, C);
    b.box(-1, 3, 1, 1, 7, 3, B);
    for (const x of [-3, 3]) for (const w of [-4, 2]) {
      b.box(x - 1, 1, w, x + 1, 4, w + 1, C);
      b.box(x - 1, 1, w + 2, x + 1, 1, w + 2, 0xf0e2bd);
    }
    b.box(-1, 8, 1, 1, 11, 3, C);
    b.box(-2, 11, 1, 2, 14, 5, C);
    b.box(-1, 11, 6, 1, 12, 8, C);
    b.box(-1, 11, 5, 1, 11, 8, B);
    for (const s of [-1, 1]) {
      b.set(s * 2, 13, 5, 0xffe08a, M.glow);
      b.set(s, 13, 8, 0x3a1510);
      b.box(s * 2, 15, 1, s * 2, 16, 1, B);
      b.set(s * 2, 17, 0, B);
      for (let i = 0; i <= 8; i++) {
        const x = s * (3 + i),
          t = 9 + Math.round(i * 0.75) - (i > 6 ? i - 6 : 0),
          len = 6 - (i % 4 ? 1 : 0) - Math.floor(i * 0.35);
        b.box(x, t, -3, x, t, -2, C);
        for (let k = 1; k <= len; k++) b.set(x, t - k, -3, i % 4 === 0 ? C : [0xe58a4a, 0xdb7d40]);
      }
    }
    for (let k = 0; k < 6; k++) b.box(k < 3 ? 0 : 0 + k - 2, 4 - Math.min(k, 3), -5 - Math.min(k, 3), k < 3 ? 1 : k - 1, 5 - Math.min(k, 3), -5 - Math.min(k, 3), C);
    for (let w = -4; w <= 1; w += 2) b.set(0, 10 - (w < -2 ? 1 : 0), w, B);
  },
  structures(b, n) {
    const W = n ? [0x9aa8a8, 0x8b9a9b, 0xa7b4b2] : STONE,
      roof = n ? [0x2f8f94, 0x287f86] : [0xb8563a, 0xab4e35];
    b.box(-6, 1, -5, 6, 6, 5, W);
    for (let x = -6; x <= 6; x += 2) for (const w of [-5, 5]) b.set(x, 7, w, W);
    for (const x of [-6, 6])
      for (const w of [-5, 5]) {
        b.cyl(x, w, 2.1, 1, 9, W);
        for (let k = 0; k < 4; k++) b.cyl(x, w, 2.8 - k * 0.8, 10 + k, 10 + k, roof);
        b.lamp(x, 7, w + Math.sign(w) * 2, LAMP, 0.8);
      }
    b.box(-3, 7, -3, 3, 12, 2, W);
    for (let x = -3; x <= 3; x += 2) for (const w of [-3, 2]) b.set(x, 13, w, W);
    for (const x of [-2, 2]) b.lamp(x, 10, 2, LAMP, 0.8);
    b.box(0, 13, 0, 0, 17, 0, WOODD);
    b.box(1, 15, 0, 4, 17, 0, RED);
    b.box(-2, 1, 5, 2, 5, 6, shade(W[1], 0.8));
    b.box(-1, 1, 6, 1, 4, 6, WOODD);
    b.lamp(0, 5, 6, LAMP, 1);
    b.box(-1, 0, 7, 1, 0, 8, 0xc4b18c);
  },
  biomes(b, n) {
    for (let x = -9; x <= 9; x++)
      for (let w = -9; w <= 9; w++) {
        if (!b.has(x, 0, w)) continue;
        if (x >= 0 && w >= 0) b.set(x, 0, w, [0xe6cd8c, 0xdcc07c]);
        else if (x < 0 && w < 0) b.set(x, 0, w, [0xeef4f5, 0xdfeaee]);
        else if (x < 0) {
          b.set(x, 0, w, 0x3f9fb8, M.water);
        }
      }
    // snowy peak
    for (let h = 1; h <= 14; h++)
      for (let x = -9; x <= 1; x++)
        for (let w = -9; w <= 1; w++)
          if (Math.hypot(x + 4, w + 4) + noise(x * 0.5, h * 0.4, w * 0.5) * 1.6 < 7 - h * 0.44)
            b.set(x, h, w, h > 7 + noise(x, 1, w) * 3 ? [0xffffff, 0xeaf2f5] : n ? [0x6d8791, 0x5d7782] : ROCK);
    // jungle tree
    b.box(5, 1, -5, 6, 8, -4, WOODD);
    b.ball(5, 9, -4, 4.4, n ? [0x2f9a78, 0x3bb088, 0x268a6c] : [0x4f8f3a, 0x5fa344, 0x437e33], M.leaf, 0.7, 1.6);
    // cactus
    const cac = [0x4f8a42, 0x5c9a4c];
    b.box(4, 1, 4, 5, 8, 5, cac);
    b.box(2, 4, 4, 3, 4, 5, cac);
    b.box(2, 5, 4, 2, 6, 5, cac);
    b.box(6, 5, 4, 7, 5, 5, cac);
    b.box(7, 6, 4, 7, 7, 5, cac);
    b.set(4, 9, 4, 0xe8608a);
    // boat on the lake
    b.box(-7, 1, 4, -2, 1, 5, WOODD);
    b.box(-8, 2, 4, -1, 2, 5, WOOD);
    b.box(-4, 3, 4, -4, 8, 4, WOODD);
    for (let k = 0; k < 4; k++) b.box(-3, 4 + k, 4, 0 - k, 4 + k, 4, PAPER);
  },
  nether(b) {
    for (let x = -5; x <= 5; x++)
      for (let h = 1; h <= 14; h++) {
        const frame = Math.abs(x) > 3 || h < 3 || h > 12;
        if (frame) b.box(x, h, -1, x, h, 1, OBS);
        else {
          const v = noise(x * 0.5 + 3, h * 0.42, Math.hypot(x, h - 7.5) * 0.6);
          b.lamp(x, h, 0, v > 0.6 ? 0xffd070 : v > 0.42 ? 0xff7a22 : 0xd8301c, 1.2, M.lamp);
        }
      }
    b.box(-7, 1, -4, -5, 3, -2, [0x7a2e2b, 0x8a3831]);
    b.box(-8, 1, -3, -7, 6, -3, [0x7a2e2b, 0x8a3831]);
    b.box(6, 1, -5, 7, 4, -3, [0x7a2e2b, 0x6a2726]);
    b.box(7, 5, -4, 7, 7, -4, 0xffc04a, M.lamp);
    for (let w = 2; w <= 9; w++) for (let x = -1; x <= 1; x++) if (b.has(x, 0, w)) b.lamp(x, 0, w, x ? 0xff7a22 : 0xffb347, 0.9, M.glow);
    for (let h = 1; h < 6; h++) b.lamp(0, -h, 9, 0xff8a2a, 0.8, M.glow);
    for (const [x, w] of [[-5, 4], [5, 5], [-3, 6]]) {
      b.box(x, 1, w, x, 2, w, 0x8a1f24);
      b.set(x, 3, w, 0xffb040, M.lamp);
    }
  },
  end(b) {
    b.cyl(0, 0, 5.6, 1, 1, OBS);
    b.cyl(0, 0, 4.2, 2, 2, OBS);
    for (let h = 0; h <= 12; h++) {
      const t = h / 12,
        r = 4.9 * Math.sin(Math.PI * Math.min(1, 0.2 + t * 0.8) ** 0.86) ** 0.72;
      b.cyl(0, 0, h === 12 ? 1 : Math.max(1, r), 3 + h, 3 + h, (x, y, w) => (hash(x, y, w) > 0.86 ? 0x4b5f78 : OBS[(x + y + w + 40) % 3]), M.metal);
    }
    for (let k = 0; k < 40; k++) {
      const a = k * 2.4,
        h = 4 + (k * 7) % 9,
        t = (h - 3) / 12,
        r = Math.round(4.9 * Math.sin(Math.PI * (0.2 + t * 0.8) ** 0.86) ** 0.72 + 0.2);
      const x = Math.round(Math.cos(a) * r),
        w = Math.round(Math.sin(a) * r);
      if (b.has(x, h, w)) b.lamp(x, h, w, k % 3 ? 0x5fe0cf : 0xd9fff2, 0.5);
    }
    for (const [x, w, h] of [[-7, 3, 7], [7, -3, 10], [6, 4, 4]]) {
      b.box(x, 1, w, x, h, w, 0xf2ecd8);
      b.lamp(x, h + 1, w, 0xfff3c8, 1);
      b.box(x - 1, 1, w, x + 1, 1, w, 0xb9a88a);
    }
  },
  magic(b, n) {
    // open book leaning back on a stone lectern
    b.box(-3, 1, -3, 3, 1, 3, n ? SLATE : STONE);
    b.box(-1, 2, -2, 1, 5, 1, n ? SLATE : STONE);
    for (let k = 0; k <= 11; k++)
      for (let x = -8; x <= 8; x++) {
        const ax = Math.abs(x),
          h = 3 + k,
          w = 5 - k;
        b.box(x, h - 1, w, x, h, w, ax === 8 && (k === 0 || k === 11) ? BRASS : 0x9a2f38);
        if (ax === 8 || k === 0 || k === 11) continue;
        const ink = ax > 1 && ax < 7 && k % 2 === 0 && hash(x, 5, k) > 0.12;
        b.box(x, h + 1, w, x, h + (ax > 0 && ax < 5 ? 2 : 1), w, ink ? (k === 10 ? RED : 0x4f5a66) : ax ? PAPER : 0xd0c09c);
      }
    b.crystal(-8, -3, 1, 14, 1.6, [0, 0], CRY, 0.3);
    b.crystal(8, -3, 1, 10, 1.5, [0.04, 0], CRY, 0.3);
    b.crystal(-7, 5, 1, 4, 1, [0, 0], CRY, 0.3);
    b.crystal(7, 5, 1, 3, 0.9, [0, 0], CRY, 0.3);
    b.lamp(-3, 16, -2, 0xffe08a, 1);
    b.lamp(2, 17, -3, 0x8ffbe5, 0.8);
  },
  food(b, n) {
    b.box(-9, 5, -5, 9, 5, 5, WOOD);
    for (const x of [-8, 8]) for (const w of [-4, 4]) b.box(x, 1, w, x, 4, w, WOODD);
    b.box(-3, 5, -6, 4, 5, 6, (x) => (x & 2 ? 0xc8432f : PAPER));
    for (const w of [-6, 6]) b.box(-3, 3, w, 4, 4, w, (x) => (x & 2 ? 0xc8432f : PAPER));
    b.box(-6, 6, -4, 6, 6, 4, 0xdfe5e6, M.metal);
    const sk = [0xb8682c, 0xa85a24, 0xc97a36];
    for (let x = -6; x <= 5; x++)
      for (let h = 0; h <= 7; h++)
        for (let w = -4; w <= 4; w++)
          if (Math.hypot((x + 0.5) / 5.6, (h - 2.6) / 4.6, w / 4.1) < 1) b.set(x, 7 + h, w, h > 5 ? [0xd98a3e, 0xe09a4c] : sk);
    for (const w of [-4, 4]) {
      b.ball(3, 9, w, 2.1, sk);
      b.line(5, 10, w, 7, 12, w, sk, 0, 0);
      b.box(7, 12, w, 8, 13, w, 0xf6eed8);
      b.box(8, 14, w, 9, 14, w, 0xf6eed8);
      b.set(9, 13, w, 0xf6eed8);
    }
    for (const [x, w] of [[-5, 4], [-2, 5], [-6, -4], [2, -5]]) b.ball(x, 7, w, 1, [0x6f9a3c, 0x82ad48]);
    b.box(-9, 6, 2, -8, 8, 4, 0xe0a94e);
    b.box(-9, 9, 2, -8, 9, 4, 0xfff6e2);
    b.box(-9, 6, -4, -8, 7, 0, [0xd79a4c, 0xc98a3e]);
    b.lamp(9, 6, -4, n ? LAMP : 0xffd28a, 1.1);
    b.box(-6, 1, 7, -4, 2, 8, WOODD);
    b.box(3, 1, 7, 5, 2, 8, WOODD);
  },
  farming(b, n) {
    for (let x = -9; x <= 9; x++)
      for (let w = -9; w <= 9; w++) {
        if (!b.has(x, 0, w)) continue;
        const row = (w + 20) % 4;
        b.set(x, 0, w, row === 0 ? (n ? 0x2f8fa0 : 0x4f9fb0) : [0x6b4630, 0x5d3c28], row === 0 ? M.water : 0);
        if (row === 0 || Math.hypot(x, w) > 8.6 || (Math.abs(x) < 4 && Math.abs(w) < 3)) continue;
        if (w < 1) {
          const t = 4 + Math.floor(hash(x, 4, w) * 3);
          for (let h = 1; h <= t; h++) b.set(x, h, w, h > t - 2 ? [0xf0c050, 0xe0ac3c] : [0xc9a542, 0xb9953a]);
        } else if (x % 2 === 0) {
          b.set(x, 1, w, 0xe8772e);
          b.box(x, 2, w, x, 3, w, [0x5f9a3c, 0x72ad48]);
        }
      }
    // scarecrow
    b.box(0, 1, 0, 0, 9, 0, WOODD);
    b.box(-6, 9, 0, 6, 9, 0, WOODD);
    b.box(-2, 5, -1, 2, 10, 1, [0x3f6f8c, 0x37647f]);
    b.box(-5, 8, -1, 5, 10, 1, [0x3f6f8c, 0x37647f]);
    b.box(-2, 5, 1, 2, 5, 1, BRASSD);
    for (const s of [-1, 1]) b.box(s * 6, 8, -1, s * 7, 10, 1, [0xe8c25a, 0xd9b048]);
    b.box(-2, 3, -1, 2, 4, 1, [0xe8c25a, 0xd9b048]);
    b.box(-2, 11, -2, 2, 14, 2, [0xe8892e, 0xdb7a24]);
    b.set(-1, 13, 2, n ? 0xffe08a : 0x33190c, n ? M.glow : 0);
    b.set(1, 13, 2, n ? 0xffe08a : 0x33190c, n ? M.glow : 0);
    b.box(-1, 12, 2, 1, 12, 2, n ? 0xffe08a : 0x33190c, n ? M.glow : 0);
    b.cyl(0, 0, 4.2, 15, 15, [0xd9b058, 0xcaa04a]);
    b.cyl(0, 0, 2.1, 16, 17, [0xd9b058, 0xcaa04a]);
    b.cyl(0, 0, 2.2, 16, 16, RED, 0, 1);
  },
  seasons(b, n) {
    const q = [
      n ? [0xf59a86, 0xec8876, 0xfbb8a2] : [0xf2a7b5, 0xeb93a5, 0xf8c3cb], // spring
      [0x5f9f3f, 0x6fb04a, 0x518d36], // summer
      [0xe07a2c, 0xd0641f, 0xeb9a3a], // autumn
      [0xf4f8f8, 0xe2ecef, 0xffffff], // winter
    ];
    const g = [[0xb7c46a, 0xc6cf7a], n ? MOSS : GRASS, [0xb98a48, 0xa97a3c], [0xf0f5f6, 0xe0eaee]];
    const at = (x, w) => (x < 0 ? (w >= 0 ? 0 : 3) : w >= 0 ? 2 : 1);
    for (let x = -9; x <= 9; x++) for (let w = -9; w <= 9; w++) if (b.has(x, 0, w)) b.set(x, 0, w, g[at(x, w)]);
    b.box(-1, 1, -1, 1, 7, 1, n ? [0x8a6a50, 0x7a5c44] : WOODD);
    for (const [x, w] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) b.box(x, 1, w, x, 2, w, WOODD);
    for (const [x, w] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) b.line(x, 6, w, x * 4, 9, w * 4, WOODD);
    b.ball(0, 11, 0, 8.6, (x, h, w) => { const c = q[at(x, w)]; return c[Math.floor(hash(x, h, w) * 3)]; }, M.leaf, 0.62, 1.4);
    for (let k = 0; k < 60; k++) {
      const x = Math.round((hash(k, 1, 5) - 0.5) * 17),
        w = Math.round((hash(k, 2, 5) - 0.5) * 17),
        s = at(x, w);
      if (b.has(x, 0, w) && !b.has(x, 1, w) && s !== 1) b.set(x, 1, w, q[s]);
    }
    b.ball(-6, 2, -5, 1.6, 0xffffff);
    b.ball(-6, 4, -5, 1.1, 0xffffff);
  },
  storage(b, n) {
    // open chest full of loot, with a backpack and a barrel
    const C = [0xb07a3c, 0xa36e34, 0xbd8746];
    b.walls(-8, 1, -5, 4, 6, 3, C);
    for (const x of [-8, 4]) for (const w of [-5, 3]) b.box(x, 1, w, x, 6, w, IROND, M.metal);
    b.walls(-8, 6, -5, 4, 6, 3, IROND, M.metal);
    b.box(-7, 2, -4, 3, 5, 2, WOODD);
    for (let x = -7; x <= 3; x++)
      for (let w = -4; w <= 2; w++) {
        const t = 6 + Math.round(2.4 - Math.hypot((x + 2) * 0.42, (w + 1) * 0.6) + hash(x, 3, w));
        for (let h = 6; h <= t; h++) b.set(x, h, w, hash(x, h, w) > 0.9 ? 0x54e0dc : [0xf4c542, 0xe8b030, 0xffd968], hash(x, h, w) > 0.9 ? M.lamp : M.metal);
      }
    for (let k = 0; k <= 7; k++) b.box(-8, 7 + k, -6 - (k >> 2), 4, 7 + k, -5 - (k >> 2), k === 0 || k === 7 ? IROND : C, k === 0 || k === 7 ? M.metal : 0);
    for (const x of [-8, 4]) b.box(x, 7, -6, x, 14, -4, IROND, M.metal);
    b.box(-3, 3, 4, -1, 6, 4, BRASS, M.metal);
    b.set(-2, 4, 5, 0x2a1c10);
    if (n) b.light(-2, 10, 0, LAMP, 1.2);
    const P = n ? [0x2f9aa0, 0x2a8a90] : [0x3f7f86, 0x37727a];
    b.box(4, 1, 5, 9, 5, 8, P);
    b.box(5, 6, 5, 8, 7, 8, P);
    b.box(5, 1, 9, 8, 3, 9, shade(P[0], 0.8));
    for (const x of [5, 8]) b.box(x, 4, 9, x, 6, 9, BRASS, M.metal);
    b.box(4, 8, 6, 9, 9, 7, 0xd9c08a);
    b.cyl(8, -3, 2.4, 1, 6, (x, h) => (h === 2 || h === 5 ? IROND : WOOD[(x + 20) % 3]));
    for (const [x, w, h] of [[-6, 6, 2], [-5, 7, 1], [-7, 6, 1], [-4, 6, 1], [-6, 5, 1]]) b.box(x, 1, w, x, h, w, 0xf0be45, M.metal);
  },
  "applied-energistics"(b) {
    const S1 = [0x9dacb8, 0x92a1ae],
      D = 0x2a3440;
    b.box(-9, 1, -4, 4, 14, 0, S1);
    b.box(-9, 1, -4, 4, 1, 1, D);
    for (const x of [-9, -2, 4 + 0]) b.box(x, 1, 1, x, 14, 1, S1);
    b.box(-9, 14, 1, 4, 14, 1, S1);
    for (const x0 of [-8, -1])
      for (let r = 0; r < 4; r++) {
        const y = 3 + r * 3,
          w = x0 < -2 ? 5 : 4;
        b.box(x0, y - 1, 1, x0 + w, y + 1, 1, D);
        b.box(x0, y, 1, x0 + w, y + 1, 1, hash(x0, y, 1) > 0.25 ? 0x4a5866 : D);
        for (let k = 0; k <= w; k++) {
          const v = hash(x0 + k, y, 9);
          b.lamp(x0 + k, y, 1, v > 0.82 ? 0xff7a3a : v > 0.7 ? 0xffd060 : 0x4fe6e0, 0.75);
        }
      }
    // controller block with cable
    b.box(5, 1, -3, 9, 5, 1, D);
    b.box(6, 2, 2, 8, 4, 2, 0x63f0ec, M.lamp);
    b.light(7, 3, 3, 0x63f0ec, 1.2);
    b.box(6, 6, -2, 8, 6, 0, 0x63f0ec, M.lamp);
    b.box(7, 7, -1, 7, 11, -1, 0x4fd3cb, M.lamp);
    b.box(5, 11, -1, 7, 11, -1, 0x4fd3cb, M.lamp);
    b.crystal(6, 6, 1, 6, 1.3, [0.08, 0], CRY, 0.3);
    b.crystal(3, 7, 1, 3, 0.9, [0, 0], CRY, 0.3);
    b.crystal(-7, 6, 1, 4, 1, [-0.1, 0], CRY, 0.3);
  },
  mekanism(b) {
    const S1 = [0xaab4b8, 0x9ea9ad, 0xb6c0c3],
      T = 0x2f9c94;
    b.box(-4, 1, -5, 4, 9, 3, S1);
    b.box(-5, 1, -6, 5, 1, 4, IROND, M.metal);
    b.box(-5, 9, -6, 5, 9, 4, IRON, M.metal);
    b.box(-3, 10, -4, 3, 11, 2, T, M.metal);
    b.box(-3, 3, 4, 3, 7, 4, 0x24303a);
    b.box(-2, 4, 4, 2, 6, 4, 0x58f0a8, M.lamp);
    b.light(0, 5, 5, 0x58f0a8, 1.3);
    b.box(-3, 8, 4, 3, 8, 4, T, M.metal);
    for (const [cx, c] of [[-8, 0x46d8e8], [8, 0xffb03a]]) {
      b.cyl(cx, 0, 2.9, 1, 2, IRON, M.metal);
      b.cyl(cx, 0, 2.3, 3, 9, c, M.lamp);
      for (const h of [6]) b.cyl(cx, 0, 2.8, h, h, IRON, M.metal, 2.2);
      b.cyl(cx, 0, 2.3, 10, 11, 0xdfe9ea, M.metal);
      b.cyl(cx, 0, 2.9, 12, 13, IRON, M.metal);
      b.cyl(cx, 0, 1.2, 14, 14, T, M.metal);
      for (const [i, k] of [[2, 2], [-2, 2], [2, -2], [-2, -2]]) b.box(cx + i, 3, k, cx + i, 11, k, STEEL, M.metal);
      b.light(cx, 6, 4, c, 1.2);
      b.light(cx + Math.sign(cx) * 4, 6, 0, c, 1.2);
      b.box(Math.min(cx, Math.sign(cx) * 4), 14, 0, Math.max(cx, Math.sign(cx) * 4), 15, 0, T, M.metal);
      b.box(Math.sign(cx) * 3, 10, 0, Math.sign(cx) * 3 + 0, 15, 0, T, M.metal);
    }
    b.cyl(0, -1, 1.6, 12, 14, IROND, M.metal, 0.6);
  },
  create(b) {
    b.box(-7, 1, -3, 8, 1, 3, [0x8d8a80, 0x9a968b]);
    stamp(b, gear(6, 3), -3, 9, 0);
    stamp(b, gear(3, 3, COPPER), 7, 7, 0);
    for (const [x, h] of [[-3, 9], [7, 7]]) {
      b.box(x, h, -4, x, h, 5, WOODD);
      b.box(x - 1, 1, -4, x + 1, h + 1, -3, [0x8d8a80, 0x9a968b, 0x7f7c72]);
      disc(b, x, h, 3, 3, 1.4, 0x5b5f63, M.metal);
      b.set(x, h, 4, BRASS, M.metal);
    }
    b.box(-3, 9, -7, -3, 9, -4, 0x8c9196, M.metal);
    b.box(-6, 1, 5, -3, 3, 7, WOOD);
    b.box(-6, 1, 5, -3, 1, 7, BRASS, M.metal);
    b.box(-6, 3, 5, -3, 3, 7, BRASS, M.metal);
    b.lamp(3, 2, 3, LAMP, 1);
  },
  automation(b, n) {
    // yellow robot arm lifting a part off a belt
    b.box(-10, 3, 2, 10, 3, 6, (x) => (x & 1 ? 0x33383e : 0x4e555d));
    for (const w of [1, 7]) b.box(-10, 3, w, 10, 4, w, BRASS, M.metal);
    for (const x of [-8, 0, 8]) for (const w of [2, 6]) b.box(x, 1, w, x, 2, w, IROND, M.metal);
    b.box(-9, 4, 3, -7, 6, 5, COPPER, M.metal);
    const Y = [0xf0b22a, 0xe5a722];
    b.cyl(-6, -4, 3.2, 1, 2, IROND, M.metal);
    b.cyl(-6, -4, 2.2, 3, 5, IRON, M.metal);
    b.line(-7, 6, -5, -8, 12, -5, Y, 0, 2);
    disc(b, -7, 13, -6, -2, 1.5, IROND, M.metal);
    b.line(-5, 12, -5, 4, 13, 1, Y, 0, 2);
    disc(b, 6, 14, 1, 5, 1.5, IROND, M.metal);
    b.box(5, 11, 2, 7, 13, 4, Y);
    b.box(3, 10, 2, 9, 10, 4, IROND, M.metal);
    for (const x of [3, 9]) b.box(x, 6, 3, x, 9, 3, STEEL, M.metal);
    b.box(4, 6, 2, 8, 9, 4, n ? 0x4fd3cb : 0xff9a3c, M.lamp);
    b.light(6, 8, 5, n ? 0x4fd3cb : 0xff8a2a, 1);
    b.box(2, 1, -7, 6, 6, -4, [0x4f7d80, 0x466f73]);
    b.box(3, 4, -3, 5, 5, -3, 0x74e2d6, M.lamp);
    b.lamp(4, 7, -5, 0xff5a40, 0.8);
  },
  transport(b) {
    for (let x = -11; x <= 11; x++) {
      if (x & 1) b.box(x, 1, -3, x, 1, 3, WOODD);
      else if (b.has(x, 0, 0)) b.box(x, 1, -3, x, 1, 3, [0x8d877b, 0x99938a]);
      for (const w of [-2, 2]) b.set(x, 2, w, 0xaab2b7, M.metal);
    }
    // engine, front to the right
    const C = [0xb8432f, 0xaa3b29];
    b.box(-9, 5, -2, 9, 5, 2, IROND);
    for (const x of [-7, -3, 1, 6])
      for (const w of [-3, 3]) {
        const r = x === 6 ? 1 : 1.6;
        for (let i = -2; i <= 2; i++) for (let h = -2; h <= 2; h++) if (Math.hypot(i, h) <= r + 0.3) b.set(x + i, 4 + h - (x === 6 ? 1 : 0), w, Math.hypot(i, h) < 0.8 ? BRASS : C, 0);
      }
    b.box(-7, 4, 4, 1, 4, 4, STEEL, M.metal);
    for (let x = -2; x <= 8; x++)
      for (let h = -3; h <= 3; h++) for (let w = -3; w <= 3; w++) if (Math.hypot(h, w) < 3.3) b.set(x, 9 + h, w, x === 8 ? IROND : x === 0 || x === 4 ? BRASS : [0x3f8274, 0x397869], M.metal);
    disc3(b, 9, 9, 0, 1.4, 0xffe0a0);
    b.box(-9, 6, -3, -3, 12, 3, C);
    b.box(-8, 9, -3, -4, 11, 3, 0xffd28a, M.lamp);
    b.box(-9, 9, -2, -9, 11, 2, 0xffd28a, M.lamp);
    b.light(-6, 10, 4, LAMP, 1);
    b.box(-10, 13, -4, -2, 13, 4, IROND);
    b.box(-9, 14, -2, -3, 14, 2, IRON);
    b.cyl(6, 0, 1.1, 12, 14, IROND, M.metal);
    b.cyl(6, 0, 2, 15, 16, IROND, M.metal, 1);
    b.cyl(2, 0, 1.1, 12, 13, BRASS, M.metal);
    for (let k = 0; k < 3; k++) b.box(10, 2 + k, -3 + k, 10 + (k < 2 ? 1 : 0), 2 + k, 3 - k, BRASSD, M.metal);
  },
  resources(b, n) {
    const rk = n ? [0x5d7782, 0x51697a, 0x6d8791] : ROCK;
    for (let x = -8; x <= 8; x++)
      for (let w = -7; w <= 7; w++) {
        const t = 7.2 - Math.hypot(x * 0.8, w) * 0.95 + noise(x * 0.4, 5, w * 0.4) * 2.4;
        for (let h = 1; h <= t; h++) b.set(x, h, w, rk);
      }
    const ore = [[-4, 3, 0xf4c542], [4, 3, 0x54e0dc], [0, 5, 0xe8452f], [-1, -4, 0xf4c542], [6, -1, 0xe8452f], [-6, -1, 0x54e0dc], [2, 1, 0xf4c542], [-3, -1, 0x54e0dc], [3, -4, 0x54e0dc]];
    for (const [x, w, c] of ore) {
      let h = 12;
      while (h > 0 && !b.has(x, h, w)) h--;
      for (const [i, j, k] of [[0, 0, 0], [1, 0, 0], [0, 0, 1], [0, 1, 0], [-1, -1, 1], [1, -1, 1], [0, -1, 2]]) if (j > 0 || b.has(x + i, h + j, w + k)) b.set(x + i, h + j, w + k, c, M.lamp);
      b.light(x, h + 2, w, c, 0.7);
    }
    // pickaxe: shaft from low left to high right, curved head across its top
    for (let k = 0; k <= 12; k++) b.box(-6 + k, 3 + k, 0, -5 + k, 3 + k, 1, k < 3 ? WOODD : WOOD);
    for (let a = -58; a <= 58; a += 2) {
      const t = ((a + 45) * Math.PI) / 180,
        th = Math.abs(a) > 48 ? 0.5 : 2;
      for (let q = 0; q <= th; q += 0.5)
        for (let w = 0; w <= 1; w++) b.set(-1.5 + Math.cos(t) * (9.6 - q), 7.5 + Math.sin(t) * (9.6 - q), w, q < 0.6 ? 0x9ff5ec : 0x3fb8b8, M.metal);
    }
  },
  building(b, n) {
    // house going up: brick below, open frame and scaffold on one side
    const W = [0xe6d9b8, 0xdccfae];
    b.box(-7, 1, -5, 5, 1, 5, STONE);
    b.walls(-7, 2, -5, 5, 8, 5, BRICK);
    b.clear(0, 6, -5, 5, 8, 5);
    b.clear(3, 5, -5, 5, 5, 5);
    for (const [x, w] of [[5, 5], [5, -5], [0, 5], [0, -5]]) b.box(x, 2, w, x, 9, w, WOOD);
    b.box(0, 9, 5, 5, 9, 5, WOOD);
    b.box(0, 9, -5, 5, 9, -5, WOOD);
    b.box(5, 9, -5, 5, 9, 5, WOOD);
    for (let k = 0; k <= 6; k++)
      for (const s of [-1, 1]) {
        b.box(-8, 9 + k, s * (6 - k), -1, 9 + k, s * (6 - k), n ? [0x2f8f94, 0x287f86] : [0x4f7f8c, 0x456f7c]);
        for (const x of [2, 5]) b.set(x, 9 + k, s * (6 - k), WOOD);
        if (k < 6) b.box(-7, 9 + k, 0, -7, 9 + k, s * (5 - k), W);
      }
    b.box(-1, 15, 0, 5, 15, 0, WOOD);
    b.box(-5, 1, 5, -4, 4, 5, WOODD);
    b.box(-2, 4, 5, -1, 6, 5, 0xffd28a, M.lamp);
    b.light(-2, 5, 6, LAMP, 1);
    for (const w of [-2, 2]) b.box(-7, 4, w, -7, 6, w + 1, 0xffd28a, M.lamp);
    // scaffold
    for (const x of [1, 8]) for (const w of [7]) b.box(x, 1, w, x, 11, w, 0xd8a53a);
    b.box(8, 1, 0, 8, 11, 0, 0xd8a53a);
    b.box(0, 7, 6, 9, 7, 7, [0xc99a5e, 0xb98a50]);
    b.box(7, 7, 0, 8, 7, 6, [0xc99a5e, 0xb98a50]);
    b.line(2, 1, 7, 7, 6, 7, 0xd8a53a);
    b.box(3, 8, 6, 5, 9, 7, BRICK);
    b.box(-8, 1, 7, -6, 2, 8, BRICK);
    b.box(-8, 3, 7, -7, 3, 8, BRICK);
  },
  exploration(b) {
    // upright, unrolled map with curled ends
    const cx = (x) => Math.round(x * x * 0.012);
    for (let x = -8; x <= 8; x++)
      for (let h = 2; h <= 14; h++) {
        const w = -3 + Math.round((14 - h) * 0.35) - cx(x);
        const sea = noise(x * 0.28 + 2, h * 0.28, 3) > 0.52;
        const edge = Math.abs(x) === 8 || h < 3 || h > 13;
        b.box(x, h, w - 1, x, h, w, edge ? 0xcfa96a : sea ? 0x5fa7ae : [0xf0deb0, 0xe8d4a2]);
      }
    const on = (x, h, c) => b.set(x, h, -3 + Math.round((14 - h) * 0.35) - cx(x) + 1, c);
    for (const [x, h] of [[-6, 4], [-5, 5], [-4, 6], [-2, 6], [-1, 7], [0, 8], [1, 9], [3, 9], [4, 10]]) on(x, h, 0x5a3a22);
    for (let k = -1; k <= 1; k++) (on(6 + k, 11 + k, RED), on(6 + k, 11 - k, RED));
    for (const [h, w] of [[1, 2], [15, -3]])
      for (let x = -9; x <= 9; x++) for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) if (Math.abs(x) < 9 || !(i || k)) b.set(x, h + i + (h < 5 ? 1 : 0), w + k, Math.abs(x) === 9 ? WOODD : i * k ? 0xb98d50 : 0xdcb878);
    // compass lying in front
    b.cyl(4, 6, 3.4, 1, 2, BRASS, M.metal);
    b.cyl(4, 6, 2.4, 2, 3, PAPER);
    b.cyl(4, 6, 3.4, 3, 3, BRASS, M.metal, 2.4);
    b.line(4, 4, 6, 6, 4, 4, RED);
    b.line(4, 4, 6, 2, 4, 8, 0x2f3a44);
    b.box(-6, 1, 6, -3, 3, 8, [0x8a5a34, 0x7a4e2c]);
    b.box(-6, 3, 5, -3, 3, 8, BRASS, M.metal);
    b.lamp(-7, 1, 5, LAMP, 1.1);
  },
  ftb(b, n) {
    // quest board with a roof, papers and a banner
    for (const x of [-9, 5]) b.box(x, 1, -1, x + 1, 13, 0, WOODD);
    b.box(-8, 4, -1, 5, 12, -1, WOOD);
    b.box(-8, 3, -1, 5, 3, 0, WOODD);
    for (let k = 0; k < 3; k++) for (const s of [-1, 1]) b.box(-10, 13 + k, -0.5 + s * (2.5 - k) - (s < 0 ? 1 : 0) + 0.5, 7, 13 + k, -0.5 + s * (2.5 - k) + 0.5, n ? [0x2f8f94, 0x287f86] : [0xb8563a, 0xab4e35]);
    const paper = (x, h, i, j, c, tick) => {
      b.box(x, h - j, 0, x + i, h, 0, c);
      b.set(x + (i >> 1), h, 1, RED, 0);
      if (tick) {
        b.set(x + 1, h - j + 2, 1, 0x3f8f4a);
        b.set(x + 2, h - j + 1, 1, 0x3f8f4a);
        b.set(x + 3, h - j + 2, 1, 0x3f8f4a);
        b.set(x + 4, h - j + 3, 1, 0x3f8f4a);
      } else for (let k = 1; k < j; k += 2) b.box(x + 1, h - 1 - k, 1, x + i - 1, h - 1 - k, 1, null);
    };
    paper(-7, 12, 5, 4, PAPER, true);
    paper(0, 12, 4, 3, 0xf2d58a);
    paper(-7, 6, 3, 2, 0xf2d58a);
    paper(-2, 7, 6, 3, PAPER);
    b.box(-1, 5, 0, 3, 5, 0, 0x8a7a60);
    b.box(-1, 6, 0, 2, 6, 0, 0x8a7a60);
    b.box(1, 10, 0, 3, 10, 0, 0x8a7a60);
    // banner
    b.box(9, 1, 2, 9, 15, 2, WOODD);
    b.box(7, 14, 3, 11, 14, 3, BRASS, M.metal);
    for (let h = 5; h <= 13; h++) for (let x = 7; x <= 11; x++) if (h > 5 || x === 7 || x === 11) b.set(x, h, 3, x === 7 || x === 11 ? BRASS : [0x3f7f86, 0x37727a]);
    for (const [x, h] of [[9, 11], [8, 10], [9, 10], [10, 10], [9, 9]]) b.set(x, h, 4, 0xf4c542, M.lamp);
    b.box(-6, 1, 5, -2, 3, 7, [0xb07a3c, 0xa36e34]);
    b.box(-6, 4, 5, -2, 4, 7, IROND);
    b.set(-4, 3, 8, BRASS, M.metal);
    b.lamp(-9, 2, 2, LAMP, 1.2);
    b.lamp(5, 2, 2, LAMP, 1.2);
  },
  gameplay(b) {
    const C = [0xd8342c, 0xcc2c26];
    art(b, -7, 16, -2, 2, { r: [C], d: [[0xa32420, 0x982019]], p: [0xff8a78], w: [0xffe9e0] }, [
      "..rrr.....rrr..",
      ".rrrrr...rrrrr.",
      "rrwwrrr.rrrrrrd",
      "rwwprrrrrrrrrrd",
      "rwprrrrrrrrrrrd",
      "rrrrrrrrrrrrrrd",
      ".rrrrrrrrrrrrd.",
      "..rrrrrrrrrrd..",
      "...rrrrrrrrd...",
      "....rrrrrrd....",
      ".....rrrrd.....",
      "......rrd......",
      ".......d.......",
    ]);
    b.cyl(0, 0, 3.6, 1, 1, STONE);
    b.cyl(0, 0, 2.4, 2, 3, STONE);
    b.cyl(0, 0, 2.8, 4, 4, BRASS, M.metal);
    for (const [x, h, w] of [[-7, 1, 4], [6, 1, 5], [-4, 1, 7], [8, 1, -2], [3, 1, 7]]) {
      b.box(x - 1, h, w - 1, x, h + 1, w, [0xb8e84a, 0xd6f27a], M.lamp);
      b.light(x + 1, h + 1, w, 0xb8e84a, 0.6);
    }
  },
  info(b) {
    // magnifying glass
    disc(b, -2, 11, -1, 0, 5.4, (x, h) => (x + h > 11 && x + h < 14 ? 0xf2fbfb : [0xa9dde0, 0x9bd3d8]), M.metal);
    disc(b, -2, 11, -2, 1, 6.6, BRASS, M.metal, 5.2);
    b.line(3, 6, -2, 4, 5, -2, IROND, M.metal, 2);
    b.line(5, 4, -2, 9, 0, -2, [0x8a4527, 0x7a3a20], 0, 2);
    // letter i seen through the lens
    b.box(-3, 7, 1, -1, 11, 1, 0x23424c);
    b.box(-4, 7, 1, 0, 7, 1, 0x23424c);
    b.box(-4, 11, 1, -3, 11, 1, 0x23424c);
    b.box(-3, 13, 1, -1, 14, 1, 0x23424c);
    b.box(-7, 1, -3, 1, 2, 2, STONE);
    b.box(-5, 3, -2, 0, 4, 1, STONE);
    b.box(-7, 1, 5, -2, 1, 8, 0x8a2f3a);
    b.box(-6, 2, 5, -2, 2, 7, PAPER);
    b.box(-7, 3, 5, -2, 3, 8, 0x8a2f3a);
    b.lamp(3, 1, 6, LAMP, 1);
  },
  rendering(b) {
    // camera on a tripod
    for (const [x, w] of [[-6, 5], [6, 5], [0, -7]]) b.line(0, 6, 0, x, 1, w, IROND, 0, 1);
    b.box(-2, 5, -2, 2, 6, 2, IROND, M.metal);
    b.box(-8, 7, -3, 8, 15, 2, [0x3a3f46, 0x43484f]);
    b.box(-8, 14, -3, 8, 15, 2, STEEL, M.metal);
    b.box(-8, 7, -3, 8, 7, 2, STEEL, M.metal);
    b.box(-3, 16, -2, 3, 17, 1, STEEL, M.metal);
    disc(b, 0, 11, 3, 5, 4.2, IROND, M.metal);
    disc(b, 0, 11, 6, 6, 4.2, BRASS, M.metal, 3.1);
    disc(b, 0, 11, 6, 6, 3, (x, h) => (Math.hypot(x, h - 11) < 1.5 ? 0x123a5a : 0x2f8fc0), M.lamp);
    b.box(-2, 12, 6, -1, 13, 6, 0xeafcff, M.lamp);
    b.box(5, 12, 3, 7, 13, 3, 0xfff2c0, M.lamp);
    b.box(-7, 16, -1, -5, 16, 1, RED);
    b.box(-7, 9, 3, -6, 11, 3, [0xb8432f]);
  },
  client(b, n) {
    // monitor showing a little landscape, with keyboard and mouse
    b.box(-10, 4, -3, 10, 16, -2, IROND);
    b.box(-10, 4, -1, 10, 16, -1, [0xd8d2c2, 0xcfc9b8]);
    for (let x = -9; x <= 9; x++)
      for (let h = 6; h <= 15; h++) {
        const hill = 8.4 + Math.sin(x * 0.55) * 1.6 + Math.sin(x * 0.23 + 1) * 1.2;
        const c = Math.hypot(x - 5, h - 13) < 1.6 ? 0xfff0a0 : h < hill - 2 ? 0x8a5c38 : h < hill ? 0x6fbf4a : 0x5fb8e8;
        b.set(x, h, -1, c, M.lamp);
      }
    b.light(0, 9, 1, 0x7fd0e8, 1);
    b.box(-6, 8, -1, -5, 10, -1, 0x7a4a2a, M.lamp);
    b.box(-7, 11, -1, -4, 13, -1, 0x3f9f3a, M.lamp);
    b.box(-9, 5, -1, -7, 5, -1, 0x9a9484);
    b.set(9, 5, -1, 0x58f0a8, M.lamp);
    b.box(-2, 2, -3, 2, 4, -2, IRON);
    b.box(-5, 1, -5, 5, 1, 0, IRON);
    b.box(-8, 1, 3, 4, 1, 7, IROND);
    for (let x = -7; x <= 3; x += 2) for (const w of [3, 5]) b.box(x, 2, w, x, 2, w, x === 3 && w === 3 ? RED : 0xe6e0d0);
    b.box(-4, 2, 7, 0, 2, 7, 0xe6e0d0);
    b.box(6, 1, 4, 8, 2, 7, 0xe6e0d0);
    b.box(7, 2, 4, 7, 3, 4, n ? 0x4fd3cb : RED);
  },
  performance(b, n) {
    // speed gauge
    const cy = 5;
    for (let x = -10; x <= 10; x++)
      for (let h = -2; h <= 10; h++) {
        const d = Math.hypot(x, h);
        if (d > 10.3 || (h < 0 && Math.abs(x) > 9)) continue;
        const a = Math.atan2(h, x) / Math.PI; // 0 right .. 1 left
        b.box(x, cy + h, -2, x, cy + h, 0, IROND, M.metal);
        if (d > 9.2) b.box(x, cy + h, 0, x, cy + h, 2, BRASS, M.metal);
        else if (h >= 0 && d > 5.6) {
          b.set(x, cy + h, 1, a > 0.66 ? 0xe04a32 : a > 0.36 ? 0xf4c542 : 0x5fc85a, M.lamp);
        } else b.set(x, cy + h, 1, n ? 0x1f3a44 : PAPER);
      }
    b.box(-9, cy - 2, 0, 9, cy - 2, 2, BRASS, M.metal);
    for (let k = 0; k <= 8; k++) b.box(Math.round(k * 0.82), cy + Math.round(k * 0.62), 2, Math.round(k * 0.82), cy + Math.round(k * 0.62) + (k < 6 ? 1 : 0), 2, n ? 0xffffff : 0x2a2f36, n ? M.lamp : 0);
    disc(b, 0, cy, 2, 3, 1.6, RED);
    b.box(-6, 1, -3, 6, 2, 2, STONE);
    b.light(0, 11, 3, 0xf4c542, 0.8);
    // speed lines
    for (const [x, w, l] of [[-8, 5, 5], [-4, 7, 6], [2, 5, 4]]) b.box(x, 1, w, x + l, 1, w, n ? 0x4fd3cb : PAPER, n ? M.lamp : 0);
  },
  stability(b, n) {
    const A = [0x5a626b, 0x515962, 0x646c75];
    b.box(-6, 1, -4, 6, 3, 4, n ? [0x8ba0a4, 0x7c9297] : STONE);
    b.box(-7, 1, -5, 7, 1, 5, n ? [0x8ba0a4, 0x7c9297] : STONE);
    b.box(-5, 4, -3, 5, 5, 3, A, M.metal);
    b.box(-3, 6, -2, 3, 8, 2, A, M.metal);
    b.box(-5, 9, -3, 6, 9, 3, A, M.metal);
    b.box(-6, 10, -3, 7, 12, 3, A, M.metal);
    b.box(-6, 13, -3, 7, 13, 3, 0x9aa4ac, M.metal);
    for (let k = 0; k < 5; k++) b.box(-7 - k, 10 + (k >> 1), -2 + (k >> 1), -7 - k, 13, 2 - (k >> 1), A, M.metal);
    b.box(-9, 13, -1, -7, 13, 1, 0x9aa4ac, M.metal);
    // hammer
    b.box(-3, 15, 0, 7, 15, 0, WOOD);
    b.box(-4, 14, -3, -2, 16, 3, 0x2b2f36, M.metal);
    for (const w of [-3, 3]) b.box(-4, 14, w, -2, 16, w, BRASS, M.metal);
    for (const x of [-7, 7]) for (const w of [-4, 4]) b.set(x, 2, w, BRASS, M.metal);
    b.lamp(6, 2, 6, LAMP, 1.2);
    b.lamp(-6, 2, 6, LAMP, 1.2);
    b.set(6, 1, 6, IROND);
    b.set(-6, 1, 6, IROND);
  },
  libraries(b) {
    const BK = [0xc93a2a, 0x2f8f98, 0xe6ae3c, 0x4a8f45, 0xf0e4c4, 0x2f5f8a, 0xd9703a];
    const shelf = (x0, x1, rows, w0) => {
      const H = rows * 4 + 1;
      b.box(x0, 1, w0 - 1, x1, H, w0 - 1, WOODD);
      for (const x of [x0, x1]) b.box(x, 1, w0 - 2, x, H, w0 + 1, WOOD);
      for (let r = 0; r <= rows; r++) b.box(x0, 1 + r * 4, w0 - 2, x1, 1 + r * 4, w0 + 1, WOOD);
      for (const s of [0, 1])
        for (let r = 0; r < rows; r++)
          for (let x = x0 + 1; x < x1; x++) {
            const id = Math.floor((x + r * 3 + s * 5 + 40) / 1.6),
              c = BK[Math.floor(hash(id, r, x0 + s) * 7)],
              t = 2 + (hash(id, r, 8) > 0.35 ? 1 : 0);
            if (hash(id, r, 3) > 0.93) continue;
            b.box(x, 2 + r * 4, s ? w0 - 2 : w0, x, 1 + r * 4 + t, s ? w0 - 2 : w0, c);
            if (t === 3) b.set(x, 3 + r * 4, s ? w0 - 2 : w0, shade(c, 1.35));
          }
    };
    shelf(-8, 3, 3, -3);
    shelf(3, 8, 2, -3);
    // big books on the ground and on the low shelf
    const tome = (x, h, w, i, k, c) => {
      b.box(x, h, w, x + i, h + 2, w + k, c);
      b.box(x + 1, h + 1, w + 1, x + i, h + 1, w + k, PAPER);
    };
    tome(2, 1, 3, 6, 4, RED);
    tome(3, 4, 3, 5, 4, 0x3f7f86);
    b.box(4, 10, -4, 4, 13, -2, 0x4f7d4a);
    b.box(5, 10, -4, 5, 12, -2, RED);
    b.box(6, 10, -4, 6, 13, -2, 0xe6d9b8);
    b.lamp(-7, 14, -3, LAMP, 1.2);
    b.lamp(8, 1, 0, LAMP, 1);
  },
  all(b) {
    // works on top, crystals and trees underneath
    b.box(-7, 1, -6, 1, 5, -1, BRICK);
    for (let x = -7; x <= 1; x++) b.box(x, 6, -7, x, 6 + 2 - ((x + 7) % 3), 0, [0x5a9a86, 0x4f8c7b]);
    for (const x of [-6, -3, 0]) b.box(x, 2, 0, x + 1, 4, 0, 0xffc46a, M.lamp);
    b.light(-3, 3, 1, LAMP, 1.2);
    for (const [x, h] of [[-6, 11], [-2, 9]]) {
      b.cyl(x, -5, 1.2, 1, h, (i, y) => (y > h - 2 ? 0x4f403b : y % 5 === 0 ? 0xd8c8a4 : BRICK[(y + i + 30) % 3]));
    }
    stamp(b, gear(3, 2), 5, 6, -3);
    b.box(5, 1, -5, 5, 6, -4, IROND, M.metal);
    b.box(-6, 1, 5, -6, 3, 5, WOODD);
    b.ball(-6, 5, 5, 2.3, [0xe08a36, 0xd97b2c, 0xeba04a], M.leaf);
    b.ball(5, 2, 5, 1.6, [0x5f8f34, 0x6fa03e], M.leaf);
    const u = new Builder(b.g, -1, b.base - 4);
    u.crystal(0, 0, 0, 11, 2.2, [0, 0], CRY, 0.3);
    u.crystal(4, 2, 0, 7, 1.4, [0.15, 0.1], CRY, 0.3);
    u.crystal(-4, -2, 0, 7, 1.4, [-0.15, -0.1], CRY, 0.3);
    for (const [x, w, c] of [[5, -5, [0x35a58c, 0x2b8f7a]], [-5, 4, [0xef9aa0, 0xe5858d]], [-1, -6, [0x35a58c, 0x2b8f7a]]]) {
      u.box(x, 0, w, x, 3, w, WOODD);
      u.ball(x, 4, w, 2.3, c, M.leaf, 0.7);
    }
  },
  void(b, n) {
    // the right side has broken away and hangs in pieces
    const [top, under] = n ? [MOSS, SLATE] : [GRASS, DIRT],
      loose = [];
    for (let x = -10; x <= 10; x++)
      for (let w = -10; w <= 10; w++) {
        const cut = 1 + Math.sin(w * 0.9) * 1.7 + hash(x, 1, w) * 0.8;
        for (let h = 0; h >= -10; h--) {
          const c = b.g.get(...b.m(x, h, w));
          if (!c || x < cut + h * 0.4) continue;
          b.cut(x, h, w);
          if (x > cut + 2 && h > -6 && hash(x >> 1, h >> 1, w >> 1) > 0.42) loose.push([x + 2, h - 1 - Math.round((x - cut) * 0.3), w, c]);
        }
      }
    for (const [x, h, w, c] of loose) b.g.put(...b.m(x, h, w), c & 0xffffff, (c >>> 24) - 1);
    for (let x = -9; x <= 3; x++) for (let w = 0; w <= 2; w++) if (b.has(x, 0, w)) b.set(x, 0, w, n ? [0x8ba0a4, 0x7c9297] : [0xc4b18c, 0xb8a582]);
    // signpost pointing over the edge
    b.box(-5, 1, -4, -4, 13, -3, WOODD);
    b.box(-9, 7, -2, 1, 12, -2, WOOD);
    b.box(2, 8, -2, 2, 11, -2, WOOD);
    b.box(3, 9, -2, 3, 10, -2, WOOD);
    b.box(-7, 9, -1, -1, 10, -1, 0x4a2f1c);
    b.box(-2, 8, -1, -2, 11, -1, 0x4a2f1c);
    b.box(-3, 7, -1, -3, 12, -1, 0x4a2f1c);
    b.box(-4, 14, -3, -4, 14, -1, IROND);
    b.lamp(-4, 13, -1, LAMP, 1.3);
    for (const [x, h, w, k] of [[6, 5, 1, 2], [8, 8, -4, 1], [9, 3, 4, 1], [4, 10, 5, 0], [10, 10, 1, 0], [5, 13, -3, 0]]) {
      b.box(x, h, w, x + k, h + k, w + k, under);
      b.box(x, h + k, w, x + k, h + k, w + k, top);
    }
    if (n) b.crystal(-6, 5, 1, 5, 1.1, [-0.1, 0], CRY, 0.3);
    else b.box(-6, 1, 5, -5, 2, 6, ROCK);
  },
};
// disc facing right, used for the headlamp
function disc3(b, x, ch, cw, r, c) {
  for (let h = -2; h <= 2; h++) for (let w = -2; w <= 2; w++) if (Math.hypot(h, w) <= r + 0.2) b.lamp(x, ch + h, cw + w, c, 0.8);
}

const TOPS = {
  nether: [[0x8a3831, 0x7a2e2b, 0x963f37], [0x6a2726, 0x5a2020], [0x54201f, 0x6a2726, 0x4a1c1c]],
  end: [[0xe6e2ac, 0xd9d59a, 0xf0ecbc], [0xcfcb8e, 0xc2be82], [0xb9b47c, 0xa9a46e, 0xc6c188]],
};
export const ISLETS = Object.keys(SUBJECTS);
export function islet(slug, night) {
  const g = new Grid(34, 44, 34, 17, 20, 17),
    b = new Builder(g, 1, slug === "all" ? 3 : 0);
  ground(b, night, ...(TOPS[slug] ?? []));
  SUBJECTS[slug](b, night);
  if (!TOPS[slug] && !["farming", "seasons", "biomes"].includes(slug)) dress(b, night);
  g.bakeLight();
  return g;
}
