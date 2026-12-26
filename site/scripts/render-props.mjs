// Renders props.js to public/props/<name>.webp at twice their size on the page. Dev only; needs Edge or Chrome with WebGL2.
//   bun scripts/render-props.mjs [name-prefix ...]        BROWSER=path/to/chrome to override
// Same shaders and light as render-islets.mjs, but seen square from the front with one side and the top slanting away,
// so page text can sit on the front. The same file runs twice: in Bun as the server, and in the browser as the renderer.
import * as THREE from "three";
import { vert, frag, quadVert } from "../src/island/shaders.js";
import { SPRITES } from "./props.js";
// Material 8 marks faces that carry text: no worn edges there, and no cloud shadows anywhere.
const flat_ = frag.replace(/e\*=smoothstep\([^;]*uDetail;/, "e*=vM>7.5?0.:uDetail;").replace(/float cloud=[^;]*;/, "float cloud=1.;");
async function draw(only) {
  const canvas = new OffscreenCanvas(64, 64), renderer = new THREE.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0, 0);
  const lin = (h, k) => new THREE.Color(h).multiplyScalar(k), dir = (...v) => new THREE.Vector3(...v).normalize();
  const LIGHT = [
    { sun: lin(0xffe7c8, 2.6), sky: lin(0xc4dcec, 1.0), ground: lin(0xb08a62, 0.7), dir: dir(-0.5, 0.95, 0.7), night: 0, block: 0.7, lamp: 0.6, glow: 1.6, rim: lin(0xfff2d8, 0.25) },
    { sun: lin(0xd6d8ea, 1.45), sky: lin(0x86a2bc, 0.8), ground: lin(0x2a6470, 0.8), dir: dir(-0.55, 0.9, 0.5), night: 1, block: 1.5, lamp: 1.3, glow: 1.9, rim: lin(0x7fe8dc, 0.9) } ];
  const SM = 4096, shadow = new THREE.WebGLRenderTarget(SM, SM, { depthTexture: new THREE.DepthTexture(SM, SM, THREE.UnsignedIntType) });
  shadow.depthTexture.compareFunction = THREE.LessEqualCompare; shadow.depthTexture.minFilter = shadow.depthTexture.magFilter = THREE.LinearFilter;
  const empty = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType), eRT = new THREE.WebGLRenderTarget(1, 1, { depthTexture: empty }); empty.compareFunction = THREE.LessEqualCompare; renderer.setRenderTarget(eRT); renderer.clear();
  const U = Object.fromEntries(Object.entries({ uTime: 0, uNight: 0, uBuild: 9, uPulse: -99, uDetail: 1, uCam: new THREE.Vector3(), uSunDir: new THREE.Vector3(), uSun: null, uSky: null, uGround: null, uLitAdd: new THREE.Color(0, 0, 0), uBlock: 1, uLamp: 1, uGlow: 1, uShadowPass: 0, uFlat: 0.0009, uShadowMat: new THREE.Matrix4(), uShadow: empty }).map(([k, value]) => [k, { value }]));
  const mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vert, fragmentShader: flat_, uniforms: U });
  const out = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: quadVert, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
    uniforms: { t: { value: null }, rim: { value: null }, night: { value: 0 }, px: { value: new THREE.Vector2() } },
    fragmentShader: `precision highp float; uniform sampler2D t; uniform vec3 rim; uniform vec2 px; uniform float night; in vec2 uv; out vec4 o;
vec3 tone(vec3 x){ x*=.92; vec3 a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); a=pow(clamp(a,0.,1.),vec3(1./2.2)); return max(vec3(0.),mix(vec3(dot(a,vec3(.3,.59,.11))),a,mix(.86,1.,night))); }
void main(){ vec4 c=texture(t,uv); float e=1.-min(texture(t,uv+px*vec2(4.,3.)).a,texture(t,uv+px*vec2(-2.,5.)).a); vec3 l=c.rgb/max(c.a,1e-3); l+=rim*e*(.25+l); o=vec4(tone(l)*c.a,c.a); }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), out), flat = new THREE.Camera(); quad.frustumCulled = false;
  for (const [name, [make, x0, h0, w, h, night, sh, px, frames = 1]] of Object.entries(SPRITES)) {
    if (only.length && !only.some((p) => name.startsWith(p))) continue;
    const b = make(), g = b.g; g.bakeLight();
    const d = g.mesh(0, 0, 0, g.sx, g.sy, g.sz), geo = new THREE.BufferGeometry(), lt = LIGHT[night];
    geo.setAttribute("position", new THREE.Int16BufferAttribute(d.P, 4)); geo.setAttribute("aCol", new THREE.Uint8BufferAttribute(d.C, 4, true)); geo.setAttribute("aLit", new THREE.Uint8BufferAttribute(d.T, 4, true)); geo.setAttribute("aNrm", new THREE.Int8BufferAttribute(d.N, 4)); geo.setIndex(new THREE.BufferAttribute(d.I, 1));
    const mesh = new THREE.Mesh(geo, mat), turn = new THREE.Group(), scene = new THREE.Scene(); mesh.frustumCulled = false; mesh.position.set(frames > 1 ? -0.5 : 0, frames > 1 ? -0.5 : 0, -1); turn.add(mesh); scene.add(turn);
    U.uSun.value = lt.sun; U.uSky.value = lt.sky; U.uGround.value = lt.ground; U.uSunDir.value.copy(lt.dir); U.uNight.value = out.uniforms.night.value = lt.night; U.uBlock.value = lt.block; U.uLamp.value = lt.lamp; U.uGlow.value = lt.glow; out.uniforms.rim.value = lt.rim;
    const PW = w * px * 2, PH = h * px * 2, main = new THREE.WebGLRenderTarget(PW, PH, { type: THREE.HalfFloatType, samples: 4 });
    renderer.setSize(PW, PH, false); out.uniforms.t.value = main.texture; out.uniforms.px.value.set(1 / PW, 1 / PH);
    const cx = x0 + w / 2, cy = h0 + h / 2, cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 1, 400);
    cam.position.set(cx, cy, 200); cam.updateMatrixWorld(); U.uCam.value.set(cx, cy + 90, 200);
    // x += a*z, y += b*z in world space
    cam.projectionMatrix.multiply(cam.matrixWorldInverse).multiply(new THREE.Matrix4().set(1, 0, sh[0], 0, 0, 1, sh[1], 0, 0, 0, 1, 0, 0, 0, 0, 1)).multiply(cam.matrixWorld);
    const R = Math.max(w, h) * 0.62 + 8, sun = new THREE.OrthographicCamera(-R, R, R, -R, 1, R * 5); sun.position.copy(lt.dir).multiplyScalar(R * 2.5).add(new THREE.Vector3(cx, cy, -3)); sun.lookAt(cx, cy, -3); sun.updateMatrixWorld(); U.uShadowMat.value.copy(sun.projectionMatrix).multiply(sun.matrixWorldInverse);
    const o = new OffscreenCanvas(w * px * frames, h * px).getContext("2d"); o.imageSmoothingQuality = "high";
    for (let f = 0; f < frames; f++) {
      turn.rotation.z = (-f / frames) * (Math.PI * 2) / 10;
      U.uShadowPass.value = 1; U.uShadow.value = empty; renderer.setRenderTarget(shadow); renderer.render(scene, sun);
      U.uShadowPass.value = 0; U.uShadow.value = shadow.depthTexture; renderer.setRenderTarget(main); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(quad, flat);
      o.drawImage(canvas, f * w * px, 0, w * px, h * px);
    }
    geo.dispose(); main.dispose();
    const blob = await o.canvas.convertToBlob({ type: "image/webp", quality: 0.8 });
    await fetch(`/out/${name}.webp`, { method: "POST", body: blob });
    await fetch("/log", { method: "POST", body: `${name} ${w * px * frames}x${h * px} ${(blob.size / 1000).toFixed(1)}KB` });
  }
}
if (typeof document !== "undefined") draw(JSON.parse(document.body.dataset.only)).catch((e) => fetch("/log", { method: "POST", body: "ERROR " + e.stack })).then(() => fetch("/done"));
else {
  const built = await Bun.build({ entrypoints: [import.meta.path], target: "browser", format: "esm" }), js = await built.outputs[0].text(); let done; const fin = new Promise((r) => (done = r));
  const server = Bun.serve({ port: 0, hostname: "127.0.0.1", async fetch(q) { const { pathname: p } = new URL(q.url), f = p.match(/^\/out\/([a-z0-9-]+\.webp)$/); if (f) await Bun.write(`${import.meta.dir}/../public/props/${f[1]}`, await q.arrayBuffer()); else if (p === "/log") console.log(await q.text()); else if (p === "/done") done(); else if (p === "/main.js") return new Response(js, { headers: { "content-type": "text/javascript" } }); else if (p === "/") return new Response(`<!doctype html><body data-only='${JSON.stringify(process.argv.slice(2))}'><script type="module" src="/main.js"></script>`, { headers: { "content-type": "text/html" } }); return new Response("ok"); } });
  const br = Bun.spawn([process.env.BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "--headless=new", "--use-angle=d3d11", "--enable-gpu", "--no-first-run", `--user-data-dir=${process.env.TEMP}/render-props`, server.url.href], { stdout: "ignore", stderr: "ignore" });
  await Promise.race([fin, Bun.sleep(5 * 60e3)]); br.kill(); server.stop(true); process.exit(0);
}
