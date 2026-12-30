+++
path = "mods/extended-industrialization.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# extended-industrialization

Extended Industrialization (`extended_industrialization`, `extended-industrialization-1.16.5-1.21.1.jar`, `both` sides) expands Modern Industrialization with Processing Arrays, Machine Chainers, Tesla coils, batching multiblocks (Large Electric/Steam Macerator, Large Steam Furnace), Farmer/Composter/Canning Machine, Nano armor/saber, and Rainbow dyeing. It adds 9 fluid/special blocks, 1 helper entity (`nano_saber_sweep`), and 95 items/blocks.

Required dependencies: `guideme`, `modern_industrialization`, `tesseract_api`.

## In this pack

- **Exact-pinned by `leylines_patches`:** `docs/mods/rules.md:53` pins `1.16.5` (alongside Tesseract API `1.12.24` and MI `2.5.14`). Patched by `ExtendedIndustrializationEnchantmentLookupMixin` and `ClientExtendedIndustrializationEnchantmentLookupMixin` (`ElectricToolItem`, `SteamChainsawItem`).
- **No direct pack overrides or scripts:** Not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default startup config (`.cache/mod-reference/server-config/extended_industrialization-startup.toml`):** `tesla_coil_range = 32`, `machine_chainer_max_transfer_multiplier = 3`, `machine_chainer_max_connections = 64`, `allow_upgrades_in_processing_array = true`, `farmer_fertilizer_max_random_ticks = 80`, `processing_array_max_size = 4` (max 64), `large_electric_macerator_size = 16` (`0.75` EU), `large_steam_{macerator,furnace}_size = 8` (`0.75` EU), `runtime_generated_recipes.{canning_machine,composter} = true`, `lethal_tesla_coil.damage.superconductor = 2.147483647E9` (instant-kill).

### Problems found

- **9 common + 3 client mixins (`extended_industrialization.mixins.json`):** `ArmorDyeRecipeIgnoreRainbowItemsMixin`, `ElectricToolBreakSpeedMixin`, `MeowTradeMixin`, `RainbowDyedItemColorMixin`, `RemoveRainbowWhenDyeingMixin`, `TeslaNetworkHolderMinecraftServerMixin`, `TeslaNetworkReceiversPlayerMixin`, 2 MI accessors (`ActiveShapeComponentAccessor`, `ConfigurableItemStackAccessor`), and 3 client mixins (`AddMaterialAtlasesMixin`, `DontRenderWrenchStuffForParticleGeneratorMixin`, `NanoArmorDontUseVanillaRendererMixin`).
- **Lowering `processing_array_max_size` crashes existing worlds:** Explicitly warned in config comments.
- **6 Nano Saber global loot modifiers:** `auto_smelting` + `beheading` on `creeper`, `piglin`, `skeleton`, `wither_skeleton`, and `zombie`.
- **11 items show empty `obtain` in TSV:** 9 fluid buckets (`blazing_essence`, `composted_manure`, `distilled_water`, `honey`, `manure`, `npk_fertilizer`, `phosphoric_acid`, `potassium_chloride`, `potassium_hydroxide`), `canned_food` (runtime-generated recipe), and `netherite_dust` (AlmostUnified).
- **No Armageddon locks:** Nano armor/saber and electric tools are not gated in `armageddon_gear_tags.js`.

## Technical behaviour

- **Curios:** Adds the `shoulders` slot (`data/extended_industrialization/curios/slots/shoulders.json`) and tags `belt`, `hands`, and `shoulders`.
- **MI namespace recipe:** Ships `data/modern_industrialization/recipe/machines/machine_chainer/assembler.json`.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Helper (`entity-other`) | `extended_industrialization:nano_saber_sweep` | Nano Saber sweep projectile/FX entity. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Fluid / special blocks | `extended_industrialization:{blazing_essence,composted_manure,distilled_water,honey,manure,npk_fertilizer,phosphoric_acid,potassium_chloride,potassium_hydroxide}` | 9 `block` entries. |
| Items (1) | `extended_industrialization:{aluminum_tesla_winding,annealed_copper_tesla_winding,blazing_essence_bucket,bronze_bending_machine,bronze_composter,bronze_solar_boiler,bronze_waste_collector,canned_food,composted_manure_bucket,copper_tesla_winding,crystallized_honey,distilled_water_bucket,electric_alloy_smelter,electric_beacon,electric_bending_machine,electric_brewery,electric_canning_machine,electric_chainsaw,electric_composter,electric_farmer,electric_honey_extractor,electric_mining_drill,electric_waste_collector,electrum_tesla_winding,ev_tesla_receiver_hatch,granite_dust,honey_bucket,hv_photovoltaic_cell,hv_solar_panel,hv_tesla_receiver_hatch,large_configurable_chest,large_electric_furnace,large_electric_macerator,large_steam_furnace,large_steam_macerator,lethal_tesla_coil,looting_module,lv_photovoltaic_cell,lv_solar_panel,lv_tesla_receiver_hatch,machine_chainer,machine_chainer_relay,machine_config_card,manure_bucket,mulch,mv_photovoltaic_cell,mv_solar_panel,mv_tesla_receiver_hatch}` | Part of 95 items/blocks/machines/nano armor/tools/buckets; full stats in `extended-industrialization.tsv`. |
| Items (2) | `extended_industrialization:{nano_boots,nano_chestplate,nano_gravichestplate,nano_helmet,nano_leggings,nano_quantum_boots,nano_quantum_chestplate,nano_quantum_helmet,nano_quantum_leggings,nano_quantum_saber,nano_saber,netherite_dust,netherite_rotary_blade,npk_fertilizer_bucket,phosphoric_acid_bucket,polished_silver_machine_casing,potassium_chloride_bucket,potassium_hydroxide_bucket,processing_array,robot_auto_feeder,silk_touch_module,silver_curved_plate,silver_tesla_top_load,steam_chainsaw,steam_farmer,steel_alloy_smelter,steel_bending_machine,steel_brewery,steel_canning_machine,steel_combine,steel_composter,steel_honey_extractor,steel_plated_bricks,steel_solar_boiler,steel_waste_collector,superconductor_tesla_receiver_hatch,superconductor_tesla_winding,tesla_calibrator,tesla_coil,tesla_handheld_receiver,tesla_interdimensional_upgrade,tesla_particle_generator,tesla_receiver,tesla_tower,tin_can,ultimate_laser_drill,universal_transformer}` | Part of 95 items/blocks/machines/nano armor/tools/buckets; full stats in `extended-industrialization.tsv`. |

## Integrations

- **Dependencies:** `guideme`, `modern_industrialization`, `tesseract_api`.
- **Pack patches:** `leylines_patches` (`ExtendedIndustrializationEnchantmentLookupMixin` + client counterpart).
- **Curios:** `belt`, `hands`, `shoulders`.

## Needs a runtime test

- Confirm Nano Saber `beheading` GLMs do not conflict with other skull-drop modifiers, and verify `leylines_patches` enchantment lookup fixes work on both client and server.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/`: `{Client,}ExtendedIndustrializationEnchantmentLookupMixin.java`.
- Jar metadata & data: `extended-industrialization-1.16.5-1.21.1.jar` (`extended_industrialization.mixins.json`, `data/modern_industrialization/recipe/machines/machine_chainer/assembler.json`, `data/extended_industrialization/loot_modifiers/**`, `data/extended_industrialization/curios/**`).
- Config: `.cache/mod-reference/server-config/extended_industrialization-startup.toml`.
- Runtime data: `docs/mods/reference/data/extended-industrialization.tsv`.
