# Pass 5 Performance Audit Report

Generated: 2026-12-04T23:14:56.011Z
Baseline commit: `33eaca1`

## Initial Route JavaScript (`next start` HTML `<script>` Chunks, Deduplicated)

| Route | Pass 4 Baseline (gz / chunks) | Pass 5 After (gz / chunks) | Delta | Raw Size | Budget (`<= 250 KB`) |
|---|---|---|---|---|---|
| `/` | 311.08 KB (19 chunks) | **249.6 KB** (14 chunks) | -61.48 KB | 809.02 KB | PASS |
| `/mods` | 388.53 KB (21 chunks) | **248.7 KB** (15 chunks) | -139.83 KB | 799.18 KB | PASS |

## Lighthouse Audit (Production `next start`)

| Target | Perf | A11y | BP | SEO | FCP | LCP (`< 2000ms`) | CLS (`< 0.05`) | TBT (`< 200ms`) |
|---|---|---|---|---|---|---|---|---|
| `/` Mobile | **100** | 97 | 100 | 100 | 1504 ms | 1504 ms | 0 | 12 ms |
| `/` Desktop | **100** | 97 | 100 | 100 | 324 ms | 324 ms | 0 | 0 ms |
| `/mods` Mobile | **100** | 97 | 100 | 100 | 1503 ms | 1503 ms | 0 | 9 ms |
| `/mods` Desktop | **100** | 97 | 100 | 100 | 323 ms | 323 ms | 0 | 0 ms |

## Top Initial Script Chunks

### `/` (249.6 KB gz)
- `196x_tfexoucg.js`: 70.04 KB gz (223.56 KB raw)
- `3jg84jwj6s1uj.js`: 41.73 KB gz (151.8 KB raw)
- `0cz1d0mv5g_q7.js`: 38.57 KB gz (109.96 KB raw)
- `0og1ac3m7linl.js`: 21.16 KB gz (64.32 KB raw)
- `01jv-tqxuaz45.js`: 18.36 KB gz (68.84 KB raw)

### `/mods` (248.7 KB gz)
- `196x_tfexoucg.js`: 70.04 KB gz (223.56 KB raw)
- `3jg84jwj6s1uj.js`: 41.73 KB gz (151.8 KB raw)
- `0cz1d0mv5g_q7.js`: 38.57 KB gz (109.96 KB raw)
- `2m2xb4zj8l0nj.js`: 15.64 KB gz (44.26 KB raw)
- `0pfn0qq5y-6bx.js`: 13.91 KB gz (46.68 KB raw)
