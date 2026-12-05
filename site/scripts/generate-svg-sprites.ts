import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { deflateSync } from "node:zlib";

export type LeylineSchool = "Arcana" | "Craft" | "Realms" | "Relics" | "Wild" | "Lore";

const SCHOOLS: readonly LeylineSchool[] = [
  "Arcana",
  "Craft",
  "Realms",
  "Relics",
  "Wild",
  "Lore",
];

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

// ---------------------------------------------------------------------------
// 1. Deterministic tileable 128x128 grayscale PNG stone grain texture
// ---------------------------------------------------------------------------
function crc32(buf: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i]!;
    for (let k = 0; k < 8; k += 1) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, data.length, false);
  for (let i = 0; i < 4; i += 1) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  const crcInput = out.subarray(4, 8 + data.length);
  dv.setUint32(8 + data.length, crc32(crcInput), false);
  return out;
}

function generateStoneGrainPng(size = 128): Uint8Array {
  // Tileable subtle mineral speckle + carved stone micro-pitting noise (grayscale + alpha)
  const raw = new Uint8Array(size * (1 + size * 2));
  const hash2d = (x: number, y: number) => {
    const nx = ((x % size) + size) % size;
    const ny = ((y % size) + size) % size;
    let h = (nx * 374761393 + ny * 668265263) ^ 0x5bf03635;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 0xffffffff;
  };

  for (let y = 0; y < size; y += 1) {
    const rowStart = y * (1 + size * 2);
    raw[rowStart] = 0;
    for (let x = 0; x < size; x += 1) {
      const fine = hash2d(x, y);
      const med = hash2d(Math.floor(x / 2), Math.floor(y / 2));
      const coarse = hash2d(Math.floor(x / 4), Math.floor(y / 4));
      const val = fine * 0.52 + med * 0.28 + coarse * 0.2;
      const gray = Math.round(122 + (val - 0.5) * 110);
      const alpha = Math.round(10 + Math.abs(val - 0.5) * 36);
      const idx = rowStart + 1 + x * 2;
      raw[idx] = Math.max(0, Math.min(255, gray));
      raw[idx + 1] = Math.max(0, Math.min(255, alpha));
    }
  }

  const ihdr = new Uint8Array(13);
  const ihdrDv = new DataView(ihdr.buffer);
  ihdrDv.setUint32(0, size, false);
  ihdrDv.setUint32(4, size, false);
  ihdr[8] = 8;
  ihdr[9] = 4;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = deflateSync(raw, { level: 9 });
  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  const chunks = [
    sig,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", new Uint8Array(idat)),
    pngChunk("IEND", new Uint8Array(0)),
  ];
  const totalLen = chunks.reduce((s, c) => s + c.length, 0);
  const png = new Uint8Array(totalLen);
  let off = 0;
  for (const c of chunks) {
    png.set(c, off);
    off += c.length;
  }
  return png;
}

// ---------------------------------------------------------------------------
// 2. Runestone Conduit v2: 24 Hand-Designed School Silhouettes (6 schools x 4)
//    Stage viewBox: 0 0 260 156. Enlarged crystal center: (130, 74).
//    Zero orthogonal/90-deg routing, zero horizontal bowtie wiring.
// ---------------------------------------------------------------------------
type PerimeterPort = {
  x: number;
  y: number;
  edge: "top" | "bottom" | "left" | "right";
};

type GroovePath = {
  d: string;
  length: number;
};

type RunestoneTemplate = {
  id: string;
  school: LeylineSchool;
  variant: number;
  staticDecorD: string;
  flowGrooves: GroovePath[];
  inPorts: PerimeterPort[];
  outPorts: PerimeterPort[];
  addonExitD: string;
  addonExitLen: number;
  coreCrackD: string;
};

const CX = 130;
const CY = 74;

// Numerical path length approximation for M/L/Q/C/A SVG paths
function estimatePathLength(d: string): number {
  const tokens = d.match(/[MLQCAm]|-?\d+(?:\.\d+)?/g) ?? [];
  let i = 0;
  let cmd = "";
  let cx = 0;
  let cy = 0;
  let total = 0;

  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    const tk = tokens[i]!;
    if (/^[MLQCA]$/i.test(tk)) {
      cmd = tk;
      i += 1;
    }
    if (cmd === "M") {
      cx = num();
      cy = num();
    } else if (cmd === "L") {
      const nx = num();
      const ny = num();
      total += Math.hypot(nx - cx, ny - cy);
      cx = nx;
      cy = ny;
    } else if (cmd === "Q") {
      const qx = num();
      const qy = num();
      const nx = num();
      const ny = num();
      let px = cx;
      let py = cy;
      for (let s = 1; s <= 16; s += 1) {
        const t = s / 16;
        const u = 1 - t;
        const x = u * u * cx + 2 * u * t * qx + t * t * nx;
        const y = u * u * cy + 2 * u * t * qy + t * t * ny;
        total += Math.hypot(x - px, y - py);
        px = x;
        py = y;
      }
      cx = nx;
      cy = ny;
    } else if (cmd === "C") {
      const x1 = num();
      const y1 = num();
      const x2 = num();
      const y2 = num();
      const nx = num();
      const ny = num();
      let px = cx;
      let py = cy;
      for (let s = 1; s <= 20; s += 1) {
        const t = s / 20;
        const u = 1 - t;
        const x =
          u * u * u * cx + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * nx;
        const y =
          u * u * u * cy + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * ny;
        total += Math.hypot(x - px, y - py);
        px = x;
        py = y;
      }
      cx = nx;
      cy = ny;
    } else if (cmd === "A") {
      const rx = num();
      const ry = num();
      num(); // rot
      num(); // large
      num(); // sweep
      const nx = num();
      const ny = num();
      const chord = Math.hypot(nx - cx, ny - cy);
      total += Math.max(chord, Math.PI * (rx + ry) * 0.5);
      cx = nx;
      cy = ny;
    } else {
      i += 1;
    }
  }
  return round2(total);
}

function spiralArm(startAngle: number, rStart: number, twist: number): string {
  // Smooth multi-segment spiral winding inward into (CX, CY)
  const pts: Array<[number, number]> = [];
  const steps = 6;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const r = rStart * (1 - t * 0.88);
    const a = startAngle + twist * Math.pow(t, 0.92);
    const x = round2(CX + Math.cos(a) * r * 1.18);
    const y = round2(CY + Math.sin(a) * r * 0.72);
    pts.push([x, y]);
  }
  let d = `M ${pts[0]![0]} ${pts[0]![1]}`;
  for (let i = 1; i < pts.length; i += 1) {
    const prev = pts[i - 1]!;
    const cur = pts[i]!;
    const mx = round2((prev[0] + cur[0]) / 2);
    const my = round2((prev[1] + cur[1]) / 2);
    d += ` Q ${prev[0]} ${prev[1]} ${mx} ${my}`;
  }
  d += ` L ${CX} ${CY}`;
  return d;
}

function buildArcanaVariant(variant: number): Omit<RunestoneTemplate, "id" | "school" | "variant"> {
  const spin = variant % 2 === 0 ? 1 : -1;
  const baseRot = (variant * Math.PI) / 7;
  const armAngles = [
    baseRot + 0.18,
    baseRot + Math.PI * 0.55,
    baseRot + Math.PI * 1.05,
    baseRot + Math.PI * 1.55,
  ];
  const armPaths = armAngles.map((ang, idx) =>
    spiralArm(ang, 94 - (idx % 2) * 8, spin * (2.25 + (variant % 3) * 0.28)),
  );
  const decorSpiral = spiralArm(baseRot + Math.PI * 0.8, 72, spin * 3.1);
  const inPorts: PerimeterPort[] = [
    { x: 16 + variant * 8, y: 24, edge: "left" },
    { x: 96 + variant * 6, y: 3, edge: "top" },
    { x: 24 + variant * 6, y: 126, edge: "left" },
    { x: 64 + variant * 7, y: 153, edge: "bottom" },
  ];
  const outPorts: PerimeterPort[] = [
    { x: 172 - variant * 5, y: 3, edge: "top" },
    { x: 257, y: 42 + variant * 8, edge: "right" },
    { x: 257, y: 112 - variant * 6, edge: "right" },
    { x: 192 - variant * 7, y: 153, edge: "bottom" },
  ];

  return {
    staticDecorD: decorSpiral,
    flowGrooves: armPaths.map((d) => ({ d, length: estimatePathLength(d) })),
    inPorts,
    outPorts,
    addonExitD: `M ${CX} ${CY + 34} Q ${CX - spin * 22} 118 ${CX - spin * 14} 153`,
    addonExitLen: 82,
    coreCrackD: `M ${CX - 36} ${CY - 20} Q ${CX - 18} ${CY - 14} ${CX - 8} ${CY - 4} M ${CX + 12} ${CY + 8} Q ${CX + 26} ${CY + 18} ${CX + 42} ${CY + 24}`,
  };
}

function buildCraftVariant(variant: number): Omit<RunestoneTemplate, "id" | "school" | "variant"> {
  const outerR = 64;
  const innerR = 48;
  const triRot = ((variant * 30 - 90) * Math.PI) / 180;
  const triPts = [0, 1, 2].map((i) => {
    const a = triRot + (i * Math.PI * 2) / 3;
    return [round2(CX + Math.cos(a) * outerR), round2(CY + Math.sin(a) * outerR)] as const;
  });
  const innerTriPts = [0, 1, 2].map((i) => {
    const a = triRot + Math.PI + (i * Math.PI * 2) / 3;
    return [round2(CX + Math.cos(a) * innerR), round2(CY + Math.sin(a) * innerR)] as const;
  });

  const outerCircleD = `M ${CX - outerR} ${CY} A ${outerR} ${outerR} 0 1 0 ${CX + outerR} ${CY} A ${outerR} ${outerR} 0 1 0 ${CX - outerR} ${CY}`;
  const innerCircleD = `M ${CX - innerR} ${CY} A ${innerR} ${innerR} 0 1 0 ${CX + innerR} ${CY} A ${innerR} ${innerR} 0 1 0 ${CX - innerR} ${CY}`;
  const triD = `M ${triPts[0]![0]} ${triPts[0]![1]} L ${triPts[1]![0]} ${triPts[1]![1]} L ${triPts[2]![0]} ${triPts[2]![1]} L ${triPts[0]![0]} ${triPts[0]![1]}`;
  const innerTriD =
    variant >= 2
      ? ` M ${innerTriPts[0]![0]} ${innerTriPts[0]![1]} L ${innerTriPts[1]![0]} ${innerTriPts[1]![1]} L ${innerTriPts[2]![0]} ${innerTriPts[2]![1]} L ${innerTriPts[0]![0]} ${innerTriPts[0]![1]}`
      : "";

  // Curved perimeter arcs hugging onto the transmutation ring then into the crystal
  const flows = [
    `M 14 22 Q 48 16 ${triPts[0]![0]} ${triPts[0]![1]} Q ${round2((triPts[0]![0] + CX) / 2)} ${round2((triPts[0]![1] + CY) / 2 - 8)} ${CX} ${CY}`,
    `M 246 22 Q 212 16 ${triPts[1]![0]} ${triPts[1]![1]} Q ${round2((triPts[1]![0] + CX) / 2 + 6)} ${round2((triPts[1]![1] + CY) / 2)} ${CX} ${CY}`,
    `M 14 134 Q 52 138 ${triPts[2]![0]} ${triPts[2]![1]} Q ${round2((triPts[2]![0] + CX) / 2 - 6)} ${round2((triPts[2]![1] + CY) / 2)} ${CX} ${CY}`,
    `M 246 134 Q 208 138 ${round2(CX + outerR)} ${CY} Q ${round2(CX + 30)} ${round2(CY + 14)} ${CX} ${CY}`,
    outerCircleD,
  ];

  return {
    staticDecorD: `${innerCircleD} ${triD}${innerTriD}`,
    flowGrooves: flows.map((d) => ({ d, length: estimatePathLength(d) })),
    inPorts: [
      { x: 14, y: 22, edge: "left" },
      { x: 14, y: 134, edge: "left" },
      { x: 78 + variant * 6, y: 3, edge: "top" },
      { x: 78 + variant * 6, y: 153, edge: "bottom" },
    ],
    outPorts: [
      { x: 246, y: 22, edge: "right" },
      { x: 246, y: 134, edge: "right" },
      { x: 182 - variant * 6, y: 3, edge: "top" },
      { x: 182 - variant * 6, y: 153, edge: "bottom" },
    ],
    addonExitD: `M ${CX} ${CY + 34} Q ${CX + (variant % 2 === 0 ? 18 : -18)} 124 ${CX} 153`,
    addonExitLen: 80,
    coreCrackD: `M ${CX - 34} ${CY - 22} L ${CX - 14} ${CY - 8} M ${CX + 16} ${CY + 10} L ${CX + 34} ${CY + 24}`,
  };
}

function buildRealmsVariant(variant: number): Omit<RunestoneTemplate, "id" | "school" | "variant"> {
  const shift = (variant - 1.5) * 6;
  // River delta distributaries starting at bottom edge and flowing UPWARD into crystal
  const mouthXs = [32, 78 + shift * 0.4, 130 + shift * 0.3, 182 - shift * 0.4, 228];
  const deltaFlows = [
    `M ${mouthXs[0]} 153 C ${mouthXs[0]! + 14} 124 ${72} 112 ${96} 96 Q 112 86 ${CX} ${CY}`,
    `M ${mouthXs[1]} 153 C ${mouthXs[1]! - 8} 126 ${98} 114 ${112} 96 Q 122 86 ${CX} ${CY}`,
    `M ${mouthXs[2]} 153 C ${122 + shift} 128 ${138 - shift} 110 ${130} 94 L ${CX} ${CY}`,
    `M ${mouthXs[3]} 153 C ${mouthXs[3]! + 8} 126 ${162} 114 ${148} 96 Q 138 86 ${CX} ${CY}`,
    `M ${mouthXs[4]} 153 C ${mouthXs[4]! - 14} 124 ${188} 112 ${164} 96 Q 148 86 ${CX} ${CY}`,
  ];
  // Cross-delta oxbow braids + subtle compass horizon arc above crystal
  const braids = [
    `M 58 134 Q 98 118 116 132`,
    `M 142 128 Q 168 114 202 134`,
    `M 44 52 Q 86 24 130 22 Q 174 24 216 52`,
  ].join(" ");

  return {
    staticDecorD: braids,
    flowGrooves: deltaFlows.map((d) => ({ d, length: estimatePathLength(d) })),
    inPorts: [
      { x: mouthXs[0]!, y: 153, edge: "bottom" },
      { x: mouthXs[1]!, y: 153, edge: "bottom" },
      { x: 3, y: 108 + variant * 4, edge: "left" },
      { x: 46 + variant * 6, y: 3, edge: "top" },
    ],
    outPorts: [
      { x: mouthXs[2]!, y: 153, edge: "bottom" },
      { x: mouthXs[3]!, y: 153, edge: "bottom" },
      { x: mouthXs[4]!, y: 153, edge: "bottom" },
      { x: 257, y: 108 + variant * 4, edge: "right" },
    ],
    addonExitD: `M ${CX} ${CY + 34} C ${CX - 10} 124 ${CX + 12} 138 ${CX} 153`,
    addonExitLen: 82,
    coreCrackD: `M ${CX - 28} ${CY + 16} Q ${CX - 42} ${CY + 28} ${CX - 54} ${CY + 38} M ${CX + 26} ${CY + 16} Q ${CX + 44} ${CY + 28} ${CX + 56} ${CY + 36}`,
  };
}

function buildRelicsVariant(variant: number): Omit<RunestoneTemplate, "id" | "school" | "variant"> {
  const apexY = 8 + variant * 2;
  const span = 62 + variant * 3;
  const leftBaseX = round2(CX - span);
  const rightBaseX = round2(CX + span);

  // Gothic pointed lancet arches rising from bottom pillars to pointed cathedral apex
  const leftArch = `M ${leftBaseX} 148 C ${leftBaseX - 6} 82 ${CX - 44} 28 ${CX} ${apexY} Q ${CX} 42 ${CX} ${CY}`;
  const rightArch = `M ${rightBaseX} 148 C ${rightBaseX + 6} 82 ${CX + 44} 28 ${CX} ${apexY} Q ${CX} 42 ${CX} ${CY}`;
  const outerLeftLancet = `M 24 134 C 20 80 38 42 56 26 C 68 48 78 70 ${CX} ${CY}`;
  const outerRightLancet = `M 236 134 C 240 80 222 42 204 26 C 192 48 182 70 ${CX} ${CY}`;

  // Secondary gothic rose cusp + lancet base traceries
  const decor = [
    `M ${leftBaseX + 12} 148 C ${leftBaseX + 12} 96 ${CX - 26} 46 ${CX} ${apexY + 14}`,
    `M ${rightBaseX - 12} 148 C ${rightBaseX - 12} 96 ${CX + 26} 46 ${CX} ${apexY + 14}`,
    `M ${CX - 42} 118 Q ${CX} 140 ${CX + 42} 118`,
  ].join(" ");

  return {
    staticDecorD: decor,
    flowGrooves: [leftArch, rightArch, outerLeftLancet, outerRightLancet].map((d) => ({
      d,
      length: estimatePathLength(d),
    })),
    inPorts: [
      { x: leftBaseX, y: 153, edge: "bottom" },
      { x: 24, y: 134, edge: "bottom" },
      { x: 3, y: 68 + variant * 5, edge: "left" },
      { x: 56, y: 3, edge: "top" },
    ],
    outPorts: [
      { x: rightBaseX, y: 153, edge: "bottom" },
      { x: 236, y: 134, edge: "bottom" },
      { x: 257, y: 68 + variant * 5, edge: "right" },
      { x: 204, y: 3, edge: "top" },
    ],
    addonExitD: `M ${CX} ${CY + 34} Q ${CX} 126 ${CX} 153`,
    addonExitLen: 79,
    coreCrackD: `M ${CX} ${apexY + 6} L ${CX} ${CY - 38} M ${CX - 26} ${CY + 24} Q ${CX - 14} ${CY + 38} ${CX - 8} ${CY + 52}`,
  };
}

function buildWildVariant(variant: number): Omit<RunestoneTemplate, "id" | "school" | "variant"> {
  const w = (variant - 1.5) * 7;
  // Gnarled roots rising from bottom edge, coiling upward around and into the crystal
  const root1 = `M 28 153 C 22 118 58 104 48 68 C 40 42 74 28 ${CX - 18} 44 Q ${CX - 6} 56 ${CX} ${CY}`;
  const root2 = `M ${76 + w * 0.4} 153 C ${64} 124 ${98} 116 ${88} 88 C 80 68 ${104} 64 ${CX} ${CY}`;
  const root3 = `M ${184 - w * 0.4} 153 C ${196} 124 ${162} 116 ${172} 88 C 180 68 ${156} 64 ${CX} ${CY}`;
  const root4 = `M 232 153 C 238 118 202 104 212 68 C 220 42 186 28 ${CX + 18} 44 Q ${CX + 6} 56 ${CX} ${CY}`;

  // Curling forked offshoot tendrils
  const tendrils = [
    `M 48 92 C 26 86 18 62 34 46`,
    `M 212 92 C 234 86 242 62 226 46`,
    `M ${96 + w * 0.3} 134 Q 130 108 ${164 - w * 0.3} 134`,
    `M 88 38 Q 130 14 172 38`,
  ].join(" ");

  return {
    staticDecorD: tendrils,
    flowGrooves: [root1, root2, root3, root4].map((d) => ({
      d,
      length: estimatePathLength(d),
    })),
    inPorts: [
      { x: 28, y: 153, edge: "bottom" },
      { x: round2(76 + w * 0.4), y: 153, edge: "bottom" },
      { x: 3, y: 86 + variant * 6, edge: "left" },
      { x: 44 + variant * 8, y: 3, edge: "top" },
    ],
    outPorts: [
      { x: round2(184 - w * 0.4), y: 153, edge: "bottom" },
      { x: 232, y: 153, edge: "bottom" },
      { x: 257, y: 86 + variant * 6, edge: "right" },
      { x: 216 - variant * 8, y: 3, edge: "top" },
    ],
    addonExitD: `M ${CX} ${CY + 34} C ${CX - 14} 122 ${CX + 14} 138 ${CX} 153`,
    addonExitLen: 82,
    coreCrackD: `M ${CX - 34} ${CY + 14} C ${CX - 48} ${CY + 22} ${CX - 54} ${CY + 38} ${CX - 66} ${CY + 44}`,
  };
}

function buildLoreVariant(variant: number): Omit<RunestoneTemplate, "id" | "school" | "variant"> {
  // Scholar's tablet: sparse independent horizontal inscription rules + clean diagonal sightlines (no 90° L-bends)
  const offset = variant * 5;
  const line1 = `M 16 ${26 + offset * 0.4} L 86 ${26 + offset * 0.4}`;
  const line2 = `M 174 ${26 + offset * 0.4} L 244 ${26 + offset * 0.4}`;
  const line3 = `M 22 ${130 - offset * 0.4} L 92 ${130 - offset * 0.4}`;
  const line4 = `M 168 ${130 - offset * 0.4} L 238 ${130 - offset * 0.4}`;

  const sight1 = `M 28 ${48 + offset * 0.5} L ${CX} ${CY}`;
  const sight2 = `M 232 ${48 + offset * 0.5} L ${CX} ${CY}`;
  const sight3 = `M 38 ${112 - offset * 0.5} L ${CX} ${CY}`;
  const sight4 = `M 222 ${112 - offset * 0.5} L ${CX} ${CY}`;

  return {
    staticDecorD: [line1, line2, line3, line4].join(" "),
    flowGrooves: [sight1, sight2, sight3, sight4].map((d) => ({
      d,
      length: estimatePathLength(d),
    })),
    inPorts: [
      { x: 3, y: 48, edge: "left" },
      { x: 3, y: 112, edge: "left" },
      { x: 64 + variant * 8, y: 3, edge: "top" },
      { x: 64 + variant * 8, y: 153, edge: "bottom" },
    ],
    outPorts: [
      { x: 257, y: 48, edge: "right" },
      { x: 257, y: 112, edge: "right" },
      { x: 196 - variant * 8, y: 3, edge: "top" },
      { x: 196 - variant * 8, y: 153, edge: "bottom" },
    ],
    addonExitD: `M ${CX} ${CY + 38} L ${CX} 153`,
    addonExitLen: 41,
    coreCrackD: `M ${CX - 40} ${CY} L ${CX - 22} ${CY} M ${CX + 22} ${CY} L ${CX + 40} ${CY}`,
  };
}

function buildTemplates(): RunestoneTemplate[] {
  const out: RunestoneTemplate[] = [];
  for (const school of SCHOOLS) {
    for (let variant = 0; variant < 4; variant += 1) {
      const built =
        school === "Arcana"
          ? buildArcanaVariant(variant)
          : school === "Craft"
            ? buildCraftVariant(variant)
            : school === "Realms"
              ? buildRealmsVariant(variant)
              : school === "Relics"
                ? buildRelicsVariant(variant)
                : school === "Wild"
                  ? buildWildVariant(variant)
                  : buildLoreVariant(variant);
      out.push({
        id: `${school.toLowerCase()}-${variant}`,
        school,
        variant,
        ...built,
      });
    }
  }
  return out;
}

const SLAB_CLIP_PATHS: readonly string[] = [
  "polygon(11px 0%, calc(100% - 7px) 0%, 100% 7px, 100% calc(100% - 11px), calc(100% - 11px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 11px)",
  "polygon(7px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 7px), calc(100% - 7px) 100%, 11px 100%, 0% calc(100% - 11px), 0% 7px)",
  "polygon(9px 0%, calc(100% - 9px) 0%, 100% 9px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 7px 100%, 0% calc(100% - 7px), 0% 9px)",
  "polygon(6px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 9px), calc(100% - 9px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 6px)",
];

type CrystalShape = {
  school: LeylineSchool;
  outerPoints: string;
  innerPoints: string;
  crownPoints: string;
  pavilionPoints: string;
  facetLines: string[];
  miniPoints: string;
};

const CRYSTAL_SHAPES: Record<LeylineSchool, CrystalShape> = {
  Arcana: {
    school: "Arcana",
    outerPoints: "50,2 91,24 91,76 50,98 9,76 9,24",
    innerPoints: "50,15 79,30 79,70 50,85 21,70 21,30",
    crownPoints: "50,2 91,24 79,30 50,15 21,30 9,24",
    pavilionPoints: "9,76 21,70 50,85 79,70 91,76 50,98",
    facetLines: ["M50 2 V15 M91 24 L79 30 M91 76 L79 70 M50 98 V85 M9 76 L21 70 M9 24 L21 30"],
    miniPoints: "12,2 20,7 20,17 12,22 4,17 4,7",
  },
  Craft: {
    school: "Craft",
    outerPoints: "28,4 72,4 96,28 96,72 72,96 28,96 4,72 4,28",
    innerPoints: "32,16 68,16 84,32 84,68 68,84 32,84 16,68 16,32",
    crownPoints: "28,4 72,4 96,28 84,32 68,16 32,16 16,32 4,28",
    pavilionPoints: "4,72 16,68 32,84 68,84 84,68 96,72 72,96 28,96",
    facetLines: ["M28 4 L32 16 M72 4 L68 16 M96 28 L84 32 M96 72 L84 68 M72 96 L68 84 M28 96 L32 84 M4 72 L16 68 M4 28 L16 32"],
    miniPoints: "7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7",
  },
  Realms: {
    school: "Realms",
    outerPoints: "50,2 98,50 50,98 2,50",
    innerPoints: "50,14 86,50 50,86 14,50",
    crownPoints: "50,2 98,50 86,50 50,14 14,50 2,50",
    pavilionPoints: "2,50 14,50 50,86 86,50 98,50 50,98",
    facetLines: ["M50 2 V14 M98 50 H86 M50 98 V86 M2 50 H14"],
    miniPoints: "12,2 22,10 12,22 2,10",
  },
  Relics: {
    school: "Relics",
    outerPoints: "50,2 93,24 83,82 50,98 17,82 7,24",
    innerPoints: "50,15 80,31 73,74 50,86 27,74 20,31",
    crownPoints: "50,2 93,24 80,31 50,15 20,31 7,24",
    pavilionPoints: "17,82 27,74 50,86 73,74 83,82 50,98",
    facetLines: ["M50 2 V15 M93 24 L80 31 M83 82 L73 74 M50 98 V86 M17 82 L27 74 M7 24 L20 31"],
    miniPoints: "12,2 21,8 18,19 12,22 6,19 3,8",
  },
  Wild: {
    school: "Wild",
    outerPoints: "50,2 88,22 93,68 50,98 7,68 12,22",
    innerPoints: "50,15 77,30 81,64 50,85 19,64 23,30",
    crownPoints: "50,2 88,22 77,30 50,15 23,30 12,22",
    pavilionPoints: "7,68 19,64 50,85 81,64 93,68 50,98",
    facetLines: ["M50 2 V15 M88 22 L77 30 M93 68 L81 64 M50 98 V85 M7 68 L19 64 M12 22 L23 30"],
    miniPoints: "12,2 19,8 20,16 12,22 4,16 5,8",
  },
  Lore: {
    school: "Lore",
    outerPoints: "22,6 78,6 95,50 78,94 22,94 5,50",
    innerPoints: "28,18 72,18 83,50 72,82 28,82 17,50",
    crownPoints: "22,6 78,6 95,50 83,50 72,18 28,18 17,50 5,50",
    pavilionPoints: "5,50 17,50 28,82 72,82 83,50 95,50 78,94 22,94",
    facetLines: ["M22 6 L28 18 M78 6 L72 18 M95 50 H83 M78 94 L72 82 M22 94 L28 82 M5 50 H17"],
    miniPoints: "6,3 18,3 22,12 18,21 6,21 2,12",
  },
};

// ---------------------------------------------------------------------------
// 3. Lead Precomputed Involute Gear Paths (tooth counts: 8, 10, 12, 14, 16)
// ---------------------------------------------------------------------------
function buildSpurGearPath(teeth: number, moduleSize = 2.5): {
  teeth: number;
  pitchR: number;
  boreR: number;
  path: string;
} {
  const pitchR = (moduleSize * teeth) / 2;
  const outerR = pitchR + 0.85 * moduleSize;
  const rootR = Math.max(3, pitchR - 1.05 * moduleSize);
  const segs: string[] = [];

  for (let i = 0; i < teeth; i += 1) {
    const baseAngle = (i / teeth) * Math.PI * 2;
    const step = (Math.PI * 2) / teeth;

    const a0 = baseAngle;
    const a1 = baseAngle + step * 0.16;
    const a2 = baseAngle + step * 0.28;
    const a3 = baseAngle + step * 0.56;
    const a4 = baseAngle + step * 0.68;

    segs.push(`${i === 0 ? "M" : "L"}${round2(rootR * Math.cos(a0))} ${round2(rootR * Math.sin(a0))}`);
    segs.push(`L${round2(rootR * Math.cos(a1))} ${round2(rootR * Math.sin(a1))}`);
    segs.push(`L${round2(outerR * Math.cos(a2))} ${round2(outerR * Math.sin(a2))}`);
    segs.push(`L${round2(outerR * Math.cos(a3))} ${round2(outerR * Math.sin(a3))}`);
    segs.push(`L${round2(rootR * Math.cos(a4))} ${round2(rootR * Math.sin(a4))}`);
  }
  segs.push("Z");
  return {
    teeth,
    pitchR: round2(pitchR),
    boreR: round2(pitchR * 0.34),
    path: segs.join(" "),
  };
}

function main() {
  const siteDir = process.cwd().endsWith("site") ? process.cwd() : path.join(process.cwd(), "site");

  // 1. Stone grain PNG
  const texturesDir = path.join(siteDir, "public", "textures");
  mkdirSync(texturesDir, { recursive: true });
  const pngBytes = generateStoneGrainPng(128);
  writeFileSync(path.join(texturesDir, "stone-grain.png"), pngBytes);

  // 2. Runestone templates TS
  const templates = buildTemplates();
  const dataDir = path.join(siteDir, "src", "data");
  mkdirSync(dataDir, { recursive: true });

  const rsSource = [
    "// Auto-generated by site/scripts/generate-svg-sprites.ts. Run `bun run gen:sprites` to update.",
    'import type { LeylineSchool } from "@/lib/modMeta";',
    "",
    "export type PerimeterPort = {",
    "  x: number;",
    "  y: number;",
    '  edge: "top" | "bottom" | "left" | "right";',
    "};",
    "",
    "export type GroovePath = {",
    "  d: string;",
    "  length: number;",
    "};",
    "",
    "export type RunestoneTemplate = {",
    "  id: string;",
    "  school: LeylineSchool;",
    "  variant: number;",
    "  staticDecorD: string;",
    "  flowGrooves: readonly GroovePath[];",
    "  inPorts: readonly PerimeterPort[];",
    "  outPorts: readonly PerimeterPort[];",
    "  addonExitD: string;",
    "  addonExitLen: number;",
    "  coreCrackD: string;",
    "};",
    "",
    "export type CrystalShape = {",
    "  school: LeylineSchool;",
    "  outerPoints: string;",
    "  innerPoints: string;",
    "  crownPoints: string;",
    "  pavilionPoints: string;",
    "  facetLines: readonly string[];",
    "  miniPoints: string;",
    "};",
    "",
    `export const SLAB_CLIP_PATHS: readonly string[] = ${JSON.stringify(SLAB_CLIP_PATHS, null, 2)};`,
    "",
    `export const RUNESTONE_TEMPLATES: readonly RunestoneTemplate[] = ${JSON.stringify(templates, null, 2)};`,
    "",
    `export const RUNESTONE_CRYSTALS: Record<LeylineSchool, CrystalShape> = ${JSON.stringify(CRYSTAL_SHAPES, null, 2)};`,
    "",
    "const BY_SCHOOL = new Map<LeylineSchool, RunestoneTemplate[]>();",
    "for (const tpl of RUNESTONE_TEMPLATES) {",
    "  const list = BY_SCHOOL.get(tpl.school) ?? [];",
    "  list.push(tpl);",
    "  BY_SCHOOL.set(tpl.school, list);",
    "}",
    "",
    "export function getRunestoneTemplate(school: LeylineSchool, seed: number): RunestoneTemplate {",
    "  const list = BY_SCHOOL.get(school) ?? RUNESTONE_TEMPLATES;",
    "  return list[(seed >>> 0) % list.length]!;",
    "}",
    "",
    "export function getSlabClipPath(seed: number): string {",
    "  return SLAB_CLIP_PATHS[(seed >>> 0) % SLAB_CLIP_PATHS.length]!;",
    "}",
    "",
  ].join("\n");
  writeFileSync(path.join(dataDir, "runestone-templates.ts"), rsSource, "utf8");

  // 3. Lead precomputed spur gear paths
  const gearDefs = [8, 10, 12, 14, 16].map((z) => buildSpurGearPath(z));
  const gearSource = [
    "// Auto-generated by site/scripts/generate-svg-sprites.ts.",
    "export type GearSpriteDef = { teeth: number; pitchR: number; boreR: number; path: string };",
    `export const GEAR_SPRITE_DEFS: readonly GearSpriteDef[] = ${JSON.stringify(gearDefs, null, 2)};`,
    "",
  ].join("\n");
  writeFileSync(path.join(dataDir, "gear-sprite-paths.ts"), gearSource, "utf8");

  console.log(
    `Generated public/textures/stone-grain.png (${pngBytes.length}B), ${templates.length} Runestone v2 templates, and ${gearDefs.length} gear symbols.`,
  );
}

main();
