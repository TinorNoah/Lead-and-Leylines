+++
path = "mods/serene-seasons-api-stub-ecliptic-seasons-bridge.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Serene Seasons API Stub (Ecliptic Seasons Bridge)

Serene Seasons API Stub (`sereneseasons`, `ecliptic-seasons-serene-api-bridge-1.21.1-neoforge-10.1.0.3-patch11-1.jar`, `both` sides, `MIT`, author `joe_vettek(jianzoushihu)`) provides the `sereneseasons` mod ID and API surface backed by Ecliptic Seasons (`0` TSV rows, `33` jar files, `0` data, `0` assets, `19` decompiled Java files).

## In this pack

- **Build:** `ecliptic-seasons-serene-api-bridge-1.21.1-neoforge-10.1.0.3-patch11-1.jar` (`sha1:370b428a00a0f15da161355f1b0585d2b2f3d87e`, CurseForge `1476693` / file `8828410`, `side = "both"`, `pack/mods/serene-seasons-api-stub-ecliptic-seasons-bridge.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "sereneseasons"`, `version = "10.1.0.3-patch11-1"`, `displayName = "Serene Seasons API Stub (Ecliptic Seasons Bridge)"`, `pack_format = 15`, `1`-line access transformer.
- **Dependencies:** Requires `neoforge` `[21.1.195,)`, `minecraft` `[1.21.1,1.21.2)`, and `eclipticseasons` `[0,]` (`AFTER`).
- **Mixins (`sereneseasons.mixins.json`, `required: true`, `defaultRequire = 1`):** `1` common (`MixinBiome`), `0` client, `0` server.
- **Pack rule:** Do NOT install real Serene Seasons alongside this bridge stub (`docs/mods/configs.md:38`).

## Integrations

- **SeasonHud:** Satisfies `sereneseasons` integration for [SeasonHud](seasonhud.md).
- **AllTheLeaks:** Because this jar stubs only the API rather than shipping full Serene Seasons classes, [AllTheLeaks](alltheleaks.md) logs a harmless `Failed to instantiate constructor` error for `sereneseasons.UntrackedIssue001` (`docs/audit/audit.md:141`).

## Evidence

- `pack/mods/serene-seasons-api-stub-ecliptic-seasons-bridge.pw.toml` (`ecliptic-seasons-serene-api-bridge-1.21.1-neoforge-10.1.0.3-patch11-1.jar`, sha1 `370b428a00a0f15da161355f1b0585d2b2f3d87e`, CurseForge `1476693` / `8828410`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `sereneseasons.mixins.json`, `docs/mods/configs.md:38`, and `docs/audit/audit.md:141`.
