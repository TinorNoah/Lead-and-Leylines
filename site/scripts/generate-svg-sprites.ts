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
  // Tileable subtle mineral speckle + micro-pitting noise (grayscale + alpha)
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
    raw[rowStart] = 0; // filter None
    for (let x = 0; x < size; x += 1) {
      const fine = hash2d(x, y);
      const coarse =
        (hash2d(Math.floor(x / 2), Math.floor(y / 2)) +
          hash2d(Math.floor(x / 4), Math.floor(y / 4))) *
        0.5;
      const val = fine * 0.65 + coarse * 0.35;
      const gray = Math.round(115 + (val - 0.5) * 95);
      const alpha = Math.round(14 + Math.abs(val - 0.5) * 34);
      const idx = rowStart + 1 + x * 2;
      raw[idx] = Math.max(0, Math.min(255, gray));
      raw[idx + 1] = Math.max(0, Math.min(255, alpha));
    }
  }

  const ihdr = new Uint8Array(13);
  const ihdrDv = new DataView(ihdr.buffer);
  ihdrDv.setUint32(0, size, false);
  ihdrDv.setUint32(4, size, false);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 4; // color type 4 = grayscale + alpha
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
// 2. Runestone Conduit 30 Hand-Crafted Groove Templates (5 per school x 6)
//    Stage viewBox: 0 0 260 132. Crystal socket center: (130, 56).
// ---------------------------------------------------------------------------
type GrooveDef = {
  side: "left" | "right";
  portIndex: number; // 0..3
  portY: number;
  d: string;
  length: number;
};

type RunestoneTemplate = {
  id: string;
  school: LeylineSchool;
  variant: number;
  leftGrooves: GrooveDef[];
  rightGrooves: GrooveDef[];
  addonExitD: string;
  addonExitLen: number;
  coreCrackD: string;
  haloRingD: string;
};

const CX = 130;
const CY = 56;
const PORT_YS = [22, 44, 68, 90] as const;

// Numerical path length approximation for M/L/Q/C SVG paths (accurate within <0.5px)
function estimatePathLength(d: string): number {
  const tokens = d.match(/[MLQC]|-?\d+(?:\.\d+)?/g) ?? [];
  let i = 0;
  let cmd = "";
  let cx = 0;
  let cy = 0;
  let total = 0;

  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    const tk = tokens[i]!;
    if (/^[MLQC]$/.test(tk)) {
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
    } else {
      i += 1;
    }
  }
  return round2(total);
}

function buildSchoolGroove(
  school: LeylineSchool,
  variant: number,
  side: "left" | "right",
  portIdx: number,
): GrooveDef {
  const py = PORT_YS[portIdx]!;
  const sx = side === "left" ? 2 : 258;
  const dir = side === "left" ? 1 : -1;
  const vShift = (variant - 2) * 3.5;

  let d = "";
  if (school === "Arcana") {
    // Spiral volute curves looping cleanly around the crystal horizon
    const c1x = round2(sx + dir * (38 + variant * 4));
    const c1y = round2(py + (portIdx < 2 ? -10 : 12) + vShift * 0.4);
    const midX = round2(CX - dir * (44 + portIdx * 4));
    const midY = round2(CY + (portIdx < 2 ? -22 : 24) - variant * 1.5);
    const c2x = round2(CX - dir * (14 + portIdx * 3));
    const c2y = round2(CY + (portIdx % 2 === 0 ? -18 : 20));
    d = `M ${sx} ${py} C ${c1x} ${c1y} ${midX} ${midY} ${CX - dir * 24} ${round2(CY + (portIdx - 1.5) * 8)} Q ${c2x} ${c2y} ${CX} ${CY}`;
  } else if (school === "Craft") {
    // Angular 45-degree alchemical circuit conduits
    const elbow1 = round2(30 + portIdx * 11 + variant * 3);
    const x1 = round2(sx + dir * elbow1);
    const stepY = round2(CY + (portIdx - 1.5) * 11 + vShift * 0.35);
    const x2 = round2(x1 + dir * Math.abs(stepY - py) * 0.72);
    const x3 = round2(CX - dir * (22 + portIdx * 3));
    d = `M ${sx} ${py} L ${x1} ${py} L ${x2} ${stepY} L ${x3} ${stepY} L ${CX} ${CY}`;
  } else if (school === "Realms") {
    // River delta branching & meandering confluence paths
    const mx1 = round2(sx + dir * (34 + portIdx * 7));
    const my1 = round2(py + Math.sin(portIdx + variant) * 9);
    const mx2 = round2(CX - dir * (42 - variant * 3));
    const my2 = round2(CY + (portIdx - 1.5) * 9);
    d = `M ${sx} ${py} Q ${mx1} ${my1} ${round2((sx + CX) / 2)} ${round2((py + CY) / 2 + vShift * 0.4)} Q ${mx2} ${my2} ${CX} ${CY}`;
  } else if (school === "Relics") {
    // Reliquary architectural frame with stepped sanctuary arches
    const frameX = round2(sx + dir * (26 + portIdx * 8 + variant * 2.5));
    const archY = round2(portIdx < 2 ? 14 + portIdx * 10 : 102 - (portIdx - 2) * 10);
    const innerX = round2(CX - dir * (30 + (3 - portIdx) * 4));
    d = `M ${sx} ${py} L ${frameX} ${py} L ${frameX} ${archY} L ${innerX} ${archY} Q ${CX - dir * 16} ${round2((archY + CY) / 2)} ${CX} ${CY}`;
  } else if (school === "Wild") {
    // Organic spreading root tendrils
    const w1x = round2(sx + dir * (28 + variant * 4));
    const w1y = round2(py + (portIdx % 2 === 0 ? 11 : -10));
    const w2x = round2(CX - dir * (48 - portIdx * 4));
    const w2y = round2(CY + (portIdx - 1.5) * 14 + vShift * 0.5);
    d = `M ${sx} ${py} C ${w1x} ${w1y} ${w2x} ${w2y} ${CX} ${CY}`;
  } else {
    // Lore (libraries): sparse geometric ledger lines, crisp and calm
    const lx = round2(sx + dir * (44 + portIdx * 8 + variant * 2));
    d = `M ${sx} ${py} L ${lx} ${py} L ${CX} ${CY}`;
  }

  return {
    side,
    portIndex: portIdx,
    portY: py,
    d,
    length: estimatePathLength(d),
  };
}

function buildTemplates(): RunestoneTemplate[] {
  const out: RunestoneTemplate[] = [];
  for (const school of SCHOOLS) {
    for (let variant = 0; variant < 5; variant += 1) {
      const leftGrooves = [0, 1, 2, 3].map((p) => buildSchoolGroove(school, variant, "left", p));
      const rightGrooves = [0, 1, 2, 3].map((p) => buildSchoolGroove(school, variant, "right", p));
      const addonExitD = `M ${CX} ${CY + 24} L ${CX} ${102} L ${round2(CX + (variant - 2) * 8)} 130`;
      const coreCrackD = `M ${CX - 26} ${CY - 12} L ${CX - 10} ${CY - 4} M ${CX + 12} ${CY + 4} L ${CX + 28} ${CY + 14} M ${CX - 8} ${CY + 22} L ${CX + 6} ${CY + 34}`;
      const haloRingD = `M ${CX - 34} ${CY} A 34 34 0 1 0 ${CX + 34} ${CY} A 34 34 0 1 0 ${CX - 34} ${CY}`;
      out.push({
        id: `${school.toLowerCase()}-${variant}`,
        school,
        variant,
        leftGrooves,
        rightGrooves,
        addonExitD,
        addonExitLen: estimatePathLength(addonExitD),
        coreCrackD,
        haloRingD,
      });
    }
  }
  return out;
}

type CrystalShape = {
  school: LeylineSchool;
  outerPoints: string;
  innerPoints: string;
  facetLines: string[];
  miniPoints: string;
};

const CRYSTAL_SHAPES: Record<LeylineSchool, CrystalShape> = {
  Arcana: {
    school: "Arcana",
    outerPoints: "50,4 82,24 82,76 50,96 18,76 18,24",
    innerPoints: "50,15 72,30 72,70 50,85 28,70 28,30",
    facetLines: ["M50 4 V15 M82 24 L72 30 M82 76 L72 70 M50 96 V85 M18 76 L28 70 M18 24 L28 30"],
    miniPoints: "12,2 20,7 20,17 12,22 4,17 4,7",
  },
  Craft: {
    school: "Craft",
    outerPoints: "30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30",
    innerPoints: "34,17 66,17 83,34 83,66 66,83 34,83 17,66 17,34",
    facetLines: ["M30 6 L34 17 M70 6 L66 17 M94 30 L83 34 M94 70 L83 66 M70 94 L66 83 M30 94 L34 83 M6 70 L17 66 M6 30 L17 34"],
    miniPoints: "7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7",
  },
  Realms: {
    school: "Realms",
    outerPoints: "50,3 88,40 50,97 12,40",
    innerPoints: "50,16 74,41 50,82 26,41",
    facetLines: ["M50 3 V16 M88 40 H74 M50 97 V82 M12 40 H26"],
    miniPoints: "12,2 22,10 12,22 2,10",
  },
  Relics: {
    school: "Relics",
    outerPoints: "50,4 86,28 74,82 50,96 26,82 14,28",
    innerPoints: "50,16 73,33 65,74 50,84 35,74 27,33",
    facetLines: ["M50 4 V16 M86 28 L73 33 M74 82 L65 74 M50 96 V84 M26 82 L35 74 M14 28 L27 33"],
    miniPoints: "12,2 21,8 18,19 12,22 6,19 3,8",
  },
  Wild: {
    school: "Wild",
    outerPoints: "50,4 78,28 84,64 50,96 16,64 22,28",
    innerPoints: "50,17 69,34 73,60 50,83 27,60 31,34",
    facetLines: ["M50 4 V17 M78 28 L69 34 M84 64 L73 60 M50 96 V83 M16 64 L27 60 M22 28 L31 34"],
    miniPoints: "12,2 19,8 20,16 12,22 4,16 5,8",
  },
  Lore: {
    school: "Lore",
    outerPoints: "24,8 76,8 88,50 76,92 24,92 12,50",
    innerPoints: "30,19 70,19 77,50 70,81 30,81 23,50",
    facetLines: ["M24 8 L30 19 M76 8 L70 19 M88 50 H77 M76 92 L70 81 M24 92 L30 81 M12 50 H23"],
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
    "export type RunestoneGroove = {",
    '  side: "left" | "right";',
    "  portIndex: number;",
    "  portY: number;",
    "  d: string;",
    "  length: number;",
    "};",
    "",
    "export type RunestoneTemplate = {",
    "  id: string;",
    "  school: LeylineSchool;",
    "  variant: number;",
    "  leftGrooves: readonly RunestoneGroove[];",
    "  rightGrooves: readonly RunestoneGroove[];",
    "  addonExitD: string;",
    "  addonExitLen: number;",
    "  coreCrackD: string;",
    "  haloRingD: string;",
    "};",
    "",
    "export type CrystalShape = {",
    "  school: LeylineSchool;",
    "  outerPoints: string;",
    "  innerPoints: string;",
    "  facetLines: readonly string[];",
    "  miniPoints: string;",
    "};",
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
    `Generated public/textures/stone-grain.png (${pngBytes.length}B), ${templates.length} Runestone templates, and ${gearDefs.length} gear symbols.`,
  );
}

main();
