+++
path = "mods/ecliptic-seasons-multimod-patch.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Ecliptic Seasons: MultiMod Patch

Ecliptic Seasons: MultiMod Patch (`eclipticseasons_multimodpatch`, `Ecliptic-Seasons-MultiMod-Patch-1.21.1-neoforge-0.32.2.jar`, `both` sides, `BSD-3-Clause License for Code, CC BY-NC-SA 4.0 For Resources`, author `joe_vettek(jianzoushihu)`) applies mixin-based compatibility patches between Ecliptic Seasons and third-party mods (`0` TSV rows, `126` outer jar files, `0` data, `2` assets, `79` main decompiled Java files).

## In this pack

- **Build:** `Ecliptic-Seasons-MultiMod-Patch-1.21.1-neoforge-0.32.2.jar` (`sha1:aa0c94d9f7c12fd20e07909e390dd2e21c0e5b83`, CurseForge `1316748` / file `10399677`, `side = "both"`, `pack/mods/ecliptic-seasons-multimod-patch.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "eclipticseasons_multimodpatch"`, `version = "0.32.2"`, `displayName = "Ecliptic Seasons: MultiMod Patch"`, `pack_format = 48`. Bundles `mixinsquared-neoforge 0.3.7-beta.1`.
- **Dependencies:** Requires `neoforge` `[21.1.195,)` and `minecraft` `[1.21.1]`.
- **Mixins (`eclipticseasons_multimodpatch.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.teamtea.eclipticseasons_patch.mixin.EclipticSeasonsPatchMixinPlugin`):** `12` common + `17` client = `29` mixins (`0` server).
- **Pack overrides:** None under `pack/config/`.
- **Runtime config (`.cache/mod-reference/server-config/eclipticseasons_multimodpatch-common.toml`):** `[incontrol] Enable = true`.

## Technical behaviour

- Uses `EclipticSeasonsPatchMixinPlugin` and MixinSquared to conditionally patch installed mods (including In Control in this pack) for Ecliptic Seasons compatibility.

## Evidence

- `pack/mods/ecliptic-seasons-multimod-patch.pw.toml` (`Ecliptic-Seasons-MultiMod-Patch-1.21.1-neoforge-0.32.2.jar`, sha1 `aa0c94d9f7c12fd20e07909e390dd2e21c0e5b83`, CurseForge `1316748` / `10399677`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, `eclipticseasons_multimodpatch.mixins.json`, and runtime `.cache/mod-reference/server-config/eclipticseasons_multimodpatch-common.toml`.
