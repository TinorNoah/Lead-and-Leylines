+++
path = "mods/sophisticated-core.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Sophisticated Core

Sophisticated Core (`sophisticatedcore`, `sophisticatedcore-1.21.1-1.5.52.2544.jar`, `both` sides, `All Rights Reserved`, author `P3pp3rF1y`) provides shared inventory, upgrade, rendering, and config infrastructure for Sophisticated Backpacks and Storage (`2` TSV rows, `911` jar files, `6` data, `36` assets, `602` decompiled Java files).

## In this pack

- **Build:** `sophisticatedcore-1.21.1-1.5.52.2544.jar` (`sha1:957a8f34d2c18b0ef74999a8c5f02ed54c081ff7`, CurseForge `618298` / file `10466963`, `side = "both"`, `pack/mods/sophisticated-core.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "sophisticatedcore"`, `version = "1.5.52"` (`1.5.52.2544`), `pack_format = 6`, `42`-line access transformer.
- **Dependencies:** Requires `neoforge` `[21.1.229,)`; optional `jei` `[19.32.0.359,)`.
- **Mixins (`3` common + `1` client = `4` total, `required: true`, `defaultRequire = 1`):** `sophisticatedcore.mixins.json` (`2` common: `MixinAllay`, `MixinVanillaInventoryCodeHooks` + `1` client: `MixinParrot`) and `sophisticatedcore.create.mixins.json` (`requiredMods = ["create"]`, `1` common: `MixinAbstractContraptionEntity`).
- **Runtime config:** `config/sophisticatedcore-common.toml` (no `pack/config/` override).

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Ender Linker | `sophisticatedcore:ender_linker` | Obtain: recipe crafting_shaped×1 [sophisticatedcore:ender_linker] |
| Bucket of Experience | `sophisticatedcore:xp_bucket` | Registered in pack data. |

## Integrations

- **Used by:** [Sophisticated Backpacks](sophisticated-backpacks.md), [Sophisticated Storage](sophisticated-storage.md), [Sophisticated Inventory Interactions](sophisticated-inventory-interactions.md), [Sophisticated Item Actions](sophisticated-item-actions.md), and [Demagnetizer](demagnetizer.md).

## Evidence

- `pack/mods/sophisticated-core.pw.toml` (`sophisticatedcore-1.21.1-1.5.52.2544.jar`, sha1 `957a8f34d2c18b0ef74999a8c5f02ed54c081ff7`, CurseForge `618298` / file `10466963`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `sophisticatedcore*.mixins.json`, and `docs/mods/reference/data/sophisticated-core.tsv` (`2` rows).
