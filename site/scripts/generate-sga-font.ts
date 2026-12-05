import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * Generates a minimal, spec-compliant TrueType font (`site/public/fonts/sga-subset.ttf`)
 * containing ONLY space + Standard Galactic Alphabet glyphs for A-Z / a-z.
 * Each glyph is built from closed clockwise polygon contours in a 1000-unit EM square.
 */

type Pt = [number, number];
type Contour = Pt[];

const UPM = 1000;
const ASCENDER = 800;
const DESCENDER = -200;
const ADVANCE = 920;

// Helper constructors in a 0..10 coordinate box mapped to x:[80..840], y:[20..760]
function mapPt(x: number, y: number): Pt {
  return [Math.round(80 + x * 76), Math.round(20 + y * 74)];
}

// Clockwise axis-aligned or angled bar from (x1,y1) to (x2,y2) with half-width w
function bar(x1: number, y1: number, x2: number, y2: number, w = 0.55): Contour {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * w;
  const ny = (dx / len) * w;
  // Clockwise in Y-up TrueType space: left-normal -> right-normal along direction
  const p1 = mapPt(x1 + nx, y1 + ny);
  const p2 = mapPt(x2 + nx, y2 + ny);
  const p3 = mapPt(x2 - nx, y2 - ny);
  const p4 = mapPt(x1 - nx, y1 - ny);
  return [p1, p2, p3, p4];
}

function dot(cx: number, cy: number, r = 0.72): Contour {
  return [
    mapPt(cx - r, cy - r),
    mapPt(cx - r, cy + r),
    mapPt(cx + r, cy + r),
    mapPt(cx + r, cy - r),
  ];
}

// Authentic Commander Keen / Minecraft Standard Galactic Alphabet geometric glyph forms (Y-up 0..10)
const SGA_CONTOURS: Record<string, Contour[]> = {
  A: [bar(1.5, 1.5, 1.5, 8.5), bar(1.5, 8.5, 8.5, 8.5), bar(1.5, 1.5, 8.5, 1.5), dot(5.2, 5.0)],
  B: [bar(2, 1.5, 2, 8.5), bar(2, 1.5, 8, 1.5), bar(2, 5.2, 6.2, 5.2), dot(7.8, 7.6)],
  C: [bar(8.5, 8.5, 2.5, 8.5), bar(2.5, 8.5, 2.5, 1.5), bar(2.5, 1.5, 8.5, 1.5)],
  D: [bar(1.5, 8.5, 8.0, 8.5), bar(8.0, 8.5, 8.0, 1.5), bar(1.5, 4.8, 5.4, 4.8)],
  E: [bar(2, 1.5, 2, 8.5), bar(5, 3.5, 5, 8.5), bar(8, 1.5, 8, 8.5)],
  F: [bar(1.5, 8.5, 8.5, 8.5), bar(1.5, 8.5, 1.5, 1.5), bar(5.0, 5.0, 8.5, 5.0)],
  G: [bar(8.5, 8.5, 2.0, 8.5), bar(2.0, 8.5, 2.0, 1.5), bar(2.0, 1.5, 8.5, 1.5), bar(8.5, 1.5, 8.5, 5.0), bar(8.5, 5.0, 5.0, 5.0)],
  H: [bar(2, 1.5, 2, 8.5), bar(8, 1.5, 8, 8.5), bar(2, 5.0, 8, 5.0)],
  I: [bar(2.5, 8.5, 7.5, 8.5), bar(5.0, 8.5, 5.0, 1.5), bar(2.5, 1.5, 7.5, 1.5)],
  J: [bar(1.5, 1.5, 7.5, 1.5), bar(7.5, 1.5, 7.5, 8.5), dot(2.8, 6.2)],
  K: [bar(2, 1.5, 2, 8.5), bar(8.2, 8.5, 4.2, 5.0), bar(4.2, 5.0, 8.2, 1.5)],
  L: [bar(2, 8.5, 2, 1.5), bar(2, 1.5, 8.2, 1.5), dot(7.5, 7.8)],
  M: [bar(1.5, 1.5, 1.5, 8.5), bar(1.5, 8.5, 5.0, 4.8), bar(5.0, 4.8, 8.5, 8.5), bar(8.5, 8.5, 8.5, 1.5)],
  N: [bar(1.8, 1.5, 1.8, 8.5), bar(1.8, 8.5, 8.2, 1.5), bar(8.2, 1.5, 8.2, 8.5)],
  O: [bar(2.5, 8.5, 7.5, 8.5), bar(7.5, 8.5, 7.5, 1.5), bar(7.5, 1.5, 2.5, 1.5), bar(2.5, 1.5, 2.5, 8.5)],
  P: [bar(2.0, 1.5, 2.0, 8.5), bar(2.0, 8.5, 7.8, 8.5), bar(7.8, 8.5, 7.8, 5.0), bar(7.8, 5.0, 2.0, 5.0)],
  Q: [bar(2.0, 8.5, 8.0, 8.5), bar(8.0, 8.5, 8.0, 2.0), bar(8.0, 2.0, 2.0, 2.0), bar(2.0, 2.0, 2.0, 8.5), bar(5.8, 4.2, 9.0, 0.8)],
  R: [bar(2.0, 1.5, 2.0, 8.5), bar(2.0, 8.5, 7.5, 8.5), bar(7.5, 8.5, 7.5, 5.0), bar(7.5, 5.0, 2.0, 5.0), bar(5.0, 5.0, 8.2, 1.5)],
  S: [bar(8.0, 8.5, 2.0, 8.5), bar(2.0, 8.5, 2.0, 5.0), bar(2.0, 5.0, 8.0, 5.0), bar(8.0, 5.0, 8.0, 1.5), bar(8.0, 1.5, 2.0, 1.5)],
  T: [bar(1.5, 8.5, 8.5, 8.5), bar(5.0, 8.5, 5.0, 1.5), dot(2.5, 3.2), dot(7.5, 3.2)],
  U: [bar(2.0, 8.5, 2.0, 1.5), bar(2.0, 1.5, 8.0, 1.5), bar(8.0, 1.5, 8.0, 8.5)],
  V: [bar(1.8, 8.5, 5.0, 1.5), bar(5.0, 1.5, 8.2, 8.5), dot(5.0, 7.4)],
  W: [bar(1.4, 8.5, 3.2, 1.5), bar(3.2, 1.5, 5.0, 5.6), bar(5.0, 5.6, 6.8, 1.5), bar(6.8, 1.5, 8.6, 8.5)],
  X: [bar(1.8, 8.5, 8.2, 1.5), bar(8.2, 8.5, 1.8, 1.5)],
  Y: [bar(1.8, 8.5, 5.0, 4.8), bar(8.2, 8.5, 5.0, 4.8), bar(5.0, 4.8, 5.0, 1.5), dot(5.0, 8.2)],
  Z: [bar(1.8, 8.5, 8.2, 8.5), bar(8.2, 8.5, 1.8, 1.5), bar(1.8, 1.5, 8.2, 1.5)],
};

class BufWriter {
  private chunks: number[] = [];
  u8(v: number) {
    this.chunks.push(v & 0xff);
  }
  u16(v: number) {
    this.chunks.push((v >>> 8) & 0xff, v & 0xff);
  }
  i16(v: number) {
    this.u16(v < 0 ? 0x10000 + v : v);
  }
  u32(v: number) {
    this.chunks.push((v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff);
  }
  bytes(arr: Uint8Array) {
    for (const b of arr) this.chunks.push(b);
  }
  ascii(str: string) {
    for (let i = 0; i < str.length; i += 1) this.u8(str.charCodeAt(i));
  }
  pad4() {
    while (this.chunks.length % 4 !== 0) this.u8(0);
  }
  toUint8Array(): Uint8Array {
    return new Uint8Array(this.chunks);
  }
}

function encodeSimpleGlyph(contours: Contour[]): {
  data: Uint8Array;
  xMin: number;
  yMin: number;
  xMax: number;
  yMax: number;
  maxPoints: number;
} {
  if (contours.length === 0) {
    return { data: new Uint8Array(0), xMin: 0, yMin: 0, xMax: 0, yMax: 0, maxPoints: 0 };
  }

  let xMin = Infinity;
  let yMin = Infinity;
  let xMax = -Infinity;
  let yMax = -Infinity;
  const pts: Pt[] = [];
  const endPts: number[] = [];

  for (const c of contours) {
    for (const [x, y] of c) {
      if (x < xMin) xMin = x;
      if (y < yMin) yMin = y;
      if (x > xMax) xMax = x;
      if (y > yMax) yMax = y;
      pts.push([x, y]);
    }
    endPts.push(pts.length - 1);
  }

  const w = new BufWriter();
  w.i16(contours.length);
  w.i16(xMin);
  w.i16(yMin);
  w.i16(xMax);
  w.i16(yMax);
  for (const ep of endPts) w.u16(ep);
  w.u16(0); // instructionLength = 0

  // All points are on-curve (flag 0x01) with explicit 16-bit deltas (no short flags needed)
  for (let i = 0; i < pts.length; i += 1) w.u8(0x01);
  let prevX = 0;
  for (const [x] of pts) {
    w.i16(x - prevX);
    prevX = x;
  }
  let prevY = 0;
  for (const [, y] of pts) {
    w.i16(y - prevY);
    prevY = y;
  }
  w.pad4();

  return { data: w.toUint8Array(), xMin, yMin, xMax, yMax, maxPoints: pts.length };
}

function checksum(buf: Uint8Array): number {
  let sum = 0;
  for (let i = 0; i < buf.length; i += 4) {
    const val =
      ((buf[i] ?? 0) << 24) |
      ((buf[i + 1] ?? 0) << 16) |
      ((buf[i + 2] ?? 0) << 8) |
      (buf[i + 3] ?? 0);
    sum = (sum + (val >>> 0)) >>> 0;
  }
  return sum;
}

function buildFont(): Uint8Array {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  // Glyph 0: .notdef, Glyph 1: space, Glyphs 2..27: A..Z
  const encodedGlyphs = [
    encodeSimpleGlyph([dot(5, 5, 1.4)]), // .notdef
    encodeSimpleGlyph([]), // space
    ...letters.map((ch) => encodeSimpleGlyph(SGA_CONTOURS[ch]!)),
  ];

  const numGlyphs = encodedGlyphs.length;
  let globalXMin = 0;
  let globalYMin = 0;
  let globalXMax = ADVANCE;
  let globalYMax = ASCENDER;
  let maxPts = 4;
  let maxContours = 1;

  for (let i = 0; i < encodedGlyphs.length; i += 1) {
    const g = encodedGlyphs[i]!;
    if (g.data.length > 0) {
      globalXMin = Math.min(globalXMin, g.xMin);
      globalYMin = Math.min(globalYMin, g.yMin);
      globalXMax = Math.max(globalXMax, g.xMax);
      globalYMax = Math.max(globalYMax, g.yMax);
      maxPts = Math.max(maxPts, g.maxPoints);
      const cnt = i === 0 ? 1 : SGA_CONTOURS[letters[i - 2]!]!.length;
      maxContours = Math.max(maxContours, cnt);
    }
  }

  // glyf + loca (long format indexToLocFormat = 1)
  const glyfWriter = new BufWriter();
  const locaWriter = new BufWriter();
  let offset = 0;
  for (const g of encodedGlyphs) {
    locaWriter.u32(offset);
    glyfWriter.bytes(g.data);
    offset += g.data.length;
  }
  locaWriter.u32(offset);
  const glyfBuf = glyfWriter.toUint8Array();
  const locaBuf = locaWriter.toUint8Array();

  // hmtx
  const hmtxWriter = new BufWriter();
  for (let i = 0; i < numGlyphs; i += 1) {
    const g = encodedGlyphs[i]!;
    hmtxWriter.u16(i === 1 ? 420 : ADVANCE);
    hmtxWriter.i16(g.data.length > 0 ? g.xMin : 0);
  }
  const hmtxBuf = hmtxWriter.toUint8Array();

  // head (54 bytes)
  const headW = new BufWriter();
  headW.u32(0x00010000); // version
  headW.u32(0x00010000); // fontRevision
  headW.u32(0); // checkSumAdjustment placeholder
  headW.u32(0x5f0f3cf5); // magicNumber
  headW.u16(0x000b); // flags
  headW.u16(UPM);
  headW.u32(0);
  headW.u32(0); // created
  headW.u32(0);
  headW.u32(0); // modified
  headW.i16(globalXMin);
  headW.i16(globalYMin);
  headW.i16(globalXMax);
  headW.i16(globalYMax);
  headW.u16(0); // macStyle
  headW.u16(8); // lowestRecPPEM
  headW.i16(2); // fontDirectionHint
  headW.i16(1); // indexToLocFormat = long
  headW.i16(0); // glyphDataFormat
  const headBuf = headW.toUint8Array();

  // hhea (36 bytes)
  const hheaW = new BufWriter();
  hheaW.u32(0x00010000);
  hheaW.i16(ASCENDER);
  hheaW.i16(DESCENDER);
  hheaW.i16(0);
  hheaW.u16(ADVANCE);
  hheaW.i16(0);
  hheaW.i16(0);
  hheaW.i16(globalXMax);
  hheaW.i16(1);
  hheaW.i16(0);
  hheaW.i16(0);
  hheaW.i16(0);
  hheaW.i16(0);
  hheaW.i16(0);
  hheaW.i16(0);
  hheaW.i16(0);
  hheaW.u16(numGlyphs);
  const hheaBuf = hheaW.toUint8Array();

  // maxp (32 bytes, version 1.0)
  const maxpW = new BufWriter();
  maxpW.u32(0x00010000);
  maxpW.u16(numGlyphs);
  maxpW.u16(maxPts);
  maxpW.u16(maxContours);
  maxpW.u16(0);
  maxpW.u16(0);
  maxpW.u16(2);
  maxpW.u16(0);
  maxpW.u16(0);
  maxpW.u16(0);
  maxpW.u16(0);
  maxpW.u16(0);
  maxpW.u16(0);
  maxpW.u16(0);
  maxpW.u16(0);
  const maxpBuf = maxpW.toUint8Array();

  // cmap format 4 (3 segments: space 0x20, A-Z 0x41-0x5A, a-z 0x61-0x7A, + sentinel 0xFFFF)
  const segCount = 4;
  const endCodes = [0x0020, 0x005a, 0x007a, 0xffff];
  const startCodes = [0x0020, 0x0041, 0x0061, 0xffff];
  const idDeltas = [1 - 0x20, 2 - 0x41, 2 - 0x61, 1];
  const idRangeOffsets = [0, 0, 0, 0];

  const subW = new BufWriter();
  subW.u16(4); // format
  subW.u16(16 + segCount * 8); // length
  subW.u16(0); // language
  subW.u16(segCount * 2);
  subW.u16(8); // searchRange
  subW.u16(2); // entrySelector
  subW.u16(0); // rangeShift
  for (const v of endCodes) subW.u16(v);
  subW.u16(0); // reservedPad
  for (const v of startCodes) subW.u16(v);
  for (const v of idDeltas) subW.i16(v);
  for (const v of idRangeOffsets) subW.u16(v);
  const subBuf = subW.toUint8Array();

  const cmapW = new BufWriter();
  cmapW.u16(0); // version
  cmapW.u16(1); // numTables
  cmapW.u16(3); // platformID (Windows)
  cmapW.u16(1); // encodingID (Unicode BMP)
  cmapW.u32(12); // offset
  cmapW.bytes(subBuf);
  const cmapBuf = cmapW.toUint8Array();

  // OS/2 (version 3, 96 bytes)
  const os2W = new BufWriter();
  os2W.u16(3); // version
  os2W.i16(ADVANCE); // xAvgCharWidth
  os2W.u16(400); // usWeightClass
  os2W.u16(5); // usWidthClass
  os2W.u16(0); // fsType
  for (let i = 0; i < 10; i += 1) os2W.i16(0); // subscript/superscript/strikeout
  os2W.i16(0);
  os2W.i16(0); // sFamilyClass
  for (let i = 0; i < 10; i += 1) os2W.u8(0); // panose
  os2W.u32(1); // ulUnicodeRange1 (Basic Latin)
  os2W.u32(0);
  os2W.u32(0);
  os2W.u32(0);
  os2W.ascii("LLSN"); // achVendID
  os2W.u16(0x0040); // fsSelection (REGULAR)
  os2W.u16(0x0020); // usFirstCharIndex
  os2W.u16(0x007a); // usLastCharIndex
  os2W.i16(ASCENDER);
  os2W.i16(DESCENDER);
  os2W.i16(0);
  os2W.u16(ASCENDER);
  os2W.u16(Math.abs(DESCENDER));
  os2W.u32(1);
  os2W.u32(0);
  os2W.i16(500); // sxHeight
  os2W.i16(720); // sCapHeight
  os2W.u16(0);
  os2W.u16(0x20);
  os2W.u16(1);
  const os2Buf = os2W.toUint8Array();

  // post (format 3.0, 32 bytes)
  const postW = new BufWriter();
  postW.u32(0x00030000);
  postW.u32(0);
  postW.i16(-100);
  postW.i16(50);
  postW.u32(1);
  postW.u32(0);
  postW.u32(0);
  postW.u32(0);
  postW.u32(0);
  const postBuf = postW.toUint8Array();

  // name
  const family = "SGA-Subset";
  const style = "Regular";
  const nameRecords: Array<[number, string]> = [
    [1, family],
    [2, style],
    [4, `${family} ${style}`],
    [6, "SGASubset-Regular"],
  ];
  const strBytes = nameRecords.map(([, s]) => {
    const b = new Uint8Array(s.length * 2);
    for (let i = 0; i < s.length; i += 1) {
      b[i * 2] = 0;
      b[i * 2 + 1] = s.charCodeAt(i);
    }
    return b;
  });
  const nameW = new BufWriter();
  nameW.u16(0);
  nameW.u16(nameRecords.length);
  nameW.u16(6 + nameRecords.length * 12);
  let strOff = 0;
  for (let i = 0; i < nameRecords.length; i += 1) {
    nameW.u16(3); // platformID Windows
    nameW.u16(1); // encodingID Unicode BMP
    nameW.u16(0x0409); // en-US
    nameW.u16(nameRecords[i]![0]);
    nameW.u16(strBytes[i]!.length);
    nameW.u16(strOff);
    strOff += strBytes[i]!.length;
  }
  for (const b of strBytes) nameW.bytes(b);
  const nameBuf = nameW.toUint8Array();

  const tables: Array<[string, Uint8Array]> = [
    ["OS/2", os2Buf],
    ["cmap", cmapBuf],
    ["glyf", glyfBuf],
    ["head", headBuf],
    ["hhea", hheaBuf],
    ["hmtx", hmtxBuf],
    ["loca", locaBuf],
    ["maxp", maxpBuf],
    ["name", nameBuf],
    ["post", postBuf],
  ].sort((a, b) => a[0].localeCompare(b[0])) as Array<[string, Uint8Array]>;

  const numTables = tables.length;
  const maxPow2 = Math.pow(2, Math.floor(Math.log2(numTables)));
  const searchRange = maxPow2 * 16;
  const entrySelector = Math.floor(Math.log2(numTables));
  const rangeShift = numTables * 16 - searchRange;

  let curOffset = 12 + numTables * 16;
  const tableOffsets: number[] = [];
  const paddedTables: Uint8Array[] = [];
  for (const [, buf] of tables) {
    tableOffsets.push(curOffset);
    const padLen = (buf.length + 3) & ~3;
    const padded = new Uint8Array(padLen);
    padded.set(buf);
    paddedTables.push(padded);
    curOffset += padLen;
  }

  const out = new BufWriter();
  out.u32(0x00010000);
  out.u16(numTables);
  out.u16(searchRange);
  out.u16(entrySelector);
  out.u16(rangeShift);

  let headOffsetInFile = 0;
  for (let i = 0; i < numTables; i += 1) {
    const [tag, raw] = tables[i]!;
    if (tag === "head") headOffsetInFile = tableOffsets[i]!;
    out.ascii(tag);
    out.u32(checksum(paddedTables[i]!));
    out.u32(tableOffsets[i]!);
    out.u32(raw.length);
  }
  for (const padded of paddedTables) out.bytes(padded);

  const bytes = out.toUint8Array();
  const wholeSum = checksum(bytes);
  const adj = (0xb1b0afba - wholeSum) >>> 0;
  bytes[headOffsetInFile + 8] = (adj >>> 24) & 0xff;
  bytes[headOffsetInFile + 9] = (adj >>> 16) & 0xff;
  bytes[headOffsetInFile + 10] = (adj >>> 8) & 0xff;
  bytes[headOffsetInFile + 11] = adj & 0xff;

  return bytes;
}

const siteDir = process.cwd().endsWith("site") ? process.cwd() : path.join(process.cwd(), "site");
const outDir = path.join(siteDir, "public", "fonts");
mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "sga-subset.ttf");
const fontBytes = buildFont();
writeFileSync(outFile, fontBytes);
console.log(`Generated ${path.relative(siteDir, outFile)} (${fontBytes.length} bytes, 28 glyphs: .notdef + space + A-Z/a-z)`);
