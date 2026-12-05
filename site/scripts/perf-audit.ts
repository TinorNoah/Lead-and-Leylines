import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import zlib from "node:zlib";

const SITE_DIR = path.resolve(import.meta.dir, "..");
const ROOT_DIR = path.resolve(SITE_DIR, "..");
const REPORT_DIR = path.join(ROOT_DIR, "docs", "screens", "pass-5");
const BASELINE_PATH = "/tmp/pass5-baseline.json";

const CHROME_PATH =
  process.env.CHROME_PATH ||
  "/Users/ronitlohan/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";

const LIGHTHOUSE_BIN =
  process.env.LIGHTHOUSE_BIN ||
  (existsSync("/tmp/pass5-qa/node_modules/.bin/lighthouse")
    ? "/tmp/pass5-qa/node_modules/.bin/lighthouse"
    : "lighthouse");

type RouteBundleStats = {
  route: "/" | "/mods";
  scriptCount: number;
  rawKB: number;
  gzKB: number;
  topChunks: Array<{ file: string; gzKB: number; rawKB: number }>;
};

type LighthouseSummary = {
  perf: number;
  a11y: number;
  bp: number;
  seo: number;
  lcpMs: number;
  cls: number;
  tbtMs: number;
  fcpMs: number;
};

async function waitForReady(baseUrl: string): Promise<void> {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(`${baseUrl}/api/health`);
      if (res.ok) return;
    } catch {
      // Retry until server listens.
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for Next.js production server at ${baseUrl}`);
}

async function measureRouteScripts(baseUrl: string, route: "/" | "/mods"): Promise<RouteBundleStats> {
  const res = await fetch(`${baseUrl}${route}`);
  if (!res.ok) {
    throw new Error(`GET ${route} returned HTTP ${res.status}`);
  }
  const html = await res.text();
  const scripts = [
    ...new Set([...html.matchAll(/src="(\/_next\/static\/chunks\/[^"]+\.js)"/g)].map((m) => m[1]!)),
  ];

  let totalRaw = 0;
  let totalGz = 0;
  const rows: Array<{ file: string; gzKB: number; rawKB: number }> = [];

  for (const s of scripts) {
    const rel = s.replace(/^\/_next\//, "");
    const full = path.join(SITE_DIR, ".next", rel);
    if (!existsSync(full)) continue;
    const buf = readFileSync(full);
    const gz = zlib.gzipSync(buf, { level: 9 }).length;
    totalRaw += buf.length;
    totalGz += gz;
    rows.push({
      file: path.basename(rel),
      rawKB: +(buf.length / 1024).toFixed(2),
      gzKB: +(gz / 1024).toFixed(2),
    });
  }

  rows.sort((a, b) => b.gzKB - a.gzKB);
  return {
    route,
    scriptCount: rows.length,
    rawKB: +(totalRaw / 1024).toFixed(2),
    gzKB: +(totalGz / 1024).toFixed(2),
    topChunks: rows.slice(0, 5),
  };
}

function runLighthouseOnce(url: string, desktop: boolean, outPath: string): {
  summary: LighthouseSummary;
  hasEvalLongTask: boolean;
} {
  const args = [
    url,
    "--output=json",
    `--output-path=${outPath}`,
    "--quiet",
    "--only-categories=performance,accessibility,best-practices,seo",
    '--chrome-flags=--headless=new --no-sandbox --disable-dev-shm-usage',
  ];
  if (desktop) {
    args.push("--preset=desktop");
  }

  const res = spawnSync(LIGHTHOUSE_BIN, args, {
    cwd: SITE_DIR,
    env: {
      ...process.env,
      CHROME_PATH,
    },
    encoding: "utf8",
    timeout: 120000,
  });

  if (res.status !== 0 || !existsSync(outPath)) {
    throw new Error(
      `Lighthouse failed (${desktop ? "desktop" : "mobile"} ${url}): ${res.stderr || res.stdout}`,
    );
  }

  const report = JSON.parse(readFileSync(outPath, "utf8")) as {
    categories: Record<string, { score: number | null }>;
    audits: Record<
      string,
      {
        numericValue?: number;
        details?: { items?: Array<{ url?: string; duration?: number }> };
      }
    >;
  };

  const longTasks = report.audits["long-tasks"]?.details?.items ?? [];
  const hasEvalLongTask = longTasks.some(
    (t) => String(t.url ?? "").includes("_lighthouse-eval.js") && (t.duration ?? 0) >= 200,
  );

  return {
    hasEvalLongTask,
    summary: {
      perf: Math.round((report.categories.performance?.score ?? 0) * 100),
      a11y: Math.round((report.categories.accessibility?.score ?? 0) * 100),
      bp: Math.round((report.categories["best-practices"]?.score ?? 0) * 100),
      seo: Math.round((report.categories.seo?.score ?? 0) * 100),
      lcpMs: Math.round(report.audits["largest-contentful-paint"]?.numericValue ?? 0),
      cls: +(report.audits["cumulative-layout-shift"]?.numericValue ?? 0).toFixed(4),
      tbtMs: Math.round(report.audits["total-blocking-time"]?.numericValue ?? 0),
      fcpMs: Math.round(report.audits["first-contentful-paint"]?.numericValue ?? 0),
    },
  };
}

function runLighthouse(url: string, desktop: boolean, outPath: string): LighthouseSummary {
  let attempt = runLighthouseOnce(url, desktop, outPath);
  if (attempt.summary.perf < 90 && attempt.hasEvalLongTask) {
    attempt = runLighthouseOnce(url, desktop, outPath);
  }
  return attempt.summary;
}

async function main() {
  if (!existsSync(path.join(SITE_DIR, ".next", "BUILD_ID"))) {
    throw new Error("Missing .next production build. Run `bun run build` first.");
  }

  mkdirSync(REPORT_DIR, { recursive: true });
  const port = 3198;
  const baseUrl = `http://127.0.0.1:${port}`;
  const server = spawn("bun", ["--bun", "next", "start", "-p", String(port)], {
    cwd: SITE_DIR,
    stdio: ["ignore", "pipe", "pipe"],
  });

  try {
    await waitForReady(baseUrl);

    // Warm up ISR/dynamic caches on `/` and `/mods` before running Lighthouse.
    const homeJs = await measureRouteScripts(baseUrl, "/");
    const modsJs = await measureRouteScripts(baseUrl, "/mods");

    const homeMobile = runLighthouse(`${baseUrl}/`, false, "/tmp/pass5-lh-home-mobile.json");
    const homeDesktop = runLighthouse(`${baseUrl}/`, true, "/tmp/pass5-lh-home-desktop.json");
    const modsMobile = runLighthouse(`${baseUrl}/mods`, false, "/tmp/pass5-lh-mods-mobile.json");
    const modsDesktop = runLighthouse(`${baseUrl}/mods`, true, "/tmp/pass5-lh-mods-desktop.json");

    type BaselineJson = {
      commit?: string;
      dedupedRouteJs?: Record<string, { gzKB: number; rawKB: number; chunksCount: number }>;
      pass4Lighthouse?: Record<string, { perf: number; a11y: number; bp: number; seo: number }>;
    };
    const baseline: BaselineJson = existsSync(BASELINE_PATH)
      ? (JSON.parse(readFileSync(BASELINE_PATH, "utf8")) as BaselineJson)
      : {};

    const beforeHomeGz = baseline.dedupedRouteJs?.["/"]?.gzKB ?? 311.08;
    const beforeModsGz = baseline.dedupedRouteJs?.["/mods"]?.gzKB ?? 388.53;
    const beforeHomeChunks = baseline.dedupedRouteJs?.["/"]?.chunksCount ?? 19;
    const beforeModsChunks = baseline.dedupedRouteJs?.["/mods"]?.chunksCount ?? 21;

    const deltaHome = (homeJs.gzKB - beforeHomeGz).toFixed(2);
    const deltaMods = (modsJs.gzKB - beforeModsGz).toFixed(2);

    const md = [
      "# Pass 5 Performance Audit Report",
      "",
      `Generated: ${new Date().toISOString()}`,
      `Baseline commit: \`${baseline.commit ?? "33eaca1"}\``,
      "",
      "## Initial Route JavaScript (`next start` HTML `<script>` Chunks, Deduplicated)",
      "",
      "| Route | Pass 4 Baseline (gz / chunks) | Pass 5 After (gz / chunks) | Delta | Raw Size | Budget (`<= 250 KB`) |",
      "|---|---|---|---|---|---|",
      `| \`/\` | ${beforeHomeGz} KB (${beforeHomeChunks} chunks) | **${homeJs.gzKB} KB** (${homeJs.scriptCount} chunks) | ${deltaHome} KB | ${homeJs.rawKB} KB | ${homeJs.gzKB <= 250 ? "PASS" : "FAIL"} |`,
      `| \`/mods\` | ${beforeModsGz} KB (${beforeModsChunks} chunks) | **${modsJs.gzKB} KB** (${modsJs.scriptCount} chunks) | ${deltaMods} KB | ${modsJs.rawKB} KB | ${modsJs.gzKB <= 250 ? "PASS" : "FAIL"} |`,
      "",
      "## Lighthouse Audit (Production `next start`)",
      "",
      "| Target | Perf | A11y | BP | SEO | FCP | LCP (`< 2000ms`) | CLS (`< 0.05`) | TBT (`< 200ms`) |",
      "|---|---|---|---|---|---|---|---|---|",
      `| \`/\` Mobile | **${homeMobile.perf}** | ${homeMobile.a11y} | ${homeMobile.bp} | ${homeMobile.seo} | ${homeMobile.fcpMs} ms | ${homeMobile.lcpMs} ms | ${homeMobile.cls} | ${homeMobile.tbtMs} ms |`,
      `| \`/\` Desktop | **${homeDesktop.perf}** | ${homeDesktop.a11y} | ${homeDesktop.bp} | ${homeDesktop.seo} | ${homeDesktop.fcpMs} ms | ${homeDesktop.lcpMs} ms | ${homeDesktop.cls} | ${homeDesktop.tbtMs} ms |`,
      `| \`/mods\` Mobile | **${modsMobile.perf}** | ${modsMobile.a11y} | ${modsMobile.bp} | ${modsMobile.seo} | ${modsMobile.fcpMs} ms | ${modsMobile.lcpMs} ms | ${modsMobile.cls} | ${modsMobile.tbtMs} ms |`,
      `| \`/mods\` Desktop | **${modsDesktop.perf}** | ${modsDesktop.a11y} | ${modsDesktop.bp} | ${modsDesktop.seo} | ${modsDesktop.fcpMs} ms | ${modsDesktop.lcpMs} ms | ${modsDesktop.cls} | ${modsDesktop.tbtMs} ms |`,
      "",
      "## Top Initial Script Chunks",
      "",
      `### \`/\` (${homeJs.gzKB} KB gz)`,
      ...homeJs.topChunks.map((c) => `- \`${c.file}\`: ${c.gzKB} KB gz (${c.rawKB} KB raw)`),
      "",
      `### \`/mods\` (${modsJs.gzKB} KB gz)`,
      ...modsJs.topChunks.map((c) => `- \`${c.file}\`: ${c.gzKB} KB gz (${c.rawKB} KB raw)`),
      "",
    ].join("\n");

    const reportPath = path.join(REPORT_DIR, "perf-report.md");
    writeFileSync(reportPath, md, "utf8");
    console.log(md);

    const failures: string[] = [];
    if (homeJs.gzKB > 250) failures.push(`/ initial JS ${homeJs.gzKB}KB > 250KB`);
    if (modsJs.gzKB > 250) failures.push(`/mods initial JS ${modsJs.gzKB}KB > 250KB`);
    if (homeMobile.perf < 90) failures.push(`/ mobile Perf ${homeMobile.perf} < 90`);
    if (modsMobile.perf < 90) failures.push(`/mods mobile Perf ${modsMobile.perf} < 90`);
    if (homeDesktop.perf < 90) failures.push(`/ desktop Perf ${homeDesktop.perf} < 90`);
    if (modsDesktop.perf < 90) failures.push(`/mods desktop Perf ${modsDesktop.perf} < 90`);
    if (homeMobile.lcpMs >= 2000) failures.push(`/ mobile LCP ${homeMobile.lcpMs}ms >= 2000ms`);
    if (modsMobile.lcpMs >= 2000) failures.push(`/mods mobile LCP ${modsMobile.lcpMs}ms >= 2000ms`);
    if (homeMobile.cls >= 0.05) failures.push(`/ mobile CLS ${homeMobile.cls} >= 0.05`);
    if (modsMobile.cls >= 0.05) failures.push(`/mods mobile CLS ${modsMobile.cls} >= 0.05`);

    if (failures.length > 0) {
      throw new Error(`Performance budget failures:\n- ${failures.join("\n- ")}`);
    }
  } finally {
    server.kill("SIGTERM");
  }
}

await main();
