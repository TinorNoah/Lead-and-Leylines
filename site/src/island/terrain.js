import { M, hash, noise, mix } from "./voxels.js";
export const BASE = -18; // y of the ley ground; lead ground is y=0
export const RING = { x: 58, y: -9, r: 17 };
export const coast = (a) =>
  50 + 2.2 * Math.sin(3 * a + 1) + 1.4 * Math.sin(5 * a + 2) + 1.2 * Math.sin(11 * a);
export const trackR = (a) => {
  let d = a;
  if (d > Math.PI) d -= 2 * Math.PI;
  return 43 - 9.5 * Math.exp(-((d / 0.44) ** 2));
};
export const inPads = (pads, x, w, m = 0) =>
  pads.some((p) => x >= p[0] - m && x <= p[2] + m && w >= p[1] - m && w <= p[3] + m);

// Lead side footprints [x0,w0,x1,w1]
export const LEAD_PADS = [
  [-27, -21, 5, 7],
  [-21, -36, 9, -24],
  [-36, 10, -12, 26],
  [-10, 8, 11, 28],
  [13, 10, 33, 27],
  [10, -27, 32, -11],
  [13, -9, 31, 7],
  [-10, 29, 14, 40],
  [-40, -6, -28, 8],
];

export function buildRock(g) {
  const ores = [
    [0xd9a441, 0.015],
    [0xb4623a, 0.012],
    [0x2b2a2c, 0.02],
    [0xc9c2b4, 0.012],
  ];
  const cry = [0x5fe0cf, 0x3fb6b8, 0x9df5e2];
  const veins = [];
  for (let x = -57; x <= 57; x++)
    for (let z = -57; z <= 57; z++) {
      const r = Math.hypot(x, z),
        a = Math.atan2(z, x),
        R = coast(a);
      if (r > R + 2) continue;
      if (Math.hypot(x - RING.x, 0) < 40 && Math.abs(z) < 24) {
        /* notch handled per voxel */
      }
      for (let y = 0; y >= BASE; y--) {
        const t = -y / -BASE;
        const inset =
          4.6 * Math.sin(Math.PI * t) +
          (noise(x * 0.16, y * 0.22, z * 0.16) - 0.5) * 7 * Math.sin(Math.PI * Math.min(1, t * 1.02 + 0.01)) +
          (noise(x * 0.5, y * 0.12, z * 0.5) - 0.5) * 2.4;
        if (r > R - (y === 0 || y === BASE ? 0 : inset)) continue;
        if (Math.hypot(x - RING.x, y - RING.y, z) < 14.6) continue;
        const wob = (noise(x * 0.09, 3, z * 0.09) - 0.5) * 5 + (hash(x, y, z) - 0.5) * 1.3,
          d = -y + wob;
        let c,
          m = 0;
        if (y === 0) c = 0x8f9a4c;
        else if (d < 4) c = [0x8a6442, 0x7d5839, 0x946d49][Math.floor(hash(x, y, z) * 3)];
        else if (d < 7.5) c = [0xa09580, 0x958a77, 0xaaa08b][Math.floor(hash(x, y >> 1, z) * 3)];
        else if (d < 10) c = [0x7d776d, 0x736d65][Math.floor(hash(x, y, z) * 2)];
        else if (d < 13.5) c = [0x4a5159, 0x414850, 0x535b62][Math.floor(hash(x, y, z >> 1) * 3)];
        else c = [0x27474c, 0x2c5152, 0x213d45][Math.floor(hash(x, y, z) * 3)];
        if (d > 4 && d < 10) {
          const n = noise(x * 0.3 + 40, y * 0.3, z * 0.3),
            h = hash(x + 9, y, z);
          if (n > 0.74 && h < 0.6) {
            c = ores[0][0];
            m = M.metal;
          } else if (n < 0.2 && h < 0.6) c = ores[1][0];
          else if (h > 0.985) c = ores[2][0];
        }
        if (d >= 10.5 && y > BASE && noise(x * 0.24, y * 0.3 + 20, z * 0.24) > 0.76) {
          c = cry[Math.floor(hash(x, y, z) * 3)];
          m = M.lamp;
          if (hash(z, x, y) < 0.06) veins.push([x, y, z]);
        }
        g.put(x, y, z, c, m, 128);
        if (!m) g.put(x, y, z, mix(c, hash(x, y, z) > 0.5 ? 0xffffff : 0, 0.05 * hash(y, z, x)), 0, 128);
      }
    }
  // light from exposed crystal veins
  for (const [x, y, z] of veins)
    for (const d of [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
    ])
      if (!g.get(x + d[0], y, z + d[2])) g.light(x + d[0], y, z + d[2], 0x5fe0cf, 0.55);
}
