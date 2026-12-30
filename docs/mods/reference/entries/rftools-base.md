+++
path = "mods/rftools-base.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# RFTools Base

RFTools Base (`rftoolsbase`, `rftoolsbase-1.21-6.0.14.jar`, `both` sides, `MIT License https://github.com/McJtyMods/RFToolsBase/blob/1.16/LICENCE`) provides shared ores, dimensional shards, crafting machines, and base components for McJty mods (`17` TSV rows, `444` jar entries, `52` data, `85` assets).

## In this pack

- **Build:** `rftoolsbase-1.21-6.0.14.jar` (`sha1:719bafe159f58a1236b9d13aef3352d874b0a914`, CurseForge `326041` / file `10108428`, `side = "both"`, `pack/mods/rftools-base.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "rftoolsbase"`, `version = "manifest-substituted"`, `displayName = "RFToolsBase"`.
- **Declared non-loader dependencies:** `mcjtylib` (optional, `[1.21-9.0.21,)`).
- **Mixins:** None.
- **Runtime config:** `config/rftoolsbase-server.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Crafting Card | `rftoolsbase:crafting_card` | Obtain: recipe crafting_shaped×1 [rftoolsbase:crafting_card] |
| Dimensional Shard | `rftoolsbase:dimensionalshard` | Obtain: recipe crafting_shaped×1 [rftoolsbase:dimensionalshard]; mined rftoolsbase:dimensionalshard_end, rftoolsbase:dimensionalshard_nether (+1); Used in: 4: irons_spellbooks:filling/arcane_essence, rftoolsbase:infused_diamond (+2) |
| Dimensional Shard Ore | `rftoolsbase:dimensionalshard_end` | Obtain: mined rftoolsbase:dimensionalshard_end |
| Dimensional Shard Ore | `rftoolsbase:dimensionalshard_nether` | Obtain: mined rftoolsbase:dimensionalshard_nether |
| Dimensional Shard Ore | `rftoolsbase:dimensionalshard_overworld` | Obtain: mined rftoolsbase:dimensionalshard_overworld |
| Filter Module | `rftoolsbase:filter_module` | Obtain: recipe crafting_shaped×1 [rftoolsbase:filter_module] |
| Information Screen | `rftoolsbase:information_screen` | Obtain: recipe crafting_shaped×1 [rftoolsbase:information_screen]; mined rftoolsbase:information_screen |
| Infused Diamond | `rftoolsbase:infused_diamond` | Obtain: recipe crafting_shaped×1 [rftoolsbase:infused_diamond] |
| Infused Enderpearl | `rftoolsbase:infused_enderpearl` | Obtain: recipe crafting_shaped×1 [rftoolsbase:infused_enderpearl] |
| Machine Base | `rftoolsbase:machine_base` | Obtain: recipe crafting_shaped×1 [rftoolsbase:machine_base]; Used in: 1: rftoolsbase:information_screen |
| Machine Frame | `rftoolsbase:machine_frame` | Obtain: recipe crafting_shaped×1 [rftoolsbase:machine_frame]; Used in: 5: rftoolsbase:machine_infuser, xnet:controller (+3) |
| Machine Infuser | `rftoolsbase:machine_infuser` | Obtain: recipe crafting_shaped×1 [rftoolsbase:machine_infuser]; mined rftoolsbase:machine_infuser |
| Technology Guide | `rftoolsbase:manual` | Obtain: recipe crafting_shaped×1 [rftoolsbase:manual] |
| Smart Wrench | `rftoolsbase:smartwrench` | Obtain: recipe crafting_shaped×1 [rftoolsbase:smartwrench] |
| Smart Wrench (Select) | `rftoolsbase:smartwrench_select` | Registered in pack data. |
| Tablet (empty) | `rftoolsbase:tablet` | Obtain: recipe crafting_shaped×1 [rftoolsbase:tablet] |
| Tablet (filled) | `rftoolsbase:tablet_filled` | Registered in pack data. |

## Integrations

- **Related:** [McJtyLib](mcjtylib.md), [XNet](xnet.md).

## Evidence

- `pack/mods/rftools-base.pw.toml` (`rftoolsbase-1.21-6.0.14.jar`, sha1 `719bafe159f58a1236b9d13aef3352d874b0a914`, CurseForge `326041` / file `10108428`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/rftools-base.tsv` (`17` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/rftoolsbase-server.toml`.
