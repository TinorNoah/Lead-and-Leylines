+++
path = "mods/get-it-together-drops.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Get It Together, Drops!

Get It Together, Drops! (`getittogetherdrops`, `getittogetherdrops-neoforge-1.21.5-1.4.jar`, `both` sides, MIT License, author `bl4ckscor3`) configures the radius and vertical check for merging dropped `ItemEntity` stacks (`0` TSV rows, `4` lang keys).

## In this pack

- **Build:** `getittogetherdrops-neoforge-1.21.5-1.4.jar` (`sha1:ead940a50f69313802960c497e252acd3956334f`, CurseForge `411045` / file `6775278`, `side = "both"`, `pack/mods/get-it-together-drops.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21,)`) and `minecraft` (`[1.21,1.22)`), using `version = "${file.jarVersion}"`. Despite `1.21.5` in the jar filename, it targets 1.21.x and sets `pack_format = 34` with `supported_formats = [0, 2147483647]`.
- **Mixins (`getittogetherdrops.mixins.json`, `1` common, `0` client, `0` server):** `ItemEntityMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`getittogetherdrops-server.toml`):**
  - `radius = 2.0` (range `0.5 ~ 500.0`; vanilla is `0.5`).
  - `checkY = true` (vanilla is `false`).

## Technical behaviour

- **Catalog blurb mismatch (`docs/installed/catalog.toml`):** Lists *"Dropped stacks merge by tag."* — the mod does not merge stacks by tag; it only widens the drop merge search radius and enables vertical Y-axis checks.

## Evidence

- `pack/mods/get-it-together-drops.pw.toml` (`getittogetherdrops-neoforge-1.21.5-1.4.jar`, sha1 `ead940a50f69313802960c497e252acd3956334f`, CurseForge `411045` / `6775278`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`.
- Runtime config: `getittogetherdrops-server.toml`.
