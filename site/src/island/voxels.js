// Voxel grid, builder helpers, light bake and mesher.
export const M = { plain: 0, metal: 1, glass: 2, glow: 3, lamp: 4, water: 5, ley: 6, leaf: 7 };

export const hash = (x, y, z) => {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const sm = (t) => t * t * (3 - 2 * t);
export const noise = (x, y, z) => {
  const xi = Math.floor(x),
    yi = Math.floor(y),
    zi = Math.floor(z),
    u = sm(x - xi),
    v = sm(y - yi),
    w = sm(z - zi);
  const l = (a, b, t) => a + (b - a) * t,
    h = (a, b, c) => hash(xi + a, yi + b, zi + c);
  return l(
    l(l(h(0, 0, 0), h(1, 0, 0), u), l(h(0, 1, 0), h(1, 1, 0), u), v),
    l(l(h(0, 0, 1), h(1, 0, 1), u), l(h(0, 1, 1), h(1, 1, 1), u), v),
    w,
  );
};
export const shade = (c, f) => {
  const k = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return (k((c >> 16) & 255) << 16) | (k((c >> 8) & 255) << 8) | k(c & 255);
};
export const mix = (a, b, t) => {
  const k = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t);
  return (k(16) << 16) | (k(8) << 8) | k(0);
};

// 24 sky directions spread over a sphere
const DIRS = [];
for (let i = 0; i < 24; i++) {
  const y = 1 - (2 * (i + 0.5)) / 24,
    r = Math.sqrt(1 - y * y),
    a = i * 2.399963;
  let d = [Math.cos(a) * r, y, Math.sin(a) * r];
  const m = Math.max(...d.map(Math.abs));
  DIRS.push(d.map((v) => v / m));
}

export class Grid {
  constructor(sx, sy, sz, ox, oy, oz) {
    Object.assign(this, { sx, sy, sz, ox, oy, oz, X: 1, Y: sx, Z: sx * sy });
    const n = sx * sy * sz;
    this.col = new Uint32Array(n); // material<<24 | rgb, material+1 so 0 is empty
    this.phase = new Uint8Array(n);
    this.sky = new Uint8Array(n).fill(255); // 255 = not computed yet
    this.lr = this.lg = this.lb = null;
    this.emit = [];
  }
  in(x, y, z) {
    x += this.ox;
    y += this.oy;
    z += this.oz;
    return x > 0 && y > 0 && z > 0 && x < this.sx - 1 && y < this.sy - 1 && z < this.sz - 1;
  }
  i(x, y, z) {
    return x + this.ox + (y + this.oy) * this.Y + (z + this.oz) * this.Z;
  }
  get(x, y, z) {
    return this.in(x, y, z) ? this.col[this.i(x, y, z)] : 0;
  }
  put(x, y, z, c, m = 0, ph = 0) {
    if (!this.in(x, y, z)) return;
    const i = this.i(x, y, z);
    this.col[i] = (((m + 1) << 24) | c) >>> 0;
    this.phase[i] = ph;
  }
  del(x, y, z) {
    if (this.in(x, y, z)) this.col[this.i(x, y, z)] = 0;
  }

  skyAt(i) {
    let s = this.sky[i];
    if (s !== 255) return s;
    const { sx, sy, sz } = this,
      z0 = Math.floor(i / this.Z),
      r = i - z0 * this.Z,
      y0 = Math.floor(r / this.Y),
      x0 = r - y0 * this.Y;
    let open = 0;
    for (const d of DIRS) {
      let k = 1;
      for (; k < 22; k++) {
        const x = Math.round(x0 + d[0] * k),
          y = Math.round(y0 + d[1] * k),
          z = Math.round(z0 + d[2] * k);
        if (x < 0 || y < 0 || z < 0 || x >= sx || y >= sy || z >= sz) {
          k = 22;
          break;
        }
        const c = this.col[x + y * this.Y + z * this.Z];
        if (c && (c >>> 24) - 1 !== M.glass) break;
      }
      open += Math.min(1, k / 22) ** 1.5;
    }
    return (this.sky[i] = Math.min(254, Math.round((open / DIRS.length) * 2.05 * 254)));
  }

  // Coloured flood-fill block light
  light(x, y, z, c, power = 1) {
    this.emit.push([x, y, z, c, power]);
  }
  bakeLight() {
    const n = this.col.length,
      L = [(this.lr = new Float32Array(n)), (this.lg = new Float32Array(n)), (this.lb = new Float32Array(n))];
    let q = [];
    for (const [x, y, z, c, p] of this.emit) {
      if (!this.in(x, y, z)) continue;
      const i = this.i(x, y, z),
        v = [(c >> 16) & 255, (c >> 8) & 255, c & 255].map((a) => (a / 255) ** 1.8 * p);
      for (let k = 0; k < 3; k++) L[k][i] = Math.max(L[k][i], v[k]);
      q.push(i);
    }
    const nb = [1, -1, this.Y, -this.Y, this.Z, -this.Z];
    while (q.length) {
      const next = [];
      for (const i of q) {
        const a = L[0][i] * 0.87 - 0.006,
          b = L[1][i] * 0.87 - 0.006,
          c = L[2][i] * 0.87 - 0.006;
        if (a < 0.02 && b < 0.02 && c < 0.02) continue;
        for (const d of nb) {
          const j = i + d;
          if (j < 0 || j >= n || (this.col[j] && (this.col[j] >>> 24) - 1 !== M.glass)) continue;
          let up = false;
          if (a > L[0][j] + 0.012) {
            L[0][j] = a;
            up = true;
          }
          if (b > L[1][j] + 0.012) {
            L[1][j] = b;
            up = true;
          }
          if (c > L[2][j] + 0.012) {
            L[2][j] = c;
            up = true;
          }
          if (up) next.push(j);
        }
      }
      q = next;
    }
  }

  // Mesh a sub-box (grid coords). Returns typed arrays or null.
  mesh(x0, y0, z0, x1, y1, z1) {
    const { col, Y, Z, sx, sy, sz, ox, oy, oz } = this,
      P = [],
      C = [],
      T = [],
      N = [],
      I = [];
    const step = [1, Y, Z],
      solid = (j) => col[j] !== 0;
    let nv = 0;
    x0 = Math.max(1, x0);
    y0 = Math.max(1, y0);
    z0 = Math.max(1, z0);
    x1 = Math.min(sx - 1, x1);
    y1 = Math.min(sy - 1, y1);
    z1 = Math.min(sz - 1, z1);
    for (let z = z0; z < z1; z++)
      for (let y = y0; y < y1; y++)
        for (let x = x0; x < x1; x++) {
          const i = x + y * Y + z * Z,
            c = col[i];
          if (!c) continue;
          const mat = (c >>> 24) - 1;
          for (let ax = 0; ax < 3; ax++)
            for (let s = -1; s < 2; s += 2) {
              const f = i + step[ax] * s,
                fc = col[f];
              if (fc && ((fc >>> 24) - 1 !== M.glass || mat === M.glass)) continue;
              const ua = (ax + 1) % 3,
                va = (ax + 2) % 3,
                du = step[ua],
                dv = step[va],
                ao = [];
              for (let k = 0; k < 4; k++) {
                const u = k === 1 || k === 2 ? 1 : -1,
                  v = k > 1 ? 1 : -1;
                const a = f + du * u,
                  b = f + dv * v,
                  d = f + du * u + dv * v,
                  sa = solid(a),
                  sb = solid(b),
                  sd = solid(d);
                const o = sa && sb ? 0 : 3 - sa - sb - sd;
                let n = 1,
                  sk = this.skyAt(f),
                  r = 0,
                  g = 0,
                  bl = 0;
                const L = this.lr;
                if (L) {
                  r = this.lr[f];
                  g = this.lg[f];
                  bl = this.lb[f];
                }
                const add = (j) => {
                  n++;
                  sk += this.skyAt(j);
                  if (L) {
                    r += this.lr[j];
                    g += this.lg[j];
                    bl += this.lb[j];
                  }
                };
                if (!sa) add(a);
                if (!sb) add(b);
                if (!sd && !(sa && sb)) add(d);
                ao.push(o);
                const p = [x - ox, y - oy, z - oz];
                if (s > 0) p[ax]++;
                if (u > 0) p[ua]++;
                if (v > 0) p[va]++;
                P.push(p[0], p[1], p[2], mat);
                C.push((c >> 16) & 255, (c >> 8) & 255, c & 255, [96, 158, 212, 255][o]);
                const e = (q) => Math.min(255, Math.round(Math.sqrt(q / n / 2) * 255));
                T.push(e(r), e(g), e(bl), Math.round(sk / n));
                N.push(ax === 0 ? s : 0, ax === 1 ? s : 0, ax === 2 ? s : 0, this.phase[i] - 128);
              }
              const fl = ao[0] + ao[2] < ao[1] + ao[3],
                w = fl ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3];
              if (s < 0) w.reverse();
              for (const k of w) I.push(nv + k);
              nv += 4;
            }
        }
    return nv
      ? {
          P: new Int16Array(P),
          C: new Uint8Array(C),
          T: new Uint8Array(T),
          N: new Int8Array(N),
          I: new Uint32Array(I),
        }
      : null;
  }
}

// Builder: h is always "up" for whichever side is being built.
export class Builder {
  constructor(grid, side = 1, base = 0) {
    this.g = grid;
    this.s = side;
    this.base = base;
  }
  // map local (x,h,w) -> grid. side=-1 is a proper half turn about x.
  m(x, h, w) {
    return this.s > 0 ? [x, this.base + h, w] : [x, this.base - h, -w];
  }
  c(c, x, h, w) {
    if (typeof c === "function") c = c(x, h, w);
    if (Array.isArray(c)) c = c[Math.floor(hash(x, h, w) * c.length)];
    return c;
  }
  set(x, h, w, c, mat = 0, ph = 0, jit = 0.1) {
    x = Math.round(x);
    h = Math.round(h);
    w = Math.round(w);
    c = this.c(c, x, h, w);
    if (c == null) return;
    if (mat === 0 || mat === M.leaf) c = shade(c, 1 - jit / 2 + hash(x * 3, h * 5, w * 7) * jit);
    this.g.put(...this.m(x, h, w), c, mat, ph);
  }
  has(x, h, w) {
    return this.g.get(...this.m(Math.round(x), Math.round(h), Math.round(w))) !== 0;
  }
  cut(x, h, w) {
    this.g.del(...this.m(Math.round(x), Math.round(h), Math.round(w)));
  }
  box(x0, h0, w0, x1, h1, w1, c, mat = 0, jit) {
    for (let x = x0; x <= x1; x++)
      for (let h = h0; h <= h1; h++) for (let w = w0; w <= w1; w++) this.set(x, h, w, c, mat, 0, jit);
  }
  clear(x0, h0, w0, x1, h1, w1) {
    for (let x = x0; x <= x1; x++)
      for (let h = h0; h <= h1; h++) for (let w = w0; w <= w1; w++) this.cut(x, h, w);
  }
  walls(x0, h0, w0, x1, h1, w1, c, mat = 0) {
    for (let x = x0; x <= x1; x++)
      for (let h = h0; h <= h1; h++)
        for (let w = w0; w <= w1; w++)
          if (x === x0 || x === x1 || w === w0 || w === w1) this.set(x, h, w, c, mat);
  }
  cyl(cx, cw, r, h0, h1, c, mat = 0, inner = -1) {
    const R = Math.ceil(r);
    for (let x = -R; x <= R; x++)
      for (let w = -R; w <= R; w++) {
        const d = Math.hypot(x, w);
        if (d <= r + 0.25 && d > inner) for (let h = h0; h <= h1; h++) this.set(cx + x, h, cw + w, c, mat);
      }
  }
  ball(cx, ch, cw, r, c, mat = 0, sq = 1, rough = 0) {
    const R = Math.ceil(r);
    for (let x = -R; x <= R; x++)
      for (let h = -R; h <= R; h++)
        for (let w = -R; w <= R; w++)
          if (Math.hypot(x, h / sq, w) + rough * (hash(cx + x, ch + h, cw + w) - 0.5) <= r)
            this.set(cx + x, ch + h, cw + w, c, mat);
  }
  line(x0, h0, w0, x1, h1, w1, c, mat = 0, t = 0) {
    const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(h1 - h0), Math.abs(w1 - w0))) || 1;
    for (let i = 0; i <= n; i++) {
      const k = i / n,
        x = x0 + (x1 - x0) * k,
        h = h0 + (h1 - h0) * k,
        w = w0 + (w1 - w0) * k;
      if (t)
        this.box(
          Math.round(x),
          Math.round(h),
          Math.round(w),
          Math.round(x) + t,
          Math.round(h) + t,
          Math.round(w) + t,
          c,
          mat,
        );
      else this.set(x, h, w, c, mat);
    }
  }
  light(x, h, w, c, p) {
    this.g.light(...this.m(Math.round(x), Math.round(h), Math.round(w)), c, p);
  }
  // glowing voxel that also lights its surroundings
  lamp(x, h, w, c = 0xffb45c, p = 1.1, mat = M.lamp) {
    this.set(x, h, w, c, mat);
    for (const d of [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ])
      if (!this.has(x + d[0], h + d[1], w + d[2])) this.light(x + d[0], h + d[1], w + d[2], c, p);
  }
  // Faceted, tapering crystal. ramp: [dark, light] bottom, [dark, light] tip
  crystal(cx, cw, h0, len, r, lean, cols, glowFrom = 0.55) {
    for (let k = 0; k <= len; k++) {
      const t = k / len,
        rr = t < 0.72 ? r * (0.82 + 0.25 * t) : r * (1 - 0.18) * (1 - (t - 0.72) / 0.28) * 1.22 + 0.2;
      const x0 = cx + lean[0] * k,
        w0 = cw + lean[1] * k,
        R = Math.ceil(rr);
      for (let x = -R; x <= R; x++)
        for (let w = -R; w <= R; w++) {
          const a = Math.abs(x),
            b = Math.abs(w);
          if (Math.max(a, b, (a + b) * 0.72) > rr + 0.1) continue;
          const facet =
            a > b * 1.6 ? (x > 0 ? 0.1 : 0.72) : b > a * 1.6 ? (w > 0 ? 0.9 : 0.3) : x + w > 0 ? 0.55 : 0.42;
          const base = mix(cols[0], cols[1], facet),
            tip = mix(cols[1], cols[2], facet);
          this.set(x0 + x, h0 + k, w0 + w, mix(base, tip, t * t), t > glowFrom ? M.lamp : M.metal, 0, 0.06);
        }
    }
    const k = len * 0.85;
    this.light(cx + lean[0] * k + r + 1, h0 + k, cw + lean[1] * k, cols[1], 0.8);
    this.light(cx + lean[0] * k, h0 + k, cw + lean[1] * k + r + 1, cols[1], 0.8);
  }
}
