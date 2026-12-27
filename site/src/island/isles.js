// The mods page sky: every category's island, live, laid out where the page puts its buttons.
// The same scene with one island in it is what stands behind an open mod.
import { hash } from "./voxels.js";
import { createStage, clamp, ease, toward } from "./stage.js";
import { forge } from "./forge.js";
import { createLinks } from "./links.js";

const TILT = 0.42, // the camera looks down this much, like the still pictures
  YAW = -0.58,
  BOX = 32, // voxels across a still picture
  MIDDLE = 3.7, // height of the picture's centre on the island
  FOV = 28,
  MOST = 7; // links drawn from one island

/** @type {typeof import("./isles").createIsles} */
export function createIsles(canvas, { night, still, onFrame, onLive }) {
  const S = createStage(canvas, { fov: FOV }),
    { THREE, scene, cam } = S,
    V = (x, y, z) => new THREE.Vector3(x, y, z),
    q = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -TILT),
    back = q.clone().invert(),
    right = V(1, 0, 0);
  cam.quaternion.copy(q);
  const cubes = S.swarm(1500),
    ties = createLinks(S),
    isles = new Map();
  let nightNow = night ? 1 : 0,
    isNight = night,
    isStill = still,
    hover = "",
    held = false,
    pan = 0,
    panTo = 0,
    panMax = 0,
    panV = 0,
    elastic = 0,
    lookX = 0,
    lookY = 0,
    seeX = 0,
    seeY = 0,
    links = [],
    refDepth = 300,
    focus = null, // { slug, x, y, size }
    fly = null,
    dead = false,
    zoom = 0; // 0 in the sky, 1 landed
  const at = V(0, 0, 0),
    tmp = V(0, 0, 0),
    tmp2 = V(0, 0, 0),
    clouds = [];

  // A point on the page (pixels) at a distance, seen from a camera at the origin.
  const place = (x, y, d, out = V(0, 0, 0)) => out.set(((x - S.W / 2) * d) / S.focal, ((S.H / 2 - y) * d) / S.focal, -d).applyQuaternion(q);
  const depthOf = (size) => (BOX * S.focal) / size;

  const load = (isle) => {
    const want = isNight;
    if (isle.night === want) return;
    isle.night = want;
    forge({ kind: "islet", slug: isle.slug, night: want }).then(
      (data) => {
        if (dead || isle.night !== want || isles.get(isle.slug) !== isle || !data) return;
        const old = isle.mesh.geometry;
        isle.mesh.geometry = S.geometry(data);
        old.dispose();
        if (!isle.live) {
          isle.live = true;
          isle.group.visible = true;
          onLive(isle.slug);
        }
        S.wake();
      },
      () => {}, // the still picture stays
    );
  };

  /** Where the camera has to be for the current goal. */
  const goal = (out) => {
    const isle = focus && isles.get(focus.slug);
    if (!isle) return out.set(0, 0, 0).addScaledVector(right, ((pan + elastic) * refDepth) / S.focal);
    place(focus.x, focus.y, depthOf(focus.size), tmp);
    out.copy(isle.pos).sub(tmp);
    out.y += MIDDLE;
    return out;
  };
  const go = (seconds) => {
    fly = isStill || !seconds ? null : { from: at.clone(), t: 0, seconds };
    if (!fly) goal(at);
    S.wake();
  };

  const project = (slug, x = 0, y = MIDDLE, z = 0) => {
    const isle = isles.get(slug);
    if (!isle) return null;
    tmp.set(x, y, z).applyAxisAngle(tmp2.set(0, 1, 0), isle.group.rotation.y).multiplyScalar(isle.group.scale.x).add(isle.group.position);
    const far = cam.position.distanceTo(isle.group.position);
    const front = cam.position.distanceTo(tmp) < far;
    tmp.sub(cam.position).applyQuaternion(back);
    const d = -tmp.z;
    return { x: S.W / 2 + (tmp.x * S.focal) / d, y: S.H / 2 - (tmp.y * S.focal) / d, size: (BOX * S.focal) / d, front, depth: d };
  };

  const strands = new Map(); // link key -> how far it has been built

  S.loop((dt) => {
    const t = S.U.uTime.value;
    nightNow = isStill ? +isNight : toward(nightNow, +isNight, 6, dt);
    if (Math.abs(nightNow - +isNight) < 0.003) nightNow = +isNight;
    S.light(nightNow);

    if (!held) {
      panTo = clamp(panTo + panV * dt, 0, panMax);
      panV *= Math.exp(-3.2 * dt);
      elastic = toward(elastic, 0, 7, dt);
    }
    pan = isStill ? panTo : toward(pan, panTo, 14, dt);
    seeX = toward(seeX, lookX, 4, dt);
    seeY = toward(seeY, lookY, 4, dt);

    const want = goal(V(0, 0, 0));
    if (fly) {
      fly.t += dt / fly.seconds;
      if (fly.t >= 1) fly = null;
      else at.lerpVectors(fly.from, want, ease(fly.t));
    }
    if (!fly) at.copy(want);
    zoom = isStill ? +!!focus : toward(zoom, +!!focus, 5, dt);
    cam.position.copy(at);
    if (!isStill) cam.position.add(tmp.set(seeX * 2.6, -seeY * 1.6, 0).applyQuaternion(q));

    const near = focus ? depthOf(focus.size) : 0;
    let moving = false;
    for (const isle of isles.values()) {
      const main = focus?.slug === isle.slug,
        up = hover === isle.slug && !main;
      isle.lift = toward(isle.lift, up ? 1 : 0, 9, dt);
      isle.want = isle.empty && !main ? 0.55 : 1;
      if (focus && !main) {
        // Step aside if it would stand between you and the island you landed on.
        const d = -tmp.copy(isle.pos).sub(want).applyQuaternion(back).z,
          x = S.W / 2 + (tmp.x * S.focal) / d,
          y = S.H / 2 - (tmp.y * S.focal) / d,
          half = (BOX * S.focal) / d / 2,
          c = focus.clear;
        // ...or behind the words about it.
        if (d < near * 1.35 || (c && x + half > c.left && x - half < c.right && y + half > c.top && y - half < c.bottom)) isle.want = 0;
      }
      if (isle.live) isle.grow = isStill ? isle.want : toward(isle.grow, isle.want, 7, dt);
      if (!isle.held) {
        const idle = main ? 0.22 : up ? 1.5 : 0;
        isle.v = toward(isle.v, isStill ? 0 : idle, main ? 1.6 : 4, dt);
        if (!main && !up && !isStill) isle.spin = toward(isle.spin, Math.round(isle.spin / 6.2832) * 6.2832, 2.2, dt);
      }
      isle.spin += isle.v * dt;
      const g = isle.group;
      g.visible = isle.live && isle.grow > 0.01;
      g.scale.setScalar(Math.max(0.001, isle.grow * (1 + isle.lift * 0.07)));
      g.rotation.y = YAW + isle.spin;
      g.position.copy(isle.pos);
      if (!isStill) g.position.y += Math.sin(t * 0.8 + isle.phase) * 0.55 + isle.lift * 2.4;
      if (Math.abs(isle.grow - isle.want) > 0.01 || Math.abs(isle.v) > 0.01 || (isle.lift > 0.01 && isle.lift < 0.99)) moving = true;
    }

    cubes.begin();
    ties.begin();
    const show = hover || focus?.slug || "",
      lit = new Map(); // island -> how awake its rune circle is
    let shown = 0;
    const top = (isle, other, out) => out.copy(isle.group.position).addScaledVector(tmp.copy(other.group.position).sub(isle.group.position).normalize(), 11.5 * isle.group.scale.x);
    links.forEach(([a, b, weight], i) => {
      const A = isles.get(a), B = isles.get(b), key = a + b;
      if (!A?.live || !B?.live || A.grow < 0.3 || B.grow < 0.3) return;
      // The strongest few: more than that is a tangle nobody can follow.
      const on = show && (a === show || b === show) && shown++ < MOST;
      const built = isStill ? +on : toward(strands.get(key) ?? 0, on ? 1 : 0, on ? 3 : 9, dt);
      strands.set(key, built);
      const flip = b === show,
        p = top(flip ? B : A, flip ? A : B, V(0, 0, 0)),
        r = top(flip ? A : B, flip ? B : A, V(0, 0, 0));
      if (built > 0.02) {
        ties.link(p, r, isNight, isStill ? 0 : t, built > 0.985 ? 1 : built, Math.min(1, weight / 14), 1);
        const [from, to] = flip ? [B, A] : [A, B];
        lit.set(from, Math.max(lit.get(from) ?? 0, clamp(built * 3)));
        lit.set(to, Math.max(lit.get(to) ?? 0, clamp(built * 4 - 3)));
      }
      else if (!isStill && !focus && i < 15) {
        // Something is always being carried between the islands that share the most mods.
        const k = (t * 0.045 + hash(i, 5, 1)) % 1.35;
        if (k < 1) {
          tmp.lerpVectors(p, r, k);
          const s = Math.min(1, k * 9, (1 - k) * 9),
            y = tmp.y + Math.sin(k * Math.PI) * 7;
          if (isNight) {
            for (let j = 0; j < 6; j++) {
              tmp.lerpVectors(p, r, Math.max(0, k - j * 0.008));
              cubes.push(tmp.x, tmp.y + Math.sin(Math.max(0, k - j * 0.008) * Math.PI) * 7, tmp.z, s * (1.3 - j * 0.2), 0x9df5e2, 0.9, j + t);
            }
          } else {
            cubes.push(tmp.x, y, tmp.z, 1.9 * s, 0xa9763f, 0, 0.3);
            for (const [x, h, w] of [[0, 4, 0], [1.5, 3.8, 0], [-1.5, 3.8, 0], [0, 3.8, 1.5], [0, 3.8, -1.5]])
              cubes.push(tmp.x + x, y + h * s, tmp.z + w, 1.6 * s, i & 1 ? 0xc8432f : 0xf0e4c4, 0, 0);
            cubes.push(tmp.x, y + 1.9 * s, tmp.z, 0.5 * s, 0x6b4a30);
          }
        }
      }
    });

    // Threads between the open mod and the mods it is linked with.
    const main = focus && isles.get(focus.slug);
    if (isNight) for (const [isle, amount] of lit) ties.rune(tmp.copy(isle.group.position), isle === main ? 19 : 17, amount * isle.group.scale.x, isle.slug === show ? 1 : -1);
    ties.end();
    // While you ask about one island, the ones it has nothing to do with step back.
    for (const isle of isles.values()) isle.fade = isStill ? +!(hover && !lit.has(isle)) : toward(isle.fade ?? 1, hover && !focus && lit.size && !lit.has(isle) ? 0 : 1, 7, dt);

    // Clouds by day, drifting lights by night.
    const wide = S.W / S.focal;
    for (const c of clouds) {
      const x = ((c.x + (isStill ? 0 : t * c.v)) % 1.6) - 0.8;
      tmp.set(x * wide * c.d, c.y * (S.H / S.focal) * c.d, -c.d).applyQuaternion(q);
      if (panMax) tmp.x += (pan * refDepth) / S.focal;
      // None of them drift right past your nose while you look at one island.
      if (focus && tmp.distanceTo(cam.position) < near * 2.4) continue;
      if (nightNow < 0.5) for (const [px, py, pz, s] of c.puffs) cubes.push(tmp.x + px, tmp.y + py, tmp.z + pz, s * (1 - nightNow * 2), 0xffffff, 0.12, 0);
      else c.puffs.slice(0, 5).forEach(([px, py, pz], i) => cubes.push(tmp.x + px * 5, tmp.y + py * 9 + Math.sin(t * 0.5 + i) * 3, tmp.z + pz * 4, (0.5 + (i % 3) * 0.35) * (nightNow * 2 - 1), 0x7ff0dc, 0.4 + 0.4 * Math.sin(t * 1.3 + i * 2), t * 0.4 + i));
    }
    cubes.end();

    S.U.uDim.value = 0.42 + zoom * 0.33;
    if (focus) S.U.uFade.value.set(near * 1.25, near * 4.2);
    else S.U.uFade.value.set(refDepth * 0.95, refDepth * 2);
    if (main && zoom > 0.55) S.render(main.group.position, 24);
    else S.render(tmp.copy(bounds.at), bounds.r);
    onFrame();
    return Boolean(fly) || held || moving || Math.abs(zoom - +!!focus) > 0.004 || nightNow !== +isNight || Math.abs(pan - panTo) > 0.3;
  });
  const bounds = { at: V(0, 0, -300), r: 200 };

  return {
    project,
    /** Boxes in canvas pixels, one per island. `extra` is how far the page's field runs past the right edge. */
    lay(spots, extra = 0) {
      S.resize();
      panMax = extra;
      panTo = pan = clamp(pan, 0, panMax);
      const depths = spots.map((s) => depthOf(s.size));
      refDepth = depths.reduce((a, b) => a + b, 0) / (depths.length || 1);
      const keep = new Set(spots.map((s) => s.slug));
      for (const [slug, isle] of isles)
        if (!keep.has(slug)) {
          scene.remove(isle.group);
          isle.mesh.geometry.dispose();
          isles.delete(slug);
        }
      const low = V(1e9, 1e9, 1e9), high = V(-1e9, -1e9, -1e9);
      spots.forEach((s, i) => {
        let isle = isles.get(s.slug);
        if (!isle) {
          const group = new THREE.Group(),
            mesh = new THREE.Mesh(new THREE.BufferGeometry(), S.voxels);
          mesh.position.set(-0.5, -0.5, -0.5);
          mesh.onBeforeRender = () => {
            S.U.uSelf.value = 0.3 + 0.7 * (isle.fade ?? 1);
            S.voxels.uniformsNeedUpdate = true;
          };
          mesh.onAfterRender = () => (S.U.uSelf.value = 1);
          group.add(mesh);
          group.visible = false;
          scene.add(group);
          isle = { slug: s.slug, group, mesh, pos: V(0, 0, 0), spin: 0, v: 0, lift: 0, grow: 1, want: 1, phase: hash(i, 2, 9) * 6.28, live: false, empty: false, held: false, night: null };
          isles.set(s.slug, isle);
        }
        // Each island sits exactly on its button when the view is slid to it.
        const own = clamp(s.x - S.W / 2, 0, panMax);
        place(s.x - own, s.y, depths[i], isle.pos);
        isle.pos.x += (own * refDepth) / S.focal;
        isle.pos.y -= MIDDLE;
        low.min(isle.pos);
        high.max(isle.pos);
      });
      if (spots.length) {
        bounds.at.addVectors(low, high).multiplyScalar(0.5);
        bounds.r = Math.max(24, low.distanceTo(high) / 2 + 14);
      }
      if (!clouds.length)
        for (let c = 0; c < 11; c++) {
          const puffs = [], w = 3 + Math.floor(hash(c, 1, 1) * 4);
          for (let x = -w; x <= w; x++) for (let y = 0; y < 2; y++) for (let z = -1; z <= 1; z++)
            if (Math.hypot(x / w, y / 1.8, z / 1.6) + hash(x + c * 9, y, z) * 0.4 < 1.05) puffs.push([x * 2.6, y * 2.6, z * 2.6, 2.62]);
          clouds.push({ x: hash(c, 4, 1) * 1.6, y: hash(c, 5, 1) * 0.9 - 0.45, v: 0.004 + hash(c, 6, 1) * 0.006, d: 330 + hash(c, 7, 1) * 420, puffs });
        }
      if (!fly) goal(at);
      const first = focus && isles.get(focus.slug);
      if (first) load(first);
      for (const isle of isles.values()) load(isle);
      S.wake();
    },
    /** Fly to one island and hold it in a box on the page, or null to go back up. */
    focus(slug, box, seconds = 1.25) {
      const next = slug ? { slug, ...box } : null,
        same = next?.slug === focus?.slug;
      focus = next;
      go(same ? 0 : seconds);
    },
    hover(slug) {
      hover = slug;
      S.wake();
    },
    look(x, y) {
      [lookX, lookY] = [x, y];
    },
    links(next) {
      links = next;
    },
    empty(slugs) {
      for (const isle of isles.values()) isle.empty = slugs.has(isle.slug);
      S.wake();
    },
    /** Slide the sky so this island is in view. */
    reveal(x) {
      panV = 0;
      panTo = clamp(x - S.W / 2, 0, panMax);
      S.wake();
    },
    grab() {
      held = true;
      panV = 0;
      const isle = focus && isles.get(focus.slug);
      if (isle) isle.held = true;
      S.wake();
    },
    pull(dx, dt) {
      const isle = focus && isles.get(focus.slug);
      if (isle) {
        isle.spin += dx * 0.011;
        isle.v = clamp((dx * 0.011) / dt, -9, 9) * 0.6 + isle.v * 0.4;
      } else {
        const to = panTo - dx;
        panTo = clamp(to, 0, panMax);
        elastic = clamp(elastic + (to - panTo) * 0.4, -110, 110);
        panV = panMax ? clamp(-dx / dt, -2600, 2600) * 0.6 + panV * 0.4 : 0;
      }
      if (isle) isle.spin %= 6.2832 * 50;
    },
    drop() {
      held = false;
      for (const isle of isles.values()) isle.held = false;
      S.wake();
    },
    night(on) {
      if (on === isNight) return;
      isNight = on;
      const first = focus && isles.get(focus.slug);
      if (first) load(first);
      for (const isle of isles.values()) load(isle);
      S.wake();
    },
    still(on) {
      isStill = on;
      S.still(on);
    },
    dispose() {
      dead = true;
      ties.dispose();
      S.dispose();
    },
  };
}
