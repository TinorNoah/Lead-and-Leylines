+++
path = "mods/tw-resurrection.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Twilight Forest Bosses Resurrection

Twilight Forest Bosses Resurrection (`tfbr`, `tfbr-1.21.1-4.2.2.jar`, `both` sides, All Rights Reserved, author `DimasStudio`) spawns respawn pedestals after defeating [The Twilight Forest](the-twilight-forest.md) bosses so players can re-summon them with a trophy and block ring (`5` TSV rows, `11` lang keys, `0` mixins).

## In this pack

- **Build:** `tfbr-1.21.1-4.2.2.jar` (`sha1:d03070f8532bef6b7714ff8016b351e73ee8ce88`, CurseForge `916943` / file `7382236`, `side = "both"`, `pack/mods/tw-resurrection.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.209,)`), `minecraft` (`[1.21.1]`), and [The Twilight Forest](the-twilight-forest.md) (`twilightforest` `[4.4,)`).
- **Mixins:** None.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`tfbr-common.toml`):**
  - `[Naga resurrection]`: `naga_trophy_block = "twilightforest:naga_trophy"`, `naga_ring_block = "twilightforest:ironwood_block"`.
  - `[Lich resurrection]`: `lich_trophy_block = "twilightforest:lich_trophy"`, `lich_ring_block = "minecraft:gold_block"`.
  - `[Hydra resurrection]`: `hydra_trophy_block = "twilightforest:hydra_trophy"`, `hydra_ring_block = "minecraft:ancient_debris"`.
  - `[Ur-Ghast resurrection]`: `urghast_trophy_block = "twilightforest:ur_ghast_trophy"`, `urghast_ring_block = "twilightforest:knightmetal_block"`.
  - `[Snow Queen resurrection]`: `sq_trophy_block = "twilightforest:snow_queen_trophy"`, `sq_ring_block = "twilightforest:arctic_fur_block"`.

## Bosses, raids and events

All `5` pedestal items have empty `obtain` fields in the runtime TSV because they are placed directly in-world by `BossEvent.onLivingDeath` at `EntityUtil.bossChestLocation(boss)` rather than crafted or looted.

| Name | ID | Notes |
| --- | --- | --- |
| Naga Respawn Pedestal | `tfbr:respawn_naga` | Placed at `y - 1` on Naga death; trophy `twilightforest:naga_trophy`, ring `twilightforest:ironwood_block` |
| Lich Respawn Pedestal | `tfbr:respawn_lich` | Placed at `y - 1` on Lich death; trophy `twilightforest:lich_trophy`, ring `minecraft:gold_block` |
| Hydra Respawn Pedestal | `tfbr:respawn_hydra` | Placed at `y - 1` on Hydra death; trophy `twilightforest:hydra_trophy`, ring `minecraft:ancient_debris` |
| Ur-Ghast Pedestal | `tfbr:respawn_ur_ghast` | Placed at `y - 2` on Ur-Ghast death (+ radius-4 `twilightforest:encased_towerwood` floor at `y - 3`); trophy `twilightforest:ur_ghast_trophy`, ring `twilightforest:knightmetal_block` |
| Snow Queen Respawn Pedestal | `tfbr:respawn_snow_queen` | Placed at `y - 2` on Snow Queen death; trophy `twilightforest:snow_queen_trophy`, ring `twilightforest:arctic_fur_block` |

## Technical behaviour

- **Altar feedback (`RespawnBlock.java`):** Right-clicking an incomplete altar sends the localized `message.<boss>.incorrect` prompt and spawns repeating particles (`50` pulses, every `5` ticks) at the `8` ring offsets (`(±3, 0)`, `(0, ±3)`, `(±2, ±2)`) plus `(0, +1)` above the pedestal. Per the mod's store description, the trophy must face north.
- **Unexpanded legacy templates:** The jar ships leftover unexpanded `META-INF/mods.toml` (literal `${mod_id}`, `twilightforest [4.8,)`) and `pack.mcmeta` (literal `"${mod_id} resources"`, `pack_format = 18`).

## Integrations

- **Required:** [The Twilight Forest](the-twilight-forest.md).

## Evidence

- `pack/mods/tw-resurrection.pw.toml` (`tfbr-1.21.1-4.2.2.jar`, sha1 `d03070f8532bef6b7714ff8016b351e73ee8ce88`, CurseForge `916943` / `7382236`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/mods.toml`, `pack.mcmeta`, decompiled `BossEvent.java`, `RespawnBlock.java`, and lang file.
- Runtime config: `tfbr-common.toml`.
- Runtime inventory: `docs/mods/reference/data/tw-resurrection.tsv` (`5` items, `5` empty-obtain).
