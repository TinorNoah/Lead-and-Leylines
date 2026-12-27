// Renders src/island/islets.js to public/islets/{day,night}/{slug}.webp (320px still) and
// {slug}-turn.webp (16 frames of 192px, one full turn). Dev only; needs Edge or Chrome with WebGL2.
//   bun scripts/render-islets.mjs [slug ...]        BROWSER=path/to/chrome to override
// The same file runs twice: in Bun as the server that writes files, and in the browser as the renderer.
import * as THREE from "three";
import { vert, frag, quadVert } from "../src/island/shaders.js";
import { ISLETS, islet } from "../src/island/islets.js";

const STILL = 320,
  FRAME = 192,
  FRAMES = 16,
  LIMIT = { still: 16000, turn: 90000 };

async function draw(only) {
  const SS = 1280, // render size, scaled down to the output
    VIEW = 32, // voxels across the frame
    EL = 0.42,
    YAW = -0.58;
  const canvas = new OffscreenCanvas(SS, SS),
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0, 0);
  const lin = (h, k) => new THREE.Color(h).multiplyScalar(k),
    dir = (...v) => new THREE.Vector3(...v).normalize();
  const LIGHT = {
    day: { sun: lin(0xffe7c8, 2.6), sky: lin(0xc4dcec, 1.0), ground: lin(0xb08a62, 0.7), dir: dir(-0.5, 0.95, 0.7), night: 0, block: 0.5, lamp: 0.4, glow: 1.6, rim: lin(0xfff2d8, 0.25) },
    night: { sun: lin(0xd6d8ea, 1.45), sky: lin(0x86a2bc, 0.8), ground: lin(0x2a6470, 0.8), dir: dir(-0.55, 0.9, 0.5), night: 1, block: 1.5, lamp: 1.3, glow: 1.9, rim: lin(0x7fe8dc, 0.9) },
  };
  const SM = 2048,
    shadow = new THREE.WebGLRenderTarget(SM, SM, { depthTexture: new THREE.DepthTexture(SM, SM, THREE.UnsignedIntType) });
  shadow.depthTexture.compareFunction = THREE.LessEqualCompare;
  shadow.depthTexture.minFilter = shadow.depthTexture.magFilter = THREE.LinearFilter;
  const empty = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType),
    emptyRT = new THREE.WebGLRenderTarget(1, 1, { depthTexture: empty });
  empty.compareFunction = THREE.LessEqualCompare;
  renderer.setRenderTarget(emptyRT);
  renderer.clear();
  const main = new THREE.WebGLRenderTarget(SS, SS, { type: THREE.HalfFloatType, samples: 4 });

  const U = Object.fromEntries(
    Object.entries({
      uTime: 0, uNight: 0, uBuild: 9, uPulse: -99, uDetail: 1, uCam: new THREE.Vector3(), uSunDir: new THREE.Vector3(),
      uSun: null, uSky: null, uGround: null, uLitAdd: new THREE.Color(0, 0, 0), uBlock: 1, uLamp: 1, uGlow: 1,
      uShadowPass: 0, uFlat: 0.0018, uShadowMat: new THREE.Matrix4(), uShadow: empty,
    }).map(([k, value]) => [k, { value }]),
  );
  const mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vert, fragmentShader: frag, uniforms: U });
  // same tone curve as compFrag, but keeps alpha; edges facing up and right get a thin rim light
  const out = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: quadVert,
    fragmentShader: `precision highp float; uniform sampler2D t; uniform vec3 rim; uniform float night; in vec2 uv; out vec4 o;
vec3 tone(vec3 x){ x*=.92; vec3 a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); a=pow(clamp(a,0.,1.),vec3(1./2.2)); return max(vec3(0.),mix(vec3(dot(a,vec3(.3,.59,.11))),a,mix(.86,1.,night))); }
void main(){ vec4 c=texture(t,uv); float e=1.-min(texture(t,uv+vec2(.0065,.0045)).a,texture(t,uv+vec2(-.003,.0075)).a);
 vec3 l=c.rgb/max(c.a,1e-3); l+=rim*e*(.25+l); o=vec4(tone(l)*c.a,c.a); }`,
    uniforms: { t: { value: main.texture }, rim: { value: null }, night: { value: 0 } },
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), out),
    flat = new THREE.Camera();
  quad.frustumCulled = false;

  const cam = new THREE.PerspectiveCamera(16, 1, 20, 300),
    at = new THREE.Vector3(0, 3.7, 0),
    dist = VIEW / 2 / Math.tan((8 * Math.PI) / 180);
  cam.position.set(0, Math.sin(EL), Math.cos(EL)).multiplyScalar(dist).add(at);
  cam.lookAt(at);
  cam.updateMatrixWorld();
  U.uCam.value.copy(cam.position);
  const sunCam = new THREE.OrthographicCamera(-22, 22, 22, -22, 10, 120);

  const encode = async (cv, limit) => {
    for (let q = 0.92; ; q -= 0.04) {
      const blob = await cv.convertToBlob({ type: "image/webp", quality: q });
      if (blob.size <= limit || q < 0.4) return [blob, q];
    }
  };
  const clipped = (ctx, x, s) => {
    const d = ctx.getImageData(x, 0, s, s).data;
    for (let i = 0; i < s; i++) for (const p of [i, (s - 1) * s + i, i * s, i * s + s - 1]) if (d[p * 4 + 3] > 8) return true;
    return false;
  };

  for (const slug of only.length ? only : ISLETS)
    for (const time of ["day", "night"]) {
      const g = islet(slug, time === "night"),
        d = g.mesh(0, 0, 0, g.sx, g.sy, g.sz),
        geo = new THREE.BufferGeometry(),
        L = LIGHT[time];
      geo.setAttribute("position", new THREE.Int16BufferAttribute(d.P, 4));
      geo.setAttribute("aCol", new THREE.Uint8BufferAttribute(d.C, 4, true));
      geo.setAttribute("aLit", new THREE.Uint8BufferAttribute(d.T, 4, true));
      geo.setAttribute("aNrm", new THREE.Int8BufferAttribute(d.N, 4));
      geo.setIndex(new THREE.BufferAttribute(d.I, 1));
      const mesh = new THREE.Mesh(geo, mat),
        turn = new THREE.Group(),
        scene = new THREE.Scene();
      mesh.frustumCulled = false;
      mesh.position.set(-0.5, -0.5, -0.5);
      turn.add(mesh);
      scene.add(turn);
      U.uSun.value = L.sun;
      U.uSky.value = L.sky;
      U.uGround.value = L.ground;
      U.uSunDir.value.copy(L.dir);
      U.uNight.value = out.uniforms.night.value = L.night;
      U.uBlock.value = L.block;
      U.uLamp.value = L.lamp;
      U.uGlow.value = L.glow;
      out.uniforms.rim.value = L.rim;
      sunCam.position.copy(L.dir).multiplyScalar(60).add(at);
      sunCam.lookAt(at);
      sunCam.updateMatrixWorld();
      U.uShadowMat.value.copy(sunCam.projectionMatrix).multiply(sunCam.matrixWorldInverse);

      const still = new OffscreenCanvas(STILL, STILL).getContext("2d"),
        strip = new OffscreenCanvas(FRAME * FRAMES, FRAME).getContext("2d");
      still.imageSmoothingQuality = strip.imageSmoothingQuality = "high";
      let clip = false;
      for (let f = 0; f < FRAMES; f++) {
        turn.rotation.y = YAW + (f / FRAMES) * Math.PI * 2;
        U.uShadowPass.value = 1;
        U.uShadow.value = empty;
        renderer.setRenderTarget(shadow);
        renderer.render(scene, sunCam);
        U.uShadowPass.value = 0;
        U.uShadow.value = shadow.depthTexture;
        renderer.setRenderTarget(main);
        renderer.render(scene, cam);
        renderer.setRenderTarget(null);
        renderer.render(quad, flat);
        if (!f) still.drawImage(canvas, 0, 0, STILL, STILL);
        strip.drawImage(canvas, f * FRAME, 0, FRAME, FRAME);
        clip ||= clipped(strip, f * FRAME, FRAME);
      }
      geo.dispose();
      const note = [];
      for (const [ctx, name, limit] of [[still, slug, LIMIT.still], [strip, slug + "-turn", LIMIT.turn]]) {
        const [blob, q] = await encode(ctx.canvas, limit);
        note.push(`${(blob.size / 1000).toFixed(1)}KB q${q.toFixed(2)}`);
        await fetch(`/out/${time}/${name}.webp`, { method: "POST", body: blob });
      }
      await fetch("/log", { method: "POST", body: `${time} ${slug} ${note.join(" ")}${clip ? " CLIPPED" : ""}` });
    }
}

if (typeof document !== "undefined") {
  draw(JSON.parse(document.body.dataset.only))
    .catch((e) => fetch("/log", { method: "POST", body: "ERROR " + e.stack }))
    .then(() => fetch("/done"));
} else {
  const only = process.argv.slice(2),
    bad = only.filter((s) => !ISLETS.includes(s));
  if (bad.length) throw new Error("Unknown islet: " + bad.join(", "));
  const built = await Bun.build({ entrypoints: [import.meta.path], target: "browser", format: "esm" }),
    js = await built.outputs[0].text(),
    root = `${import.meta.dir}/../public/islets`;
  let done,
    failed = false;
  const finished = new Promise((r) => (done = r));
  const server = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    async fetch(req) {
      const { pathname } = new URL(req.url);
      const file = pathname.match(/^\/out\/((?:day|night)\/[a-z-]+\.webp)$/);
      if (file) await Bun.write(`${root}/${file[1]}`, await req.arrayBuffer());
      else if (pathname === "/log") {
        const line = await req.text();
        failed ||= /ERROR|CLIPPED/.test(line);
        console.log(line);
      } else if (pathname === "/done") done();
      else if (pathname === "/main.js") return new Response(js, { headers: { "content-type": "text/javascript" } });
      else if (pathname === "/")
        return new Response(`<!doctype html><body data-only='${JSON.stringify(only)}'><script type="module" src="/main.js"></script>`, { headers: { "content-type": "text/html" } });
      return new Response("ok");
    },
  });
  const edge = process.env.BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    profile = `${process.env.TEMP ?? "/tmp"}/render-islets`;
  const browser = Bun.spawn(
    [edge, "--headless=new", "--use-angle=d3d11", "--enable-gpu", "--no-first-run", `--user-data-dir=${profile}`, server.url.href],
    { stdout: "ignore", stderr: "ignore" },
  );
  await Promise.race([finished, Bun.sleep(10 * 60e3).then(() => (failed = true))]);
  browser.kill();
  server.stop(true);
  process.exit(failed ? 1 : 0);
}
