// What ties islands together. By day a chain drive: sprockets, two runs of chain and parcels riding
// along. By night a leyline: braided strands of light, and a rune circle that wakes under each island it reaches.
import * as THREE from "three";
import { clamp } from "./stage.js";

const CURVE = `
vec3 bend(float k){ return mix(iA,iB,k)+vec3(0.,sin(k*3.14159)*iC.x,0.); }
vec3 at(float k){
  float r=iC.y*pow(max(sin(k*3.14159),0.),.6), a=k*iC.w*6.2832+uTime*1.1+strand*2.0944;
  vec3 d=normalize(iB-iA), u=normalize(cross(d,vec3(.13,1.,.21))), v=cross(d,u);
  return bend(k)+(u*cos(a)+v*sin(a))*r;
}`;
const rayVert = `precision highp float;
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uCam; uniform float uTime;
in vec3 position; in vec3 iA, iB; in vec4 iC; in vec4 iD;
out float vK, vS, vStrand; out vec4 vD; flat out float vLen;
void main(){
  float strand=iD.w; vK=position.x; vS=position.y; vStrand=strand; vD=iD; vLen=length(iB-iA);
  #define strand iD.w
  vec3 p=at(vK), t=normalize(at(min(vK+.01,1.))-at(max(vK-.01,0.)));
  vec3 side=normalize(cross(t,uCam-p));
  gl_Position=projectionMatrix*viewMatrix*vec4(p+side*vS*iC.z*(.35+.65*sin(vK*3.14159)),1.);
}`.replace("void main", CURVE.replaceAll("strand", "iD.w") + "\nvoid main").replace("  #define strand iD.w\n", "");
const rayFrag = `precision highp float;
uniform float uTime; in float vK, vS, vStrand; in vec4 vD; flat in float vLen; out vec4 o;
void main(){
  float built=vD.x; if(vK>built) discard;
  float across=abs(vS), core=smoothstep(.34,.2,across), halo=pow(1.-across,2.6);
  float run=fract(vK*vLen/34.-uTime*.55*vD.y+vStrand*.37);
  float pulse=smoothstep(.55,1.,run)*smoothstep(1.,.985,run);
  float head=smoothstep(.09,0.,built-vK)*step(built,.995);
  vec3 c=vStrand>1.5?vec3(1.,.80,.45):vStrand>.5?vec3(.36,.86,.98):vec3(.45,1.,.84);
  float a=core*(.42+pulse*.58+head)+halo*(.13+pulse*.3+head*.7);
  a*=vD.z; vec3 col=mix(c,vec3(1.),core*(pulse*.75+head*.8));
  o=vec4(col*a,a*.55);
}`;
const runeVert = `precision highp float;
uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 iA; in vec3 iB; out vec2 vP; out vec2 vB;
void main(){ vP=position.xy; vB=iB.xy; vec2 p=position.xy*iA.w*(.6+.4*min(iB.x,1.));
  gl_Position=projectionMatrix*viewMatrix*vec4(iA.xyz+vec3(p.x,0.,p.y),1.); }`;
// Signs are little 5 by 5 pictures, the same left and right, so they read as writing and not as noise.
const runeFrag = `precision highp float;
uniform float uTime; in vec2 vP; in vec2 vB; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float line(float d,float w){ float f=fwidth(d); return smoothstep(w+f,w-f,abs(d)); }
void main(){
  float r=length(vP); if(r>1.) discard;
  float spin=uTime*.13*vB.y, a=atan(vP.y,vP.x)+spin;
  float s=line(r-.975,.012)+line(r-.735,.009);
  float n=22., k=a/6.28318*n, cell=floor(k); vec2 g=vec2(fract(k)*7.-1.,(r-.765)/.18*5.);
  if(g.x>=0.&&g.x<5.&&g.y>=0.&&g.y<5.){ vec2 q=floor(g); q.x=abs(q.x-2.); float on=step(.46,h(q+mod(cell,n)*7.3+vB.y*3.)); s+=on*(.55+.45*sin(uTime*2.+cell*1.7)); }
  // two triangles, turning the other way
  float b=-spin*1.7; vec2 p=mat2(cos(b),-sin(b),sin(b),cos(b))*vP; float tri=1.;
  for(int j=0;j<2;j++){ float d=-9.; for(int i=0;i<3;i++){ float t=float(i)*2.0944+float(j)*3.14159; d=max(d,dot(p,vec2(cos(t),sin(t)))); } tri=min(tri,abs(d-.36)); }
  s+=smoothstep(.012+fwidth(tri),.012-fwidth(tri),tri)*step(r,.735)*.7;
  // drawn round like a clock hand
  float lit=step(fract(atan(vP.y,vP.x)/6.28318+.25),vB.x); s=min(s,1.)*lit;
  float glow=smoothstep(.5,.98,r)*.12*min(vB.x,1.);
  o=vec4(vec3(.5,1.,.88)*(s*.95+glow),(s+glow)*.5);
}`;

export function createLinks(S) {
  const { scene, U } = S,
    beams = S.beams(2600),
    V = () => new THREE.Vector3(),
    additive = (vertexShader, fragmentShader) =>
      new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3, vertexShader, fragmentShader,
        uniforms: { uTime: U.uTime, uCam: U.uCam },
        transparent: true, depthWrite: false, side: THREE.DoubleSide,
        blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      });

  const many = (base, material, n, sizes) => {
    const q = new THREE.InstancedBufferGeometry();
    q.index = base.index;
    q.setAttribute("position", base.attributes.position);
    const lists = Object.entries(sizes).map(([name, size]) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size).setUsage(THREE.DynamicDrawUsage);
      q.setAttribute(name, a);
      return a;
    });
    const mesh = new THREE.Mesh(q, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 5;
    scene.add(mesh);
    let k = 0;
    return {
      mesh,
      begin: () => (k = 0),
      push(...values) {
        if (k >= n) return;
        lists.forEach((a, i) => a.array.set(values[i], k * a.itemSize));
        k++;
      },
      end() {
        q.instanceCount = k;
        mesh.visible = k > 0;
        for (const a of lists) a.needsUpdate = true;
      },
    };
  };
  const strip = new THREE.PlaneGeometry(1, 2, 72, 1).translate(0.5, 0, 0),
    rays = many(strip, additive(rayVert, rayFrag), 90, { iA: 3, iB: 3, iC: 4, iD: 4 }),
    runes = many(new THREE.PlaneGeometry(2, 2), additive(runeVert, runeFrag), 14, { iA: 4, iB: 3 });

  const d = V(), s = V(), f = V(), p = V(), n = V(), o = V(), c = V(), e = V(),
    m = new THREE.Matrix4(), q = new THREE.Quaternion(), roll = new THREE.Quaternion(), face = new THREE.Quaternion(),
    Z = new THREE.Vector3(0, 0, 1);
  const IRON = [0x565b61, 0x3b3f45], BRASS = 0xd9a441, DARK = 0x4a4038;

  /** A sprocket facing the camera. `basis` has its axle along z. */
  const sprocket = (at, basis, r, turn, size) => {
    if (size < 0.02) return;
    const R = r * size, part = (angle, dist, w, h, z, colour) => {
      roll.setFromAxisAngle(Z, angle);
      q.copy(basis).multiply(roll);
      o.set(dist, 0, 0).applyQuaternion(q).add(at);
      beams.push(o, q, w, h, z, colour, 0);
    };
    for (let i = 0; i < 12; i++) {
      const a = turn + (i / 12) * Math.PI * 2;
      part(a, R * 0.8, R * 0.26, R * 0.46, R * 0.3, BRASS);
      part(a, R * 1.02, R * 0.24, R * 0.2, R * 0.24, 0xb88430);
    }
    for (let i = 0; i < 4; i++) part(turn + (i * Math.PI) / 2, R * 0.38, R * 0.7, R * 0.2, R * 0.2, 0xa8752a);
    part(turn, 0, R * 0.46, R * 0.46, R * 0.62, DARK);
  };

  const chain = (a, b, t, built, r, flow) => {
    d.subVectors(b, a);
    const len = d.length();
    if (len < 2) return;
    d.divideScalar(len);
    f.copy(S.cam.position).sub(a).normalize();
    s.crossVectors(f, d).normalize();
    f.crossVectors(d, s).normalize();
    face.setFromRotationMatrix(m.makeBasis(d, s, f));
    const sag = len * 0.075 + 1,
      reach = clamp(built * 1.15) * len,
      run = t * 5.5 * flow,
      pitch = Math.max(r * 0.62, len / 95),
      link = Math.ceil(len / pitch);
    const on = (x, side, out) => {
      const k = x / len;
      out.copy(a).addScaledVector(d, x).addScaledVector(s, side * r * 1.02);
      out.y -= Math.sin(k * Math.PI) * sag * (side < 0 === s.y > 0 ? 1.12 : 1);
      return out;
    };
    for (const side of [1, -1]) {
      const shift = (((run * side) % (pitch * 2)) + pitch * 2) % (pitch * 2);
      for (let i = -2; i < link; i++) {
        const x = i * pitch + shift;
        if (x < 0 || x > reach) continue;
        on(x, side, p);
        on(x + 0.5, side, n).sub(p).normalize();
        c.crossVectors(f, n).normalize();
        e.crossVectors(n, c);
        q.setFromRotationMatrix(m.makeBasis(n, c, e));
        const flat = i & 1;
        beams.push(p, q, pitch * (flat ? 1.12 : 0.92), r * (flat ? 0.24 : 0.52), r * (flat ? 0.52 : 0.24), IRON[flat], 0);
      }
    }
    sprocket(a, face, r, run / r, clamp(built * 5));
    if (built > 0.8) sprocket(p.copy(b), face, r, run / r, clamp((built - 0.8) * 6));
    // Parcels hang under the lower run and swing a little.
    const gap = 27, low = s.y > 0 ? -1 : 1, along = run * low;
    for (let i = -1; i < len / gap + 1; i++) {
      const x = i * gap + (((along % gap) + gap) % gap),
        size = Math.min(1, (x - r) / 5, (Math.min(reach, len - r) - x) / 5);
      if (size <= 0.05) continue;
      on(x, low, p);
      q.setFromAxisAngle(Z, Math.sin(t * 2.1 + i * 1.9) * 0.1).multiply(roll.setFromAxisAngle(o.set(0, 1, 0), 0.55));
      const w = r * 1.6 * size, hang = (y) => o.set(0, y, 0).applyQuaternion(q).add(p);
      beams.push(hang(-r * 0.45), q, r * 0.16, r * 0.9, r * 0.16, DARK, 0);
      beams.push(hang(-r * 0.8 - w / 2), q, w, w * 0.86, w, 0xc99a63, 0);
      beams.push(hang(-r * 0.8 - w / 2), q, w * 0.26, w * 0.9, w * 1.03, i & 1 ? 0xb8432c : 0xeadcb8, 0);
    }
  };

  return {
    begin() {
      for (const l of [beams, rays, runes]) l.begin();
    },
    end() {
      for (const l of [beams, rays, runes]) l.end();
    },
    /** `built` runs from 0 to 1 as it grows out of `a`; `flow` is 1 when goods run from `a` to `b`. */
    link(a, b, night, t, built, weight, flow) {
      if (!night) return chain(a, b, t, built, 2.5 + weight * 0.7, flow);
      const len = a.distanceTo(b);
      for (let i = 0; i < 3; i++)
        rays.push([a.x, a.y, a.z], [b.x, b.y, b.z], [len * 0.09, 1.1 + weight * 0.9, 1.25 + weight * 0.5, 1 + Math.round(len / 45)], [built, flow, 1, i]);
    },
    rune(at, r, amount, way) {
      if (amount > 0.02) runes.push([at.x, at.y, at.z, r], [amount * 1.01, way, 0]);
    },
    dispose() {
      for (const l of [rays, runes]) l.mesh.material.dispose();
    },
  };
}
