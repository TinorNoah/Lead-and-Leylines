+++
path = "mods/variants-and-ventures.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Variants&Ventures

Variants&Ventures (`variantsandventures`, `variantsandventures-neoforge-1.0.31-mc1.21.1.jar`, `both` sides, `CC-BY-NC-ND-4.0`, author `Faboslav`) adds four vanilla-style biome mob variants (`Gelid`, `Murk`, `Thicket`, `Verdant`) with natural/Trial Chamber spawns and custom loot (`8` TSV rows, `51` data files, `130` asset files, `143` lang keys including `68` tooltip/description/message/advancement keys, `113` decompiled source files).

## In this pack

- **Build:** `variantsandventures-neoforge-1.0.31-mc1.21.1.jar` (`sha1:b89625d4dd3ece128431bb838588e204bc660a33`, CurseForge `981139` / file `10323076`, `side = "both"`, `pack/mods/variants-and-ventures.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "variantsandventures"`, `version = "1.0.31"`, `pack_format = 8`, `25`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Requires `neoforge` (`*`, `BOTH`) and `minecraft` (`[1.21,)`, `BOTH`). Optional: `yet_another_config_lib_v3` (`*`).
- **Mixins (`defaultRequire = 1`):** `variantsandventures-common.mixins.json` (`15` common, `7` client, `0` server); `variantsandventures-neoforge.mixins.json` (empty).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/variantsandventures.json`):** Enables all `4` variants (`enableGelid`, `enableMurk`, `enableThicket`, `enableVerdant` = `true`), Trial Chamber spawners, `80.0` spawn/spawner chances (`minY = -64`), `murkSpawnWeight = 4` (group `1–1`), and enhanced Stray, Husk, and Bogged spawn/spawner toggles (`80.0`).

### Problems found

- **Doc inaccuracy (`docs/mods/deferred.md:162`):** Claims `Resourceful Lib` is installed for Variants&Ventures, whereas `variantsandventures` `1.0.31` declares no dependency on `resourcefullib` (only optional [YetAnotherConfigLib](yacl.md)).

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Gelid | `variantsandventures:gelid` | Monster, health `20`, damage `4`, armor `2`; placed in `variantsandventures:trial_chambers/spawner/melee/gelid`; drops `variantsandventures:entities/gelid`. |
| Murk | `variantsandventures:murk` | Monster, health `16`, damage `2`; spawns in `deep_lukewarm_ocean`, `lukewarm_ocean`, and `warm_ocean`, and in `variantsandventures:trial_chambers/spawner/ranged/murk`; drops `variantsandventures:entities/murk`. |
| Thicket | `variantsandventures:thicket` | Monster, health `20`, damage `3`, armor `2`; placed in `variantsandventures:trial_chambers/spawner/melee/thicket`; drops `variantsandventures:entities/thicket`. |
| Verdant | `variantsandventures:verdant` | Monster, health `20`, damage `2`; placed in `variantsandventures:trial_chambers/spawner/ranged/verdant`; drops `variantsandventures:entities/verdant`. |

## Items and gear

| Name | ID | Notes |
|---|---|---|
| Gelid Spawn Egg | `variantsandventures:gelid_spawn_egg` | Creative spawn egg for Gelid. |
| Murk Spawn Egg | `variantsandventures:murk_spawn_egg` | Creative spawn egg for Murk. |
| Thicket Spawn Egg | `variantsandventures:thicket_spawn_egg` | Creative spawn egg for Thicket. |
| Verdant Spawn Egg | `variantsandventures:verdant_spawn_egg` | Creative spawn egg for Verdant. |

## Technical behaviour

- Integrates new undead/mob variants into vanilla spawners, Trial Chambers, and biome spawns without replacing vanilla mob IDs.

## Integrations

- **Optional:** [YetAnotherConfigLib](yacl.md) (`yet_another_config_lib_v3`).

## Evidence

- `pack/mods/variants-and-ventures.pw.toml` (`variantsandventures-neoforge-1.0.31-mc1.21.1.jar`, sha1 `b89625d4dd3ece128431bb838588e204bc660a33`, CurseForge `981139` / `10323076`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/accesstransformer.cfg`, and mixin configs.
- `docs/mods/reference/data/variants-and-ventures.tsv` (`8` rows) and runtime `.cache/mod-reference/server-config/variantsandventures.json`.
