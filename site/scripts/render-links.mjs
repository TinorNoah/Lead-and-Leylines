// Renders link-art.js to public/links/<name>.avif, and the sizes and hanging points to src/data/link-art.json. Dev only; needs Edge or Chrome with WebGL2.
//   bun scripts/render-links.mjs [name-prefix ...]        BROWSER=path/to/chrome to override
// The same file runs twice: in Bun as the server, and in the browser as the renderer.
import * as THREE from "three";
import { vert, frag, quadVert } from "../src/island/shaders.js";
import { SPRITES } from "./link-art.js";
const flat_ = frag.replace(/e\*=smoothstep\([^;]*uDetail;/, "e*=vM>7.5?0.:uDetail;").replace(/float cloud=[^;]*;/, "float cloud=1.;");
const PX = 4, RES = 1.5, PITCH = 14 * Math.PI / 180;
async function draw(only) {
  const canvas = new OffscreenCanvas(64, 64), renderer = new THREE.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0, 0);
  const lin = (h, k) => new THREE.Color(h).multiplyScalar(k), dir = (...v) => new THREE.Vector3(...v).normalize();
  const LIGHT = [
    { sun: lin(0xffe2ba, 3.0), sky: lin(0xb4d2ea, 1.05), ground: lin(0xb08a62, 0.62), dir: dir(-0.62, 0.95, 0.62), night: 0, block: 0.9, lamp: 0.7, glow: 1.7, rim: lin(0xfff2d8, 0.28) },
    { sun: lin(0xcfe0f2, 1.7), sky: lin(0x7fa8c4, 0.85), ground: lin(0x2a6470, 0.75), dir: dir(-0.6, 0.95, 0.5), night: 1, block: 1.7, lamp: 1.5, glow: 1.9, rim: lin(0x7fe8dc, 0.95) } ];
  const SM = 4096, shadow = new THREE.WebGLRenderTarget(SM, SM, { depthTexture: new THREE.DepthTexture(SM, SM, THREE.UnsignedIntType) });
  shadow.depthTexture.compareFunction = THREE.LessEqualCompare; shadow.depthTexture.minFilter = shadow.depthTexture.magFilter = THREE.LinearFilter;
  const empty = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType), eRT = new THREE.WebGLRenderTarget(1, 1, { depthTexture: empty }); empty.compareFunction = THREE.LessEqualCompare; renderer.setRenderTarget(eRT); renderer.clear();
  const U = Object.fromEntries(Object.entries({ uTime: 0, uNight: 0, uBuild: 9, uPulse: -99, uDetail: 1, uCam: new THREE.Vector3(), uSunDir: new THREE.Vector3(), uSun: null, uSky: null, uGround: null, uLitAdd: new THREE.Color(0, 0, 0), uBlock: 1, uLamp: 1, uGlow: 1, uShadowPass: 0, uFlat: 0.0009, uShadowMat: new THREE.Matrix4(), uShadow: empty }).map(([k, value]) => [k, { value }]));
  const mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vert, fragmentShader: flat_, uniforms: U });
  const out = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: quadVert, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
    uniforms: { t: { value: null }, rim: { value: null }, night: { value: 0 }, px: { value: new THREE.Vector2() }, hot: { value: 0 } },
    fragmentShader: `precision highp float; uniform sampler2D t; uniform vec3 rim; uniform vec2 px; uniform float night,hot; in vec2 uv; out vec4 o;
vec3 tone(vec3 x){ x*=.92; vec3 a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); a=pow(clamp(a,0.,1.),vec3(1./2.2)); return max(vec3(0.),mix(vec3(dot(a,vec3(.3,.59,.11))),a,mix(.9,1.,night))); }
void main(){ vec4 c=texture(t,uv); vec3 l=c.rgb/max(c.a,1e-3); if(hot>.5){ float m=max(l.r,max(l.g,l.b)); vec3 h=min(l,vec3(3.))*smoothstep(1.05,2.1,m)*c.a; o=vec4(h/3.,1.); return; }
 float e=1.-min(texture(t,uv+px*vec2(4.,3.)).a,texture(t,uv+px*vec2(-2.,5.)).a); l+=rim*e*(.25+l); o=vec4(tone(l)*c.a,c.a); }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), out), flat = new THREE.Camera(); quad.frustumCulled = false;
  const meta = {}, SS = 2, k = PX * RES * SS; // pixels per block while drawing
  for (const [name, [make, night, yaws, states, tile]] of Object.entries(SPRITES)) {
    if (only.length && !only.some((p) => name.startsWith(p))) continue;
    const lt = LIGHT[night], cp = Math.cos(PITCH), sp = Math.sin(PITCH), pad = night ? 5 : 3; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const parts = [];
    for (let s = 0; s < states; s++) {
      const { g, info } = make(s); g.bakeLight(); const d = g.mesh(0, 0, 0, g.sx, g.sy, g.sz), geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Int16BufferAttribute(d.P, 4)); geo.setAttribute("aCol", new THREE.Uint8BufferAttribute(d.C, 4, true)); geo.setAttribute("aLit", new THREE.Uint8BufferAttribute(d.T, 4, true)); geo.setAttribute("aNrm", new THREE.Int8BufferAttribute(d.N, 4)); geo.setIndex(new THREE.BufferAttribute(d.I, 1)); parts.push([geo, info]);
      for (const a of yaws) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); for (let i = 0; i < d.P.length; i += 4) { const X = d.P[i] * c + d.P[i + 2] * n, Z = -d.P[i] * n + d.P[i + 2] * c, Y = d.P[i + 1] * cp - Z * sp; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; } }
    }
    x0 = Math.floor(x0 - pad); x1 = Math.ceil(x1 + pad); y0 = Math.floor(y0 - pad); y1 = Math.ceil(y1 + pad); if (tile) { y0 = 0; y1 = tile; }
    const w = x1 - x0, h = tile ? Math.round(tile * cp * PX) / PX : y1 - y0, PW = Math.round(w * k), PH = Math.round(h * k), main = new THREE.WebGLRenderTarget(PW, PH, { type: THREE.HalfFloatType, samples: 4 });
    if (tile) y1 = tile * cp; renderer.setSize(PW, PH, false); out.uniforms.t.value = main.texture; out.uniforms.px.value.set(1 / PW, 1 / PH);
    U.uSun.value = lt.sun; U.uSky.value = lt.sky; U.uGround.value = lt.ground; U.uNight.value = out.uniforms.night.value = lt.night; U.uBlock.value = lt.block; U.uLamp.value = lt.lamp; U.uGlow.value = lt.glow; out.uniforms.rim.value = lt.rim;
    const cam = new THREE.OrthographicCamera(x0, x1, y1, y0, -400, 400); cam.rotation.x = -PITCH; cam.updateMatrixWorld(); U.uCam.value.set(0, Math.sin(PITCH) * 4000, Math.cos(PITCH) * 4000); U.uSunDir.value.copy(lt.dir);
    const R = Math.max(w, h) * 0.62 + 24, ctr = new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, -4), sun = new THREE.OrthographicCamera(-R, R, R, -R, 1, R * 6); sun.position.copy(lt.dir).multiplyScalar(R * 3).add(ctr); sun.lookAt(ctr); sun.updateMatrixWorld(); U.uShadowMat.value.copy(sun.projectionMatrix).multiply(sun.matrixWorldInverse);
    const fw = Math.round(w * PX * RES), fh = Math.round(h * PX * RES), o = new OffscreenCanvas(fw * yaws.length, fh * states).getContext("2d"); o.imageSmoothingQuality = "high";
    const hot = new OffscreenCanvas(PW, PH).getContext("2d");
    for (let s = 0; s < states; s++) { const mesh = new THREE.Mesh(parts[s][0], mat), turn = new THREE.Group(), scene = new THREE.Scene(); mesh.frustumCulled = false; turn.add(mesh); scene.add(turn);
      for (let f = 0; f < yaws.length; f++) { turn.rotation.y = yaws[f] * Math.PI / 180;
        U.uShadowPass.value = 1; U.uShadow.value = empty; renderer.setRenderTarget(shadow); renderer.render(scene, sun); U.uShadowPass.value = 0; U.uShadow.value = shadow.depthTexture; renderer.setRenderTarget(main); renderer.render(scene, cam); renderer.setRenderTarget(null);
        const X = f * fw, Yy = s * fh; o.save(); o.beginPath(); o.rect(X, Yy, fw, fh); o.clip();
        if (!tile && (night || s)) { // light spills a little past the blocks
          out.uniforms.hot.value = 1; renderer.render(quad, flat); const im = hot; im.globalCompositeOperation = "copy"; im.drawImage(canvas, 0, 0); const q = im.getImageData(0, 0, PW, PH), a = q.data; for (let i = 0; i < a.length; i += 4) { const m = Math.max(a[i], a[i + 1], a[i + 2]); a[i + 3] = m; if (m) { const g = 255 / m; a[i] *= g; a[i + 1] *= g; a[i + 2] *= g; if (!night) { a[i] = 255; a[i + 1] = 168; a[i + 2] = 48; } } } im.putImageData(q, 0, 0);
          out.uniforms.hot.value = 0; renderer.render(quad, flat); for (const [r, al] of night ? [[5, 0.85], [15, 0.8]] : [[4, 1], [8, 1], [14, 1], [14, 1], [20, 1]]) { o.filter = `blur(${r}px)`; o.globalAlpha = al; o.drawImage(hot.canvas, X, Yy, fw, fh); } o.filter = "none"; o.globalAlpha = 1; o.drawImage(canvas, X, Yy, fw, fh); o.globalCompositeOperation = "screen"; o.filter = "blur(5px)"; o.globalAlpha = 0.5; o.drawImage(hot.canvas, X, Yy, fw, fh);
        } else { renderer.render(quad, flat); o.drawImage(canvas, X, Yy, fw, fh); }
        o.restore(); } }
    for (const [geo] of parts) geo.dispose(); main.dispose();
    meta[name] = { w: w * PX, h: h * PX, ox: -x0 * PX, oy: y1 * PX, ...(yaws.length > 1 && { yaws }), ...(states > 1 && { states }), ...parts[0][1] };
    const blob = await o.canvas.convertToBlob({ type: "image/png" }); await fetch(`/out/${name}.png`, { method: "POST", body: blob });
    await fetch("/log", { method: "POST", body: `${name} ${o.canvas.width}x${o.canvas.height} ${(blob.size / 1000).toFixed(1)}KB` });
  }
  await fetch("/meta", { method: "POST", body: JSON.stringify(meta) });
}
if (typeof document !== "undefined") draw(JSON.parse(document.body.dataset.only)).catch((e) => fetch("/log", { method: "POST", body: "ERROR " + e.stack })).then(() => fetch("/done"));
else {
  const sharp = (await import("sharp")).default, root = `${import.meta.dir}/..`, json = `${root}/src/data/link-art.json`;
  /** Small moving pieces hide more than the foot and the crown do. */
  const quality = (n) => (/^n-(?!base|top|land)/.test(n) ? (/arm|trunk/.test(n) ? 46 : 42) : /^l-(?!arm|base|top|land|trunk)/.test(n) ? 47 : 52);
  const built = await Bun.build({ entrypoints: [import.meta.path], target: "browser", format: "esm", external: ["sharp"] }), js = await built.outputs[0].text(); let done; const fin = new Promise((r) => (done = r));
  const server = Bun.serve({ port: 0, hostname: "127.0.0.1", async fetch(q) { const { pathname: p } = new URL(q.url), f = p.match(/^\/out\/([a-zA-Z0-9-]+)\.png$/); if (f) await sharp(Buffer.from(await q.arrayBuffer())).avif({ quality: quality(f[1]), effort: 5, chromaSubsampling: "4:4:4" }).toFile(`${root}/public/links/${f[1]}.avif`); else if (p === "/log") console.log(await q.text()); else if (p === "/meta") { const old = await Bun.file(json).json().catch(() => ({})); await Bun.write(json, JSON.stringify({ ...old, ...(await q.json()) }, (k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v)) + "\n"); } else if (p === "/done") done(); else if (p === "/main.js") return new Response(js, { headers: { "content-type": "text/javascript" } }); else if (p === "/") return new Response(`<!doctype html><body data-only='${JSON.stringify(process.argv.slice(2))}'><script type="module" src="/main.js"></script>`, { headers: { "content-type": "text/html" } }); return new Response("ok"); } });
  const br = Bun.spawn([process.env.BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "--headless=new", "--use-angle=d3d11", "--enable-gpu", "--no-first-run", `--user-data-dir=${process.env.TEMP}/render-links`, server.url.href], { stdout: "ignore", stderr: "ignore" });
  await Promise.race([fin, Bun.sleep(300e3)]); br.kill(); server.stop(true); process.exit(0);
}
