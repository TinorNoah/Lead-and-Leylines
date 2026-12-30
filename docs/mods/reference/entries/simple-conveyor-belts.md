+++
path = "mods/simple-conveyor-belts.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Simple Belts

Simple Belts (`belts`, `belts-neoforge-0.2.2.jar`, `both` sides, `Insert License Here`, author(s) `Me!`) adds simple conveyor belts and logistics pieces (`4` TSV rows, `84` jar entries, `6` data, `15` assets).

## In this pack

- **Build:** `belts-neoforge-0.2.2.jar` (`sha1:93a35ebdf264f0b2bc8b36800efbf4b8f933577a`, CurseForge `1292980` / file `7195755`, `side = "both"`, `pack/mods/simple-conveyor-belts.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "belts"`, `version = "0.2.2"`, `displayName = "Simple Belts"`.
- **Declared non-loader dependencies:** `architectury` (required, `[13.0.8,)`).
- **Mixins:** `belts.mixins.json` (`0` common / `0` client / `0` server).
- **Metadata note:** `neoforge.mods.toml` retains placeholder license (`Insert License Here`) and author (`Me!`).

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| block.belts.conveyor_model | `belts:conveyor_model` | hardness 0.3 |
| Conveyor Belt | `belts:belt` | Obtain: recipe crafting_shaped×2 [belts:belt_item (+1)] |
| Conveyor Item Chute | `belts:chute` | Obtain: recipe crafting_shaped×1 [belts:chute_item]; mined belts:chute |
| Conveyor Support | `belts:conveyor_support` | Obtain: recipe crafting_shaped×1 [belts:support_item]; mined belts:conveyor_support |

## Evidence

- `pack/mods/simple-conveyor-belts.pw.toml` (`belts-neoforge-0.2.2.jar`, sha1 `93a35ebdf264f0b2bc8b36800efbf4b8f933577a`, CurseForge `1292980` / file `7195755`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/simple-conveyor-belts.tsv` (`4` rows).
