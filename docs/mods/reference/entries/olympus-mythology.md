+++
path = "mods/olympus-mythology.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# olympus-mythology

Olympus! (`olympusmythology`, `olympusmythology-neoforge-1.21.1-1.1.4.jar`, `both` sides) adds Greek mythology relics and weapons (Curios + Trident/Spear/Bow), Harpies & Elite Harpies, pentelic marble / terracotta building blocks, and the Celestial Parthenon structure with its spawner/key/locked-chest encounter.

Required dependencies: [curios](curios.md), `knightlib`.

## In this pack

- **Tooltip Overhaul frame:** `pack/config/tooltipoverhaul/custom_frames.json:1213` defines `ll_ns_olympusmythology` for the `olympusmythology` namespace.
- **No other pack overrides:** Not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/olympusmythology/{structure_toggle_config,structure_placement_config}.json5` enable `celestial_parthenon` (`spacing: 24`, `separation: 8`, `salt: 19707121` pre-Structurify; runtime `48/16` in 8 biomes).

### Problems found

- **No Armageddon tier lock:** Olympus! weapons (`poseidon_trident`, `spear_of_ares`, `bow_of_artemis`, durability `2000`) and Curios relics are not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **Raw projectile lang keys:** `olympusmythology:harpy_projectile`, `poseidon_trident`, `spear_of_ares`, and `summoning_spears` display raw `entity.olympusmythology.*` keys.

## Technical behaviour

- **10 mixins (`olympusmythology.neoforge.mixins.json`, 5 common + 5 client):**
  - Legacy `olympus:` → `olympusmythology:` migration (`LegacyNamespace.java`): `ChunkSerializerMixin` (migrates chunk `structures` and block entity `LootTable`), `PlayerAdvancementsMixin`, and `ServerRecipeBookMixin`.
  - Combat: `AbstractArrowMixin` (tracks `ARTEMIS_ARROW` attachment and hides crit particles), `LivingEntityMixin` (sets `spear_of_ares` swing duration to `10` and plays its attack sound).
  - Client: `HumanoidModelMixin`, `ItemInHandLayerMixin`, `ItemInHandRendererMixin`, `LivingEntityRendererMixin`, `PlayerRendererMixin` (third/first-person `spear_of_ares` attack animations and rendering).
- **Parthenon loop:** Defeating the wave inside `olympusmythology:parthenon_spawner` drops `olympusmythology:parthenon_key` (`ParthenonSpawnerBlockEntity.java:206`), which opens `olympusmythology:locked_chest` (`LockedChestBlock.java:68`) yielding `olympusmythology:chests/parthenon_chest` relics and weapons.
- **Curios (`data/curios/tags/item/`):** `belt` (`instruments_of_hephaestus`), `bracelet` (`bracers_of_zeus`), `feet` (`hermes_sandals`), `head` (`helmet_of_hades`), `jewelry` (`persephone_cup`).
- **No villager trades:** No `VillagerTradesEvent` / `WandererTradesEvent` handlers in source.

## Creatures and NPCs

| Name | ID | Stats | Spawn | Notes |
| --- | --- | --- | --- | --- |
| Elite Harpy | `olympusmythology:elite_harpy` | 70 HP, 8 dmg, 8 armor | 34 biomes | Stronger Harpy variant. |
| Harpy | `olympusmythology:harpy` | 35 HP, 5 dmg, 6 armor | 34 biomes | Fires `harpy_projectile`. |

Helper / projectile entities (`entity-other`):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & fx | `olympusmythology:{absorbed_soul,harpy_projectile,poseidon_trident,spear_of_ares,summoning_spears}` | Combat projectiles and summon effects. |

## Dimensions, biomes and structures

| Name | ID | Placement | Notes |
| --- | --- | --- | --- |
| Celestial Parthenon | `olympusmythology:celestial_parthenon` | `top_layer_modification`, spacing `48/16` (8 biomes) | Contains `parthenon_spawner` and `locked_chest`. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Invisibility of Hades | `olympusmythology:invisibility_of_hades` | Status effect. |
| Lightning Stun | `olympusmythology:lightning_stun` | Status effect. |

## Items and gear

| Name | ID | Obtain | Purpose |
| --- | --- | --- | --- |
| Aphrodite's Lyre | `olympusmythology:aphrodite_lyre` | `chests/parthenon_chest` | Greek relic. |
| Artemis's Bow | `olympusmythology:bow_of_artemis` | `chests/parthenon_chest` | Bow (durability `2000`, `ARTEMIS_ARROW`). |
| Bracers of Zeus | `olympusmythology:bracers_of_zeus` | `chests/parthenon_chest` | Curio (`bracelet`). |
| Helmet of Hades | `olympusmythology:helmet_of_hades` | `chests/parthenon_chest` | Curio (`head`). |
| Hermes' Sandals | `olympusmythology:hermes_sandals` | `chests/parthenon_chest` | Curio (`feet`). |
| Instruments of Hephaestus | `olympusmythology:instruments_of_hephaestus` | `chests/parthenon_chest` | Curio (`belt`). |
| Persephone's Cup | `olympusmythology:persephone_cup` | `chests/parthenon_chest` | Curio (`jewelry`). |
| Poseidon's Trident | `olympusmythology:poseidon_trident` | `chests/parthenon_chest` | Trident (durability `2000`, `+9` AD, `-2.8` AS, `+40%` swim speed). |
| Spear of Ares | `olympusmythology:spear_of_ares` | `chests/parthenon_chest` | Spear (durability `2000`, `+8` AD, `-2.7` AS, `+1.5` reach). |
| Parthenon Key | `olympusmythology:parthenon_key` | Dropped by `parthenon_spawner` | Unlocks `locked_chest`. |
| Locked Chest | `olympusmythology:locked_chest` | Structure (`celestial_parthenon`) | Unlocked by `parthenon_key`. |
| Parthenon Spawner | `olympusmythology:parthenon_spawner` | Structure (`celestial_parthenon`) | Spawns encounter and drops `parthenon_key`. |
| Air Cloud Block | `olympusmythology:air_cloud_block` | Crafted | Cloud block. |
| Climbing Rose | `olympusmythology:climbing_rose` | Crafted | Decorative flower. |
| Poppy of Demeter | `olympusmythology:poppy_of_demeter` | Mined / loot | Flower. |
| Pentelic Marble set | `olympusmythology:{pentelic_marble,pentelic_marble_slab,pentelic_marble_stairs,pentelic_marble_wall,pentelic_marble_column,pentelic_marble_brick,pentelic_marble_brick_slab,pentelic_marble_brick_stairs,pentelic_marble_brick_wall,cracked_pentelic_marble_brick,cracked_pentelic_marble_brick_slab,cracked_pentelic_marble_brick_stairs,cracked_pentelic_marble_brick_wall,polished_pentelic_marble,polished_pentelic_marble_slab,polished_pentelic_marble_stairs,polished_pentelic_marble_wall}` | Mined / crafted / polished (Create sandpaper) | Building stone family (17 blocks). |
| Terracotta Tiles | `olympusmythology:{parthenon_terracotta_tiles,parthenon_terracotta_tile_slab,parthenon_terracotta_tile_stairs}` | Stonecutting / crafting | Roofing tiles. |
| Spawn eggs | `olympusmythology:{elite_harpy,harpy}_spawn_egg` | Creative | Spawns Harpy variants. |

## Integrations

- **Dependencies:** [curios](curios.md) (5 slots), `knightlib`.
- **Create / Create Dragons Plus:** Sandpaper polishing recipes for polished pentelic marble.
- **Tooltip Overhaul:** `ll_ns_olympusmythology` custom frame (`custom_frames.json:1213`).
- **Cristel Lib:** Placement and toggle configs for `celestial_parthenon`.

## Needs a runtime test

- Confirm whether `spear_of_ares` custom animations interact cleanly with Epic Fight movesets.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/olympus-mythology/main/dev/xylonity/olympus/`: `mixins/*`, `common/compat/LegacyNamespace.java`, `LockedChestBlock.java`, `ParthenonSpawnerBlockEntity.java`.
- Jar data: `olympusmythology-neoforge-1.21.1-1.1.4.jar` (`data/curios/tags/item/*.json`).
- Configs & pack files: `.cache/mod-reference/server-config/cristellib/olympusmythology/*.json5`, `pack/config/tooltipoverhaul/custom_frames.json:1213`.
- Runtime data: `docs/mods/reference/data/olympus-mythology.tsv`.
