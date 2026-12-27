export type SkySpot = { x: number; y: number; size: number };
type Field = { w: number; h: number; min: number; max: number; /** Share of the islands that start in each row. */ rows: number[]; heading?: { w: number; h: number } };

/** The field the islands float in, in pixels at its design size. The page scales it from there. */
export const SKY_WIDE: Field = { w: 1440, h: 640, min: 112, max: 236, rows: [4, 8, 9, 8], heading: { w: 690, h: 124 } };
export const SKY_PHONE: Field = { w: 1240, h: 430, min: 104, max: 176, rows: [10, 9, 10] };

const LABEL = 30;

/** Room an island and its name take up. */
export const skyBox = (s: SkySpot) => ({ w: s.size * 0.9 + 6, h: s.size * 0.88 + LABEL });

/** Pairs that still cover each other by more than a hair. */
export const clashes = (spots: SkySpot[]) =>
  spots.reduce((sum, a, i) => {
    const A = skyBox(a);
    return (
      sum +
      spots.slice(i + 1).filter((b) => {
        const B = skyBox(b);
        return Math.min((A.w + B.w) / 2 - Math.abs(a.x - b.x), (A.h + B.h) / 2 - Math.abs(a.y - b.y)) > 4;
      }).length
    );
  }, 0);

/**
 * Scatter the islands: more mods, bigger and nearer. They start in rows, in the catalog's order, and push each
 * other apart until no island covers another's name. Same answer on the server and in the browser.
 */
export function layOutSky(counts: number[], field: Field): SkySpot[] {
  const top = Math.sqrt(Math.max(...counts, 1));
  const sum = field.rows.reduce((a, b) => a + b, 0);
  // Where each row starts, as island numbers.
  const starts = field.rows.map((_, r) => Math.round((field.rows.slice(0, r).reduce((a, b) => a + b, 0) / sum) * counts.length));
  const spots = counts.map((count, i) => {
    const row = starts.findLastIndex((start) => i >= start);
    const from = starts[row]!;
    const inRow = (starts[row + 1] ?? counts.length) - from;
    const left = row === 0 && field.heading ? field.heading.w : 0;
    return {
      x: left + ((i - from + 0.5) / inRow) * (field.w - left),
      y: ((row + 0.5) / field.rows.length) * field.h + (((i * 37) % 11) - 5) * 5,
      size: field.min + (field.max - field.min) * (Math.sqrt(count) / top) ** 1.4,
    };
  });
  for (let turn = 0; turn < 2400; turn++) {
    // A crowded sky shrinks a little and tries again.
    if (turn % 160 === 159 && clashes(spots)) for (const s of spots) s.size *= 0.965;
    for (let i = 0; i < spots.length; i++) {
      const a = spots[i]!;
      const A = skyBox(a);
      for (let j = i + 1; j < spots.length; j++) {
        const b = spots[j]!;
        const B = skyBox(b);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ox = (A.w + B.w) / 2 - Math.abs(dx);
        const oy = (A.h + B.h) / 2 - Math.abs(dy);
        if (ox <= 0 || oy <= 0) continue;
        if (ox < oy * 1.15) {
          const push = (ox / 2) * (dx < 0 ? -0.5 : 0.5);
          a.x -= push;
          b.x += push;
        } else {
          const push = (oy / 2) * (dy < 0 ? -0.5 : 0.5);
          a.y -= push;
          b.y += push;
        }
      }
      if (field.heading) {
        const ox = field.heading.w - (a.x - A.w / 2);
        const oy = field.heading.h - (a.y - A.h / 2);
        if (ox > 0 && oy > 0) {
          if (ox < oy) a.x += ox * 0.5;
          else a.y += oy * 0.5;
        }
      }
      a.x = Math.min(field.w - A.w / 2, Math.max(A.w / 2, a.x));
      a.y = Math.min(field.h - A.h / 2, Math.max(A.h / 2, a.y));
    }
  }
  return spots;
}

/** How many mods tie each pair of categories together, strongest first. */
export function categoryLinks(
  edges: Array<{ source: string; target: string }>,
  categoryOf: (file: string) => string | undefined,
): Array<[string, string, number]> {
  const pairs = new Map<string, [string, string, number]>();
  for (const { source, target } of edges) {
    const a = categoryOf(source);
    const b = categoryOf(target);
    if (!a || !b || a === b) continue;
    const [first, second] = a < b ? [a, b] : [b, a];
    const pair = pairs.get(`${first}|${second}`) ?? [first, second, 0];
    pair[2] += 1;
    pairs.set(`${first}|${second}`, pair);
  }
  return [...pairs.values()].sort((x, y) => y[2] - x[2] || x[0].localeCompare(y[0]));
}
