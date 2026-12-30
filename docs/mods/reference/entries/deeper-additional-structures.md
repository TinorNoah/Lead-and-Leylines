+++
path = "mods/deeper-additional-structures.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Deeper Additional Structures

Deeper Additional Structures (`deeper_additional_structures`, data namespace `das`, `deeper_additional_structures_1.0.2.jar`, `both` sides, license `Copyright`, author `Veydiz`) is a data-only addon placing `4` jigsaw structures in Deeper and Darker's (`deeperdarker`) Otherside dimension (`4` TSV rows, `0` lang keys, `0` mixins).

## In this pack

- **Build:** `deeper_additional_structures_1.0.2.jar` (`sha1:6ff62d71d528eb2d2372675161006453655cee53`, CurseForge `1197591` / file `8235842`, `side = "both"`, `pack/mods/deeper-additional-structures.pw.toml`).
- **Intended dependencies (`META-INF/neoforge.mods.toml`):** `deeperdarker` `[0,)`, `neoforge` `[21.1.33,)`, `minecraft` `[1.21.1]` — see typo note below.
- **Mixins:** None (data-only jar).
- **Pack overrides:** None under `pack/`.
- **Runtime configs (Cristel Lib `cristellib/deeper_additional_structures/structure_{toggle,placement}_config.json5`):** All `4` structures enabled in `deep_structures` with `spacing = 6`, `separation = 4`, `salt = 9457531`.

## Dimensions, biomes and structures

All `4` structures use `minecraft:jigsaw` (`surface_structures`) in structure set `das:deep_structures` (runtime `spacing 12/8`, biomes `deeperdarker:echoing_forest`, `deeperdarker:overcast_columns`).

| Name | ID | Notes |
| --- | --- | --- |
| — | `das:deep_fortress` | `das:deep_structures`, runtime `spacing 12/8`; `deeperdarker:echoing_forest`, `deeperdarker:overcast_columns` |
| — | `das:deep_spawner_1` | `das:deep_structures`, runtime `spacing 12/8`; `deeperdarker:echoing_forest`, `deeperdarker:overcast_columns` |
| — | `das:deep_spawner_2` | `das:deep_structures`, runtime `spacing 12/8`; `deeperdarker:echoing_forest`, `deeperdarker:overcast_columns` |
| — | `das:deep_spawner_3` | `das:deep_structures`, runtime `spacing 12/8`; `deeperdarker:echoing_forest`, `deeperdarker:overcast_columns` |

## Technical behaviour

- **2× spacing difference:** Runtime TSV spacing/separation (`12/8`) is exactly 2× Cristel Lib's generated placement config (`6/4`).
- **Broken dependency table header:** `META-INF/neoforge.mods.toml` misspells dependency tables as `[[dependencie]]` instead of `[[dependencies.deeper_additional_structures]]`, so NeoForge ignores its intended required dependencies (`deeperdarker`, `neoforge`, `minecraft`).
- **Pack format mismatch:** `pack.mcmeta` declares `pack_format = 57` (1.21.4 format vs 1.21.1's `48`).
- **Loot & structure data:** Ships `6` loot tables (`{common,medium,hard}_{chest,spawner}.json`), `4` structure NBTs, and `4` template pools under namespace `das`.
- **Doc alignment:** Matches `docs/mods/worldgen.md:53`.

## Integrations

- **Target dimension mod:** `deeperdarker` (Otherside biomes `deeperdarker:echoing_forest`, `deeperdarker:overcast_columns`).

## Evidence

- `pack/mods/deeper-additional-structures.pw.toml` (`deeper_additional_structures_1.0.2.jar`, sha1 `6ff62d71d528eb2d2372675161006453655cee53`, CurseForge `1197591` / `8235842`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and complete `data/das/` file listing.
- Runtime configs: `cristellib/deeper_additional_structures/structure_{toggle,placement}_config.json5`.
- Runtime inventory: `docs/mods/reference/data/deeper-additional-structures.tsv` (`4` structures).
