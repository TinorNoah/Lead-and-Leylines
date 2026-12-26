// What the smaller scenes share: renderer, light, shadow, voxel materials and loose cubes.
// Draws straight to a see-through canvas; far things fade into whatever the page paints behind it.
import * as THREE from "three";
import { vert, frag } from "./shaders.js";

const lin = (h, k) => new THREE.Color(h).multiplyScalar(k),
  dir = (...v) => new THREE.Vector3(...v).normalize();
export const LIGHT = [
  { sun: lin(0xffe7c8, 2.6), sky: lin(0xc4dcec, 1.0), ground: lin(0xb08a62, 0.7), dir: dir(-0.5, 0.95, 0.7), block: 0.5, lamp: 0.4, glow: 1.6 },
  { sun: lin(0xd6d8ea, 1.45), sky: lin(0x86a2bc, 0.8), ground: lin(0x2a6470, 0.8), dir: dir(-0.55, 0.9, 0.5), block: 1.5, lamp: 1.3, glow: 1.9 },
];
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/** Frame-rate independent smoothing. */
export const toward = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

const FRAG = frag
  .replace(
    "void main(){",
    `uniform vec3 uTorch,uTorchCol; uniform vec2 uFade; uniform float uDim,uSelf;
vec3 tone(vec3 x){ x*=.92; vec3 a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); a=pow(clamp(a,0.,1.),vec3(1./2.2)); return max(vec3(0.),mix(vec3(dot(a,vec3(.3,.59,.11))),a,mix(.86,1.,uNight))); }
void main(){`,
  )
  .replace("float fr=pow(", "{ vec3 tv=uTorch-vW; float td=length(tv); c+=alb*uTorchCol*(max(dot(N,tv/td),0.)*.85+.15)*mix(ao,1.,.3)/(1.+td*td*.0022); }\n  float fr=pow(")
  .replace("o=vec4(c,1.);\n}", "float a=uSelf-uSelf*uDim*smoothstep(uFade.x,uFade.y,length(uCam-vW)); o=vec4(tone(c)*a,a);\n}");

export function createStage(canvas, { fov, shadowSize = 2048 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0, 0);
  const depth = (n) => {
      const t = new THREE.DepthTexture(n, n, THREE.UnsignedIntType);
      t.compareFunction = THREE.LessEqualCompare;
      t.minFilter = t.magFilter = THREE.LinearFilter;
      return new THREE.WebGLRenderTarget(n, n, { depthTexture: t });
    },
    shadow = depth(shadowSize),
    empty = depth(1);
  renderer.setRenderTarget(empty);
  renderer.clear();
  renderer.setRenderTarget(null);

  const U = Object.fromEntries(
    Object.entries({
      uTime: 0, uNight: 0, uBuild: 9, uPulse: -99, uDetail: 1, uCam: new THREE.Vector3(), uSunDir: new THREE.Vector3(),
      uSun: new THREE.Color(), uSky: new THREE.Color(), uGround: new THREE.Color(), uBlock: 1, uLamp: 1, uGlow: 1,
      uShadowPass: 0, uFlat: 0.0016, uShadowMat: new THREE.Matrix4(), uShadow: empty.depthTexture,
      uTorch: new THREE.Vector3(0, 0, 999), uTorchCol: new THREE.Color(0, 0, 0), uFade: new THREE.Vector2(1e5, 1e6), uDim: 0, uSelf: 1,
    }).map(([k, value]) => [k, { value }]),
  );
  const material = (swarm, add, more) =>
    new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: vert,
      fragmentShader: FRAG,
      defines: { ...(swarm && { SWARM: 1 }), ...more },
      uniforms: { ...U, uLitAdd: { value: new THREE.Color(add * 1.25, add, add * 0.72) } },
    });
  const voxels = material(false, 0),
    loose = material(true, 0.05),
    long = material(true, 0.04, { BEAM: 1 });

  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(fov, 1, 8, 1600),
    sunCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 900);

  const geometry = (d) => {
    const q = new THREE.BufferGeometry();
    q.setAttribute("position", new THREE.Int16BufferAttribute(d.P, 4));
    q.setAttribute("aCol", new THREE.Uint8BufferAttribute(d.C, 4, true));
    q.setAttribute("aLit", new THREE.Uint8BufferAttribute(d.T, 4, true));
    q.setAttribute("aNrm", new THREE.Int8BufferAttribute(d.N, 4));
    q.setIndex(new THREE.BufferAttribute(d.I, 1));
    q.computeBoundingSphere();
    return q;
  };

  const box = new THREE.BoxGeometry(1, 1, 1);
  const swarm = (n) => {
    const q = new THREE.InstancedBufferGeometry();
    q.index = box.index;
    q.setAttribute("position", box.attributes.position);
    q.setAttribute("normal", box.attributes.normal);
    const [A, B, C] = [4, 4, 1].map((size) => new THREE.InstancedBufferAttribute(new Float32Array(n * size), size).setUsage(THREE.DynamicDrawUsage));
    q.setAttribute("iA", A);
    q.setAttribute("iB", B);
    q.setAttribute("iC", C);
    const m = new THREE.Mesh(q, loose);
    m.frustumCulled = false;
    scene.add(m);
    let k = 0;
    return {
      begin: () => (k = 0),
      push(x, y, z, s, c, glow = 0, turn = 0) {
        if (k >= n || s <= 0) return;
        A.array.set([x, y, z, s], k * 4);
        B.array.set([((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255, glow], k * 4);
        C.array[k++] = turn;
      },
      end() {
        q.instanceCount = k;
        A.needsUpdate = B.needsUpdate = C.needsUpdate = true;
      },
    };
  };

  /** Loose boxes of any length, each turned its own way. A glow below 0 means bare metal. */
  const beams = (n) => {
    const q = new THREE.InstancedBufferGeometry();
    q.index = box.index;
    q.setAttribute("position", box.attributes.position);
    q.setAttribute("normal", box.attributes.normal);
    const lists = { iA: 4, iB: 4, iC: 1, iQ: 4, iS: 3 };
    for (const [name, size] of Object.entries(lists)) {
      lists[name] = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size).setUsage(THREE.DynamicDrawUsage);
      q.setAttribute(name, lists[name]);
    }
    const { iA, iB, iQ, iS } = lists,
      m = new THREE.Mesh(q, long);
    m.frustumCulled = false;
    scene.add(m);
    let k = 0;
    return {
      begin: () => (k = 0),
      push(p, turn, x, y, z, c, glow) {
        if (k >= n) return;
        iA.setXYZ(k, p.x, p.y, p.z);
        iB.setXYZW(k, ((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255, glow);
        iQ.setXYZW(k, turn.x, turn.y, turn.z, turn.w);
        iS.setXYZ(k++, x, y, z);
      },
      end() {
        q.instanceCount = k;
        m.visible = k > 0;
        for (const a of [iA, iB, iQ, iS]) a.needsUpdate = true;
      },
    };
  };

  let W = 1,
    H = 1,
    dpr = Math.min(devicePixelRatio || 1, 1.75),
    slow = 0;
  const resize = () => {
    W = canvas.clientWidth || 1;
    H = canvas.clientHeight || 1;
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
  };

  /** Day and night light, blended by n (0 to 1). */
  const light = (n) => {
    const [a, b] = LIGHT,
      num = (k) => a[k] + (b[k] - a[k]) * n;
    U.uNight.value = n;
    U.uSun.value.copy(a.sun).lerp(b.sun, n);
    U.uSky.value.copy(a.sky).lerp(b.sky, n);
    U.uGround.value.copy(a.ground).lerp(b.ground, n);
    U.uSunDir.value.copy(a.dir).lerp(b.dir, n).normalize();
    U.uBlock.value = num("block");
    U.uLamp.value = num("lamp");
    U.uGlow.value = num("glow");
  };

  /** Draw, with shadows sharp inside a ball around `at`. */
  const render = (at, radius) => {
    if (at) {
      Object.assign(sunCam, { left: -radius, right: radius, top: radius, bottom: -radius, far: radius * 5 });
      sunCam.position.copy(U.uSunDir.value).multiplyScalar(radius * 2.5).add(at);
      sunCam.lookAt(at);
      sunCam.updateProjectionMatrix();
      sunCam.updateMatrixWorld();
      U.uShadowMat.value.copy(sunCam.projectionMatrix).multiply(sunCam.matrixWorldInverse);
      U.uShadowPass.value = 1;
      U.uShadow.value = empty.depthTexture;
      renderer.setRenderTarget(shadow);
      renderer.clear();
      renderer.render(scene, sunCam);
      renderer.setRenderTarget(null);
      U.uShadowPass.value = 0;
      U.uShadow.value = shadow.depthTexture;
    }
    cam.updateMatrixWorld();
    U.uCam.value.copy(cam.position);
    renderer.render(scene, cam);
  };

  // --- loop: only while on screen; `still` scenes only draw when something asked for it -------------------
  let raf = 0,
    last = 0,
    seen = false,
    dirty = true,
    dead = false,
    still = false,
    step = () => false;
  const frame = (now) => {
    raf = 0;
    if (dead || !seen || document.hidden) return;
    const raw = (now - last) / 1000,
      dt = Math.min(0.05, raw || 0.016);
    last = now;
    // Drop resolution on a struggling machine before dropping frames.
    if (raw > 0.026 && raw < 0.4) slow++;
    else slow = Math.max(0, slow - 0.5);
    if (slow > 40 && dpr > 0.8) {
      dpr = Math.max(0.8, dpr * 0.75);
      slow = 0;
      resize();
    }
    dirty = false;
    U.uTime.value += still ? 0 : dt;
    const busy = step(dt);
    if (busy || dirty || !still) raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    dirty = true;
    if (!raf && !dead) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  const watch = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen) wake();
  });
  watch.observe(canvas);
  document.addEventListener("visibilitychange", wake);

  return {
    THREE, scene, cam, U, voxels, geometry, swarm, beams, light, render, resize, wake,
    get W() { return W; },
    get H() { return H; },
    /** Pixels per world unit at distance 1. */
    get focal() { return H / 2 / Math.tan((fov * Math.PI) / 360); },
    loop: (fn) => ((step = fn), wake()),
    still: (on) => ((still = on), wake()),
    dispose() {
      dead = true;
      cancelAnimationFrame(raf);
      watch.disconnect();
      document.removeEventListener("visibilitychange", wake);
      scene.traverse((o) => o.geometry?.dispose());
      for (const m of [voxels, loose, long]) m.dispose();
      for (const t of [shadow, empty]) t.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
