# Lead and Leylines mod browser and reference

Browse, search, and filter every mod currently in the pack. The site reads [`docs/installed/catalog.json`](../docs/installed/catalog.json) from the newest published GitHub release or pre-release and caches both the catalog and store metadata locally so requests stay sub-millisecond until a new pre-release lands.

## Mod reference

Open [the reference](http://localhost:3000/reference) to search guides, jump to a section, or look up an item by name or ID. Press `/` to focus search. The Mods command palette and mod details also link to the reference.

The reference is a snapshot of the checkout. The live Mods catalog follows releases independently. The site shows a warning when the selected build differs and omits links for missing guides. A partial guide keeps its evidence gaps. An empty source field does not establish that an item is unobtainable.

`bun run dev`, `bun run test`, `bun run build` and the Docker build regenerate the ignored `seed/reference.json` from [the reference sources](../docs/mods/reference/README.md) and the installed catalog. Restart the dev server after editing those files. Rebuild and redeploy the site to publish changes. Release webhooks only refresh the live catalog. Search runs locally on the server and returns one page of matches at a time.

## Local development

```bash
cd site
cp .env.example .env
# Optional: point at local seed while iterating
# SEED_CATALOG_PATH=./seed/catalog.json
mkdir -p seed .data
cp ../docs/installed/catalog.json seed/catalog.json
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
bun run test      # chunking, release, cache, search, and webhook unit tests
bun run lint
bun run build
```

Uses **Bun** for install/build/test. UI uses a **Sanzo Wada** (*A Dictionary of Color Combinations*, Combinations #140 & #5) palette (`Newsreader` / `IBM Plex Sans` / `IBM Plex Mono`) with light Paper and dark Slate themes.

## Docker (local)

Build context is the **repo root** so the image can bake in `docs/installed/catalog.json`.

```bash
# from repo root
docker build -f site/Dockerfile -t ll-mod-browser .
docker run --rm -p 3000:3000 -v ll-mod-data:/data --env-file site/.env ll-mod-browser

# or
cd site && docker compose up --build
```

The root [`.dockerignore`](../.dockerignore) allows the site, the installed catalog and the reference inputs (`entries/`, `pack/`, `data/` and `coverage.json`). The runner uses the generated index and needs no access to the checkout.

## Dokploy

Use a **Dockerfile** application pointed at this repo (branch `main`).

1. **Create Application** → source = this GitHub repo, branch `main`.
2. **Build**
   - Build type: **Dockerfile**
   - Build context / context path: `.` (repository root — required so the image can bake `docs/installed/catalog.json`)
   - Dockerfile path: `site/Dockerfile`
3. **Network**
   - Publish port **3000** (container) → your domain or Dokploy port mapping.
4. **Volume**
   - Mount a persistent volume at `/data` (`release-cache.json` + `meta-cache.json`).
5. **Environment** (copy from [`site/.env.example`](.env.example)):

   | Variable | Required | Example / notes |
   |---|---|---|
   | `GITHUB_REPO` | yes | `TinorNoah/Lead-and-Leylines` |
   | `GITHUB_BRANCH` | yes | `main` (fallback ref if a tag lacks `catalog.json`) |
   | `REVALIDATE_SECRET` | yes | Long random string; same value as the GitHub webhook secret |
   | `CACHE_TTL_SECONDS` | no | `600` (background GitHub Releases check interval using ETag) |
   | `DATA_DIR` | no | `/data` in production, `.data` locally |
   | `SEED_CATALOG_PATH` | no | `/app/seed/catalog.json` (baked in image) |
   | `CURSEFORGE_API_KEY` | no | Icons/summaries; without it, monograms + CF links still work |
   | `GITHUB_TOKEN` | no | Raises GitHub API rate limits for the release check |

6. **Deploy**. Open `https://<your-host>/api/health` — expect `"ok": true` and `"mod_count": 611` (or current count). Then open `/`.

### Optional GitHub webhook (near-instant updates on release)

1. GitHub repo → Settings → Webhooks → Add webhook.
2. Payload URL: `https://<your-host>/api/revalidate`
3. Content type: `application/json`
4. Secret: same as `REVALIDATE_SECRET`
5. Events: **Let me select individual events → Releases**
6. Active → Add webhook. GitHub’s ping should return 200.

Without the webhook, the site checks GitHub Releases in the background on `CACHE_TTL_SECONDS` using `If-None-Match` ETags and only re-downloads `catalog.json` and missing metadata when a new pre-release or release tag is published.

## How caching works

1. On boot, the server loads `${DATA_DIR}/release-cache.json` immediately into memory (or falls back to the baked `seed/catalog.json` on a fresh volume while syncing once).
2. Requests to `/` and `/api/mods` are served straight from the in-memory snapshot and pre-serialized JSON string (with `ETag: W/"<releaseTag>"` and `304 Not Modified` support).
3. Background release checks hit `/repos/<repo>/releases` with `If-None-Match`; when the newest pack tag has not changed, no catalog or store metadata fetches happen.
4. When a new pre-release (`vX.Y.Z`) appears (or the `release` webhook fires), the server fetches `docs/installed/catalog.json` at that tag, fills only missing entries in `meta-cache.json`, writes `release-cache.json` atomically, and swaps the in-memory snapshot.

## API

| Route | Purpose |
|---|---|
| `GET /llms.txt` | Agent discovery and example queries |
| `GET /api/reference?q=steam+boiler` | Ranked guides, section snippets, links and exact ID matches |
| `GET /api/reference?view=ids&mod=create&kind=item` | Named records with stats, sources and uses |
| `GET /api/reference/create` | Page metadata, evidence, gaps and sections in JSON |
| `GET /api/reference/create?section=in-this-pack&format=md` | One section in Markdown. Omit `section` for the whole page |
| `GET /api/reference/create?id=create:precision_mechanism` | Exact ID records from one guide |
| `GET /api/mods` | Pre-serialized catalog JSON with `ETag` / `304` support |
| `GET /api/health` | Liveness / readiness + active `releaseTag` |
| `POST /api/revalidate` | GitHub `release` webhook |

Search accepts `q` (up to 160 characters), `page` (one-based), `limit` (1–50), `mod` (guide slug), `kind` and, for guides, `topic`. The response lists valid kinds and topics. Use the result’s `api` link for retrieval and `url` for a human-readable citation. Source paths are relative to `docs/mods/reference/`.
