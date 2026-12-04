import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

type ThemeKey = "lead-light" | "lead-dark" | "leyline-light" | "leyline-dark";

type TokenMap = Record<string, string>;

const THEME_LABELS: Record<ThemeKey, string> = {
  "lead-light": "Lead Light",
  "lead-dark": "Lead Dark",
  "leyline-light": "Leylines Light",
  "leyline-dark": "Leylines Dark",
};

function parseCssBlock(css: string, selectorHeader: string): TokenMap {
  const escaped = selectorHeader.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`${escaped}[^{]*\\{([\\s\\S]*?)\\n\\}`, "m");
  const match = re.exec(css);
  if (!match?.[1]) {
    throw new Error(`Could not locate CSS block for selector: ${selectorHeader}`);
  }
  const out: TokenMap = {};
  const lineRe = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let m: RegExpExecArray | null;
  while ((m = lineRe.exec(match[1])) !== null) {
    out[m[1]!] = m[2]!.trim();
  }
  return out;
}

function parseHex(color: string): [number, number, number] | null {
  const trimmed = color.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed)) {
    return [
      Number.parseInt(trimmed.slice(1, 3), 16),
      Number.parseInt(trimmed.slice(3, 5), 16),
      Number.parseInt(trimmed.slice(5, 7), 16),
    ];
  }
  if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
    return [
      Number.parseInt(trimmed[1]! + trimmed[1]!, 16),
      Number.parseInt(trimmed[2]! + trimmed[2]!, 16),
      Number.parseInt(trimmed[3]! + trimmed[3]!, 16),
    ];
  }
  return null;
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const lin = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0]! + 0.7152 * lin[1]! + 0.0722 * lin[2]!;
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const fg = parseHex(fgHex);
  const bg = parseHex(bgHex);
  if (!fg || !bg) {
    throw new Error(`Expected hex colors, got fg=${fgHex}, bg=${bgHex}`);
  }
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

type CheckSpec = {
  pair: string;
  fgVar: string;
  bgVar: string;
  minRatio: number;
  kind: "AA text (4.5:1)" | "AA UI/large (3.0:1)";
};

const BASE_CHECKS: CheckSpec[] = [
  { pair: "ink on bg", fgVar: "--ink", bgVar: "--bg", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "ink on surface", fgVar: "--ink", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "ink-muted on bg", fgVar: "--ink-muted", bgVar: "--bg", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "ink-muted on surface", fgVar: "--ink-muted", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "accent-text on bg", fgVar: "--accent-text", bgVar: "--bg", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "accent-text on surface", fgVar: "--accent-text", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "accent-contrast on accent", fgVar: "--accent-contrast", bgVar: "--accent", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "accent UI on surface", fgVar: "--accent", bgVar: "--surface", minRatio: 3.0, kind: "AA UI/large (3.0:1)" },
  { pair: "mode-secondary-text on surface", fgVar: "--mode-secondary-text", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "mode-secondary UI on surface", fgVar: "--mode-secondary", bgVar: "--surface", minRatio: 3.0, kind: "AA UI/large (3.0:1)" },
  { pair: "mode-signal-text on surface", fgVar: "--mode-signal-text", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "mode-signal UI on surface", fgVar: "--mode-signal", bgVar: "--surface", minRatio: 3.0, kind: "AA UI/large (3.0:1)" },
  { pair: "metal UI on surface", fgVar: "--metal", bgVar: "--surface", minRatio: 3.0, kind: "AA UI/large (3.0:1)" },
  { pair: "rarity-core UI on surface", fgVar: "--rarity-core", bgVar: "--surface", minRatio: 3.0, kind: "AA UI/large (3.0:1)" },
];

const SCHOOL_CHECKS: CheckSpec[] = [
  { pair: "school-arcana on surface", fgVar: "--school-arcana", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "school-craft on surface", fgVar: "--school-craft", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "school-realms on surface", fgVar: "--school-realms", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "school-relics on surface", fgVar: "--school-relics", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "school-wild on surface", fgVar: "--school-wild", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
  { pair: "school-lore on surface", fgVar: "--school-lore", bgVar: "--surface", minRatio: 4.5, kind: "AA text (4.5:1)" },
];

function main() {
  const siteDir = process.cwd().endsWith("site") ? process.cwd() : path.join(process.cwd(), "site");
  const repoRoot = path.dirname(siteDir);
  const cssPath = path.join(siteDir, "src", "app", "globals.css");
  const css = readFileSync(cssPath, "utf8");

  const leadLight = parseCssBlock(css, "/* TOKEN_BLOCK:lead-light */");
  const leadDark = parseCssBlock(css, "/* TOKEN_BLOCK:lead-dark */");
  const leyLight = {
    ...leadLight,
    ...parseCssBlock(css, "/* TOKEN_BLOCK:leyline-light */"),
  };
  const leyDark = {
    ...leadDark,
    ...parseCssBlock(css, "/* TOKEN_BLOCK:leyline-dark */"),
  };

  const themes: Record<ThemeKey, TokenMap> = {
    "lead-light": leadLight,
    "lead-dark": leadDark,
    "leyline-light": leyLight,
    "leyline-dark": leyDark,
  };

  const rows: string[] = [
    "# Pass 5 WCAG AA Contrast Report",
    "",
    `Checked against \`${path.relative(repoRoot, cssPath)}\` across all 4 \`mode × theme\` token sets.`,
    "",
    "| Mode × Theme | Pair | Foreground | Background | Ratio | Threshold | Status |",
    "|---|---|---|---|---:|---|---|",
  ];

  let failures = 0;
  let total = 0;

  for (const key of Object.keys(themes) as ThemeKey[]) {
    const map = themes[key];
    const checks = [...BASE_CHECKS, ...SCHOOL_CHECKS];
    for (const chk of checks) {
      const fg = map[chk.fgVar];
      const bg = map[chk.bgVar];
      if (!fg || !bg) {
        failures += 1;
        rows.push(`| ${THEME_LABELS[key]} | ${chk.pair} | \`${fg ?? "MISSING"}\` | \`${bg ?? "MISSING"}\` | 0.00:1 | ${chk.kind} | FAIL (missing) |`);
        continue;
      }
      total += 1;
      const ratio = contrastRatio(fg, bg);
      const pass = ratio >= chk.minRatio;
      if (!pass) failures += 1;
      rows.push(
        `| ${THEME_LABELS[key]} | ${chk.pair} (\`${chk.fgVar}\` / \`${chk.bgVar}\`) | \`${fg}\` | \`${bg}\` | **${ratio.toFixed(2)}:1** | ${chk.kind} | ${pass ? "PASS" : "FAIL"} |`,
      );
    }
  }

  rows.push("", `**Summary:** ${total - failures}/${total} pairs passed WCAG AA (${failures} failures).`, "");

  const reportDir = path.join(repoRoot, "docs", "screens", "pass-5");
  mkdirSync(reportDir, { recursive: true });
  const reportPath = path.join(reportDir, "contrast-report.md");
  writeFileSync(reportPath, rows.join("\n"), "utf8");

  console.log(`Contrast check: ${total - failures}/${total} passed, ${failures} failed -> ${path.relative(repoRoot, reportPath)}`);
  if (failures > 0) {
    for (const line of rows) {
      if (line.includes("| FAIL")) console.error(line);
    }
    process.exit(1);
  }
}

main();
