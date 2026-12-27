// The voxel island: town on top (Lead), night world underneath (Leylines). Drawn entirely in code.
import * as THREE from "three";
import { Grid, M, hash, mix } from "./voxels.js";
import { buildRock, trackR, RING, coast } from "./terrain.js";
import * as Lead from "./lead.js";
import * as Ley from "./ley.js";
import { diorama } from "./realms.js";
import { vert, frag, quadVert, downFrag, upFrag, compFrag } from "./shaders.js";

const V3 = THREE.Vector3,
  Q4 = THREE.Quaternion,
  UP = new V3(0, 1, 0);
const lerp = (a, b, t) => a + (b - a) * t,
  clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  sstep = (a, b, x) => {
    x = clamp((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
const lin = (h) => new THREE.Color(h),
  rgb = (h) => {
    const c = new THREE.Color();
    c.setRGB(((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255, THREE.LinearSRGBColorSpace);
    return c;
  };
const PIVOT = 9,
  FOV = 20,
  CH = 24;
const CANON = [new Q4(), new Q4().setFromAxisAngle(new V3(1, 0, 0), Math.PI)];

export async function createWorld(canvas, { onFace, onNight, onBreak, reduced, face = 0 }) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.autoClear = true;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  const tick = () => new Promise((r) => setTimeout(r));

  // --- voxels -----------------------------------------------------------------
  const g = new Grid(140, 112, 118, 60, 70, 59);
  buildRock(g);
  await tick();
  const leadInfo = Lead.buildLead(g);
  await tick();
  Ley.buildLey(g);
  await tick();
  g.bakeLight();
  await tick();

  // --- materials ----------------------------------------------------------------
  const dummyRT = new THREE.WebGLRenderTarget(1, 1, {
      depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType),
    }),
    dummy = dummyRT.depthTexture;
  dummy.compareFunction = THREE.LessEqualCompare;
  renderer.setRenderTarget(dummyRT);
  renderer.clear();
  renderer.setRenderTarget(null);
  const U = {
    uTime: { value: 0 },
    uNight: { value: 0 },
    uBuild: { value: 9 },
    uPulse: { value: -99 },
    uDetail: { value: 1 },
    uCam: { value: new V3() },
    uSunDir: { value: new V3() },
    uSun: { value: new THREE.Color() },
    uSky: { value: new THREE.Color() },
    uGround: { value: new THREE.Color() },
    uBlock: { value: 1 },
    uLamp: { value: 1 },
    uGlow: { value: 1 },
    uShadowPass: { value: 0 },
    uFlat: { value: 0.002 },
    uShadowMat: { value: new THREE.Matrix4() },
    uShadow: { value: dummy },
  };
  const mat = (swarm, add = 0) =>
    new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: vert,
      fragmentShader: frag,
      defines: swarm ? { SWARM: 1 } : {},
      uniforms: { ...U, uLitAdd: { value: new THREE.Color(add * 1.25, add, add * 0.72) } },
    });
  const voxMat = mat(false),
    partMat = mat(false, 0.1),
    swarmMat = mat(true, 0.05),
    dioMat = mat(true, 0.34);
  const steady = { value: 9 };
  for (const m of [partMat, swarmMat, dioMat]) m.uniforms.uBuild = steady;

  const toGeo = (d) => {
    const q = new THREE.BufferGeometry();
    q.setAttribute("position", new THREE.Int16BufferAttribute(d.P, 4));
    q.setAttribute("aCol", new THREE.Uint8BufferAttribute(d.C, 4, true));
    q.setAttribute("aLit", new THREE.Uint8BufferAttribute(d.T, 4, true));
    q.setAttribute("aNrm", new THREE.Int8BufferAttribute(d.N, 4));
    q.setIndex(new THREE.BufferAttribute(d.I, 1));
    q.computeBoundingSphere();
    return q;
  };
  const scene = new THREE.Scene(),
    island = new THREE.Group(),
    body = new THREE.Group();
  body.position.y = PIVOT;
  island.add(body);
  scene.add(island);

  // chunks
  const chunks = new Map();
  const buildChunk = (cx, cy, cz) => {
    const key = cx + "," + cy + "," + cz,
      d = g.mesh(cx * CH, cy * CH, cz * CH, (cx + 1) * CH, (cy + 1) * CH, (cz + 1) * CH),
      old = chunks.get(key);
    if (old) {
      old.geometry.dispose();
      if (!d) {
        body.remove(old);
        chunks.delete(key);
        return;
      }
      old.geometry = toGeo(d);
      return;
    }
    if (!d) return;
    const m = new THREE.Mesh(toGeo(d), voxMat);
    body.add(m);
    chunks.set(key, m);
  };
  for (let cz = 0; cz * CH < g.sz; cz++) {
    for (let cy = 0; cy * CH < g.sy; cy++) for (let cx = 0; cx * CH < g.sx; cx++) buildChunk(cx, cy, cz);
    await tick();
  }
  for (const c of chunks.values()) c.geometry.boundingSphere.radius += 2;

  // moving parts
  const partMesh = (p) => {
    const d = p.g.mesh(0, 0, 0, p.g.sx, p.g.sy, p.g.sz),
      m = new THREE.Mesh(toGeo(d), partMat);
    m.position.set(-0.5, -0.5, -0.5);
    const G = new THREE.Group();
    G.add(m);
    return G;
  };
  const add = (p, x, y, z, parent = body) => {
    const m = partMesh(p);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  // upright frame for the ley side: children use (x, h, w)
  const leyF = new THREE.Group();
  leyF.quaternion.copy(CANON[1]);
  leyF.position.y = -18;
  body.add(leyF);

  const gearA = add(Lead.gear(5), -21, 9, -1.4),
    gearB = add(Lead.gear(3, 2, 0xb9663c), -27.4, 12.6, -1.4);
  const wheel = add(Lead.waterWheel(), -30, 5, 0.5),
    sails = add(Lead.sails(), 7.5, 14, 17.2),
    jib = add(Lead.craneJib(), -32.5, 28.5, 13.5),
    gemM = add(Lead.gem(), 27.5, 9, 3.5);
  const colossus = new THREE.Group();
  colossus.position.set(-3.5, 14, -31);
  colossus.rotation.y = Math.PI;
  body.add(colossus);
  add(Lead.colossusBody(), 0, 0, 0, colossus);
  const cHead = add(Lead.colossusHead(), 0, 10, 0, colossus);
  const targets = [14, 19, 24].map((z) => {
    const m = add(Lead.target(), 28.5, 4, z);
    m.userData.f = 0;
    return m;
  });
  const flyJet = add(Lead.jetModel(), 0, 0, 0);
  const cars = [Lead.loco(), Lead.wagon(0), Lead.wagon(1), Lead.wagon(2), Lead.wagon(3), Lead.wagon(3)].map(
    (p) => add(p, 0, 0, 0),
  );
  const hoops = [
      Ley.hoop(9, 0.8, 0xc79a52, [[0.6, 0x8ffbe5, 1.3]]),
      Ley.hoop(7, 0.7, 0xd9b26a, [[2.2, 0xffb765, 1]]),
      Ley.hoop(5, 0.6, 0xc79a52, [[4, 0xef8a8f, 1]]),
    ].map((p) => add(p, -24.5, 19, -23.5, leyF)),
    orb = add(Ley.orb(2, [0xffd98a, 0xffb050]), -24.5, 19, -23.5, leyF);
  const book = add(Ley.book(), 23.5, 11, 20.5, leyF);
  book.rotation.x = 0.35;
  const dragon = new THREE.Group();
  dragon.scale.setScalar(0.72);
  sails.scale.setScalar(0.8);
  leyF.add(dragon);
  add(Ley.dragonBody(), 0, 0, 0, dragon);
  const wingL = new THREE.Group(),
    wingR = new THREE.Group();
  dragon.add(wingL, wingR);
  wingL.position.set(-1.5, 1.5, -2);
  wingR.position.set(1.5, 1.5, -2);
  add(Ley.dragonWing(-1), 0, 0, 0, wingL);
  add(Ley.dragonWing(1), 0, 0, 0, wingR);
  const islets = [
    [-24, 40, 0, 0.9],
    [19, 42, -14, 0.8],
    [-10, 50, -20, 0.6],
    [26, 36, 4, 0.55],
  ].map(([x, h, w, s]) => {
    const m = add(Ley.isletA(), x, h, w, leyF);
    m.scale.setScalar(s);
    m.userData.h = h;
    m.userData.s = s;
    return m;
  });

  // --- swarms of loose cubes --------------------------------------------------------
  const box = new THREE.BoxGeometry(1, 1, 1);
  const swarm = (n, parent, material = swarmMat) => {
    const q = new THREE.InstancedBufferGeometry();
    q.index = box.index;
    q.setAttribute("position", box.attributes.position);
    q.setAttribute("normal", box.attributes.normal);
    const A = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4),
      B = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4),
      C = new THREE.InstancedBufferAttribute(new Float32Array(n), 1);
    for (const a of [A, B, C]) a.setUsage(THREE.DynamicDrawUsage);
    q.setAttribute("iA", A);
    q.setAttribute("iB", B);
    q.setAttribute("iC", C);
    const m = new THREE.Mesh(q, material);
    m.frustumCulled = false;
    parent.add(m);
    q.instanceCount = 0;
    let k = 0;
    return {
      mesh: m,
      begin() {
        k = 0;
      },
      push(x, y, z, s, c, e = 0, r = 0) {
        if (k >= n || s <= 0) return;
        A.array.set([x, y, z, s], k * 4);
        B.array.set([((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255, e], k * 4);
        C.array[k++] = r;
      },
      end() {
        q.instanceCount = k;
        A.needsUpdate = B.needsUpdate = C.needsUpdate = true;
      },
    };
  };
  const loose = swarm(900, scene),
    local = swarm(900, body),
    clouds = swarm(1100, scene),
    dioG = new THREE.Group();
  dioG.position.set(RING.x + 0.5, RING.y + 0.5, 0.5);
  body.add(dioG);
  const dio = swarm(2600, dioG, dioMat);

  // clouds: soft clusters around the island, in world space
  const cloudList = [];
  for (let c = 0; c < 9; c++) {
    const a = (c / 9) * 6.283 + hash(c, 1, 3),
      r = 88 + hash(c, 2, 3) * 40,
      y = -46 + hash(c, 3, 3) * 66,
      pts = [];
    const L = 4 + Math.floor(hash(c, 5, 3) * 5);
    for (let x = -L; x <= L; x++)
      for (let z = -2; z <= 2; z++)
        for (let q = 0; q < 3; q++) {
          const e = Math.hypot(x / L, z / 2.6, q / 2.6 - 0.1) + hash(x + c * 9, q, z) * 0.35;
          if (e < 1.02) pts.push([x * 3, q * 3, z * 3]);
        }
    cloudList.push({ a, r, y, pts });
  }

  // --- render targets -----------------------------------------------------------------
  const SM = 2048,
    shadowRT = new THREE.WebGLRenderTarget(SM, SM, {
      depthTexture: new THREE.DepthTexture(SM, SM, THREE.UnsignedIntType),
    });
  shadowRT.depthTexture.compareFunction = THREE.LessEqualCompare;
  shadowRT.depthTexture.minFilter = shadowRT.depthTexture.magFilter = THREE.LinearFilter;
  const sunCam = new THREE.OrthographicCamera(-90, 90, 90, -90, 10, 420),
    cam = new THREE.PerspectiveCamera(FOV, 1, 60, 1400);
  const hf = { type: THREE.HalfFloatType, depthBuffer: false },
    main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }),
    soft = new THREE.WebGLRenderTarget(4, 4, hf),
    dn = [0, 1, 2, 3, 4].map(() => new THREE.WebGLRenderTarget(4, 4, hf)),
    up = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, hf));
  const qScene = new THREE.Scene(),
    qCam = new THREE.Camera(),
    quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  qScene.add(quad);
  const pass = (f, u) =>
    new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: quadVert,
      fragmentShader: f,
      uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])),
      depthTest: false,
      depthWrite: false,
    });
  const v2 = () => new THREE.Vector2(),
    mD = pass(downFrag, { t: null, px: v2(), first: 0 }),
    mU = pass(upFrag, { t: null, t2: null, px: v2() }),
    mC = pass(compFrag, {
      t: null,
      b: null,
      s: null,
      top: new THREE.Color(),
      bot: new THREE.Color(),
      sunc: new THREE.Color(),
      fade: new THREE.Vector4(),
      topFade: new THREE.Vector2(0.87, 0.93),
      bloom: 1,
      night: 0,
      time: 0,
      aspect: 1,
      tilt: 0,
      blurY: 0.5,
      ctr: v2(),
      res: v2(),
    });
  const run = (m, rt) => {
    quad.material = m;
    renderer.setRenderTarget(rt);
    renderer.render(qScene, qCam);
  };

  let W = 1,
    H = 1,
    dpr = 1,
    slow = 0;
  const resize = () => {
    W = canvas.clientWidth || 1;
    H = canvas.clientHeight || 1;
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    const w = Math.round(W * dpr),
      h = Math.round(H * dpr);
    main.setSize(w, h);
    soft.setSize(w >> 1 || 1, h >> 1 || 1);
    dn.forEach((t, i) => t.setSize(Math.max(1, w >> (i + 1)), Math.max(1, h >> (i + 1))));
    up.forEach((t, i) => t.setSize(Math.max(1, w >> (i + 1)), Math.max(1, h >> (i + 1))));
    mC.uniforms.res.value.set(w, h);
    // The scene melts into the sky just under the header; phones have less room, so a shorter fade.
    mC.uniforms.topFade.value.set(1 - (innerWidth <= 820 ? 72 : 118) / H, 1 - 58 / H);
    dirty = true;
  };

  // --- state ---------------------------------------------------------------------------
  const S = {
    face,
    a: 0,
    va: 0,
    axis: new V3(1, 0, 0),
    yaw: 0,
    drag: false,
    tween: null,
    night: 0,
    t: 0,
    still: reduced,
    build: reduced ? 9 : 0,
    boost: 0,
    flash: 0,
    hx: 0,
    hy: 0,
    px: 0,
    py: 0,
  };
  const cur = { t: new V3(0, 10, 0), yaw: -0.5, el: 0.5, size: 150, cx: 0.5, cy: 0.5, fade: 0 };
  let goal = null,
    dirty = true,
    first = true;
  const q1 = new Q4(),
    q2 = new Q4(),
    tmp = new V3(),
    tmp2 = new V3(),
    inv = new THREE.Matrix4();
  const parts = [],
    broken = [];
  const particle = (o) => {
    if (parts.length < 850)
      parts.push(
        Object.assign(
          {
            vx: 0,
            vy: 0,
            vz: 0,
            r: hash(parts.length, (S.t * 99) | 0, 1) * 6,
            vr: (Math.random() - 0.5) * 9,
            g: 34,
            life: 1.4,
            age: 0,
            s: 1,
            e: 0,
          },
          o,
        ),
      );
  };

  function rebase() {
    while (Math.abs(S.a) > Math.PI / 2) {
      const s = Math.sign(S.a);
      q1.setFromAxisAngle(S.axis, s * Math.PI)
        .multiply(q2.setFromAxisAngle(UP, S.yaw))
        .multiply(CANON[S.face]);
      S.face = 1 - S.face;
      q1.multiply(q2.copy(CANON[S.face]).invert());
      S.yaw = 2 * Math.atan2(q1.y, q1.w);
      S.a -= s * Math.PI;
      onFace(S.face);
      shed();
    }
  }
  // loose soil / sparks fall from the rim while the island turns over
  function shed() {
    if (S.still) return;
    S.pulseAt = S.t + 0.55;
    for (let k = 0; k < 190; k++) {
      const a = Math.random() * 6.283,
        r = coast(a) - Math.random() * 3,
        lead = Math.random() > 0.5;
      tmp.set(Math.cos(a) * r, lead ? 1 : -19, Math.sin(a) * r);
      body.localToWorld(tmp);
      particle({
        x: tmp.x,
        y: tmp.y,
        z: tmp.z,
        vx: (Math.random() - 0.5) * 16,
        vy: Math.random() * 12,
        vz: (Math.random() - 0.5) * 16,
        c: lead
          ? [0x8a6442, 0x97a04e, 0xd98236, 0xa09580][k & 3]
          : [0x2f6b60, 0x63f0d4, 0x3d4f5a, 0x9dffe6][k & 3],
        e: !lead && k & 1 ? 0.8 : 0,
        s: 0.5 + Math.random() * 0.9,
        life: 1.8,
      });
    }
  }

  // --- picking ------------------------------------------------------------------------------
  const ray = new THREE.Raycaster();
  function setRay(px, py) {
    ray.setFromCamera(new THREE.Vector2((px / W) * 2 - 1, 1 - (py / H) * 2), cam);
  }
  function pick() {
    body.updateWorldMatrix(true, false);
    inv.copy(body.matrixWorld).invert();
    const o = ray.ray.origin.clone().applyMatrix4(inv),
      d = ray.ray.direction.clone().transformDirection(inv);
    // enter grid box
    const lo = [-g.ox, -g.oy, -g.oz],
      hi = [g.sx - g.ox, g.sy - g.oy, g.sz - g.oz];
    let t0 = 0,
      t1 = 1e9;
    const O = o.toArray(),
      D = d.toArray();
    for (let k = 0; k < 3; k++) {
      const a = (lo[k] - O[k]) / D[k],
        b = (hi[k] - O[k]) / D[k];
      t0 = Math.max(t0, Math.min(a, b));
      t1 = Math.min(t1, Math.max(a, b));
    }
    if (t0 > t1) return null;
    const p = O.map((v, k) => v + D[k] * (t0 + 1e-3)),
      c = p.map(Math.floor),
      st = D.map(Math.sign),
      dt = D.map((v) => Math.abs(1 / v)),
      tm = p.map((v, k) => (D[k] > 0 ? c[k] + 1 - v : v - c[k]) * dt[k]);
    let n = [0, 0, 0],
      tt = t0;
    for (let i = 0; i < 420; i++) {
      const v = g.get(...c);
      if (v) return { c, n, v, t: tt };
      const k = tm[0] < tm[1] ? (tm[0] < tm[2] ? 0 : 2) : tm[1] < tm[2] ? 1 : 2;
      tt = t0 + tm[k];
      c[k] += st[k];
      tm[k] += dt[k];
      n = [0, 0, 0];
      n[k] = -st[k];
      if (tt > t1) return null;
    }
    return null;
  }
  const hitPart = (m, r) => {
    m.getWorldPosition(tmp);
    return ray.ray.distanceToPoint(tmp) < r;
  };
  const remeshAround = (list) => {
    const set = new Set();
    for (const [x, y, z] of list)
      for (const dx of [-1, 1])
        for (const dy of [-1, 1])
          for (const dz of [-1, 1])
            set.add(
              [
                Math.floor((x + dx + g.ox) / CH),
                Math.floor((y + dy + g.oy) / CH),
                Math.floor((z + dz + g.oz) / CH),
              ].join(),
            );
    for (const k of set) buildChunk(...k.split(",").map(Number));
  };
  function smash(px, py) {
    setRay(px, py);
    const h = pick(),
      near = h ? h.t : 1e9,
      dist = (m) => {
        m.getWorldPosition(tmp);
        return tmp.distanceTo(ray.ray.origin) - 12 < near;
      };
    if (S.face === 0) {
      if (cars.some((m) => hitPart(m, 4) && dist(m))) {
        S.boost = 3;
        puff(cars[0].position, 14, 0xf4ecd8);
        return "train";
      }
      if (hitPart(flyJet, 5)) {
        S.roll = 1.2;
        return "jet";
      }
      if (hitPart(colossus, 9) && dist(colossus)) {
        S.wake = 3;
        return "colossus";
      }
      const tg = targets.find((m) => hitPart(m, 4) && dist(m));
      if (tg) {
        tg.userData.f = 2.6;
        S.flash = 0.25;
        burst(tg, 0xd0402f);
        return "target";
      }
    } else {
      if (hitPart(dragon, 7)) {
        S.roll = 1.2;
        return "dragon";
      }
      if (hitPart(book, 7) && dist(book)) {
        S.bookSpin = 1.6;
        U.uPulse.value = S.t;
        return "book";
      }
    }
    if (!h) return null;
    const [cx, cy, cz] = h.c,
      list = [],
      big = cur.size > 90 ? 4.6 : 2.3,
      kick = big > 3 ? 1.75 : 1;
    for (let x = -4; x <= 4; x++)
      for (let y = -4; y <= 4; y++)
        for (let z = -4; z <= 4; z++) {
          const v = g.get(cx + x, cy + y, cz + z);
          if (
            v &&
            Math.hypot(x, y, z) + hash(cx + x, cy + y, cz + z) * 0.9 < big &&
            g.in(cx + x, cy + y, cz + z)
          )
            list.push([cx + x, cy + y, cz + z, v]);
        }
    for (const [x, y, z] of list) {
      g.del(x, y, z);
      const i = g.i(x, y, z);
      g.sky[i] = 255;
      const nb = [1, -1, g.Y, -g.Y, g.Z, -g.Z];
      if (g.lr) {
        for (const L of [g.lr, g.lg, g.lb]) L[i] = Math.max(L[i], ...nb.map((d) => L[i + d] * 0.8));
      }
    }
    remeshAround(list);
    const lay = [...list].sort(() => Math.random() - 0.5);
    lay.forEach((b, i) => broken.push({ b, due: S.t + 2.6 + (i / list.length) * 1.1 }));
    tmp2.set(...h.n).transformDirection(body.matrixWorld);
    if (!S.still)
      for (const [x, y, z, v] of list)
        for (let k = 0; k < (big > 3 ? 1 : 2); k++) {
          tmp.set(x + 0.5, y + 0.5, z + 0.5);
          body.localToWorld(tmp);
          const m = (v >>> 24) - 1;
          particle({
            x: tmp.x,
            y: tmp.y,
            z: tmp.z,
            vx: (tmp2.x * 13 + (Math.random() - 0.5) * 17) * kick,
            vy: (tmp2.y * 13 + 8 + Math.random() * 10) * kick,
            vz: (tmp2.z * 13 + (Math.random() - 0.5) * 17) * kick,
            c: v & 0xffffff,
            e: m === M.glow || m === M.ley || m === M.lamp ? 0.9 : 0,
            s: k ? 0.42 : big > 3 ? 1.1 + Math.random() * 0.7 : 0.8,
            life: big > 3 ? 2.1 : 1.4,
          });
        }
    onBreak(list.length);
    if (S.face === 0 && cx < -5 && cz < 0) S.puffs = 1.4;
    if (S.face === 1 && Math.hypot(cx, cz) < 18) U.uPulse.value = S.t;
    dirty = true;
    return "block";
  }
  const burst = (m, c) => {
    m.getWorldPosition(tmp);
    if (!S.still)
      for (let k = 0; k < 14; k++)
        particle({
          x: tmp.x,
          y: tmp.y + 2,
          z: tmp.z,
          vx: (Math.random() - 0.5) * 22,
          vy: Math.random() * 20,
          vz: (Math.random() - 0.5) * 22,
          c: k & 1 ? c : 0xf6efdd,
          s: 0.6,
        });
  };
  const smoke = [];
  const puff = (p, n, c) => {
    for (let k = 0; k < n; k++)
      smoke.push({
        x: p.x + (Math.random() - 0.5) * 2,
        y: p.y + 5,
        z: p.z + (Math.random() - 0.5) * 2,
        vx: (Math.random() - 0.5) * 5,
        vy: 6 + Math.random() * 7,
        vz: (Math.random() - 0.5) * 5,
        age: Math.random() * 0.3,
        life: 1.6,
        c,
        s: 2.2,
      });
  };

  // --- realm diorama -------------------------------------------------------------------------
  let dioCubes = [],
    dioT = 0,
    dioNext = null;
  const showRealm = (id) => {
    dioNext = id;
    if (S.still || !dioCubes.length) {
      swap();
      if (S.still) dioT = 9;
    } else dioT = Math.min(dioT, 1.2) > 1 ? -0.55 : -0.3;
    dirty = true;
  };
  const swap = () => {
    if (!dioNext) return;
    dioCubes = diorama(dioNext).sort((a, b) => a[1] - b[1]);
    dioNext = null;
    dioT = 0;
  };
  function drawDio(dt) {
    const was = dioT;
    if (!S.still) dioT += dt * (dioT < 0 ? 1 : 1);
    if (was < 0 && dioT >= 0) swap();
    dio.mesh.visible = true;
    if (dioT > 2.2 && drawDio.done === dioCubes) return;
    dio.begin();
    const n = dioCubes.length;
    for (let i = 0; i < n; i++) {
      const [x, y, z, c, e] = dioCubes[i];
      let k;
      if (dioT < 0) k = clamp((-dioT / 0.55) * 1.3 - (i / n) * 0.3);
      else k = clamp((dioT - (i / n) * 1) * 1.9);
      const q = 1 - (1 - k) ** 3,
        a = (1 - q) * 3.2,
        R = 1 + (1 - q) * 0.55,
        X = x * R + (x || 1) * (1 - q) * 0.4,
        Z = z * R,
        ca = Math.cos(a),
        sa = Math.sin(a);
      dio.push(
        X * ca - Z * sa,
        y + (1 - q) * ((i % 7) - 3) * 1.6,
        X * sa + Z * ca,
        q * 1.0,
        c,
        e,
        (1 - q) * 4,
      );
    }
    dio.end();
    drawDio.done = dioT > 2.2 ? dioCubes : null;
  }

  // --- memory crates -----------------------------------------------------------------------------
  let crates = { n: 9, solid: 8, t: 9 };
  const setCrates = (solid, n) => {
    crates = { n, solid, t: S.still ? 9 : 0 };
    dirty = true;
  };

  // --- per-frame animation --------------------------------------------------------------------------
  const arc = [0];
  for (let k = 1; k <= 720; k++) {
    const a = ((k - 1) / 720) * 6.28319,
      b = (k / 720) * 6.28319;
    arc.push(
      arc[k - 1] +
        Math.hypot(
          Math.cos(b) * trackR(b) - Math.cos(a) * trackR(a),
          Math.sin(b) * trackR(b) - Math.sin(a) * trackR(a),
        ),
    );
  }
  const LOOP = arc[720],
    onTrack = (s) => {
      s = ((s % LOOP) + LOOP) % LOOP;
      let lo = 0,
        hi = 720;
      while (hi - lo > 1) {
        const m = (lo + hi) >> 1;
        arc[m] <= s ? (lo = m) : (hi = m);
      }
      const a = ((lo + (s - arc[lo]) / (arc[hi] - arc[lo])) / 720) * 6.28319;
      return [Math.cos(a) * trackR(a), Math.sin(a) * trackR(a)];
    };
  let trainS = 66;
  const beltLen = leadInfo.belts.map((p) =>
    p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[2] - p[i][2])),
  );
  function animate(dt) {
    const t = S.t,
      lead = S.night < 0.98,
      ley = S.night > 0.02;
    S.boost = Math.max(0, S.boost - dt);
    S.flash = Math.max(0, S.flash - dt);
    S.wake = Math.max(0, (S.wake || 0) - dt);
    S.roll = Math.max(0, (S.roll || 0) - dt);
    S.puffs = Math.max(0, (S.puffs || 0) - dt);
    S.bookSpin = Math.max(0, (S.bookSpin || 0) - dt);
    if (S.pulseAt && t > S.pulseAt) {
      S.pulseAt = 0;
      if (S.face) U.uPulse.value = t;
      else {
        S.puffs = 1.6;
        puff(cars[0].position, 10, 0xf4ecd8);
      }
    }
    if (lead) {
      gearA.rotation.z = t * 0.55;
      gearB.rotation.z = -t * 0.9 + 0.2;
      wheel.rotation.x = -t * 0.5;
      sails.rotation.z = -t * 0.6;
      jib.rotation.y = Math.sin(t * 0.16) * 1.25 + 0.9;
      gemM.rotation.y = t * 1.2;
      gemM.position.y = 9 + Math.sin(t * 1.7) * 0.5;
      trainS -= dt * (9 + S.boost * 9);
      cars.forEach((m, i) => {
        const s = trainS + i * 13.6 + (i ? 1.4 : 0),
          f = onTrack(s - 4),
          b = onTrack(s + 4);
        m.position.set((f[0] + b[0]) / 2, 4 + Math.abs(Math.sin(s * 0.8)) * 0.06, (f[1] + b[1]) / 2);
        m.rotation.y = Math.atan2(b[0] - f[0], b[1] - f[1]);
      });
      const ja = -t * 0.3;
      flyJet.position.set(Math.cos(ja) * 60, 34 + Math.sin(t * 0.4) * 4, Math.sin(ja) * 52);
      flyJet.rotation.order = "YXZ";
      flyJet.rotation.z = 0.5 + (S.roll > 0 ? ((1.2 - S.roll) / 1.2) * 6.283 : 0);
      const v = new V3(Math.sin(ja) * 60, 0, -Math.cos(ja) * 52);
      flyJet.rotation.y = Math.atan2(-v.x, -v.z);
      colossus.position.y = 14 + Math.sin(t * 0.8) * 0.12;
      cHead.rotation.y = S.wake > 0 ? Math.sin(t * 9) * 0.35 : S.hx * 0.7;
      targets.forEach((m, i) => {
        m.userData.f = Math.max(0, m.userData.f - dt);
        if (!S.still && m.userData.f === 0 && hash(Math.floor(t * 0.8), i, 5) > 0.9) m.userData.f = 1.6;
        const k = m.userData.f;
        m.rotation.z = -Math.min(1, k * 3) * 1.35;
      });
      if (!S.still && Math.random() < dt * (5 + S.puffs * 22)) {
        const [x, z, h] = leadInfo.chimneys[Math.floor(Math.random() * 3)];
        smoke.push({
          x: x + 0.5,
          y: h + 1,
          z: z + 0.5,
          vx: 2.4 + Math.random(),
          vy: 5 + Math.random() * 2,
          vz: 1 + Math.random(),
          age: 0,
          life: 3.4,
          c: Math.random() > 0.5 ? 0xe9e1d2 : 0xd3cabc,
          s: 2.4,
        });
      }
      if (!S.still && Math.random() < dt * 5) {
        const p = cars[0].position;
        smoke.push({
          x: p.x,
          y: p.y + 6,
          z: p.z,
          vx: 0,
          vy: 5,
          vz: 0,
          age: 0,
          life: 1.6,
          c: 0xf4ecd8,
          s: 1.7,
        });
      }
    }
    islets.forEach((m) => {
      m.visible = S.night > 0.15;
    });
    if (ley) {
      hoops[0].rotation.set(1.2, t * 0.32, 0);
      hoops[1].rotation.set(t * 0.5, 0.5, t * 0.2);
      hoops[2].rotation.set(0.4, -t * 0.7, t * 0.33);
      orb.rotation.y = t * 0.2;
      book.position.y = 11 + Math.sin(t * 0.9) * 0.7;
      book.rotation.y = Math.sin(t * 0.35) * 0.3 + (S.bookSpin > 0 ? ((1.6 - S.bookSpin) / 1.6) * 6.283 : 0);
      const a = t * 0.22;
      dragon.position.set(Math.cos(a) * 41, 41 + Math.sin(t * 0.5) * 4, -2 + Math.sin(a) * 38);
      dragon.rotation.order = "YXZ";
      dragon.rotation.y = -a + Math.PI;
      dragon.rotation.z = 0.3 + (S.roll > 0 ? ((1.2 - S.roll) / 1.2) * 6.283 : 0);
      const fl = Math.sin(t * 3.4) * 0.5;
      wingL.rotation.z = -fl - 0.1;
      wingR.rotation.z = fl + 0.1;
      islets.forEach((m, i) => {
        m.scale.setScalar(Math.max(0.001, m.userData.s * sstep(0.15, 0.9, S.night)));
        m.position.y = m.userData.h + Math.sin(t * 0.6 + i * 2) * 1.1;
        m.rotation.y = t * 0.1 * (i & 1 ? 1 : -1);
      });
    }
    // island-local loose cubes: belt goods, smoke, fireflies, crates, ring sparks
    local.begin();
    if (lead) {
      leadInfo.belts.forEach((p, bi) => {
        const L = beltLen[bi],
          tot = L.reduce((a, b) => a + b),
          N = Math.floor(tot / 4);
        for (let i = 0; i < N; i++) {
          let s = (i * 4 + t * 2.6) % tot,
            k = 0;
          const f = s / tot;
          while (s > L[k]) s -= L[k++];
          const u = s / L[k],
            a = p[k],
            b = p[k + 1],
            x = lerp(a[0], b[0], u) + 0.5,
            z = lerp(a[2], b[2], u) + 0.5;
          if (bi) {
            local.push(x, 4.7, z, 1.3, [0xd9a441, 0xb4623a, 0x877768][i % 3], 0, i);
          } else {
            const hot = clamp(1 - f * 1.7);
            for (const o of [-0.55, 0.55])
              local.push(
                x + (a[0] !== b[0] ? o : 0),
                4.5,
                z + (a[0] !== b[0] ? 0 : o),
                1.05,
                mix(0xe5b85a, 0xff8a2a, hot),
                hot * 0.9,
              );
          }
        }
      });
      if (S.flash > 0) local.push(21.5, 3.6, targets[0].position.z, 1.6, 0xffe0a0, 1, t * 9);
    }
    for (let i = smoke.length - 1; i >= 0; i--) {
      const s = smoke[i];
      s.age += dt;
      if (s.age > s.life) {
        smoke.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt * (1 - (s.age / s.life) * 0.5);
      s.z += s.vz * dt;
      const k = s.age / s.life;
      local.push(
        s.x,
        s.y,
        s.z,
        s.s * (0.5 + k * 1.3) * Math.min(1, (1 - k) * 2.4),
        s.c,
        0,
        s.age * 0.7 + s.x,
      );
    }
    if (ley)
      for (let i = 0; i < 90; i++) {
        const h1 = hash(i, 1, 7),
          h2 = hash(i, 2, 7),
          h3 = hash(i, 3, 7),
          a = h1 * 6.283 + t * 0.03 * (h2 - 0.5) * 4,
          r = 8 + h2 * 42,
          x = Math.cos(a) * r + Math.sin(t * 0.4 + i) * 2,
          z = Math.sin(a) * r + Math.cos(t * 0.33 + i * 2) * 2,
          h = 3 + h3 * 22 + Math.sin(t * 0.5 + i * 1.7) * 2;
        local.push(
          x,
          -18 - h,
          z,
          (0.32 + h1 * 0.3) * (0.55 + 0.45 * Math.sin(t * 1.3 + i * 3)),
          i % 4 ? 0x9dffe6 : 0xffc878,
          1,
          t + i,
        );
      }
    if (ley)
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * 6.283 + t * 0.5 + (S.bookSpin || 0) * 2;
        local.push(
          23.5 + Math.cos(a) * 9,
          -18 - (11 + Math.sin(a * 2 + t) * 1.2),
          -(20.5 + Math.sin(a) * 9),
          i % 3 ? 0.7 : 1.1,
          i % 3 ? 0x8ffbe5 : 0xffc878,
          1,
          a * 2,
        );
      }
    // the block under the pointer lifts and lights up
    if (S.hover && !S.drag && !S.a) {
      setRay(...S.hover);
      const h = pick();
      if (h) {
        const k = cur.size > 90 ? 2 : 1.18;
        local.push(
          h.c[0] + 0.5 + h.n[0] * 0.3,
          h.c[1] + 0.5 + h.n[1] * 0.3,
          h.c[2] + 0.5 + h.n[2] * 0.3,
          k,
          mix(h.v & 0xffffff, 0xffffff, 0.55),
          0.25,
        );
      }
    }
    // ring sparks
    for (let i = 0; i < 46; i++) {
      const k = (hash(i, 6, 2) + t * 0.22) % 1,
        a = hash(i, 5, 2) * 6.283 + k * 2.4,
        r = 13.4 - k * 4.4;
      local.push(
        RING.x + 0.5 + Math.cos(a) * r,
        RING.y + 0.5 + Math.sin(a) * r,
        0.5 + (hash(i, 8, 2) - 0.5) * 3,
        0.55 * Math.sin(k * 3.14),
        S.face ? 0x8ffbe5 : 0xffb254,
        1,
        a,
      );
    }
    // crates of memory, one per GB
    crates.t += dt;
    const lift = 2;
    for (let i = 0; i < crates.n; i++) {
      const c = i % 4,
        r = Math.floor(i / 4) % 2,
        l = Math.floor(i / 8),
        k = clamp((crates.t - i * 0.07) * 2.6),
        y = (1 - k) * (1 - k) * 26 + (k < 1 ? 0 : 0),
        spare = i >= crates.solid;
      const x = 3 + c * 2.7,
        z = 32.4 + r * 2.7;
      if (!k) continue;
      if (lead) {
        const w = z + 1.4;
        local.push(
          x,
          3.2 + lift + l * 2.4 + y,
          w,
          2.35,
          spare ? 0xf4e6c0 : [0x3f8f96, 0x347a82][(i + l) & 1],
          0,
        );
      }
      if (ley) {
        local.push(
          x,
          -18 - (3.2 + l * 2.5 + y),
          -(z + 1.4),
          spare ? 1.5 : 2.2,
          spare ? 0xc6fff2 : [0xffb45c, 0xf09e48][(i + l) & 1],
          0.3,
          0,
        );
      }
    }
    local.end();
    // world-space debris
    loose.begin();
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt;
      if (p.age > p.life) {
        parts.splice(i, 1);
        continue;
      }
      p.vy -= p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.r += p.vr * dt;
      loose.push(p.x, p.y, p.z, p.s * Math.min(1, (p.life - p.age) * 3), p.c, p.e, p.r);
    }
    // regrowing blocks
    let grown = null;
    for (let i = broken.length - 1; i >= 0; i--) {
      const { b, due } = broken[i],
        k = S.still ? (S.t > due - 2.4 ? 1 : 0) : clamp((t - due + 0.3) / 0.3);
      if (k >= 1) {
        const [x, y, z, v] = b,
          j = g.i(x, y, z);
        g.col[j] = v;
        (grown ??= []).push(b);
        broken.splice(i, 1);
      } else if (k > 0) {
        tmp.set(b[0] + 0.5, b[1] + 0.5, b[2] + 0.5);
        body.localToWorld(tmp);
        loose.push(tmp.x, tmp.y, tmp.z, k * 1.02, b[3] & 0xffffff);
      }
    }
    if (grown) remeshAround(grown);
    loose.end();
    clouds.begin();
    for (const c of cloudList) {
      const a = c.a + t * 0.006,
        X = Math.cos(a) * c.r,
        Z = Math.sin(a) * c.r - 20;
      if (Z > -12) continue;
      const s = sstep(-12, -40, Z) * (cur.size < 90 && c.y < 30 ? sstep(60, 90, cur.size) : 1);
      for (const [x, y, z] of c.pts)
        clouds.push(X + x, c.y + y + Math.sin(t * 0.3 + c.a) * 0.8, Z + z, 3.02 * s, 0xd9d6cf, 0, 0);
    }
    clouds.end();
    drawDio(dt);
    dioG.quaternion.copy(CANON[S.face]);
    q1.setFromAxisAngle(UP, t * 0.22 - 0.4);
    dioG.quaternion.multiply(q1);
  }

  // --- lighting by day / night -------------------------------------------------------------------------
  const L = {
    sun: [
      lin(0xffe7c8).multiplyScalar(2.75),
      lin(0xb4cfe6).multiplyScalar(0.75),
      lin(0xffa25e).multiplyScalar(2.3),
    ],
    sky: [
      lin(0xcfe0ea).multiplyScalar(1.02),
      lin(0x6f8da8).multiplyScalar(0.52),
      lin(0x8aa6b4).multiplyScalar(0.8),
    ],
    gnd: [
      lin(0xb08a62).multiplyScalar(0.62),
      lin(0x123840).multiplyScalar(0.5),
      lin(0x9a6a52).multiplyScalar(0.5),
    ],
    top: [rgb(0x79b1c8), rgb(0x04161c), rgb(0x3f7482)],
    bot: [rgb(0xefdfc3), rgb(0x0b2c33), rgb(0xe3a27c)],
    glow: [rgb(0x1a140a), rgb(0x06201f), rgb(0x30180a)],
  };
  const sunD = [new V3(-0.62, 0.92, 0.58).normalize(), new V3(0.7, 0.8, -0.35).normalize()];
  let lastN = -1,
    tickN = 0,
    shadowNow = true; // shadows refresh every other frame while the island is level
  function lights(shotR) {
    const n = S.night,
      dusk = (4 * n * (1 - n)) ** 1.5,
      m = (k, u) =>
        u.value
          .copy(L[k][0])
          .lerp(L[k][1], n)
          .lerp(L[k][2], dusk * 0.85);
    m("sun", U.uSun);
    m("sky", U.uSky);
    m("gnd", U.uGround);
    U.uNight.value = n;
    U.uBlock.value = lerp(0.5, 1.5, n);
    U.uLamp.value = lerp(0.35, 1.5, n);
    U.uGlow.value = lerp(1.7, 2.1, n);
    U.uSunDir.value.copy(sunD[0]).lerp(sunD[1], n).normalize();
    const c = mC.uniforms;
    m("top", c.top);
    m("bot", c.bot);
    m("glow", c.sunc);
    c.night.value = n;
    c.bloom.value = lerp(0.35, 0.62, n);
    if (Math.abs(n - lastN) > 0.002) {
      lastN = n;
      onNight(n, "#" + c.bot.value.getHexString(THREE.LinearSRGBColorSpace));
    }
    shadowNow = S.still || S.a || S.drag || S.build < 3 || !(tickN++ & 1);
    const R = clamp(shotR, 42, 88),
      k = (R / 2 / SM) * 2 * 2;
    const tx = Math.round(cur.t.x / k) * k,
      ty = Math.round(cur.t.y / k) * k,
      tz = Math.round(cur.t.z / k) * k;
    sunCam.left = sunCam.bottom = -R;
    sunCam.right = sunCam.top = R;
    sunCam.updateProjectionMatrix();
    sunCam.position.set(tx, ty, tz).addScaledVector(U.uSunDir.value, 200);
    sunCam.lookAt(tx, ty, tz);
    sunCam.updateMatrixWorld();
    if (shadowNow) U.uShadowMat.value.copy(sunCam.projectionMatrix).multiply(sunCam.matrixWorldInverse);
    U.uFlat.value = (0.85 / R) * 0.5 * (1 + n);
  }

  // --- camera ---------------------------------------------------------------------------------------------
  // shot: {at:[x,h,w], yaw(deg), el(deg), size, cx, cy, side:'l'|'r'|null}
  function camera(dt) {
    if (!goal) return;
    const s = goal[S.face] || goal[0],
      wide = Math.sin(Math.min(Math.abs(S.a), Math.PI / 2)),
      snap = S.still || first;
    first = false;
    const k = snap ? 1 : 1 - Math.exp(-dt * 2.3),
      sway = S.still ? 0 : Math.sin(S.t * 0.17) * (s.sway ?? 0.1) + S.px * 0.06;
    let ty = (s.yaw * Math.PI) / 180 + sway,
      d = ((((ty - S.yaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI;
    if (!S.drag && Math.abs(S.a) < 1.3) S.yaw += d * k;
    const y = S.yaw + 0;
    const [x, h, w] = s.at;
    tmp
      .set(x * Math.cos(y) + w * Math.sin(y), h + PIVOT, -x * Math.sin(y) + w * Math.cos(y))
      .multiplyScalar(1);
    tmp.lerp(tmp2.set(0, 3, 0), wide);
    const far = cur.t.distanceTo(tmp);
    cur.t.lerp(tmp, k);
    cur.el = lerp(cur.el, ((s.el - S.py * 2.5) * Math.PI) / 180, k);
    cur.size = lerp(cur.size, lerp(s.size, Math.max(s.size, 132), wide) + far * 0.4, k);
    cur.cx = lerp(cur.cx, s.cx, k);
    cur.cy = lerp(cur.cy, s.cy, k);
    cur.fade = lerp(cur.fade, s.side ? 1 : 0, k);
    // size = world units that must fit in the free area
    const fw = s.side ? 0.56 : 0.96,
      unit = Math.max(cur.size / (H * 0.86), cur.size / (W * fw)),
      dist = (unit * H) / 2 / Math.tan((FOV * Math.PI) / 360);
    cam.aspect = W / H;
    cam.near = Math.max(20, dist - 170);
    cam.far = dist + 420;
    cam.updateProjectionMatrix();
    cam.projectionMatrix.elements[8] = -(cur.cx * 2 - 1);
    cam.projectionMatrix.elements[9] = -(1 - cur.cy * 2);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.position.set(0, Math.sin(cur.el), Math.cos(cur.el)).multiplyScalar(dist).add(cur.t);
    cam.lookAt(cur.t);
    cam.updateMatrixWorld();
    U.uCam.value.copy(cam.position);
    const c = mC.uniforms;
    c.aspect.value = W / H;
    c.ctr.value.set(cur.cx, 1 - cur.cy);
    c.fade.value.set(
      ...(s.side === "r" ? [0.6, 0.46, 1] : W < 1101 ? [0.45, 0.58, 0] : [0.4, 0.54, 0]),
      cur.fade,
    );
    if (s.side === "r") {
      c.fade.value.x = 0.45;
      c.fade.value.y = 0.59;
    }
    c.tilt.value = clamp((95 - cur.size) / 50) * 0.9;
    c.blurY.value = 1 - cur.cy;
    return cur.size;
  }

  function draw() {
    U.uTime.value = S.t;
    mC.uniforms.time.value = S.t;
    scene.updateMatrixWorld();
    U.uShadowPass.value = 1;
    U.uShadow.value = dummy;
    clouds.mesh.visible = false;
    renderer.setClearColor(0, 0);
    if (shadowNow) {
      renderer.setRenderTarget(shadowRT);
      renderer.clear();
      renderer.render(scene, sunCam);
    }
    U.uShadowPass.value = 0;
    U.uShadow.value = shadowRT.depthTexture;
    clouds.mesh.visible = true;
    renderer.setRenderTarget(main);
    renderer.clear();
    renderer.render(scene, cam);
    const D = mD.uniforms,
      p = (u, rt) => u.value.set(1 / rt.width, 1 / rt.height);
    D.first.value = 0;
    D.t.value = main.texture;
    p(D.px, main);
    run(mD, soft);
    D.first.value = 1;
    D.t.value = soft.texture;
    p(D.px, soft);
    run(mD, dn[0]);
    D.first.value = 0;
    for (let i = 1; i < 5; i++) {
      D.t.value = dn[i - 1].texture;
      p(D.px, dn[i - 1]);
      run(mD, dn[i]);
    }
    let last = dn[4];
    for (let i = 3; i >= 0; i--) {
      const u = mU.uniforms;
      u.t.value = last.texture;
      u.t2.value = dn[i].texture;
      p(u.px, last);
      run(mU, up[i]);
      last = up[i];
    }
    const c = mC.uniforms;
    c.t.value = main.texture;
    c.b.value = up[0].texture;
    c.s.value = soft.texture;
    run(mC, null);
  }

  // --- loop --------------------------------------------------------------------------------------------------
  let prev = 0,
    afterFrame = () => {};
  function step(dt) {
    if (!S.still) S.t += dt;
    else if (broken.length || parts.length) S.t += dt;
    if (S.build < 3) {
      S.build += dt * 0.95;
    }
    U.uBuild.value = S.build < 2.6 ? S.build : 9;
    const show = S.build > 1.7;
    if (parts.vis !== show) {
      parts.vis = show;
      for (const o of body.children) if (o.isGroup) o.visible = show;
      local.mesh.visible = show;
      dirty = true;
    }
    if (S.tween) {
      const w = S.tween;
      w.t = Math.min(1, w.t + dt / w.d);
      const e = w.t < 0.5 ? 4 * w.t ** 3 : 1 - (-2 * w.t + 2) ** 3 / 2;
      S.a += (e - w.e) * Math.PI * w.s;
      w.e = e;
      if (w.t >= 1) S.tween = null;
    } else if (!S.drag && S.a) {
      if (S.still) {
        S.a = 0;
        S.va = 0;
      } else {
        S.va += (-S.a * 17 - S.va * 5.4) * dt;
        S.a += S.va * dt;
        if (Math.abs(S.a) < 0.0008 && Math.abs(S.va) < 0.004) S.a = S.va = 0;
      }
    }
    rebase();
    const size = camera(dt) ?? 150;
    const bob = S.still ? 0 : Math.sin(S.t * 0.7) * 0.7;
    island.position.y = bob;
    island.quaternion
      .setFromAxisAngle(S.axis, S.a)
      .multiply(q1.setFromAxisAngle(UP, S.yaw))
      .multiply(CANON[S.face]);
    tmp.set(0, 1, 0).applyQuaternion(island.quaternion);
    S.night = sstep(0.42, -0.42, tmp.y);
    island.updateMatrixWorld(true);
    animate(dt);
    lights(size * 0.95);
    draw();
    afterFrame();
  }
  let running = false,
    want = true,
    gone = false;
  function frame(now) {
    if (!want) {
      running = false;
      prev = 0;
      return;
    }
    requestAnimationFrame(frame);
    const raw = prev ? (now - prev) / 1000 : 0.016,
      dt = Math.min(0.05, raw);
    prev = now;
    if (S.still && !dirty && !S.drag && !S.a && !S.tween && !broken.length && !parts.length) return;
    dirty = false;
    step(dt);
    // adaptive resolution: drop pixel ratio if frames stay slow
    if (!S.still && S.build > 3) {
      slow = lerp(slow, raw, 0.04);
      if (slow > 0.026 && dpr > 0.75 && raw < 0.2) {
        dpr = Math.max(0.75, dpr - 0.25);
        slow = 0.016;
        resize();
      }
    }
  }
  const start = () => {
    if (!running && want) {
      running = true;
      requestAnimationFrame(frame);
    }
  };
  dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  slow = 0.016;
  resize();
  let shown = true;
  const wake = () => {
    want = shown && !gone && !document.hidden;
    start();
  };
  document.addEventListener("visibilitychange", wake);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);

  return {
    S,
    start,
    resize,
    smash,
    showRealm,
    setCrates,
    info: () => ({ dpr, tris: renderer.info.render.triangles, slow }),
    shot(s) {
      goal = s;
      dirty = true;
    },
    redraw() {
      dirty = true;
    },
    onFrame(f) {
      afterFrame = f;
    },
    visible(v) {
      if (v === shown) return;
      shown = v;
      wake();
    },
    face: () => S.face,
    dispose() {
      gone = true;
      want = false;
      document.removeEventListener("visibilitychange", wake);
      sizes.disconnect();
      scene.traverse((o) => o.geometry?.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
    motion(on) {
      S.still = !on;
      dirty = true;
      if (!on) {
        S.build = 9;
        dioT = 9;
        crates.t = 9;
        if (dioNext) (swap(), (dioT = 9));
        S.tween = null;
        S.a = 0;
        parts.length = 0;
      } else drawDio.done = null;
    },
    flip(dir = 1) {
      if (S.tween) return;
      if (S.still) {
        S.axis.set(1, 0, 0);
        S.a = Math.PI;
        rebase();
        S.a = 0;
        dirty = true;
        return;
      }
      S.axis.set(0.34, 0, -1).normalize();
      S.a = 0;
      S.va = 0;
      S.tween = { t: 0, e: 0, d: 1.75, s: dir };
    },
    grab() {
      S.drag = true;
      S.from = S.face;
      S.tween = null;
      S.va = 0;
    },
    // Rolling about the view axis brings the rim edge-on halfway, with both worlds in sight. side = which half was grabbed.
    pull(dx, dy, dir, side = 1) {
      if (!S.dir && Math.abs(S.a) < 0.02) S.axis.set(0.34, 0, -side).normalize();
      const d = (S.dir ??= dir);
      const px = dx * d[0] + dy * d[1];
      const da = (px * Math.PI) / Math.min(480, innerWidth * 0.85);
      S.a += da;
      S.va = lerp(S.va, da * 60, 0.3);
      rebase();
      dirty = true;
    },
    drop() {
      S.drag = false;
      S.dir = null;
      // A throw may carry it over, but once it has turned in the hand, letting go keeps that face.
      S.va = S.face === S.from ? clamp(S.va, -9, 9) : 0;
      dirty = true;
      if (S.still && Math.abs(S.a) > 0) S.a = 0;
    },
    pointer(x, y) {
      S.px = x;
      S.py = y;
      S.hx = x;
    },
    // screen position of an upright-frame point on the current face
    project(x, h, w) {
      tmp.set(x, S.face ? -18 - h : h, S.face ? -w : w);
      body.localToWorld(tmp);
      tmp.project(cam);
      return [((tmp.x + 1) / 2) * W, ((1 - tmp.y) / 2) * H];
    },
    hover(p) {
      S.hover = p;
      dirty = true;
    },
  };
}
