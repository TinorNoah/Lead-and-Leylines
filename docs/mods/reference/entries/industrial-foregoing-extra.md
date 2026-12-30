+++
path = "mods/industrial-foregoing-extra.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Industrial Foregoing Extra

Industrial Foregoing Extra (`industrialforegoingextra`, `industrialforegoingextra-2101.1-build.5.jar`, `both` sides, MIT, author `Y_Xiao233`) heavily expands [industrial-foregoing](industrial-foregoing.md) with simulated laser/mob machines, a Big Dissolution Chamber, Dragon Generator, Arcane Dragon Egg Forging, Fermenter, Infuser, Fluid Crafting Table, Saucepan, Tier 1–6 addons (`speed`, `efficiency`, `processing`, `apple`, `energy`, `heal`, `thread`, `fortune`, `looting`), Dragon Star & Sculk Gear progression, and 4 custom fluids. It registers **77** TSV rows (`5` block-only + `72` items; `7` empty-obtain rows).

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.1,1.22)` (soft/implicit deps: `industrialforegoing`, `industrialforegoingsouls`, `productivebees` [absent]). Bundled JarJar libraries: none.

## In this pack

- **Tag fix (`pack/kubejs/server_scripts/tag_fixes.js:5-10`):** Removes 4 missing Productive Bees machine IDs (`breeding_chamber`, `bee_spawner`, `bee_fishing_device`, `bee_converter`) from `minecraft:needs_stone_tool` so tags load without warnings.
- **Asset warnings:** Noted in `docs/mods/configs.md:61` for upstream missing model/texture warnings on client reloads.
- **Configs (`.cache/mod-reference/server-config/industrialforegoingextra/`, all defaults):**
  - `machine.toml`: Simulated Ore Laser Base (`400` t, `40` FE/t, `4096` output limit), Simulated Mob Duplicator (`5000` FE/op, `100` t, `12` essence/HP), Simulated Mob Crusher (`400` t, `40` FE/t, `32k` mB tank), etc.
  - `misc.toml`: Ambient sound/particle chances for `liquid_sculk_matter` (`0.1%` sound, `20%` particle) and `liquid_dragon_breath` (`0.1%` sound, `20%` particle).
  - `tool.toml`: `SimulatedCardConfig` (`1` mob / `4` ore / `1` fluid), `AdvancedSimulatedCardConfig` (`4` mob / `8` ore / `1` fluid), `onlyOwnerCanCapture = false`.
- **Empty TSV obtain rows (7):** `netherite_gear` (unified by AlmostUnified to `alltheores:netherite_gear`), `air` (internal recipe placeholder), `creative_addon` (creative-only), and the 4 fluid buckets.

## Technical behaviour

- **Mixins (`industrialforegoingextra.mixins.json`, plugin `IFEMixinPlugin`):** `15` common mixins (`0` client, `0` server):
  - IF / IF Souls (10): `EnergyStorageAccessor`, `MixinAugmentWrapper`, `MixinFluidLaserBaseTile`, `MixinIndustrialMachineTile`, `MixinIndustrialProcessingTile`, `MixinIndustrialWorkingTile`, `MixinMachineFrameItem`, `MixinOreLaserBaseTile`, `MixinSoulLaserBaseBlockEntity`, `MixinStasisChamberTile`.
  - Productive Bees (5, absent): `BeeBreedingRecipeCategoryMixin`, `BeeConversionRecipeCategoryMixin`, `BeeFishingRecipeCategoryMixin`, `BeeSpawningRecipeCategoryMixin`, `CentrifugeRecipeCategoryMixin`.
- **Lang:** 99 keys (`26` tooltip/description/message/advancement keys).

## Items and gear

### Machines & generators (11)

| Name | ID | Notes |
| --- | --- | --- |
| Arcane Dragon Egg Forging | `industrialforegoingextra:arcane_dragon_egg_forging` | recipe crafting_shaped×1 [industrialforegoingextra:arcane_dragon_egg_forging]; mined indus… |
| Big Dissolution Chamber | `industrialforegoingextra:big_dissolution_chamber` | recipe industrialforegoingextra:shaped×1 [industrialforegoingextra:shaped/big_dissolution_… |
| Dragon Generator | `industrialforegoingextra:dragon_generator` | recipe crafting_shaped×1 [industrialforegoingextra:dragon_generator]; mined industrialfore… |
| Fermenter | `industrialforegoingextra:fermenter` | recipe crafting_shaped×1 [industrialforegoingextra:fermenter]; mined industrialforegoingex… |
| Fluid Crafting Table | `industrialforegoingextra:fluid_crafting_table` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |
| Infuser | `industrialforegoingextra:infuser` | recipe crafting_shaped×1 [industrialforegoingextra:infuser]; mined industrialforegoingextr… |
| Saucepan | `industrialforegoingextra:saucepan` | recipe crafting_shaped×1 [industrialforegoingextra:saucepan]; mined industrialforegoingext… |
| Simulated Fluid Laser Base | `industrialforegoingextra:simulated_fluid_laser_base` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |
| Simulated Mob Crusher | `industrialforegoingextra:simulated_mob_crusher` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |
| Simulated Mob Duplicator | `industrialforegoingextra:simulated_mob_duplicator` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |
| Simulated Ore Laser Base | `industrialforegoingextra:simulated_ore_laser_base` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |

### Tools, lenses, and frames (6)

| Name | ID | Notes |
| --- | --- | --- |
| Advanced Mob Imprisonment Tool | `industrialforegoingextra:advanced_mob_imprisonment_tool` | Enhanced mob capture tool (`onlyOwnerCanCapture = false`). |
| Simulated Card | `industrialforegoingextra:simulated_card` | Stores `1` mob / `4` ore / `1` fluid data (`tool.toml`). |
| Advanced Simulated Card | `industrialforegoingextra:advanced_simulated_card` | Stores `4` mob / `8` ore / `1` fluid data (`tool.toml`). |
| Laser Lens Dragon | `industrialforegoingextra:laser_lens_dragon` | recipe crafting_shapeless×1, industrialforegoing:dissolution_chamber×1 [industrialforegoin… |
| Laser Lens Sculk | `industrialforegoingextra:laser_lens_sculk` | recipe crafting_shapeless×1, industrialforegoing:dissolution_chamber×1 [industrialforegoin… |
| Ultimate Machine Frame | `industrialforegoingextra:ultimate_machine_frame` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |

### Materials, internal placeholders, and creative (12)

| Name | ID | Notes |
| --- | --- | --- |
| Apple Core | `industrialforegoingextra:apple_core` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |
| Dead Dragon Egg | `industrialforegoingextra:dead_dragon_egg` | recipe industrialforegoingextra:arcane_dragon_egg_forging×1 [industrialforegoingextra:arca… |
| Dragon Star | `industrialforegoingextra:dragon_star` | recipe industrialforegoingextra:infuser×1, industrialforegoingextra:shapeless×1 [industria… |
| Dragon Star Block | `industrialforegoingextra:dragon_star_block` | recipe industrialforegoingextra:shaped×1 [industrialforegoingextra:shaped/dragon_star_bloc… |
| Empty Nether Star | `industrialforegoingextra:empty_nether_star` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |
| Rough Dragon Star | `industrialforegoingextra:rough_dragon_star` | recipe industrialforegoing:dissolution_chamber×1 [industrialforegoing:dissolution_chamber/… |
| Netherite Gear | `industrialforegoingextra:netherite_gear` | **Empty TSV obtain:** recipe `industrialforegoingextra:shaped/netherite_gear` is unified by AlmostUnified to `alltheores:netherite_gear`. |
| Sculk Gear | `industrialforegoingextra:sculk_gear` | recipe industrialforegoingextra:shaped×1 [industrialforegoingextra:shaped/sculk_gear] |
| item.industrialforegoingextra.air | `industrialforegoingextra:air` | **Empty TSV obtain:** internal blank-slot placeholder used in `industrialforegoingextra:shaped` recipes. |
| block.industrialforegoingextra.bounding | `industrialforegoingextra:bounding` | Block-only multiblock filler (`hardness 3.5`). |
| Addon: Creative | `industrialforegoingextra:creative_addon` | **Empty TSV obtain:** creative-only addon, no survival recipe. |
| Creative Capacitor | `industrialforegoingextra:creative_capacitor` | Creative-only capacitor (loot table only, no crafting recipe). |

### Fluids & buckets (8)

| Name | ID | Notes |
| --- | --- | --- |
| Dragon Star Essence | `industrialforegoingextra:dragon_star_essence` |  |
| Dragon Star Essence Bucket | `industrialforegoingextra:dragon_star_essence_bucket` | **Empty TSV obtain:** filled from `dragon_star_essence` (produced via `industrialforegoing:fluid_extractor`). |
| Liquid Dragon Breath | `industrialforegoingextra:liquid_dragon_breath` | recipe industrialforegoing:dissolution_chamber×1, industrialforegoing:laser_drill_fluid×1 … |
| Liquid Dragon Breath Bucket | `industrialforegoingextra:liquid_dragon_breath_bucket` | **Empty TSV obtain:** filled from `liquid_dragon_breath` (`dissolution_chamber` / `laser_drill_fluid`). |
| Liquid Malic Acid | `industrialforegoingextra:liquid_malic_acid` |  |
| Liquid Malic Acid Bucket | `industrialforegoingextra:liquid_malic_acid_bucket` | **Empty TSV obtain:** filled from `liquid_malic_acid` (`dissolution_chamber`). |
| Liquid Sculk Matter | `industrialforegoingextra:liquid_sculk_matter` | recipe industrialforegoing:laser_drill_fluid×1 [industrialforegoing:laser_drill_fluid/liqu… |
| Liquid Sculk Matter Bucket | `industrialforegoingextra:liquid_sculk_matter_bucket` | **Empty TSV obtain:** filled from `liquid_sculk_matter` (`laser_drill_fluid`). |

### Speed, efficiency, and processing addons — Tiers 3–6 (12)

| Name | ID | Notes |
| --- | --- | --- |
| Addon: Speed Tier 3 | `industrialforegoingextra:speed_addon_3` | Dissolution Chamber tier-chain addon. |
| Addon: Speed Tier 4 | `industrialforegoingextra:speed_addon_4` | Dissolution Chamber tier-chain addon. |
| Addon: Speed Tier 5 | `industrialforegoingextra:speed_addon_5` | Dissolution Chamber tier-chain addon. |
| Addon: Speed Tier 6 | `industrialforegoingextra:speed_addon_6` | Dissolution Chamber tier-chain addon. |
| Addon: Efficiency Tier 3 | `industrialforegoingextra:efficiency_addon_3` | Dissolution Chamber tier-chain addon. |
| Addon: Efficiency Tier 4 | `industrialforegoingextra:efficiency_addon_4` | Dissolution Chamber tier-chain addon. |
| Addon: Efficiency Tier 5 | `industrialforegoingextra:efficiency_addon_5` | Dissolution Chamber tier-chain addon. |
| Addon: Efficiency Tier 6 | `industrialforegoingextra:efficiency_addon_6` | Dissolution Chamber tier-chain addon. |
| Addon: Processing Tier 3 | `industrialforegoingextra:processing_addon_3` | Dissolution Chamber tier-chain addon. |
| Addon: Processing Tier 4 | `industrialforegoingextra:processing_addon_4` | Dissolution Chamber tier-chain addon. |
| Addon: Processing Tier 5 | `industrialforegoingextra:processing_addon_5` | Dissolution Chamber tier-chain addon. |
| Addon: Processing Tier 6 | `industrialforegoingextra:processing_addon_6` | Dissolution Chamber tier-chain addon. |

### Apple, energy, heal, and thread addons — Tiers 1–6 (24)

| Name | ID | Notes |
| --- | --- | --- |
| Addon: Apple Tier 1 | `industrialforegoingextra:apple_addon_1` | Dissolution Chamber tier-chain addon. |
| Addon: Apple Tier 2 | `industrialforegoingextra:apple_addon_2` | Dissolution Chamber tier-chain addon. |
| Addon: Apple Tier 3 | `industrialforegoingextra:apple_addon_3` | Dissolution Chamber tier-chain addon. |
| Addon: Apple Tier 4 | `industrialforegoingextra:apple_addon_4` | Dissolution Chamber tier-chain addon. |
| Addon: Apple Tier 5 | `industrialforegoingextra:apple_addon_5` | Dissolution Chamber tier-chain addon. |
| Addon: Apple Tier 6 | `industrialforegoingextra:apple_addon_6` | Dissolution Chamber tier-chain addon. |
| Addon: Energy Tier 1 | `industrialforegoingextra:energy_addon_1` | Dissolution Chamber tier-chain addon. |
| Addon: Energy Tier 2 | `industrialforegoingextra:energy_addon_2` | Dissolution Chamber tier-chain addon. |
| Addon: Energy Tier 3 | `industrialforegoingextra:energy_addon_3` | Dissolution Chamber tier-chain addon. |
| Addon: Energy Tier 4 | `industrialforegoingextra:energy_addon_4` | Dissolution Chamber tier-chain addon. |
| Addon: Energy Tier 5 | `industrialforegoingextra:energy_addon_5` | Dissolution Chamber tier-chain addon. |
| Addon: Energy Tier 6 | `industrialforegoingextra:energy_addon_6` | Dissolution Chamber tier-chain addon. |
| Addon: Heal Tier 1 | `industrialforegoingextra:heal_addon_1` | Dissolution Chamber tier-chain addon. |
| Addon: Heal Tier 2 | `industrialforegoingextra:heal_addon_2` | Dissolution Chamber tier-chain addon. |
| Addon: Heal Tier 3 | `industrialforegoingextra:heal_addon_3` | Dissolution Chamber tier-chain addon. |
| Addon: Heal Tier 4 | `industrialforegoingextra:heal_addon_4` | Dissolution Chamber tier-chain addon. |
| Addon: Heal Tier 5 | `industrialforegoingextra:heal_addon_5` | Dissolution Chamber tier-chain addon. |
| Addon: Heal Tier 6 | `industrialforegoingextra:heal_addon_6` | Dissolution Chamber tier-chain addon. |
| Addon: Thread Tier 1 | `industrialforegoingextra:thread_addon_1` | Dissolution Chamber tier-chain addon. |
| Addon: Thread Tier 2 | `industrialforegoingextra:thread_addon_2` | Dissolution Chamber tier-chain addon. |
| Addon: Thread Tier 3 | `industrialforegoingextra:thread_addon_3` | Dissolution Chamber tier-chain addon. |
| Addon: Thread Tier 4 | `industrialforegoingextra:thread_addon_4` | Dissolution Chamber tier-chain addon. |
| Addon: Thread Tier 5 | `industrialforegoingextra:thread_addon_5` | Dissolution Chamber tier-chain addon. |
| Addon: Thread Tier 6 | `industrialforegoingextra:thread_addon_6` | Dissolution Chamber tier-chain addon. |

### Fortune & looting addons — Tiers 1–2 (4)

| Name | ID | Notes |
| --- | --- | --- |
| Addon: Fortune Tier 1 | `industrialforegoingextra:fortune_addon_1` | Dissolution Chamber tier-chain addon. |
| Addon: Fortune Tier 2 | `industrialforegoingextra:fortune_addon_2` | Dissolution Chamber tier-chain addon. |
| Addon: Looting Tier 1 | `industrialforegoingextra:looting_addon_1` | Dissolution Chamber tier-chain addon. |
| Addon: Looting Tier 2 | `industrialforegoingextra:looting_addon_2` | Dissolution Chamber tier-chain addon. |

## Integrations

- **Core:** [industrial-foregoing](industrial-foregoing.md), [industrial-foregoing-souls](industrial-foregoing-souls.md) (`MixinSoulLaserBaseBlockEntity`).
- **Unification:** [almostunified](almostunified.md) (`shaped/netherite_gear` → `alltheores:netherite_gear`).

## Needs a runtime test

- Confirm `industrialforegoingextra:dragon_generator` and Tier 5–6 addons stay balanced against MI/Mekanism power curves.

## Evidence

- Jar metadata & data: `industrialforegoingextra-2101.1-build.5.jar` (`META-INF/neoforge.mods.toml`, `industrialforegoingextra.mixins.json`, `data/industrialforegoingextra/recipe/`).
- Pack files: `pack/kubejs/server_scripts/tag_fixes.js:5-10`, `docs/mods/configs.md:61`.
- Configs: `.cache/mod-reference/server-config/industrialforegoingextra/{machine,misc,tool}.toml`.
- Runtime data: `docs/mods/reference/data/industrial-foregoing-extra.tsv` (77 rows), `.cache/mod-reference/runtime/recipes.json`.
