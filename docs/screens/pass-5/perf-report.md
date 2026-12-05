# Pass 5 Performance Audit Report

Generated: 2026-12-04T19:43:59.569Z
Baseline commit: `33eaca1`

## Initial Route JavaScript (`next start` HTML `<script>` Chunks, Deduplicated)

| Route | Pass 4 Baseline (gz / chunks) | Pass 5 After (gz / chunks) | Delta | Raw Size | Budget (`<= 250 KB`) |
|---|---|---|---|---|---|
| `/` | 311.08 KB (19 chunks) | **249.07 KB** (14 chunks) | -62.01 KB | 806.93 KB | PASS |
| `/mods` | 388.53 KB (21 chunks) | **248.71 KB** (15 chunks) | -139.82 KB | 797.51 KB | PASS |

## Lighthouse Audit (Production `next start`)

| Target | Perf | A11y | BP | SEO | FCP | LCP (`< 2000ms`) | CLS (`< 0.05`) | TBT (`< 200ms`) |
|---|---|---|---|---|---|---|---|---|
| `/` Mobile | **100** | 97 | 100 | 100 | 1354 ms | 1354 ms | 0 | 11 ms |
| `/` Desktop | **100** | 97 | 100 | 100 | 323 ms | 323 ms | 0 | 0 ms |
| `/mods` Mobile | **100** | 97 | 100 | 100 | 1353 ms | 1353 ms | 0 | 7 ms |
| `/mods` Desktop | **100** | 97 | 100 | 100 | 323 ms | 323 ms | 0 | 0 ms |

## Top Initial Script Chunks

### `/` (249.07 KB gz)
- `196x_tfexoucg.js`: 70.04 KB gz (223.56 KB raw)
- `3jg84jwj6s1uj.js`: 41.73 KB gz (151.8 KB raw)
- `0cz1d0mv5g_q7.js`: 38.57 KB gz (109.96 KB raw)
- `2zm4a4d0x5ldd.js`: 20.96 KB gz (63.65 KB raw)
- `1wfrcangsxaly.js`: 18.18 KB gz (68.41 KB raw)

### `/mods` (248.71 KB gz)
- `196x_tfexoucg.js`: 70.04 KB gz (223.56 KB raw)
- `3jg84jwj6s1uj.js`: 41.73 KB gz (151.8 KB raw)
- `0cz1d0mv5g_q7.js`: 38.57 KB gz (109.96 KB raw)
- `1kgr1epchkqxj.js`: 18.51 KB gz (50.82 KB raw)
- `234fzpmmop1_x.js`: 13.11 KB gz (44.37 KB raw)
