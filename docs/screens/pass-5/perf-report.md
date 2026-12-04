# Pass 5 Performance Audit Report

Generated: 2026-12-04T19:29:34.667Z
Baseline commit: `33eaca1`

## Initial Route JavaScript (`next start` HTML `<script>` Chunks, Deduplicated)

| Route | Pass 4 Baseline (gz / chunks) | Pass 5 After (gz / chunks) | Delta | Raw Size | Budget (`<= 250 KB`) |
|---|---|---|---|---|---|
| `/` | 311.08 KB (19 chunks) | **248.21 KB** (14 chunks) | -62.87 KB | 806.55 KB | PASS |
| `/mods` | 388.53 KB (21 chunks) | **248.28 KB** (15 chunks) | -140.25 KB | 797.21 KB | PASS |

## Lighthouse Audit (Production `next start`)

| Target | Perf | A11y | BP | SEO | FCP | LCP (`< 2000ms`) | CLS (`< 0.05`) | TBT (`< 200ms`) |
|---|---|---|---|---|---|---|---|---|
| `/` Mobile | **100** | 97 | 100 | 100 | 1354 ms | 1354 ms | 0 | 21 ms |
| `/` Desktop | **100** | 97 | 100 | 100 | 323 ms | 323 ms | 0 | 0 ms |
| `/mods` Mobile | **100** | 97 | 100 | 100 | 1353 ms | 1353 ms | 0 | 10 ms |
| `/mods` Desktop | **100** | 97 | 100 | 100 | 323 ms | 323 ms | 0 | 0 ms |

## Top Initial Script Chunks

### `/` (248.21 KB gz)
- `196x_tfexoucg.js`: 70.04 KB gz (223.56 KB raw)
- `3jg84jwj6s1uj.js`: 41.73 KB gz (151.8 KB raw)
- `0cz1d0mv5g_q7.js`: 38.57 KB gz (109.96 KB raw)
- `0xv8e3wq8_icb.js`: 22.1 KB gz (85.33 KB raw)
- `05zziwzp5qg9b.js`: 20.52 KB gz (57.65 KB raw)

### `/mods` (248.28 KB gz)
- `196x_tfexoucg.js`: 70.04 KB gz (223.56 KB raw)
- `3jg84jwj6s1uj.js`: 41.73 KB gz (151.8 KB raw)
- `0cz1d0mv5g_q7.js`: 38.57 KB gz (109.96 KB raw)
- `13_cu-h5den-j.js`: 18.23 KB gz (50.82 KB raw)
- `3_om9w_o70lqg.js`: 14.8 KB gz (49.52 KB raw)
