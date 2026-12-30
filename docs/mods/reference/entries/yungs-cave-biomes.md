+++
path = "mods/yungs-cave-biomes.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# YUNG's Cave Biomes (Forge/NeoForge)

YUNG's Cave Biomes (`yungscavebiomes`, `YungsCaveBiomes-1.21.1-NeoForge-3.1.1.jar`, `both` sides, ARR, authors `YUNGNICKYOUNG`, `HellionGames`, `Sully`, `LudoCrypt`, `Jasmine`, `K.jpg`, `Neko`, `Frenderman`, `Refresh Studios`) adds two underground Overworld biomes (**Frosted Caves** and **Lost Caves**), matching mobs (**Ice Cube** and **Sand Snapper**), falling icicles, ancient sandstone archaeology blocks, sandstorms, and two status effects. It registers **39** runtime entries (**2** biomes, **2** blocks, **2** effects, **2** mobs, **1** misc entity, **30** items; **5** empty-obtain rows: 2 spawn eggs, `ice_sheet`, `prickly_peach`, `suspicious_ancient_sand`).

Required dependencies: `minecraft` `[1.21, 1.22)`, `neoforge` `[21.0.0,)`, `yungsapi` `[1.21.1-NeoForge-5.1.6,)`, `terrablender` `[4.1.0.8,)`, `geckolib` `[4.7.6,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack datapack override (`pack/global_packs/required_data/lead-leylines-load-fixes/data/yungscavebiomes/worldgen/biome/lost_caves.json`):** Semantic diff against the jar copy shows two changes:
  1. Strips `//` JSON comments (and CRLF) for strict JSON parsing.
  2. Moves `yungscavebiomes:sand_snapper` (`weight: 50`, `minCount: 1`, `maxCount: 2`) from the `"ambient"` spawn pool into `"monster"`.
- **Default config (`.cache/mod-reference/server-config/yungscavebiomes-neoforge-1_21_1.toml`, no pack override):**
  - Lost Caves sandstorms: enabled (`120..600` s duration, `1200..2400` s cooldown, extra particles on).
  - Lost Caves noise: temperature `0.55..1.0`, humidity `-1.0..0.6`, continentalness `0.3..1.0`, depth `0.2..0.9`.
  - Frosted Caves noise: temperature `-1.0..-0.7`, continentalness `-0.19..1.0`, depth `0.2..0.9`.
  - Vanilla Dripstone Caves override: temperature `-0.7..1.0`, continentalness `0.8..1.0`, depth `0.2..0.9`.
- **Legacy tags:** Ships `data/forge/tags/worldgen/` alongside `data/c/tags/worldgen/` and `data/travelerstitles/tags/worldgen/`.

## Technical behaviour

- **Mixins (`yungscavebiomes.mixins.json`, 29 common + 9 client; `yungscavebiomes_neoforge.mixins.json` is empty):**
  - Worldgen & aquifers: `NoiseBasedChunkGeneratorMixin`, `NoiseChunkMixin`, `frosted_caves.AquiferMixin`, `marble_caves.AquiferMixin`, `marble_caves.NoiseChunkMixin`, plus `accessor.*` and `debug.*` mixins.
  - Frosted Caves mechanics: `frosted_caves.AbstractArrowMixin`, `AbstractCauldronBlockMixin`, `BlockMixin`, `CrossbowItemMixin`, `EntityMixin`, `LivingEntityMixin`, `SkeletonMixin`, `ThrownPotionMixin`.
  - Lost Caves mechanics: `lost_caves.BrushItemMixin`, `CactusBlockMixin`, `DeadBushBlockMixin`, `LivingEntityMixin`, `ServerLevelMixin`, and 9 client mixins (`ClientLevelMixin`, `ClientPacketListenerMixin`, `DecoratedPotRendererMixin`, `FogRendererMixin`, `LocalPlayerMixin`, `SheetsMixin`, `SpriteResourceLoaderMixin`, `PalettedPermutationsAccessor`, `DebugRendererMixin`).
- **Damage types & trims:** Registers `yungscavebiomes:falling_icicle`, `yungscavebiomes:prickly_vines` (tagged under `bypasses_shield` / `damages_helmet`), and the `ancient` armor trim pattern.
- **Data footprint:** `44` advancements, `33` recipes, `29` loot tables, `23` placed features, `19` configured features, `2` biome JSONs (`frosted_caves.json`, `lost_caves.json`), `127` lang keys (`19` tooltip/description/message/advancement keys).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Cave biome (2) | `yungscavebiomes:frosted_caves` | Temperature `0`; Overworld / Quantum Quarry; `85` spawn rows. |
| Cave biome (2) | `yungscavebiomes:lost_caves` | Temperature `2`; Overworld / Quantum Quarry; `76` spawn rows; sandstorms enabled. |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Monster (2) | `yungscavebiomes:ice_cube` | Health `32`, damage `3`, armor `2`; spawns in `frosted_caves`. |
| Monster (2) | `yungscavebiomes:sand_snapper` | Health `20`, damage `3`, armor `2`; spawns in `lost_caves` (moved to `"monster"` pool by `load-fixes`). |
| Misc entity (1) | `yungscavebiomes:icicle` | Falling icicle hazard entity. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Status effect (2) | `yungscavebiomes:buffeted` | Lost Caves sandstorm status effect. |
| Status effect (2) | `yungscavebiomes:frost` | Frosted Caves cold status effect. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Technical blocks (2) | `yungscavebiomes:potted_prickly_peach_cactus` | Block (`hardness 0`); drops `prickly_peach_cactus`. |
| Technical blocks (2) | `yungscavebiomes:prickly_vines_plant` | Block (`hardness 0`); drops `prickly_vines`. |
| Archaeology & trims (3) | `yungscavebiomes:ancient_armor_trim_smithing_template` | Shaped + `yungscavebiomes:archaeology/sand_snapper_loot`. |
| Archaeology & trims (3) | `yungscavebiomes:clock_pottery_sherd` | `sand_snapper_loot` + `alshanex_familiars` origin island brush table. |
| Archaeology & trims (3) | `yungscavebiomes:hourglass_pottery_sherd` | `sand_snapper_loot` + `alshanex_familiars` origin island brush table. |
| Sandstone & stone blocks (16) | `yungscavebiomes:ancient_sand` | Mined (`lost_caves`). |
| Sandstone & stone blocks (16) | `yungscavebiomes:ancient_sandstone` | Shaped + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:ancient_sandstone_slab` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:ancient_sandstone_stairs` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:ancient_sandstone_wall` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:brittle_ancient_sandstone` | Shaped + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:brittle_red_sandstone` | Shaped + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:brittle_sandstone` | Shaped + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:chiseled_ancient_sandstone` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:cut_ancient_sandstone` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:cut_ancient_sandstone_slab` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:layered_ancient_sandstone` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:layered_red_sandstone` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:layered_sandstone` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:smooth_ancient_sandstone` | Smelting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:smooth_ancient_sandstone_slab` | Shaped, stonecutting + mined. |
| Sandstone & stone blocks (16) | `yungscavebiomes:smooth_ancient_sandstone_stairs` | Shaped, stonecutting + mined. |
| Ice, flora & food (7) | `yungscavebiomes:frost_lily` | Mined (`frosted_caves`). |
| Ice, flora & food (7) | `yungscavebiomes:ice_sheet` | Creeping Ice; no direct recipe/loot in runtime data. |
| Ice, flora & food (7) | `yungscavebiomes:icicle` | Mined (`frosted_caves`). |
| Ice, flora & food (7) | `yungscavebiomes:rare_ice` | Enchanted Ice; mined (`frosted_caves`). |
| Ice, flora & food (7) | `yungscavebiomes:prickly_peach` | Food (`nutrition 4`, `saturation 2.4`); no direct recipe/loot in runtime data. |
| Ice, flora & food (7) | `yungscavebiomes:prickly_peach_cactus` | Mined (`lost_caves`). |
| Ice, flora & food (7) | `yungscavebiomes:prickly_vines` | Mined (`lost_caves`). |
| Archaeology block & spawn eggs (3) | `yungscavebiomes:suspicious_ancient_sand` | Brushable sand; no direct recipe/loot in runtime data. |
| Archaeology block & spawn eggs (3) | `yungscavebiomes:ice_cube_spawn_egg` | Creative/admin spawn egg; no survival recipe/loot. |
| Archaeology block & spawn eggs (3) | `yungscavebiomes:sand_snapper_spawn_egg` | Creative/admin spawn egg; no survival recipe/loot. |

## Integrations

- **Required dependencies:** [yungs-api-neoforge](yungs-api-neoforge.md), [terrablender-neoforge](terrablender-neoforge.md), [geckolib](geckolib.md).
- **Worldgen coexistence:** Shares `NoiseChunk` / `Aquifer` mixins with [yungs-better-caves](yungs-better-caves.md); both biomes appear in `excessive_utilities:quantum_quarry`.
- **Cross-mod tags & loot:** Sandstone blocks match `armageddon_mod` / `ars_unification` recipes; pottery sherds appear in `alshanex_familiars` brush loot.

## Needs a runtime test

- Confirm `lost_caves.json` override keeps `sand_snapper` spawning cleanly under the `"monster"` cap and verify Frosted/Lost Caves aquifer transitions alongside [yungs-better-caves](yungs-better-caves.md).

## Evidence

- Jar metadata & data: `YungsCaveBiomes-1.21.1-NeoForge-3.1.1.jar` (`META-INF/neoforge.mods.toml`, `yungscavebiomes.mixins.json`, `data/yungscavebiomes/worldgen/biome/`, `data/yungscavebiomes/damage_type/`, `data/yungscavebiomes/trim_pattern/`).
- Pack override: `pack/global_packs/required_data/lead-leylines-load-fixes/data/yungscavebiomes/worldgen/biome/lost_caves.json`.
- Config defaults: `.cache/mod-reference/server-config/yungscavebiomes-neoforge-1_21_1.toml`.
- Runtime data: `docs/mods/reference/data/yungs-cave-biomes.tsv` (39 rows).
