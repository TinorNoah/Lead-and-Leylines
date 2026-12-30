+++
path = "mods/demagnetizer.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Demagnetizer

Demagnetizer (`demagnetizer`, `demagnetizer-neoforge-0.2.0-beta.1.jar`, `both` sides, `GPL-3.0-only`, author `aruloci`) adds a block that disables Sophisticated Backpacks and Sophisticated Storage magnet upgrades inside a configurable cube (`1` TSV row, `43` jar files, `4` data, `17` assets, `15` decompiled Java files).

## In this pack

- **Build:** `demagnetizer-neoforge-0.2.0-beta.1.jar` (`sha1:e870fdb1f66bec1408c47c2a70f77cfbdfdfa665`, CurseForge `1698500` / file `8948717`, `side = "both"`, `pack/mods/demagnetizer.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "demagnetizer"`, `version = "0.2.0-beta.1"`, `displayName = "Demagnetizer"`.
- **Dependencies:** Requires `neoforge` `[21.1,21.2)`, `minecraft` `[1.21.1]`, and `sophisticatedcore` `[0,)` (`AFTER`); optional `sophisticatedbackpacks` and `sophisticatedstorage`.
- **Mixins (`demagnetizer.mixins.json`):** `1` common (`MagnetUpgradeWrapperMixin`), `0` client, `0` server.
- **Pack overrides:** None under `pack/config/`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Demagnetizer | `demagnetizer:demagnetizer` | Obtain: recipe crafting_shaped×1 [demagnetizer:demagnetizer]; mined demagnetizer:demagnetizer |

## Evidence

- `pack/mods/demagnetizer.pw.toml` (`demagnetizer-neoforge-0.2.0-beta.1.jar`, sha1 `e870fdb1f66bec1408c47c2a70f77cfbdfdfa665`, CurseForge `1698500` / file `8948717`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `demagnetizer.mixins.json`, and `docs/mods/reference/data/demagnetizer.tsv` (`1` row).
