// The changelog's mineshaft. The page scrolls; this keeps a camera, a lamp and a lift level with it.
import { hash } from "./voxels.js";
import { createStage, clamp, toward } from "./stage.js";
import { forge } from "./forge.js";

export const VOXEL = 8; // page pixels per block on the wall

/** @type {typeof import("./shaft").createShaft} */
export function createShaft(canvas, { night, still, onFrame }) {
  const S = createStage(canvas, { fov: 50, shadowSize: 256 }),
    { THREE, scene, cam, U } = S,
    dust = S.swarm(700),
    bits = [];
  let layers = [],
    meshes = new Map(),
    isNight = night,
    isStill = still,
    round = 0,
    scroll = 0,
    speed = 0,
    line = 0,
    pointer = null,
    dead = false,
    sway = 0;
  const lift = new THREE.Group(),
    torch = new THREE.Vector3(),
    aim = new THREE.Vector3();
  scene.add(lift);

  const hang = () => {
    const want = isNight;
    forge({ kind: "cage", night: want }).then((d) => {
      if (dead || want !== isNight || !d) return;
      lift.children[0]?.geometry.dispose();
      lift.clear();
      const m = new THREE.Mesh(S.geometry(d), S.voxels);
      m.position.set(-0.5, -11, -0.5);
      lift.add(m);
      S.wake();
    }, () => {});
  };
  hang();

  const clear = () => {
    round++;
    for (const m of meshes.values())
      if (m) {
        scene.remove(m);
        m.geometry.dispose();
      }
    meshes = new Map();
  };
  /** Only the ground near the lift exists. */
  const dig = (top, bottom) => {
    const mine = round;
    layers.forEach((l, i) => {
      const near = l.top < bottom + 500 && l.top + l.h > top - 500;
      if (near && !meshes.has(i)) {
        meshes.set(i, null);
        forge({ kind: "layer", index: i, ground: l.ground, w: Math.ceil(S.W / VOXEL), h: l.h / VOXEL, ores: l.ores, holes: l.holes, night: isNight, last: i === layers.length - 1 }).then((d) => {
          if (dead || mine !== round || !d) return;
          const m = new THREE.Mesh(S.geometry(d), S.voxels);
          m.position.y = -(l.top + l.h) / VOXEL;
          meshes.set(i, m);
          scene.add(m);
          S.wake();
        }, () => {});
      } else if (!near && meshes.get(i)) {
        scene.remove(meshes.get(i));
        meshes.get(i).geometry.dispose();
        meshes.delete(i);
      }
    });
  };

  const chip = (x, y, z, n, colours, power) => {
    for (let i = 0; i < n && bits.length < 260; i++)
      bits.push({ x, y, z: z + Math.random() * 3, vx: (Math.random() - 0.5) * power, vy: Math.random() * power * 0.7, vz: 6 + Math.random() * power * 0.5, s: 0.5 + Math.random() * 1.1, c: colours[i % colours.length], r: Math.random() * 6, age: 0 });
  };

  S.loop((dt) => {
    const to = onFrame();
    speed = toward(speed, clamp((to - scroll) / Math.max(dt, 0.008), -3000, 3000), 8, dt);
    const jumped = Math.abs(to - scroll) > 1400;
    scroll = to;
    const mid = scroll - line + S.H / 2, // page pixel at the middle of the canvas, 0 = top of the ground
      t = U.uTime.value;
    dig(mid - S.H / 2, mid + S.H / 2);

    cam.position.set(S.W / 2 / VOXEL, -mid / VOXEL, S.focal / VOXEL);
    cam.rotation.set(0, 0, 0);

    // Daylight only reaches the first few layers.
    S.light(+isNight);
    const day = clamp(1 - (scroll - 60) / 620) ** 1.6;
    U.uSun.value.multiplyScalar(day * 0.8);
    U.uSky.value.multiplyScalar(0.16 + day * 0.84);
    U.uGround.value.multiplyScalar(0.2 + day * 0.8);

    const small = clamp(S.W / 640, 0.62, 1),
      x = (S.W * 0.83) / VOXEL,
      y = -(scroll + 16) / VOXEL;
    sway = isStill ? 0 : toward(sway, clamp(speed / 9000, -0.2, 0.2), 3, dt);
    lift.position.set(x, y - (isStill ? 0 : speed / 900), 17);
    lift.scale.setScalar(0.82 * small);
    lift.rotation.set(0.06, 0.5 + (isStill ? 0 : Math.sin(t * 0.7) * 0.18), sway + (isStill ? 0 : Math.sin(t * 1.1) * 0.025));

    if (pointer) aim.set(pointer[0] / VOXEL, -(mid - S.H / 2 + pointer[1]) / VOXEL, 15);
    else aim.set(x - 16, y - 4, 20);
    if (isStill || jumped) torch.copy(aim);
    else torch.lerp(aim, 1 - Math.exp(-9 * dt));
    U.uTorch.value.copy(torch);
    const flicker = isStill || isNight ? 1 : 0.94 + 0.06 * Math.sin(t * 11) * Math.sin(t * 7.3);
    const power = (0.55 + (1 - day) * 2.5) * flicker;
    if (isNight) U.uTorchCol.value.setRGB(0.55 * power, 1.5 * power, 1.45 * power);
    else U.uTorchCol.value.setRGB(1.9 * power, 1.28 * power, 0.72 * power);

    dust.begin();
    // The rope, all the way up out of sight.
    for (let i = 0; i < 90; i++) {
      const h = lift.position.y + (10 + i * 1.5) * small,
        lean = -sway * (10 + i * 1.5) * Math.max(0, 1 - i / 60);
      if (h > cam.position.y + S.H / VOXEL) break;
      dust.push(x + lean, h, 17, isNight ? 0.55 : 0.8, isNight ? 0x7ff0dc : i & 1 ? 0x565c64 : 0x7f878e, isNight ? 0.5 + 0.4 * Math.sin(i * 0.6 - t * 4) : 0, isNight ? i : (i & 1) * 0.7);
    }
    // Motes hanging in the lamplight.
    for (let i = 0; i < 46; i++) {
      const span = (S.H / VOXEL) * 1.3,
        py = cam.position.y + span / 2 - ((hash(i, 1, 1) * span + (isStill ? 0 : t * (0.6 + hash(i, 2, 1))) + -cam.position.y * 0.35) % span + span) % span;
      dust.push(hash(i, 3, 1) * (S.W / VOXEL), py, 8 + hash(i, 4, 1) * 26, 0.22 + hash(i, 5, 1) * 0.25, isNight ? 0x9df5e2 : 0xe8d3a4, isNight ? 0.7 : 0.18, i + t);
    }
    if (Math.abs(speed) > 900 && !isStill) chip(Math.random() * (S.W / VOXEL), cam.position.y + S.H / 2 / VOXEL, 6, 1, isNight ? [0x3b545c, 0x4fd3cb] : [0x7d5839, 0x958a77], 8);
    for (let i = bits.length; i--; ) {
      const b = bits[i];
      b.age += dt;
      b.vy -= 70 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;
      if (b.age > 1.3) bits.splice(i, 1);
      else dust.push(b.x, b.y, b.z, b.s * Math.min(1, (1.3 - b.age) * 3), b.c, 0, b.r + b.age * 7);
    }
    dust.end();
    S.render(null);
    return bits.length > 0 || Math.abs(speed) > 1;
  });

  return {
    lay(next, focusLine) {
      S.resize();
      clear();
      layers = next;
      line = focusLine;
      S.wake();
    },
    pointer(at) {
      pointer = at;
      S.wake();
    },
    /** Knock some bits off the wall at a point on the canvas. */
    knock(x, y, colour) {
      if (isStill) return;
      chip(x / VOXEL, -(scroll - line + y) / VOXEL, 4, 16, colour ? [colour, colour, 0xffffff] : isNight ? [0x456068, 0x2f5a5c, 0x4fd3cb] : [0x8a6442, 0x958a77, 0x7d776d], 34);
      S.wake();
    },
    wake: S.wake,
    night(on) {
      if (on === isNight) return;
      isNight = on;
      clear();
      hang();
      S.wake();
    },
    still(on) {
      isStill = on;
      S.still(on);
    },
    dispose() {
      dead = true;
      S.dispose();
    },
  };
}
