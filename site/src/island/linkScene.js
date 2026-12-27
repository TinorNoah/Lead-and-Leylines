// The moving picture of one link tree: springs and one 2D canvas. The page owns the links and names; this moves them.
// Where everything goes is worked out in lib/linkTree.ts. The pictures come from scripts/render-links.mjs.
import { ART as meta, PX, at, rnd } from "@/lib/linkTree";
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (t) => t * t * (3 - 2 * t), STEP = Math.PI / 15; // 12 degrees
const COMMON = ["trunk", "top", "base", "isle", "land"], OWN = { l: ["gear", "cog", "cloud0", "cloud1", "puff", "box0", "box1", "box2"], n: [] };
const pics = new Map(); const pic = (src) => { let i = pics.get(src); if (!i) { i = new Image(); i.decoding = "async"; i.src = src; i.ok = false; i.ready = i.decode().then(() => (i.ok = true), () => { i.failed = true; pics.delete(src); }); pics.set(src, i); } return i; };
/** Logos that did not load: their letter stands in. */
const lost = new Set();
/** A see-through logo in dark colours needs a light plate behind it. */
function isDark(img) { if (img.dark !== undefined) return img.dark; img.dark = false; try { const c = document.createElement("canvas"); c.width = c.height = 16; const g = c.getContext("2d"); g.drawImage(img, 0, 0, 16, 16); const d = g.getImageData(0, 0, 16, 16).data; let clear = 0, light = 0, n = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 40) clear++; else { n++; light += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; } } img.dark = clear > 40 && light / (n || 1) < 78; } catch { /* a logo from a store: its pixels are not ours to read */ } return img.dark; }

/** A finished picture is much cheaper to draw every frame than a canvas that could still change. */
const freeze = (c) => (c.transferToImageBitmap ? c.transferToImageBitmap() : c);
const sheet = (w, h) => (typeof OffscreenCanvas === "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h));

export function createLinkScene(canvas, { still, place, dpr = 1.5 }) {
  const PAD = 220, host = canvas.parentElement, cx = canvas.getContext("2d"), A = (n) => pic(`/links/${n}.avif`), logo = (m) => { if (!m.icon || lost.has(m.icon)) return m.letter; const i = pic(m.icon); i.ready.then(() => i.failed && lost.add(m.icon)); return i; }, gone = new AbortController(), listen = { passive: true, signal: gone.signal };
  let T = null, p = "l", CH = 0, oy = -1, W = 0, H = 0, S = 1, X0 = 0, G0 = 0, R = 1, t = 0, last = 0, raf = 0, on = false, hot = null, held = null, trunk = null, turn = 0, marked = null, slow = 0, lite = false, ring = 0, wave = -1, idle = 1, shake = 0, press = 0, flying = null, phase = null;
  const ptr = { x: 0, y: 0, vx: 0, vy: 0, in: false, sx: 0, sy: 0 }, bits = [];

  /* ---------- building ---------- */
  function fit() { R = Math.min(dpr, Math.max(1, devicePixelRatio || 1)); canvas.width = Math.round(W * R); CH = Math.min(H, Math.max(innerHeight, 400) + 2 * PAD); canvas.height = Math.round(CH * R); canvas.style.width = W + "px"; canvas.style.height = CH + "px"; oy = -1; }
  const sway = (y) => (p === "n" ? Math.sin(y / 150 + T.seed * 6) * 13 * clamp((-y - 310) / 160) : 0);
  function makeTrunk() { // a stack of thin slices, so the tree can bend
    const m = meta[`${p}-trunk`], img = A(`${p}-trunk`), y0 = p === "l" ? -222 : -300, len = y0 - T.top + (p === "l" ? 0 : -60), c = sheet(Math.round((m.w + 60) * 1.5), Math.ceil(len * 1.5) + 2); const g = c.getContext("2d"); g.scale(1.5, 1.5);
    if (img.ok) for (let y = 0; y < len; y += 8) { const wy = y0 - y - 8, k = p === "n" ? 1.04 - 0.16 * clamp(y / 900) : 1, sy = (((m.h - ((y + 8) % m.h)) % m.h) + m.h) % m.h, w = m.w * k; const h = Math.min(8, m.h - sy); g.drawImage(img, 0, sy * 1.5, m.w * 1.5, h * 1.5, 30 + m.ox + sway(wy) - m.ox * k, len - y - 8, w, h + 0.4); if (h < 8) g.drawImage(img, 0, 0, m.w * 1.5, (8 - h) * 1.5, 30 + m.ox + sway(wy) - m.ox * k, len - y - 8 + h, w, 8 - h + 0.4); }
    const w = c.width / 1.5, h = c.height / 1.5; trunk = { c: freeze(c), x: -30 - m.ox, y: y0 - len, w, h };
  }
  /** `box` is in pixels: the size of the stage, where on it the tree stands, its scale, and where the empty side ends. */
  async function show(plan, box, from) {
    const mine = ++turn, next = plan.mode === "lead" ? "l" : "n";
    const load = Promise.all([...COMMON, ...OWN[next]].map((n) => `${next}-${n}`).concat(plan.arms.map((a) => a.art), plan.slots.map((s) => s.kind)).map((n) => A(n).ready).concat([box.root, ...box.isles, ...plan.slots.map((s) => box.icon(s.pod.id))].map((m) => logo(m)?.ready)));
    const go = T && from && !still && next === p; const old = go && (T.slots.find((s) => s.pod.id === from) ?? T.isles.find((s) => s.id === from)), start0 = old?.px !== undefined && { x: old.px, y: old.py };
    const lay0 = () => { box0 = box.clear; S = box.scale; W = box.w; X0 = box.x; H = box.h; G0 = box.y; fit(); };
    if (go) { lay0(); phase = { out: 0 }; T.root = box.root; if (start0) flying = { icon: box.root, ...start0, t: 0 }; start(); await new Promise((r) => setTimeout(r, 420)); }
    await load; if (mine !== turn) return; p = next; lay0(); const was = !go && T && T.plan.root === plan.root && T.plan.mode === plan.mode ? new Set(T.slots.map((s) => s.pod.id)) : null; T = { ...plan, plan, root: box.root, isles: box.isles.map((i) => ({ ...i })), seed: rnd(plan.root), pulse: 0 }; phase = null; hot = held = null; ring = 0; wave = -1; bits.length = 0; makeTrunk();
    T.arms = plan.arms.map((q) => { const m = meta[q.art], a = { ...q, name: q.art, d: q.dir, m, a: still || was ? 0 : q.dir * 0.5, v: 0, grow: still || was ? 1 : 0, delay: 0.12 + clamp((-q.y - 250) / 2600) * 0.6, x: (p === "n" ? 2 * q.dir : 0) + sway(q.y), lit: 0, box: q.seed * 300 }; a.pts = m.pts.map((q) => at(q)); return a; });
    T.slots = plan.slots.map((q) => { const kept = still || was?.has(q.pod.id); const r = rnd(plan.root + q.pod.id), a = T.arms[q.arm], s = { ...q, a, m: meta[q.kind], show: box.icon(q.pod.id), hx: q.hx - (p === "n" ? 2 * a.d : 0), th: kept ? 0 : (r - 0.5) * 0.7, om: 0, ph: 0, pv: 0, tw: 0, tv: 0, st: 0, sv: 0, drop: kept ? 1 : 0, dv: 0, delay: 0.32 + a.delay + q.i * 0.09, lit: 0, dim: 0, flow: 0, want: 0, rest: (r - 0.5) * 0.42, r, yaw: still ? STEP * Math.round((r - 0.5) * 2.4) : 0 }; s.x = a.x + s.hx; s.y = a.y + s.hy; s.path = path(s); return s; });
    t = 0; last = 0; glow(); lay(); if (still) redraw(); else { draw(); start(); } // once even when out of sight, so that every link is in its place
  }
  /** From the foot up the trunk, out along the arm and down the rope. */
  function path(s) { const P = [], a = s.a, y0 = p === "l" ? -200 : -170; for (let y = y0; y > a.y; y -= 16) P.push([sway(y) + (p === "n" ? Math.sin(y / 38) * 15 : 0), y]); for (const q of a.pts) { if (Math.abs(q[0]) > Math.abs(s.hx) - 1) break; P.push([a.x + q[0], a.y + q[1], a]); } P.push([s.x, s.y, a]); let L = 0; const D = [0]; for (let i = 1; i < P.length; i++) D.push((L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))); const q = { P, D, L, dots: [] }; for (let d = 0; d < L; d += 6) q.dots.push(along(q, d)); return q; }
  const along = ({ P, D }, d) => { let i = 1; while (i < D.length - 1 && D[i] < d) i++; const k = clamp((d - D[i - 1]) / (D[i] - D[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k, P[i][2]]; };

  /* ---------- moving ---------- */
  function lay() { for (const s of T.slots) { const a = s.a, c = Math.cos(a.a), n = Math.sin(a.a); s.ax = a.x + s.hx * c - s.hy * n; s.ay = a.y + s.hx * n + s.hy * c; const L = s.rope * s.drop + s.st + 4; s.px = s.ax - Math.sin(s.th) * L - Math.sin(s.th + s.ph) * 62; s.py = s.ay + Math.cos(s.th) * L + Math.cos(s.th + s.ph) * 66; } }
  const add = (b) => { if (bits.length > 170) bits.shift(); bits.push(b); };
  const steam = (x, y, n = 1, pow = 1) => { for (let i = 0; i < n; i++) add({ k: "s", x: x + (Math.random() - 0.5) * 6, y, vx: (Math.random() - 0.3) * 26 * pow, vy: -(34 + Math.random() * 40) * pow, r: 5 + Math.random() * 6, t: 0, life: 1.3 + Math.random() * 1.1, spin: Math.random() * 6 }); };
  const LEAFC = ["#36906f", "#2a7a64", "#3fa58a", "#d9777f", "#378288"];
  const leaves = (a, n, near) => { for (let i = 0; i < n; i++) { const q = near !== undefined ? near + (Math.random() - 0.5) * 70 : a.d * (50 + Math.random() * (a.m.len * PX - 40)); add({ k: "l", x: a.x + q, y: a.y - 20 - Math.random() * 60, vx: (Math.random() - 0.5) * 60, vy: 10, r: 6 + (Math.random() > 0.6 ? 3 : 0), t: Math.random() * 3, life: 5 + Math.random() * 3, c: LEAFC[(Math.random() * 5) | 0], spin: 1 + Math.random() * 2 }); } };
  const spark = (x, y, n, c) => { for (let i = 0; i < n; i++) add({ k: "k", x, y, vx: (Math.random() - 0.5) * 190, vy: -40 - Math.random() * 130, r: 4, t: 0, life: 0.5 + Math.random() * 0.5, c }); };
  const kick = (s, v, tw = v * 0.35) => { s.om += v; s.tv += tw; s.a.v += v * 0.012 * s.a.d; if (Math.abs(v) > 0.4) { if (p === "n") leaves(s.a, Math.abs(v) > 0.7 ? 4 : 2, s.hx); else if (Math.random() > 0.5) s.puffs = 2; } };
  function step(dt) {
    t += dt; const heavy = p === "l", out = phase ? (phase.out += dt) : 0; idle -= dt; shake *= Math.exp(-3 * dt);
    if (!hot && !held && idle < 0 && T.slots.length) { idle = 1.5; const vis = T.slots.filter((s) => seen(s.py)); const s = vis[(Math.random() * vis.length) | 0]; if (s) { s.want = Math.max(s.want, 1.6); s.soft = true; } }
    if (wave >= 0) { wave += dt; for (const s of T.slots) if (!s.wv && wave * 1500 > s.path.L) { s.wv = true; s.soft = false; s.want = 2.2; kick(s, (s.r - 0.5) * 2.4); } if (wave > 3) { wave = -1; for (const s of T.slots) s.wv = false; } }
    let busy = 0;
    for (const a of T.arms) { if (t > a.delay) a.grow = Math.min(1, a.grow + dt * 2.6); const k = a.grow > 0 ? 60 : 0; if (phase) { a.grow = Math.max(0, 1 - Math.max(0, out - 0.16) * 4.5); } a.v += (-k * a.a - a.v * 5.5) * dt; a.a += a.v * dt; if (a.grow >= 1 && t > a.delay + 1) a.a = clamp(a.a, -0.045, 0.045); a.lit += ((a.on ? 1 : 0) - a.lit) * (1 - Math.exp(-7 * dt)); a.on = false; a.box += dt * (34 + 90 * a.lit); }
    const near = [hot, held].filter(Boolean);
    for (const s of T.slots) {
      const a = s.a, live = t > s.delay && !phase;
      if (live || phase) { const goal = phase ? 0 : 1, k = phase ? 220 : 130; s.dv += ((goal - s.drop) * k - s.dv * (phase ? 26 : 11)) * dt; s.drop = clamp(s.drop + s.dv * dt, 0, 1.4); }
      const len = 62 + s.rope + s.st, w2 = 2300 / len, hov = s === hot && !held; const wind = Math.sin(t * 0.9 + s.ax * 0.006) * 0.1 + Math.sin(t * 0.37 + s.r * 9) * 0.08;
      if (s === held) { const dx = ptr.sx - s.ax, dy = ptr.sy - s.ay, want = Math.atan2(-dx, Math.max(12, dy + 20)); const v = clamp((want - s.th) * 26, -16, 16); s.om += (v - s.om) * (1 - Math.exp(-22 * dt)); const pull = clamp(Math.hypot(dx, dy) - len - 6, -20, 46); s.sv += ((pull * 0.75 - s.st) * 260 - s.sv * 20) * dt; a.v += a.d * pull * 0.02 * dt * 10; if (p === "n" && Math.abs(s.om) > 5 && Math.random() < dt * 14) leaves(a, 1, s.hx); }
      else { s.om += (-w2 * Math.sin(s.th) + wind * (heavy ? 0.5 : 1) - s.om * ((hov ? 5 : heavy ? 1.4 : 1.1) + Math.abs(s.om) * 0.3)) * dt; s.sv += (-s.st * 240 - s.sv * 8) * dt; }
      s.om = clamp(s.om, -12, 12); s.th = clamp(s.th + s.om * dt, -1.35, 1.35); if (Math.abs(s.th) > 1.34) s.om *= -0.4; s.st += s.sv * dt; const swing = s.om; s.pv += (-90 * s.ph - s.pv * 6 + swing * 3.2 * (heavy ? 0.7 : 1)) * dt; s.ph = clamp(s.ph + s.pv * dt, -0.5, 0.5);
      const face = STEP * Math.round(ptr.in ? clamp((ptr.sx - s.px) / 300, -1, 1) * 1.7 + s.rest * 0.8 : s.rest * 4.6 + Math.sin(t * 0.3 + s.r * 8) * 0.45); s.tv += ((hov || s === held ? 0 : face) - s.yaw) * 26 * dt - s.tv * 3.4 * dt; s.yaw = clamp(s.yaw + s.tv * dt, -0.62, 0.62);
      s.want = Math.max(0, s.want - dt); if (near.includes(s) || s.glow) s.soft = false; const lit = near.includes(s) || s.glow || s.want > 0; s.dim += (dimFor(s) - s.dim) * (1 - Math.exp(-9 * dt)); s.flow = clamp(s.flow + (lit ? (dt * 1500) / s.path.L : -dt * 2.2)); const done = s.flow >= 0.97; if (done && !s.was) { spark(s.px, s.py - 40, heavy ? 3 : 7, heavy ? "#ffc46a" : s.m.glow ? "#" + s.m.glow.toString(16) : "#8ff5e4"); kick(s, (s.r > 0.5 ? 1 : -1) * 0.35, 1.6); if (heavy && s.m.vent) s.puffs = 5; } s.was = done; s.lit += ((done ? 1 : 0) - s.lit) * (1 - Math.exp(-(done ? 11 : 3.4) * dt)); if (s.flow > 0.05) a.on = true; busy = Math.max(busy, s.lit);
      if (heavy && s.m.vent && (s.lit > 0.5 || s.puffs) && Math.random() < dt * (s.puffs ? 26 : 7)) { if (s.puffs) s.puffs--; const q = podPoint(s, s.m.vent); steam(q[0], q[1], 1, 0.7); } }
    // things that bump into each other
    for (let i = 0; i < T.slots.length; i++) for (let j = i + 1; j < T.slots.length; j++) { const a = T.slots[i], b = T.slots[j]; if (a.a.d !== b.a.d || a.drop < 0.7 || b.drop < 0.7) continue; const dx = b.px - a.px, dy = b.py - a.py; if (Math.abs(dx) > 104 || Math.abs(dy) > 96) continue; const d = Math.hypot(dx, dy) || 1; if (d > 100) continue; const f = (100 - d) * 4 * dt * Math.sign(dx || 1); a.om += f; b.om -= f; const rel = a.om - b.om; if (rel * dx < 0) { const e = rel * 0.5; if (Math.abs(rel) > 2.2) spark((a.px + b.px) / 2, (a.py + b.py) / 2, 2, heavy ? "#ffc46a" : "#d3fff0"); a.om -= e * 0.55; b.om += e * 0.55; } }
    press += ((clamp(0.16 + T.slots.filter((s) => s.flow > 0.4).length * 0.13 + shake * 0.5) - press) * 60 - ring * 7) * dt * 0.12 + ring * dt; ring += ((clamp(0.18 + T.slots.filter((s) => s.lit > 0.4).length * 0.15 + shake) - press) * 60 - ring * 5) * dt;
    if (heavy) { for (const v of meta["l-base"].vents) if (Math.random() < dt * (3 + 9 * busy)) { const q = at(v); steam(q[0], q[1] + 4, 1, 1.15); } if (Math.random() < dt * (0.6 + busy * 3)) { const q = at(meta["l-top"].vents[0]); steam(q[0], T.top + q[1], 1); } for (const a of T.arms) for (const v of a.m.vents ?? []) if (Math.random() < dt * (0.25 + a.lit * 6)) { const q = at(v); steam(a.x + q[0], a.y + q[1], 1, 0.75); } } else if (Math.random() < dt * 0.8) { const vis = T.arms.filter((a) => seen(a.y)); if (vis.length) leaves(vis[(Math.random() * vis.length) | 0], 1); }
    for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.t += dt; b.life -= dt; if (b.life < 0 || b.y > 120) { bits.splice(i, 1); continue; } if (b.k === "s") { b.vx *= Math.exp(-1.1 * dt); b.vx += 7 * dt; b.vy *= Math.exp(-0.9 * dt); } else if (b.k === "l") { b.vy += (46 - b.vy) * 1.6 * dt; b.vx += (Math.sin(b.t * b.spin * 1.7) * 46 - b.vx) * 2 * dt; } else b.vy += 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; }
    if (flying) { flying.t += dt; if (flying.t > 1.1) flying = null; }
    lay();
  }
  const seenBox = { a: -1e9, b: 1e9 }; const seen = (y, m = 0) => y + m > seenBox.a && y - m < seenBox.b;

  /* ---------- drawing ---------- */
  const put = (name, x, y, k = 1) => { const m = meta[name], i = A(name); if (i.ok) cx.drawImage(i, x - m.ox * k, y - m.oy * k, m.w * k, m.h * k); };
  const podPoint = (s, q) => { const [x, y] = at(q, s.yaw), a = s.th + s.ph, c = Math.cos(a), n = Math.sin(a), L = s.rope * s.drop + s.st + 4, bx = s.ax - Math.sin(s.th) * L, by = s.ay + Math.cos(s.th) * L; return [bx + x * c - y * n, by + x * n + y * c]; };
  function drawFace(img, f, yaw, k = 1, dim = 0) { const c = Math.cos(yaw), n = Math.sin(yaw), sp = 0.2419, cp = 0.9703, [fx, fy] = at([0.5, f[0], f[1]], yaw), s = f[2] * PX * k; cx.save(); cx.transform(c, -n * sp, 0, cp, fx, fy); if (img?.ok) { if (isDark(img)) { cx.fillStyle = p === "l" ? "#d9c9a3" : "#9fc4bd"; cx.fillRect(-s / 2, -s / 2, s, s); } cx.drawImage(img, -s / 2, -s / 2, s, s); } else if (typeof img === "string") { cx.font = `400 ${s * 0.6}px Jersey`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(img, 0, 2); } if (dim > 0.02) { cx.globalAlpha = dim * 0.8; cx.fillStyle = SHADE[p]; cx.fillRect(-s / 2, -s / 2, s, s); } cx.restore(); }
  function gauge([x, h, w, r], ox, oy, v) { const [gx, gy] = at([x, h, w]); cx.save(); cx.translate(ox + gx, oy + gy); const q = (r - 2) * PX; cx.fillStyle = "#c8432f"; for (let i = 0; i < 4; i++) { cx.save(); cx.rotate(1.1 + i * 0.27); cx.fillRect(-2, -q * 0.98, 5, 5); cx.restore(); } cx.fillStyle = "#5a4a3a"; if (r > 5) for (let i = 0; i < 5; i++) { cx.save(); cx.rotate(-1.9 + i * 0.95); cx.fillRect(-1, -q * 0.95, 2, 5); cx.restore(); } cx.rotate(-1.9 + clamp(v, -0.05, 1.1) * 3.8); cx.fillStyle = "#b5321f"; cx.fillRect(-1.5, -q * 0.8, 3, q); cx.fillStyle = "#363b42"; cx.fillRect(-4, -4, 8, 8); cx.restore(); }
  /** One frame of a picture in shade, for whatever is not being looked at. Whole strips in shade halved the frame rate. */
  const shades = new Map(), SHADE = { l: "rgba(74,58,44,0.62)", n: "rgba(3,22,28,0.66)" };
  function shade(name, frame, fw, fh) { const key = name + frame; let c = shades.get(key); if (!c) { const i = A(name); c = sheet(fw, fh); const g = c.getContext("2d"); g.drawImage(i, -frame * fw, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = SHADE[p]; g.fillRect(0, 0, c.width, c.height); c = freeze(c); shades.set(key, c); } return c; }
  const dimFor = (s) => (s === hot || s === held || s.glow || s.want > 0 && !s.soft ? 0 : marked ? 1 : hot ? 0.55 : 0);
  const strips = {}; function rope(lit) { const key = p + lit; if (strips[key]) return strips[key]; const c = sheet(24, 480); const g = c.getContext("2d"); g.scale(2, 2); for (let y = 0; y < 240; y += p === "l" ? 12 : 8) { if (p === "l") { g.fillStyle = "#4d545b"; g.fillRect(2, y, 8, 8); g.fillStyle = lit ? "#ffd58a" : "#a9b1b6"; g.fillRect(2, y, 2, 7); g.fillRect(2, y, 8, 2); g.clearRect(4, y + 2, 4, 4); g.fillStyle = "#6e767d"; g.fillRect(5, y + 6, 2, 6); } else { g.fillStyle = lit ? "#8ff5e4" : "#b8935c"; g.fillRect(4, y, 4, 4); g.fillStyle = lit ? "#4fd3cb" : "#8a6a42"; g.fillRect(4, y + 4, 4, 4); } } return (strips[key] = freeze(c)); }
  function drawArm(a) {
    const m = a.m, i = A(a.name); if (!i.ok || a.grow <= 0) return; const g = smooth(a.grow), rx = a.x, ry = a.y + (p === "l" ? Math.sin(t * 60) * shake * 1.5 : 0); cx.save(); cx.translate(rx, ry); cx.rotate(a.a); cx.scale(0.2 + 0.8 * g, 0.55 + 0.45 * g); cx.globalAlpha = clamp(a.grow * 3);
    cx.drawImage(i, -m.ox, -m.oy, m.w, m.h);
    if (a.lit > 0.02) { cx.globalAlpha = a.lit * (p === "n" ? 0.24 : 0.16); cx.globalCompositeOperation = "lighter"; cx.drawImage(i, -m.ox, -m.oy, m.w, m.h); cx.globalCompositeOperation = "source-over"; cx.globalAlpha = 1; }
    if (p === "l") { // parcels behind the glass
      for (const [x0, x1, h] of m.glass) { const [gx0, gy] = at([x0, h, 1]), [gx1] = at([x1, h, 1]), l = Math.min(gx0, gx1), w = Math.abs(gx1 - gx0); cx.save(); cx.beginPath(); cx.rect(l, gy - 12, w, 22); cx.clip(); if (a.lit > 0.02) { cx.globalAlpha = a.lit * 0.75; cx.fillStyle = "#ffb04e"; cx.fillRect(l, gy - 12, w, 22); cx.globalAlpha = 1; } const span = 150; for (let q = 0; q < 4; q++) { const at0 = ((a.box + q * 52) % (span * 1.4)) - 20; put(`l-box${(q + (a.seed * 9 | 0)) % 3}`, gx0 + a.d * at0, gy + 2, 0.8); } cx.globalAlpha = 0.35; cx.fillStyle = "#eaf6ff"; cx.fillRect(l, gy - 9, w, 3); cx.globalAlpha = 0.2; for (let q = l + 14; q < l + w; q += 36) cx.fillRect(q, gy - 12, 4, 22); cx.restore(); }
      for (const q of m.gauges) gauge(q, 0, 0, press + a.lit * 0.25 + Math.sin(t * 23 + a.seed * 9) * 0.02 * (1 + a.lit * 3)); }
    cx.restore();
    if (p === "l") { const [x, y] = at([0.5, 0.5, 9]); cx.save(); cx.translate(rx + x, ry + y); cx.rotate(a.d * (t * 0.5 + a.box * 0.03)); put("l-cog", 0, 0, 0.92); cx.restore(); }
  }
  /** A lump runs through the pipe, or light through the bark. */
  function drawFlow(s) {
    if (s.flow <= 0.01 || s.soft) return; const P = s.path, to = s.flow * P.L;
    if (p === "n") { const bright = Math.min(1, s.flow * 4); for (let i = 0; i * 6 < to && i < P.dots.length; i++) { const d = i * 6, [x, y, a] = P.dots[i], g = 0.55 + 0.45 * Math.sin(d * 0.05 - t * 7); let X = x, Y = y; if (a) { const c = Math.cos(a.a), n = Math.sin(a.a), dx = x - a.x, dy = y - a.y; X = a.x + dx * c - dy * n; Y = a.y + dx * n + dy * c; } if (!seen(Y, 20)) continue; X = Math.round(X / 4) * 4; Y = Math.round(Y / 4) * 4; cx.globalAlpha = bright * 0.22; cx.fillStyle = "#3fe0c8"; cx.fillRect(X - 6, Y - 6, 12, 12); cx.globalAlpha = bright * (0.55 + 0.45 * g); cx.fillStyle = g > 0.8 ? "#e6fff6" : "#6ff0dc"; cx.fillRect(X - 2, Y - 2, 4, 4); } cx.globalAlpha = 1; }
    else { const lumps = s.flow < 1 ? [to] : [(t * 330 + s.r * 400) % 420 + P.L - 420 > 0 ? (t * 330 + s.r * 400) % P.L : -99]; for (const d of lumps) { if (d < 0) continue; const [x, y, a] = along(P, d); if (!seen(y, 40)) continue; if (!a) { const [tx, ty] = [trunk.x, trunk.y]; for (let q = -28; q < 28; q += 4) { const k = 1 + 0.2 * Math.cos((q / 28) * Math.PI / 2) ** 2, yy = y + q; if (yy < ty || yy > ty + trunk.h - 4) continue; const w = 60; cx.drawImage(trunk.c, (-30 - tx) * 1.5, (yy - ty) * 1.5, w * 1.5, 6, -w / 2 * k, yy, w * k, 4.4); } } else { const m = a.m, i = A(a.name), lx = (x - a.x), hgt = 44; if (!i.ok) continue; for (let q = -30; q < 30; q += 4) { const k = 1 + 0.26 * Math.cos((q / 30) * Math.PI / 2) ** 2, sx = lx + q + m.ox, sy = y - a.y + m.oy - hgt / 2; if (sx < 0 || sx > m.w - 4) continue; cx.drawImage(i, sx * 1.5, sy * 1.5, 6, hgt * 1.5, a.x + lx + q, y - (hgt * k) / 2, 4.4, hgt * k); } } } }
  }
  /** Steam under pressure, seen from outside: hot blocks along the pipe, all the way from the boiler. */
  function drawHeat(s) {
    if (s.flow <= 0.01 || s.soft) return; const D = s.path.dots, to = s.flow * s.path.L, bright = Math.min(1, s.flow * 4);
    for (let i = 0; i * 6 < to && i < D.length; i++) { const [x, y, a] = D[i], g = Math.sin(i * 0.33 - t * 11); let X = x, Y = y; if (a) { const c = Math.cos(a.a), n = Math.sin(a.a), dx = x - a.x, dy = y - a.y; X = a.x + dx * c - dy * n; Y = a.y + dx * n + dy * c; } if (!seen(Y, 20)) continue; X = Math.round(X / 4) * 4; Y = Math.round(Y / 4) * 4; const z = g > 0.55 ? 12 : 8; cx.globalAlpha = bright * 0.34; cx.fillStyle = "#ff7a1e"; cx.fillRect(X - z, Y - z, z * 2, z * 2); cx.globalAlpha = bright; cx.fillStyle = g > 0.55 ? "#fffbe6" : g > -0.2 ? "#ffd76a" : "#ffb13c"; cx.fillRect(X - z / 2, Y - z / 2, z, z); }
    cx.globalAlpha = 1;
  }
  /** What the main mod needs itself: a pipe, or a root, down to each island below. */
  function drawFeeds() {
    const down = T.isles.filter((i) => i.need); if (!down.length) return; const m = meta[`${p}-trunk`], i = A(`${p}-trunk`), k = p === "l" ? 0.34 : 0.3; if (!i.ok) return;
    const tube = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; cx.save(); cx.translate(x0, y0); cx.rotate(Math.atan2(x0 - x1, y1 - y0)); cx.beginPath(); cx.rect(-60, 0, 120, L); cx.clip(); for (let y = 0; y < L; y += m.h * k - 0.5) cx.drawImage(i, -m.ox * k, y, m.w * k, m.h * k); cx.restore(); };
    if (p === "n") { for (const o of down) { tube(0, 60, o.x, o.y - 90); if (o.on) { const L = Math.hypot(o.x, o.y - 150); cx.fillStyle = "#8ff5e4"; for (let d = 24 - ((t * 90) % 24); d < L; d += 24) cx.fillRect(Math.round((o.x * d) / L) - 4, Math.round(60 + ((o.y - 150) * d) / L) - 4, 8, 8); } } return; }
    for (const row of new Set(down.map((d) => d.y))) { const own = down.filter((d) => d.y === row), bus = row - 176, xs = own.map((o) => o.x); tube(0, 60, 0, bus + 8); if (xs.length > 1 || Math.abs(xs[0]) > 1) tube(Math.min(0, ...xs) - 6, bus, Math.max(0, ...xs) + 6, bus); for (const o of own) { tube(o.x, bus - 4, o.x, row - 90); if (o.on || hot === null && T.pulse > 0.3) { cx.fillStyle = "#ffd76a"; const L = Math.abs(o.x) + 90; for (let d = (t * 90) % 24; d < L; d += 24) { const [x, y] = d < 90 ? [o.x, row - 90 - d] : [o.x - Math.sign(o.x) * (d - 90), bus]; cx.fillRect(Math.round(x) - 4, Math.round(y) - 4, 8, 8); } } } }
  }
  function drawPod(s) {
    if (s.drop <= 0.01 && !still) return; const m = s.m, i = A(s.kind); if (!i.ok || !seen(s.py, 170)) return; const L = s.rope * s.drop + s.st + 4, k = clamp(s.drop * 1.3, 0, 1), n = m.yaws.length, fw = m.w * 1.5, fh = m.h * 1.5;
    cx.save(); cx.translate(s.ax, s.ay); cx.rotate(s.th); if (L > 2) { cx.drawImage(rope(0), 0, 480 - L * 2, 24, L * 2, -6, 0, 12, L); if (s.lit > 0.02) { cx.globalAlpha = s.lit; cx.drawImage(rope(1), 0, 480 - L * 2, 24, L * 2, -6, 0, 12, L); cx.globalAlpha = 1; } } cx.translate(0, L); cx.rotate(s.ph); cx.scale(0.3 + 0.7 * k, 0.3 + 0.7 * k);
    if (m.gear) { const [gx, gy] = at(m.gear, s.yaw); cx.save(); cx.translate(gx, gy); cx.rotate((s.r > 0.5 ? 1 : -1) * (t * 0.5 + (s.spin = (s.spin ?? 0) + s.lit * 0.05))); put("l-gear", 0, 0, 0.9); cx.restore(); }
    const f = clamp(s.yaw / STEP + 2, 0, n - 1), lo = Math.min(n - 1, Math.floor(f)), mixv = smooth(clamp((f - lo - 0.34) / 0.32)), fr = (c, r, al) => { if (al < 0.02) return; cx.globalAlpha = al; cx.drawImage(i, c * fw, r * fh, fw, fh, -m.ox, -m.oy, m.w, m.h); };
    const main = mixv > 0.5 ? lo + 1 : lo, other = mixv > 0.5 ? lo : lo + 1, oa = mixv > 0.5 ? 1 - mixv : mixv; if (lite) { fr(main, 0, 1); } else { fr(main, 0, 1); if (other < n) fr(other, 0, oa); } if (s.lit > 0.02) { fr(main, 1, s.lit); if (other < n && !lite) fr(other, 1, s.lit * oa); } if (s.dim > 0.02) { cx.globalAlpha = s.dim; cx.drawImage(shade(s.kind, main, fw, fh), -m.ox, -m.oy, m.w, m.h); } cx.globalAlpha = 1;
    cx.fillStyle = s.pod.more ? (p === "l" ? "#7a2f1c" : "#d3fff0") : "#fff"; drawFace(s.pod.more ? `+${s.pod.more}` : logo(s.show), m.face, s.yaw, 1, s.dim);
    cx.restore();
  }
  function draw() {
    const top = host.getBoundingClientRect().top, a0 = clamp(-top, 0, H), a1 = clamp(innerHeight - top, 0, H); if (oy < 0 || a0 < oy || a1 > oy + CH) { oy = Math.round(clamp((a0 + a1 - CH) / 2, 0, H - CH)); canvas.style.transform = `translateY(${oy}px)`; } seenBox.a = (oy - G0) / S - 20; seenBox.b = (oy + CH - G0) / S + 20;
    cx.setTransform(R, 0, 0, R, 0, 0); cx.clearRect(0, 0, W, CH); cx.save(); cx.translate(0, -oy); cx.imageSmoothingQuality = "medium";
    const mx = ptr.in ? (ptr.x / W - 0.5) * 2 : 0; cam.x += (mx - cam.x) * 0.06; const px = (d) => -cam.x * d;
    // far away
    cx.save(); cx.translate(X0, G0); cx.scale(S, S); const land = `${p}-land`, wide = W / S / 2; cx.globalAlpha = p === "l" ? 0.3 : 0.42; put(land, -wide * 0.62 + px(7), -170, 0.62); put(land, wide * 0.72 + px(10), -330, 0.42);
    if (p === "l") { cx.globalAlpha = 0.95; const c0 = (box0 - X0) / S, cw = (W - box0) / S + 200, drift = (v, w) => ((t * v + w) % cw) + c0; cx.beginPath(); cx.rect(c0, -9999, cw, 19999); cx.clip(); put("l-cloud0", drift(7, 300) + px(16), T.top - 40, 0.9); put("l-cloud1", drift(5, 1100) + px(12), T.top * 0.55, 0.8); put("l-cloud0", drift(4, 900) + px(9), T.top * 0.3, 0.55); put("l-cloud1", drift(9, 100) + px(20), T.top * 0.8, 1.1); }
    else { cx.fillStyle = "#9fe6da"; const STARS = (T.stars ??= Array.from({ length: Math.round(H / 14) }, (_, i) => [(rnd("s" + i) - 0.5) * wide * 2.1, -rnd("q" + i) * (H / S) + 130, rnd("a" + i)])); for (let i = 0; i < STARS.length; i++) { const [x, y, b] = STARS[i], a = 0.25 + 0.5 * b * (0.6 + 0.4 * Math.sin(t * 1.3 + i * 2)); if (!seen(y)) continue; cx.globalAlpha = a; const z = i % 5 ? 2 : 4; cx.fillRect(x + px(4 + (i % 4) * 2), y, z, z); } }
    cx.globalAlpha = 1; cx.restore();
    // the tree
    cx.save(); cx.translate(X0, G0); cx.scale(S, S); const arms = T.arms.filter((a) => seen(a.y, 260));
    drawFeeds();
    if (p === "n") for (const a of arms) drawArm(a);
    if (p === "n") foot();
    const v = Math.max(trunk.y, seenBox.a - 10), vb = Math.min(trunk.y + trunk.h, seenBox.b + 10); if (vb > v) cx.drawImage(trunk.c, 0, (v - trunk.y) * 1.5, trunk.c.width, (vb - v) * 1.5, trunk.x, v, trunk.w, vb - v);
    if (p === "n" && seen(T.top, 420)) put("n-top", sway(T.top) + px(-3), T.top + 26);
    if (p === "l" && seen(T.top, 280)) { put("l-top", 0, T.top + 8); for (const g of meta["l-top"].gauges) gauge(g, 0, T.top + 8, press); }
    if (p === "l") { for (const s of T.slots) drawFlow(s); for (const a of arms) drawArm(a); for (const s of T.slots) drawHeat(s); }
    if (p === "l") foot();
    function foot() { if (!seen(0, 480)) return; put(`${p}-base`, 0, 0); const b = meta[`${p}-base`]; if (p === "l") for (const g of b.gauges) gauge(g, 0, 0, press + Math.sin(t * 19) * 0.012); if (!flying || flying.t > 0.42) { const pop = flying ? 1 + 0.2 * Math.exp(-(flying.t - 0.42) * 7) * Math.cos((flying.t - 0.42) * 22) : 1 + T.pulse * 0.07; cx.save(); const [fx, fy] = at([0.5, b.face[0], b.face[1]]); cx.translate(fx, fy); cx.scale(pop, pop); cx.translate(-fx, -fy); cx.fillStyle = "#fff"; drawFace(logo(T.root), b.face, 0); cx.restore(); } T.pulse *= 0.93; }
    if (p === "n") for (const s of T.slots) drawFlow(s);
    for (const s of T.isles) if (s.x !== undefined) { const y = s.y + (s.need ? 0 : Math.sin(t * 0.8 + s.x) * 5 - (s.up ?? 0)); s.up = (s.up ?? 0) + ((s.on ? 12 : 0) - (s.up ?? 0)) * 0.15; s.px = s.x + (s.need ? 0 : px(-8)); s.py = y - 50; put(`${p}-isle`, s.px, y); cx.save(); cx.translate(s.px, y); cx.fillStyle = "#fff"; drawFace(logo(s), meta[`${p}-isle`].face, 0); cx.restore(); if (p === "l" && Math.random() < 0.03 && !still) steam(s.px - 26, y - 150, 1, 0.6); }
    for (const b of bits) if (b.k === "s") drawBit(b); // steam stays behind the logos
    for (const s of T.slots) if (s !== hot && s !== held) drawPod(s); if (hot) drawPod(hot); if (held && held !== hot) drawPod(held);
    for (const b of bits) if (b.k !== "s") drawBit(b);
    if (flying && flying.t < 0.42) { const k = smooth(flying.t / 0.42), b = meta[`${p}-base`], [fx, fy] = at([0.5, b.face[0], b.face[1]]), x = flying.x + (fx - flying.x) * k, y = flying.y + (fy - flying.y) * k - Math.sin(k * Math.PI) * 90, w = 60 + 32 * k; const im = logo(flying.icon), tilt = Math.sin(k * Math.PI) * 0.35 * Math.sign(flying.x || 1); if (im?.ok) { cx.save(); cx.translate(x, y); cx.rotate(tilt); cx.drawImage(im, -w / 2, -w / 2, w, w); cx.restore(); } }
    cx.restore(); cx.restore(); if (!phase) place(T, { X0, G0, S });
  }
  function drawBit(b) { if (!seen(b.y, 20)) return; if (b.k === "s") { const k = Math.min(1, b.t * 4) * Math.min(1, b.life * 1.6), r = b.r * k * (1 + b.t * 0.25); cx.globalAlpha = 0.94; cx.save(); cx.translate(b.x, b.y); cx.rotate(Math.sin(b.spin) * 0.5); put("l-puff", 0, 0, r / 22); cx.restore(); } else { cx.globalAlpha = Math.min(1, b.life * 2); cx.fillStyle = b.c; if (b.k === "l") { const w = Math.abs(Math.cos(b.t * b.spin * 2)) * b.r + 2; cx.fillRect(b.x - w / 2, b.y, w, b.r); } else cx.fillRect(Math.round(b.x / 2) * 2, Math.round(b.y / 2) * 2, b.r, b.r); } cx.globalAlpha = 1; }
  const cam = { x: 0 }; let box0 = 0;

  /* ---------- time ---------- */
  function tick(now) {
    raf = 0; if (!on || !T) return; const gap = last ? now - last : 16, dt = Math.min(0.034, gap / 1000); last = now;
    // A computer that cannot keep up gets a softer picture first, then no blending between two poses.
    slow = gap > 200 ? 0 : clamp(slow + (gap > 27 ? 1 : -2), 0, 91); if (slow > 90) { slow = 0; if (R > 1) { dpr = 1; fit(); } else lite = true; }
    const n = dt > 0.018 ? 2 : 1; for (let i = 0; i < n; i++) step(dt / n); draw(); raf = requestAnimationFrame(tick);
  }
  const start = () => { if (!raf && on && !still) { last = 0; raf = requestAnimationFrame(tick); } }; 
  const redraw = () => { if (!still || !T || phase) return; T.pulse = 0; for (const s of T.slots) { s.flow = s.lit = s === hot || s.glow ? 1 : 0; s.dim = dimFor(s); s.a.lit = 0; s.drop = 1; } for (const s of T.slots) if (s.flow) s.a.lit = 1; for (const a of T.arms) a.grow = 1; lay(); draw(); };
  const glow = () => { for (const o of T?.slots ?? []) o.glow = Boolean(marked?.has(o.pod.id) || (hot && !hot.pod.more && o !== hot && hot.pod.kin.includes(o.pod.id))); };
  const eye = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { start(); redraw(); } }, { rootMargin: "60px" }); eye.observe(host); addEventListener("scroll", () => { if (still && on && T) draw(); }, listen); addEventListener("resize", () => { if (T && !phase) { fit(); draw(); } }, listen);

  /* ---------- hands ---------- */
  const inside = (e) => { const r = host.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return [x, y, (x - X0) / S, (y - G0) / S]; };
  let lastMove = 0; const find = (id) => T?.slots.find((s) => s.pod.id === id) ?? null;
  return {
    show,
    move(e) { if (!T || still) return; const [x, y, sx, sy] = inside(e), now = performance.now(), dt = clamp((now - lastMove) / 1000, 0.004, 0.08), ox = ptr.sx, oy = ptr.sy, fresh = !ptr.in || now - lastMove > 140; lastMove = now; Object.assign(ptr, { x, y, sx, sy, in: true }); if (fresh || e.pointerType === "touch" && !held) return; ptr.vx = (sx - ox) / dt; ptr.vy = (sy - oy) / dt; if (held) return; const v = clamp(ptr.vx / 900, -1.6, 1.6), sp = Math.hypot(ptr.vx, ptr.vy); if (sp < 90) return;
      for (const s of T.slots) { if (Math.abs(s.px - sx) > 74 || Math.abs(s.py - sy) > 86) continue; const k = s === hot && sp < 700 ? 0.12 : 0.5; kick(s, -v * k, v * 1.2); if (sp > 500) s.want = Math.max(s.want, 1.6); }
      for (const a of T.arms) { const q = (sx - a.x) * a.d; if (q > 20 && q < a.m.len * PX && sy > a.y - 110 && sy < a.y + 26 && sp > 260) { a.v += clamp(ptr.vy / 5000, -0.12, 0.12) * a.d; if (Math.random() < 0.22) p === "n" ? leaves(a, 1, sx - a.x) : a.m.vents?.length && steam(a.x + at(a.m.vents[0])[0], a.y + at(a.m.vents[0])[1], 1, 0.7); } } },
    leave() { ptr.in = false; },
    grab(file, e) { if (still) return; const s = find(file); if (!s) return; const [x, y, sx, sy] = inside(e); Object.assign(ptr, { x, y, sx, sy, in: true }); held = s; },
    drop() { if (held) { const s = held; held = null; s.want = 2; if (Math.abs(s.om) > 4) { shake = Math.min(1, shake + 0.4); s.a.v += s.a.d * 0.2; if (p === "n") leaves(s.a, 7, s.hx); else s.puffs = 6; } } },
    hover(id) { hot = find(id); idle = 2.5; glow(); for (const i of T?.isles ?? []) i.on = i.id === id; redraw(); },
    /** Keep these lit and the rest in shade, or null for all alike. */
    mark(ids) { marked = ids; glow(); redraw(); },
    all() { if (!T) return; T.pulse = 1; if (still) return; for (const s of T.slots) s.wv = false; wave = 0; shake = 1; if (p === "l") for (const v of meta["l-top"].vents) { const q = at(v); steam(q[0], T.top + q[1], 9, 1.5); } else for (const a of T.arms) leaves(a, 2); },
    dispose() { turn++; on = false; T = null; cancelAnimationFrame(raf); eye.disconnect(); gone.abort(); },
  };
}
