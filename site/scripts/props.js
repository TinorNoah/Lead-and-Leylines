// Voxel models for the mod cards and controls on the mods page, drawn by render-props.mjs.
// x right, h up, w towards the viewer. The front face is w=0 and stays flat, so page text can sit on it.
import { M, hash, noise, shade, mix, Builder, Grid } from "../src/island/voxels.js";
const PLATE = 8;
const PAPER = 0xf6eccf, BRASS = 0xd0913a, BRASSD = 0xa8732c, COPPER = 0xb9663c, STEEL = 0xb4bcc0, IRONL = 0x7f878e, IRON = 0x565c64, IROND = 0x363b42, RED = 0xc8432f;
const SLATE = [0x456068, 0x3b545c, 0x506d74], SLATED = [0x2c444c, 0x263d45, 0x324c54], MOSS = [0x2f7d6c, 0x2a7063, 0x379079], WOOD = [0x9a6f45, 0x8b623b, 0xa97c50], WOODD = [0x6b4a30, 0x5f4029];
const CRY = [0x1c6f7d, 0x4fd3cb, 0xd3fff0], AMB = [0x8a5a1e, 0xe0a040, 0xfff0c0], ROSE = [0x8a4a4e, 0xe58a86, 0xffe4d8];
const grid = (x0, x1, h0, h1, w0, w1) => { const p = 3; return new Builder(new Grid(x1 - x0 + 1 + 2 * p, h1 - h0 + 1 + 2 * p, w1 - w0 + 1 + 2 * p, p - x0, p - h0, p - w0), 1, 0); };
const frame = (b, x0, h0, x1, h1, w0, w1, t, c, m = M.metal) => { b.box(x0, h0, w0, x1, h0 + t - 1, w1, c, m); b.box(x0, h1 - t + 1, w0, x1, h1, w1, c, m); b.box(x0, h0, w0, x0 + t - 1, h1, w1, c, m); b.box(x1 - t + 1, h0, w0, x1, h1, w1, c, m); };
const cylX = (b, x0, x1, h, w, r, c, m) => { for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) if (Math.hypot(y, z) <= r + 0.25) b.box(x0, h + y, w + z, x1, h + y, w + z, c, m); };

/* ---------- Lead ---------- */
const LEAD_W = 68, LEAD_H = 33;
const PAINT = { brass: [0xc9953f, 0xc08c39, 0xd09d48], red: [0xb04a34, 0xa6432f, 0xb9523b], teal: [0x2f8a83, 0x2a807a, 0x35938c], steel: [0x8b949a, 0x838c92, 0x949da3], copper: [0xb56a40, 0xab6239, 0xbf7348] };
function machine(kind, v, lit) {
  const W = LEAD_W - 1, H = LEAD_H - 1, D = -12, b = grid(-1, W + 2, -3, H + 14, D - 1, 3), P = PAINT[kind], trim = { brass: IRON, copper: IRONL, red: BRASS, teal: STEEL, steel: COPPER }[kind];
  b.box(0, 0, D, W, H, 0, (x, h) => (h === 15 && x > 1 && x < W - 1 ? shade(P[0], 0.8) : P[Math.floor(hash(x >> 1, h, 3) * 3)]), 0, 0.06);
  // plinth, roof edge, corner posts
  b.box(0, 0, D, W, 0, 1, IROND, M.metal); b.box(0, H, D, W, H, 1, trim, M.metal);
  for (const x of [0, W - 1]) { b.box(x, 0, 0, x + 1, H, 1, trim, M.metal); for (const h of [2, 9, 16, 23, 30]) b.set(x + (x ? 1 : 0), h, 2, shade(trim, 1.15), M.metal); }
  for (const x of [5, 54]) { b.box(x, -2, D + 1, x + 7, -1, -1, IROND, M.metal); b.box(x + 1, -2, 0, x + 6, -1, 0, IRON, M.metal); }
  // display window
  frame(b, 3, 11, 21, 29, 0, 1, 2, kind === "brass" ? COPPER : BRASS);
  for (const [x, h] of [[3, 11], [21, 11], [3, 29], [21, 29]]) b.set(x, h, 2, IROND, M.metal);
  b.clear(5, 13, -7, 19, 27, 0);
  b.box(5, 13, -8, 19, 27, -8, (x, h) => (lit ? 0xd9924a : (x + h) & 1 ? 0x2a2d33 : 0x24272c), PLATE);
  if (lit) { for (let x = 6; x <= 18; x += 3) b.lamp(x, 27, -3, 0xffc46a, 1.4); }
  else b.box(5, 27, -4, 19, 27, -2, IRONL, M.metal);
  b.box(5, 13, -7, 19, 13, -1, IRON, M.metal);
  // vent under the window
  for (let h = 2; h <= 7; h++) b.box(4, h, 0, 20, h, 0, h & 1 ? IROND : IRONL, M.metal);
  // name plate
  frame(b, 24, 17, 64, 30, 0, 1, 1, { brass: IRON, copper: BRASSD, red: BRASSD, teal: IRON, steel: IRON }[kind]);
  b.box(25, 18, 0, 63, 29, 0, 0xf4dfae, PLATE, 0); for (const x of [25, 63]) for (const h of [18, 29]) b.set(x, h, 1, IRONL, M.metal);
  // display below it, switched on when the machine runs
  frame(b, 24, 2, 64, 15, 0, 1, 1, IROND); b.box(25, 3, 0, 63, 14, 0, lit ? 0x57360f : 0x23292d, PLATE, 0); if (lit) for (const x of [25, 63]) for (const h of [3, 14]) b.set(x, h, 1, 0xffc46a, M.glow);
  // what stands on top; the right quarter stays free for the gear
  const T = H + 1;
  const chimney = (x, h, c) => { b.cyl(x, -7, 2, T, T + h, c, M.metal); b.cyl(x, -7, 3, T + h, T + h + 1, IROND, M.metal, 1.4); b.cyl(x, -7, 3, T, T, IROND, M.metal); };
  const boiler = (x) => { cylX(b, x, x + 18, T + 3, -6, 3, (X) => ((X - x) % 9 === 0 ? BRASS : COPPER), M.metal); for (const X of [x + 2, x + 15]) b.box(X, T, -8, X + 1, T, -4, IROND, M.metal); };
  const crate = (x) => { b.box(x, T, -10, x + 14, T + 1, -3, WOODD); b.box(x + 1, T + 2, -9, x + 13, T + 5, -4, WOOD); b.box(x + 6, T + 2, -3, x + 8, T + 4, -3, BRASS, M.metal); };
  const tank = (x) => { b.cyl(x, -7, 3, T, T, IROND, M.metal); b.cyl(x, -7, 3, T + 1, T + 6, lit ? 0x8ff5e4 : 0x54b7b4, lit ? M.lamp : M.metal); b.cyl(x, -7, 3, T + 7, T + 7, IROND, M.metal); b.cyl(x, -7, 1, T + 8, T + 8, BRASS, M.metal); };
  const antenna = (x) => { b.box(x - 1, T, -8, x + 1, T, -6, IROND, M.metal); b.box(x, T, -7, x, T + 8, -7, IRONL, M.metal); b.lamp(x, T + 9, -7, lit ? 0xff6a4a : 0x9a3a2a, lit ? 1 : 0.1, lit ? M.lamp : 0); };
  const servers = (x, n) => { b.box(x, T, -10, x + n * 4 + 1, T + 5, -3, IROND, M.metal); for (let i = 0; i < n; i++) { const X = x + 1 + i * 4; b.box(X, T + 1, -3, X + 2, T + 4, -2, IRONL, M.metal); b.set(X, T + 3, -1, lit ? 0x8ff5c4 : 0x6b8a7a, lit ? M.lamp : 0); b.set(X + 1, T + 3, -1, lit && i & 1 ? 0xffb254 : 0x7a6a50, lit ? M.lamp : 0); } };
  const valve = (x) => { b.box(x + 3, T, -8, x + 5, T + 7, -6, IRON, M.metal); for (let a = 0; a < 16; a++) b.set(x + 4 + Math.round(Math.cos((a / 16) * 6.283) * 4), T + 7 + Math.round(Math.sin((a / 16) * 6.283) * 3), -5, RED, M.metal); b.box(x, T + 7, -5, x + 8, T + 7, -5, RED, M.metal); };
  const pipe = (x0, x1) => { cylX(b, x0, x1, T + 5, -7, 1, COPPER, M.metal); for (const x of [x0, x1]) b.cyl(x, -7, 1, T, T + 5, COPPER, M.metal); };
  const hopper = (x) => { for (let i = 0; i < 9; i++) { const r = 2 + (i >> 1); b.box(x + 6 - r, T + i, -7 - Math.min(r, 4), x + 6 + r, T + i, -7 + Math.min(r, 4), i > 7 ? IRONL : i & 1 ? IRON : 0x4d535a, M.metal); } b.box(x + 2, T + 9, -9, x + 10, T + 9, -5, [0x3a332d, 0x2f2924, 0x453c33]); };
  const gauge = (x) => { b.box(x + 4, T, -6, x + 5, T + 2, -5, IROND, M.metal); for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const d = Math.hypot(i, j); if (d <= 5.2) b.box(x + 4.5 + i, T + 6 + j, -7, x + 4.5 + i, T + 6 + j, -5, d > 3.9 ? BRASS : PAPER, d > 3.9 ? M.metal : 0); } b.line(x + 4.5, T + 6, -4, x + 4.5 + (lit ? 3 : -2), T + 8, -4, RED, 0, 0); };
  const coil = (x) => { b.cyl(x + 4, -7, 4, T, T, IROND, M.metal); for (let i = 1; i < 8; i++) b.cyl(x + 4, -7, i & 1 ? 3 : 2, T + i, T + i, i & 1 ? COPPER : IROND, M.metal); b.cyl(x + 4, -7, 2, T + 8, T + 9, lit ? 0xffc46a : STEEL, lit ? M.lamp : M.metal); };
  const fan = (x) => { b.box(x, T, -9, x + 13, T + 9, -5, IROND, M.metal); frame(b, x, T, x + 13, T + 9, -4, -4, 1, STEEL); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + (lit ? 0.75 : 0); b.line(x + 6.5, T + 4.5, -4, x + 6.5 + Math.cos(a) * 4, T + 4.5 + Math.sin(a) * 3, -4, IRONL, M.metal, 0); } b.box(x + 6, T + 4, -3, x + 7, T + 5, -3, BRASS, M.metal); };
  const TOPS = {
    brass: [() => (crate(6), chimney(29, 5, COPPER)), () => (hopper(5), gauge(23)), () => (coil(6), crate(20))],
    red: [() => (chimney(9, 8, IRON), boiler(18)), () => (boiler(5), valve(27)), () => (gauge(6), chimney(24, 6, COPPER), chimney(32, 3, IRON))],
    teal: [() => [8, 18, 28].forEach(tank), () => (coil(6), tank(23), antenna(33)), () => (tank(9), fan(20))],
    steel: [() => (servers(5, 6), antenna(34)), () => (fan(5), servers(22, 3)), () => (servers(5, 3), gauge(24))],
    copper: [() => (chimney(12, 5, COPPER), pipe(14, 33), valve(18)), () => (tank(9), hopper(19)), () => (pipe(8, 20), boiler(16))],
  };
  TOPS[kind][v]();
  return b;
}
const gearM = (r, c) => { const b = grid(-r - 3, r + 3, -r - 3, r + 3, 0, 3), n = 10; for (let x = -r - 3; x <= r + 3; x++) for (let y = -r - 3; y <= r + 3; y++) { const X = x, Y = y, d = Math.hypot(X, Y), t = Math.cos(Math.atan2(Y, X) * n) > 0.1; if (d > r + (t ? 2 : 0) + 0.2 || (d < r - 2.6 && d > 2.8 && Math.abs(X) > 1.2 && Math.abs(Y) > 1.2)) continue; for (let z = 0; z < 3; z++) b.set(x, y, z, d < 2.6 ? IROND : d > r - 1.5 ? c : shade(c, 0.8), M.metal); } return b; };

const beam = () => { const b = grid(-40, 80, -8, 0, -14, 3); b.box(-40, -1, -13, 80, 0, 2, (x) => (hash(x >> 2, 1, 1) > 0.5 ? IRON : 0x5e656d), M.metal); b.box(-40, -4, -3, 80, -2, 0, IROND, M.metal); b.box(-40, -5, -6, 80, -5, 2, IRON, M.metal); for (let x = -40; x < 80; x += 12) { b.box(x, -4, 0, x + 1, -2, 1, IRONL, M.metal); b.set(x + 6, 0, 3, STEEL, M.metal); } return b; };
const panel = () => { const b = grid(-1, 50, -1, 50, -7, 3); b.box(0, 0, -6, 49, 49, 0, IRON, M.metal); frame(b, 0, 0, 49, 49, 0, 1, 2, BRASS); for (const x of [2, 45]) for (const h of [2, 45]) { b.box(x, h, 0, x + 2, h + 2, 1, IRONL, M.metal); b.set(x + 1, h + 1, 2, IROND, M.metal); } b.box(5, 5, 0, 44, 44, 0, 0x30353b, PLATE, 0); frame(b, 4, 4, 45, 45, 0, 0, 1, IROND, PLATE); return b; };
const tally = () => { const b = grid(-1, 20, -1, 8, -1, 2); b.box(0, 0, -1, 18, 7, 0, IRON, M.metal); b.box(1, 1, 1, 17, 6, 1, PAPER, PLATE, 0); return b; };
const label = () => { const b = grid(-1, 40, -1, 10, -3, 2); b.box(0, 0, -2, 39, 9, 0, IRON, M.metal); b.box(1, 1, 1, 38, 8, 1, PAPER, PLATE, 0); return b; };

/* ---------- Leylines ---------- */
// four stones, four outlines. t = distance from the middle, 0..1
const TOP = { spire: (t) => 66 - Math.floor((t * 21) / 1.2) - (t > 0.75 ? 1 : 0), moon: (t) => 50 + Math.floor(Math.sqrt(Math.max(0, 1 - t * t)) * 13), horns: (t) => (t > 0.72 ? 60 + Math.floor((t - 0.72) * 18) : 55 + Math.floor((1 - t) * 4)), steps: (t) => (t < 0.38 ? 64 : t < 0.62 ? 60 : t < 0.86 ? 56 : 51) };
function tablet(kind, v, W, lit) {
  const c = (W - 1) / 2, D = -6, b = grid(-7, W + 6, -14, 88, D - 3, 5), col = { spire: CRY, moon: AMB, horns: CRY, steps: ROSE }[kind], ex = W < 40 ? 7 : 4, s0 = v * 17, top = (x) => ex + TOP[kind](Math.abs(x - c) / (c + 0.5));
  const px0 = 4, px1 = W - 5, warm = kind === "moon";
  const inside = (x, h) => { if (x < 0 || x >= W) return false; const e = Math.abs(x - c), low = h < 6 ? (6 - h) * 1.7 : 0; return h >= 0 && e <= c - (h < 6 ? Math.max(0, low - (W < 40 ? 3 : 3)) : 0) && h <= top(x); };
  for (let x = 0; x < W; x++) for (let h = 0; h < 84; h++) {
    if (!inside(x, h)) continue;
    const edge = !inside(x - 1, h) || !inside(x + 1, h) || !inside(x, h + 1) || !inside(x, h - 1);
    if (edge && hash(x, h, 8 + s0) > 0.9) { b.box(x, h, D, x, h, -2, SLATED); continue; } // chipped
    const seam = h % 9 === 0 || (x + (Math.floor(h / 9) & 1 ? 0 : 5)) % 11 === 0;
    b.box(x, h, D, x, h, seam ? -1 : 0, noise(x / 5, h / 5, 2 + s0) > 0.55 ? SLATE : [0x3b565f, 0x416069, 0x365058], 0, 0.16);
    if (edge && h > 6 && !(h % 9 === 0)) b.set(x, h, 1, warm ? BRASS : SLATE, warm ? M.metal : 0);
  }
  // writing surface
  for (let x = px0; x <= px1; x++) for (let h = 5; h <= 31 + ex; h++) { if (!inside(x, h - 3)) continue; b.cut(x, h, 0); b.set(x, h, -1, 0x174b4c, PLATE, 0, 0); b.set(x, h, -2, 0x174b4c, PLATE, 0, 0); }
  // niche for the icon
  const r = 11, nh = 46 + ex, arch = (x, h) => { const e = Math.abs(x - c); return kind === "moon" ? Math.hypot(e, h - nh) <= r + 0.3 : kind === "horns" ? e <= r - 0.4 && Math.abs(h - nh) <= r - 0.9 : e <= r - 0.4 && h >= nh - 10 && h <= nh + 11 - Math.max(0, e - (kind === "spire" ? 1 : 6)) * (kind === "spire" ? 0.75 : 1); };
  for (let x = 0; x < W; x++) for (let h = 32; h < 74; h++) if (arch(x, h)) { for (let w = -4; w <= 1; w++) b.cut(x, h, w); b.set(x, h, -5, lit ? 0x2f9c98 : 0x0f3038, lit ? M.metal : PLATE); b.set(x, h, -6, 0x0f3038, PLATE); }
    else if ([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].some(([i, j]) => arch(x + i, h + j))) b.box(x, h, 0, x, h, 1, warm ? BRASS : lit ? 0x8ff5e4 : 0x4aa39f, warm ? M.metal : lit ? M.lamp : M.metal);
  if (lit) for (const x of [c - 6, c + 6]) for (const h of [nh - 6, nh + 6]) b.light(x, h, -3, 0x9ffff0, 1.2);
  // runes up both sides
  const G = ["10", "11", "01", "11", "00", "11", "10", "11", "01", "00", "01", "11", "10", "10", "00"];
  for (let h = 7; h <= 48 + ex; h++) for (const s of [0, 1]) { const g = G[(h * (s ? 1 : 7) + s * 4) % 15]; if (h % 7 === 0) continue; for (let k = 0; k < 2; k++) if (g[k] === "1") { const x = s ? W - 3 + k : 1 + k; b.set(x, h, 0, lit ? mix(col[1], col[2], 0.4) : warm ? 0x7c6338 : 0x2b7f80, lit ? M.lamp : 0, 0, 0); if (lit && !(h % 3)) b.light(x, h, 1, col[1], 0.7); } }
  // crystals: hanging roots and a few shoulders
  const g = lit ? 0.12 : 0.62, u = new Builder(b.g, -1, 1), cr = (B, x, w, h, len, r, l = [0, 0]) => B.crystal(x, w, h, len, r, l, lit ? [col[1], col[1], col[2]] : col, g);
  // the flipped builder mirrors w, so "in front" is negative there
  if (v) { cr(u, c - 3, 3, 0, 10, 2.1); cr(u, c + 4, 3, 0, 7, 1.7); cr(u, c - 9, 2, 0, 5, 1.2); } else { cr(u, c, 3, 0, 10, 2.4); cr(u, c - 6, 3, 0, 6, 1.6, [-0.08, 0]); cr(u, c + 6, 2, 0, 7, 1.5, [0.08, 0]); } cr(u, c + 11, 3, -3, 5, 1.1, [0.1, 0]);
  if (kind === "spire" && v) { cr(b, 1, 1, 48 + ex, 9, 1.6, [-0.12, 0]); cr(b, 4, 0, 52 + ex, 6, 1.2, [-0.05, 0]); }
  if (kind === "spire" && !v) { cr(b, W - 4, 1, 50 + ex, 9, 1.5, [0.12, 0]); cr(b, W - 1, 0, 48 + ex, 6, 1.2, [0.2, 0]); }
  if (kind === "horns") { cr(b, 3, -2, 60 + ex, 8, 1.6, [-0.1, 0]); cr(b, W - 4, -2, 60 + ex, 8, 1.6, [0.1, 0]); }
  if (kind === "steps" && v) { cr(b, W - 2, 1, 50 + ex, 9, 1.6, [0.1, 0]); cr(b, W - 6, 1, 55 + ex, 5, 1.1); cr(b, 1, 1, 50 + ex, 4, 1); }
  if (kind === "steps" && !v) { cr(b, 1, 1, 50 + ex, 8, 1.5, [-0.1, 0]); cr(b, 4, 1, 54 + ex, 5, 1.1); }
  if (kind === "moon") { for (const x of [2, W - 3]) { b.box(x, 50 + ex, -3, x, 56 + ex, -3, BRASSD, M.metal); b.box(x - 1, 55 + ex, -4, x + 1, 55 + ex, -2, BRASS, M.metal); b.box(x, 56 + ex, -3, x, 58 + ex, -3, PAPER); b.lamp(x, 59 + ex, -3, lit ? 0xffd27a : 0xffb254, lit ? 1.6 : 0.7, M.glow); } }
  // moss
  for (let x = 0; x < W; x++) { const h = top(x); if (kind !== "moon" && noise(x / 4, 3, kind.length + s0) > (v ? 0.38 : 0.5)) { b.box(x, h + 1, D + 1, x, h + 1, 0, MOSS); for (let k = 0; k < 1 + hash(x, 1, 1) * 4; k++) if (!arch(x, h - k)) b.set(x, h - k, 1, MOSS); } }
  return b;
}
const PG = 0xffd890, PGD = 0xe0bd80;
// an open book on a floating ledge. two pages, or one tall one for phones
function book(W, H, pages) {
  const b = grid(-10, W + 9, -15, H + 12, -12, 7), c = (W - 1) / 2, cover = [0x9a2f38, 0x8f2a33, 0xa3353e];
  b.box(0, 0, -4, W - 1, H - 1, -3, cover);
  frame(b, 0, 0, W - 1, H - 1, -3, -2, 1, 0x7d232c, 0);
  for (let x = 2; x < W - 2; x++) { const e = pages === 2 ? Math.abs(x - c) : 9, z = e < 1 ? -2 : e < 3 ? -1 : e < 6 ? 0 : 1; b.box(x, 2, -2, x, H - 3, z, (X, h, w) => (w & 1 ? PG : PGD), 0, 0.02); if (e >= 6) b.box(x, 3, z, x, H - 3, z, PG, PLATE, 0); else b.box(x, 3, z, x, H - 3, z, shade(PG, 0.8 + e * 0.03), PLATE, 0); }
  for (const x of [0, W - 4]) for (const h of [0, H - 4]) { b.box(x, h, -2, x + 3, h + 3, -2, BRASS, M.metal); b.box(x ? x + 2 : x, h ? h + 2 : h, -1, x ? x + 3 : x + 1, h ? h + 3 : h + 1, 0, BRASS, M.metal); }
  // ledge
  for (let x = -6; x <= W + 5; x++) for (let w = -9; w <= 4; w++) { const d = Math.max(0, -x, x - W + 1) + Math.abs(w + 2) * 0.5, n = noise(x / 5, 1, w / 5) * 3; if (d + n > 9) continue; if (w > -4 || x < 0 || x >= W) b.set(x, -1, w, MOSS); const deep = 1 + Math.floor((1 - Math.abs(x - c) / (c + 7)) * 5 + n * 0.7); for (let k = 0; k < deep; k++) b.set(x, -2 - k, w, k < 1 && hash(x, 3, w) > 0.5 ? MOSS : SLATE); }
  const u = new Builder(b.g, -1, -4);
  for (const [t, l, r] of [[0.2, 5, 1.4], [0.5, 8, 2.1], [0.56, 5, 1.4], [0.8, 6, 1.6]]) u.crystal(W * t, 2, 0, l, r, [0, 0], CRY, 0.35);
  b.crystal(-4, 0, 0, H * 0.75, 2.6, [-0.02, 0], CRY, 0.35); b.crystal(-7, 2, 0, 12, 1.7, [-0.08, 0], CRY, 0.35); b.crystal(W + 3, 0, 0, H * 0.55, 2.4, [0.03, 0], CRY, 0.35); b.crystal(W + 6, 2, 0, 9, 1.5, [0.08, 0], CRY, 0.35);
  if (pages === 2) { b.box(W * 0.5 - 1, H - 4, 1, W * 0.5 + 1, H + 1, 1, 0xd8a044); }
  return b;
}
const slab = () => { const b = grid(-1, 40, -1, 12, -5, 2); b.box(0, 0, -4, 39, 11, 0, SLATE); for (const x of [0, 39]) for (const h of [0, 11]) b.clear(x, h, -4, x, h, 0); b.box(2, 2, 0, 37, 9, 0, 0x174b4c, PLATE, 0); return b; };


/* ---------- Controls. Greener stone than the tablets, so the two never share a palette. ---------- */
const MT = M.metal, IRONK = 0x24282d, TILE = [0x2c5450, 0x284d49, 0x305a55], TILED = [0x1c3b39, 0x193634];
const rim = (b, x0, h0, x1, h1, w, c, m = 0, t = 1) => frame(b, x0, h0, x1, h1, w, w, t, c, m);
const plate = (b, x0, h0, x1, h1, w, c) => b.box(x0, h0, w, x1, h1, w, c, 0, 0.04);
const disc = (b, cx, ch, w0, w1, r, c, m = 0, inner = -1) => {
  for (let x = -Math.ceil(r) - 1; x <= r + 1; x++) for (let h = -Math.ceil(r) - 1; h <= r + 1; h++) { const d = Math.hypot(x, h); if (d <= r + 0.25 && d > inner) for (let w = w0; w <= w1; w++) b.set(cx + x, ch + h, w, c, m); }
};
const gearAt = (b, cx, ch, w0, w1, r, c) => { disc(b, cx, ch, w0, w1, r, c, MT, 1); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, x = Math.round(cx + Math.cos(a) * (r + 1)), h = Math.round(ch + Math.sin(a) * (r + 1)); b.box(x, h, w0, x, h, w1, c, MT); } };
const printer = (b) => {
  b.box(0, 0, -8, 27, 3, 0, IROND, MT); b.box(1, 4, -8, 26, 15, 0, [0xb23c2a, 0xa93826, 0xba4430]); rim(b, 1, 4, 26, 15, 1, BRASS, MT);
  b.box(2, 16, -8, 25, 17, 1, BRASSD, MT); disc(b, 8, 21, -6, -3, 4, PAPER); disc(b, 8, 21, -2, -2, 1.5, BRASS, MT); b.box(3, 18, -7, 4, 22, -1, IRON, MT); b.box(12, 18, -7, 13, 22, -1, IRON, MT);
  gearAt(b, 20, 20, -4, -2, 3, BRASS);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { b.box(4 + i * 3, 6 + j * 3, 1, 5 + i * 3, 7 + j * 3, 2, PAPER); }
  b.box(20, 4, 1, 27, 13, 2, IRON, MT); b.box(22, 5, 3, 27, 12, 3, IROND, MT); b.box(4, 12, 1, 14, 13, 1, IRONK); b.lamp(16, 13, 1, 0xffc060, 0.8);
};
const strip = (b) => { for (let x = -4; x < 40; x++) for (let h = 0; h < 14; h++) { if (x > 37 && ((h >> 1) & 1)) continue; if ((h === 1 || h === 12) && ((x % 4) + 4) % 4 === 1) { continue; } b.set(x, h, 0, h === 0 || h === 13 ? 0xe9dcb8 : 0xfaf1da, 0, 0, 0.02); } };
const gate = (b) => {
  b.box(0, 0, -2, 13, 33, 0, IRON, MT); rim(b, 0, 0, 13, 33, 1, BRASS, MT); b.clear(6, 3, -1, 7, 30, 1); plate(b, 6, 3, 7, 30, -2, 0x14171a);
  for (const h of [5, 16, 27]) { b.box(8, h, 1, 11, h + 1, 1, PAPER); b.box(2, h, 1, 4, h + 1, 1, PAPER); }
};
const handle = (b) => { b.box(6, 5, -1, 7, 6, 4, STEEL, MT); b.box(4, 4, 0, 9, 7, 1, IROND, MT); b.box(1, 3, 5, 12, 8, 7, [RED, 0xd24c36]); b.box(2, 2, 5, 11, 9, 7, [RED, 0xd24c36]); b.box(3, 7, 8, 7, 7, 8, 0xf3a08a); };
const key = (on) => (b) => {
  const w = on ? 1 : 4, c = on ? [0xf2bd55, 0xecb54c] : [0xf1e5c8, 0xecdfc0];
  b.box(0, 0, -2, 23, 17, -1, IRONK);
  for (let q = 0; q <= w; q++) for (let x = 1; x < 23; x++) for (let h = 2; h < 17; h++) { if ((x === 1 || x === 22) && (h === 2 || h === 16)) continue; b.set(x, h, q, q === w ? c : on ? BRASSD : 0xb09a70, 0, 0, 0.03); }
  if (on) { for (let x = 3; x < 21; x++) b.set(x, 3, 1, 0xfff0c0, M.lamp); }
};
const toggle = (on) => (b) => {
  b.box(0, 0, -2, 9, 11, 0, on ? BRASSD : IRONL, MT); rim(b, 0, 0, 9, 11, 1, on ? BRASS : 0x98a0a6, MT); b.box(3, 2, 0, 6, 9, 1, IRONK); b.clear(4, 3, 0, 5, 8, 1);
  if (on) { b.box(4, 7, 1, 5, 8, 4, STEEL, MT); b.box(3, 7, 4, 6, 10, 5, [RED, 0xd24c36]); b.lamp(4, 2, 1, 0xffd070, 1); b.lamp(5, 2, 1, 0xffd070, 1); }
  else { b.box(4, 4, 1, 5, 5, 4, STEEL, MT); b.box(3, 2, 4, 6, 5, 5, 0xe9dcb8); }
};
const big = (down) => (b) => {
  b.box(0, 0, -3, 23, 17, 0, IROND, MT); for (let x = 0; x < 24; x++) for (let h = 0; h < 18; h++) if (x < 2 || x > 21 || h < 2 || h > 15) b.set(x, h, 1, ((x + h) >> 1) & 1 ? BRASS : IRONK, 0, 0, 0.05);
  const n = down ? 2 : 6;
  for (let q = 1; q <= n; q++) for (let x = -7; x <= 7; x++) for (let h = -5; h <= 5; h++) { const r = q === n ? 0.82 : 1; if (Math.hypot(x / 7.4, h / 5.6) <= r) b.set(12 + x, 10 + h, q, q === 1 ? STEEL : [RED, 0xcf4933], q === 1 ? MT : 0, 0, 0.06); }
  if (!down) b.box(7, 13, n, 10, 13, n, 0xf0a08a);
};
const housing = (b) => { b.box(0, 0, -4, 23, 17, 0, IROND, MT); rim(b, 0, 0, 23, 17, 1, BRASS, MT, 2); rim(b, 0, 0, 23, 17, 2, BRASSD, MT); b.clear(3, 3, -1, 20, 14, 0); plate(b, 3, 3, 20, 14, -2, 0x191613); };
const ticket = (b) => { for (let x = 0; x < 20; x++) for (let h = 0; h < 11; h++) { if ((x === 0 || x === 19) && (h < 1 || h > 9 || h === 5)) continue; b.set(x, h, 0, h === 0 ? 0xdcc99a : 0xf8ecca, 0, 0, 0.03); } };
const socket = (on) => (b) => {
  disc(b, 11, 11, -4, 0, 10.6, TILE); disc(b, 11, 11, 1, 1, 10.6, on ? BRASS : 0x588b82, on ? MT : 0, 8.8); disc(b, 11, 11, -2, 1, 6.2, 0x0f2a30);
  for (let x = -7; x <= 7; x++) for (let h = -7; h <= 7; h++) if (Math.hypot(x, h) < 6.3) { for (let w = -1; w <= 1; w++) b.cut(11 + x, 11 + h, w); }
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, x = Math.round(11 + Math.cos(a) * 7.6), h = Math.round(11 + Math.sin(a) * 7.6); b.set(x, h, 0, on ? 0x8ffbe5 : 0x17343a, on ? M.lamp : 0); if (on) b.light(x, h, 1, 0x6ff0dc, 1); }
};
const gem = (b) => { for (let x = -5; x <= 5; x++) for (let h = -7; h <= 7; h++) { const a = Math.abs(x) * 1.35 + Math.abs(h); if (a > 7.6) continue; const d = Math.floor((7.6 - a) / 2) + 1; for (let w = 0; w <= d; w++) b.set(11 + x, 11 + h, w, x < 0 ? (h > 0 ? 0xd3fff0 : 0x7ff0dc) : h > 0 ? 0x7fe8dc : 0x35b3b0, M.lamp); } };
const pip = (on) => (b) => {
  for (let x = -5; x <= 5; x++) for (let h = -5; h <= 5; h++) { const a = Math.abs(x) + Math.abs(h); if (a > 6) continue; b.box(5 + x, 5 + h, -3, 5 + x, 5 + h, a > 4 ? 1 : -2, a > 4 ? (on ? BRASS : 0x588b82) : 0x0c2429, a > 4 && on ? MT : 0);
    if (on && a <= 4) b.box(5 + x, 5 + h, -1, 5 + x, 5 + h, 2 - (a >> 1), x < 0 ? 0xd3fff0 : h > 0 ? 0x8ff5e2 : 0x3fc2bc, M.lamp); }
};
const stone = (on) => (b) => { for (let x = 0; x < 24; x++) for (let h = 0; h < 18; h++) { const c = Math.min(x, 23 - x) + Math.min(h, 17 - h); if (c < 2) continue; const e = x < 1 || x > 22 || h < 1 || h > 16 || c < 3; b.box(x, h, -3, x, h, 0, TILED); b.set(x, h, on ? 0 : 1, e ? (on ? 0x8ffbe5 : 0x588b82) : on ? 0x1d5a5c : [0x224a46, 0x204743], e && on ? M.lamp : 0, 0, 0.05); } };
const channel = (b) => { for (let x = -3; x < 19; x++) { b.box(x, 0, -3, x, 6, 0, TILED, 0); b.box(x, 0, 1, x, 0, 1, 0x47776f); b.box(x, 6, 1, x, 6, 1, 0x47776f); b.box(x, 2, 0, x, 4, 0, 0x4fd3cb, M.lamp); b.box(x, 2, 1, x, 4, 1, null); if (x % 3 === 0) b.light(x, 3, 1, 0x4fd3cb, 0.5); } };
const stars = (b) => { for (let i = 0; i < 26; i++) { const x = Math.floor(hash(i, 1, 1) * 156), h = Math.floor(hash(i, 2, 1) * 156), s = hash(i, 3, 1); b.set(x, h, 0, s > 0.8 ? 0x6fd8cc : s > 0.4 ? 0x2f7a78 : 0x1f5558, s > 0.8 ? M.lamp : 0); } };

const console_ = (b) => {
  for (let x = 0; x < 48; x++) for (let h = 0; h < 48; h++) {
    const seam = x === 4 || x === 43 || h === 4 || h === 43;
    b.box(x, h, -7, x, h, 0, IRON, MT); b.set(x, h, 0, seam ? IROND : [0x3b4047, 0x383d44, 0x3e444b], 0, 0, 0.06);
  }
  rim(b, 0, 0, 47, 47, 1, BRASS, MT, 2); rim(b, 0, 0, 47, 47, 2, BRASSD, MT, 1);
  for (const x of [0, 42]) for (const h of [0, 42]) { b.box(x, h, 1, x + 5, h + 5, 2, BRASS, MT); disc(b, x + (x ? 2 : 3), h + (h ? 2 : 3), 3, 3, 1, IROND, MT); }
};

/* Panes for one mod: a cream name plate, a dark display, and a tall page bound in red. */
const plateFrame = () => { const b = grid(-1, 40, -1, 40, -3, 3); b.box(0, 0, -2, 39, 39, 0, IRON, MT); frame(b, 0, 0, 39, 39, 1, 1, 1, IRON); b.box(1, 1, 0, 38, 38, 0, 0xf4dfae, PLATE, 0); for (const x of [2, 36]) for (const h of [2, 36]) b.box(x, h, 1, x + 1, h + 1, 1, IRONL, MT); return b; };
const screen = () => { const b = grid(-1, 40, -1, 40, -3, 3); b.box(0, 0, -2, 39, 39, 0, IRON, MT); frame(b, 0, 0, 39, 39, 1, 1, 2, IROND); b.box(2, 2, 0, 37, 37, 0, 0x23292d, PLATE, 0); return b; };
const page = () => { const b = grid(-1, 60, -1, 60, -6, 4), cover = [0x9a2f38, 0x8f2a33, 0xa3353e]; b.box(0, 0, -4, 59, 59, -2, cover); for (let i = 0; i < 3; i++) b.box(2 + i, 2 + i, -1 + i, 57 - i, 57 - i, -1 + i, i & 1 ? PGD : PG, 0, 0.02); b.box(5, 5, 1, 54, 54, 1, PG, PLATE, 0); for (const x of [0, 54]) for (const h of [0, 54]) { b.box(x, h, -1, x + 5, h + 5, -1, BRASS, MT); b.clear(x ? x : x + 4, h ? h : h + 4, -1, x ? x + 1 : x + 5, h ? h + 1 : h + 5, -1); } return b; };
const rail = () => { const b = grid(-8, 40, -1, 6, -4, 3); b.box(-8, 0, -3, 40, 4, 0, IRON, MT); b.box(-8, 4, 0, 40, 4, 1, BRASS, MT); b.box(-8, 0, 0, 40, 0, 1, IROND, MT); for (let x = -4; x < 40; x += 8) b.set(x, 2, 1, IRONL, MT); return b; };

const L = [-0.34, -0.34], N = [0.3, -0.32], V = (k) => [0, -k];
// The control parts draw into a roomy grid of their own.
const part = (draw) => () => { const b = grid(-8, 164, -20, 164, -12, 12); draw(b); return b; };
const small = (draw) => () => { const b = grid(-8, 52, -4, 56, -12, 12); draw(b); return b; };
// name: [build, x0, h0, width, height in voxels, night, shear, file pixels per voxel, spin frames]
export const SPRITES = {};
for (const k of Object.keys(PAINT)) for (const v of [0, 1, 2]) for (const lit of [0, 1]) SPRITES[`machine-${k}-${v}${lit ? "-on" : ""}`] = [() => machine(k, v, lit), -1, -3, 74, 50, 0, L, 10];
SPRITES.gear = [() => gearM(8, BRASS), -11, -11, 24, 24, 0, L, 10, 4];
SPRITES.rack = [() => { const b = grid(-1, 10, -20, 60, -14, -6); b.box(1, -20, -11, 5, 60, -8, IRON, M.metal); for (let h = -18; h < 60; h += 6) b.set(3, h, -8, 0x202328, PLATE); return b; }, -1, 0, 74, 24, 0, L, 10];
SPRITES.wall = [() => { const b = grid(-2, 50, -2, 50, -3, 1); for (let x = -2; x <= 50; x++) for (let h = -2; h <= 50; h++) { const X = (x + 48) % 48, H = (h + 48) % 48, seam = H % 12 === 0 || (X + (Math.floor(H / 12) & 1) * 12) % 24 === 0; b.box(x, h, -2, x, h, 0, shade(0xcba07e, (seam ? 0.93 : 1) - 0.02 + hash(X, H, 5) * 0.05), PLATE, 0); } return b; }, 0, 0, 48, 48, 0, [0, 0], 10];
Object.assign(SPRITES, {
  beam: [beam, 0, -7, 24, 13, 0, L, 10], panel: [panel, -1, -1, 53, 53, 0, L, 10], tally: [tally, 0, 0, 19, 8, 0, [0, 0], 10], label: [label, -1, -1, 42, 12, 0, L, 10],
  plate: [plateFrame, 0, 0, 40, 40, 0, [0, 0], 8], screen: [screen, 0, 0, 40, 40, 0, [0, 0], 8], rail: [rail, 0, -1, 32, 7, 0, V(0.4), 8],
  console: [small(console_), 0, -1, 48, 51, 0, V(0.4), 10], printer: [small(printer), -1, -2, 30, 30, 0, V(0.4), 8], strip: [small(strip), 0, 0, 40, 14, 0, V(0.3), 8],
  gate: [small(gate), 0, -1, 14, 36, 0, V(0.3), 8], handle: [small(handle), 0, 0, 14, 11, 0, V(0.3), 8], key: [small(key(0)), 0, -1, 24, 20, 0, V(0.4), 8], "key-on": [small(key(1)), 0, -1, 24, 20, 0, V(0.4), 8],
  switch: [small(toggle(0)), 0, -1, 10, 14, 0, V(0.4), 8], "switch-on": [small(toggle(1)), 0, -1, 10, 14, 0, V(0.4), 8], push: [small(big(0)), 0, -1, 24, 21, 0, V(0.45), 8], "push-on": [small(big(1)), 0, -1, 24, 21, 0, V(0.45), 8],
  housing: [small(housing), 0, -1, 24, 21, 0, V(0.4), 8], ticket: [small(ticket), 0, 0, 20, 11, 0, V(0.3), 8],
});
for (const [s, W] of [["", 44], ["-s", 34]]) for (const k of Object.keys(TOP)) for (const v of [0, 1]) for (const lit of [0, 1]) SPRITES[`stone-${k}-${v}${s}${lit ? "-on" : ""}`] = [() => tablet(k, v, W, lit), -4, -11, W + 8, W < 40 ? 91 : 88, 1, N, 10];
Object.assign(SPRITES, {
  book: [() => book(130, 26, 2), -11, -12, 152, 47, 1, N, 10], "book-s": [() => book(66, 30, 1), -8, -8, 80, 44, 1, N, 10], slab: [slab, -2, 0, 42, 14, 1, N, 10], page: [page, 0, 0, 60, 60, 1, [0, 0], 8],
  socket: [small(socket(0)), 0, 0, 23, 24, 1, V(0.25), 8], "socket-on": [small(socket(1)), 0, 0, 23, 24, 1, V(0.25), 8], gem: [small(gem), 0, 0, 23, 24, 1, V(0.25), 8], pip: [small(pip(0)), 0, 0, 11, 12, 1, V(0.25), 8], "pip-on": [small(pip(1)), 0, 0, 11, 12, 1, V(0.25), 8],
  button: [small(stone(0)), 0, -1, 24, 20, 1, V(0.3), 8], "button-on": [small(stone(1)), 0, -1, 24, 20, 1, V(0.3), 8], channel: [small(channel), 0, 0, 12, 8, 1, V(0.2), 8], stars: [part(stars), 0, 0, 160, 160, 1, [0, 0], 4],
});
