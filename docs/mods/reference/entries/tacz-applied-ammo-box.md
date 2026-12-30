+++
path = "mods/tacz-applied-ammo-box.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Applied Ammo Box

Applied Ammo Box (`applied_ammo_box`, `applied_ammo_box-1.21.1-1.2.5.jar`, `both` sides, `GNU GPL 3.0`, author(s) `nanaios`) adds AE2-linked wireless ammo box items supplying TaCZ ammunition directly from an ME network (`3` TSV rows, `69` jar entries, `2` data, `18` assets).

## In this pack

- **Build:** `applied_ammo_box-1.21.1-1.2.5.jar` (`sha1:62a8a3a1b19aeb20a9df6cfb9a46b94e311c2384`, CurseForge `1338332` / file `10347730`, `side = "both"`, `pack/mods/tacz-applied-ammo-box.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "applied_ammo_box"`, `version = "1.21.1-1.2.5"`, `displayName = "Applied Ammo Box"`.
- **Declared non-loader dependencies:** `ae2` (required, `[19.2.17,)`), `tacz` (required, `[1.1.8,)`).
- **Mixins:** `applied_ammo_box.aeinfinitybooster.mixins.json` (`1` common / `0` client / `0` server).
- **Runtime config:** `config/applied_ammo_box-common.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Wireless Ammo Box | `applied_ammo_box:ammo_box` | Obtain: recipe crafting_shaped×1 [applied_ammo_box:wireless_ammo_box] |
| Creative Wireless Ammo Box | `applied_ammo_box:creative_ammo_box` | Registered in pack data. |
| item.applied_ammo_box.tab_icon | `applied_ammo_box:tab_icon` | Registered in pack data. |

## Integrations

- **Requires:** Applied Energistics 2 and TaCZ. Includes `aeinfinitybooster` integration mixin.

## Evidence

- `pack/mods/tacz-applied-ammo-box.pw.toml` (`applied_ammo_box-1.21.1-1.2.5.jar`, sha1 `62a8a3a1b19aeb20a9df6cfb9a46b94e311c2384`, CurseForge `1338332` / file `10347730`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/tacz-applied-ammo-box.tsv` (`3` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/applied_ammo_box-common.toml`.
