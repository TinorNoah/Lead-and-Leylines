+++
path = "mods/archaion.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# archaion

Archaion: Echoes of the Fallen (`archaion`, `archaion-1.21.1-1.4.5.jar`, `both` sides) adds the Ancient Keep structure (`archaion:ancient_keep`), 7 deepslate-age mobs including the 600 HP **Last of Deepslate** boss, custom trial spawners/vaults (`deepslate_spawner`, `deepslate_vault`), `echo_mace`, `echos_grace`, `impact_pearl`, and reinforced deepslate building blocks.

Required dependencies: `aaa_particles`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `archaion` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/archaion/{structure_toggle_config,structure_placement_config}.json5` enable `ancient_keep` (`spacing: 48`, `separation: 24`, `salt: 453678698` pre-Structurify; runtime `96/48` across 268 biomes).

### Problems found

- **No Armageddon tier lock:** `archaion:echo_mace` (`+7` AD, `-3.2` AS, `+300` Epic Fight poise damage) and `archaion:echos_grace` are not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **Unbreakable / structure-only reinforced deepslate blocks:** The 16 `reinforced_*` blocks, `deepslate_hologram`, `deepslate_spawner`, `deepslate_teleporter`, and `deepslate_vault` have no recipe or mining loot table (`archaion.tsv`).

## Technical behaviour

- **3 common mixins (`archaion.mixins.json`):**
  - `BlockEntityTypeMixin`: adds Archaion's vault blocks (`ACTrialVariants.isVaultBlock`) to `BlockEntityType.VAULT`.
  - `LivingEntityMixin`: ticks `ActionManager` instances on `ACEntity` mobs each server `aiStep`.
  - `MobMixin`: implements `IMixinMob` damage-modifier scaling inside `doHurtTarget`.
- **Global loot modifier (`ancient_keep_map_in_ancient_city.json`):** `40%` chance to inject `archaion:chests/ancient_keep_map` into `minecraft:chests/ancient_city` and `minecraft:chests/ancient_city_ice_box`.
- **Ancient Keep loop:** Defeating `deepslate_spawner` trial waves drops `archaion:echo_key`, unlocking `archaion:deepslate_vault` (`echos_grace_upgrade_smithing_template`, `echo_charge`). Defeating `archaion:last_of_deepslate` drops `archaion:echo_mace_upgrade_smithing_template`.

## Bosses, raids and events

| Name | ID | Stats | Placement | Drops |
| --- | --- | --- | --- | --- |
| Last of Deepslate | `archaion:last_of_deepslate` | 600 HP, 35 dmg, 15 armor | `archaion:ancient_keep/arena` | `entities/last_of_deepslate`: `echo_mace_upgrade_smithing_template`. |

## Creatures and NPCs

| Name | ID | Stats | Notes | Drops |
| --- | --- | --- | --- | --- |
| Deepslate Sentinel | `archaion:deepslate_sentinel` | 100 HP, 15 dmg, 8 armor | Keep guardian | - |
| Brave | `archaion:brave` | 55 HP, 12 dmg | Keep mob | `entities/brave`: `brave_rod`. |
| Haunter | `archaion:haunter` | 40 HP, 2 dmg | Keep mob | `entities/haunter`. |
| Slated | `archaion:slated` | 30 HP, 10 dmg, 2 armor | Keep mob | - |
| Grimoray | `archaion:grimoray` | 24 HP, 2 dmg | Spellcaster (`grimoray_spell`) | `entities/grimoray`. |
| Wight | `archaion:wight` | 22 HP, 2 dmg | Keep mob | - |

Helper / projectile entities (`entity-other`):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & attacks | `archaion:{echo_star,grimoray_spell,lod_falling_block,lod_intercept_blast,lod_slam,thrown_echo_mace,thrown_impact_pearl}` | Boss slams, thrown weapons, and spells. |

## Dimensions, biomes and structures

| Name | ID | Placement | Notes |
| --- | --- | --- | --- |
| Ancient Keep | `archaion:ancient_keep` | `surface_structures`, spacing `96/48` (268 biomes) | Located via `ancient_keep_map` in Ancient Cities; houses Last of Deepslate. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Armor Break | `archaion:armor_break` | Status effect. |

## Items and gear

| Name | ID | Obtain | Purpose |
| --- | --- | --- | --- |
| Echo Mace | `archaion:echo_mace` | Smithing (`echo_mace_upgrade_smithing`) | Mace (durability `250`, `+7` AD, `-3.2` AS, `+300` EF poise dmg). |
| Echo's Grace | `archaion:echos_grace` | Smithing (`echos_grace_upgrade_smithing`) | Equipment (durability `512`). |
| Echo Mace Template | `archaion:echo_mace_upgrade_smithing_template` | `entities/last_of_deepslate` | Upgrades into `echo_mace`. |
| Echo's Grace Template | `archaion:echos_grace_upgrade_smithing_template` | `chests/deepslate_vault` | Upgrades into `echos_grace`. |
| Echo Charge | `archaion:echo_charge` | `deepslate_vault`, entities | Upgrade ingredient. |
| Echo Key | `archaion:echo_key` | `deepslate_spawner` reward | Unlocks `deepslate_vault`. |
| Brave Rod | `archaion:brave_rod` | `entities/brave` | Crafts `brave_essence`. |
| Brave Essence | `archaion:brave_essence` | Crafted from `brave_rod` | Crafts `impact_pearl`. |
| Impact Pearl | `archaion:impact_pearl` | Crafted (`brave_essence`) | Throwable `thrown_impact_pearl`. |
| Deepslate Pillar | `archaion:deepslate_pillar` | Mined | Building block. |
| Soul Lamp | `archaion:soul_lamp` | Mined | Light block. |
| Keep mechanism blocks | `archaion:{deepslate_hologram,deepslate_spawner,deepslate_teleporter,deepslate_vault}` | Structure-only | Ancient Keep arena/trial blocks. |
| Reinforced Deepslate set | `archaion:{reinforced_bars,reinforced_chain,reinforced_deepslate_bricks,reinforced_deepslate_brick_slab,reinforced_deepslate_brick_stairs,reinforced_deepslate_brick_wall,reinforced_deepslate_pillar,reinforced_deepslate_tiles,reinforced_deepslate_tile_slab,reinforced_deepslate_tile_stairs,reinforced_deepslate_tile_wall,reinforced_grate,reinforced_polished_deepslate,reinforced_polished_deepslate_slab,reinforced_polished_deepslate_stairs,reinforced_polished_deepslate_wall}` | Structure-only (16 blocks) | Keep architecture blocks. |
| Spawn eggs | `archaion:*_spawn_egg` | Creative (7 eggs) | Spawns all Archaion mobs and boss. |

## Integrations

- **Dependencies:** `aaa_particles`.
- **Cristel Lib:** Placement and toggle configs for `ancient_keep`.
- **Epic Fight:** `echo_mace` carries `epicfight:stamina` and `epicfight_poise` modifiers in `archaion.tsv`.

## Needs a runtime test

- Confirm `archaion:ancient_keep` spawns cleanly at `96/48` spacing and its `deepslate_vault` renders properly with `BlockEntityTypeMixin`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/archaion/main/`: `BlockEntityTypeMixin.java`, `LivingEntityMixin.java`, `MobMixin.java`.
- Jar data: `archaion-1.21.1-1.4.5.jar` (`data/archaion/loot_modifiers/ancient_keep_map_in_ancient_city.json`).
- Configs: `.cache/mod-reference/server-config/cristellib/archaion/*.json5`.
- Runtime data: `docs/mods/reference/data/archaion.tsv`.
