+++
path = "mods/advancedae.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AdvancedAE

AdvancedAE (`advanced_ae`, `AdvancedAE-1.6.12-1.21.1.jar`, `both` sides) expands Applied Energistics 2 with the **Quantum Computer** multiblock, **Reaction Chamber**, **Quantum Armor** with upgrade cards, Advanced Pattern Providers/Encoders, ME Stock Export / Advanced IO buses, Throughput Monitor, and the Wireless Quantum Crafter Terminal. It registers 68 TSV IDs: 1 block (`quantum_infusion_block`) and 67 items.

Required dependencies: `ae2`, `ae2addonlib`, `geckolib`. Bundled JarJar libraries (2): `ae2addonlib-1.0.3-1.21.1`, `ae2wtlib_api-19.2.5`. Ships 39 AE2 guide files (`assets/advanced_ae/ae2guide/`).

## In this pack

- **Armageddon tier lock (`pack/kubejs/server_scripts/armageddon_gear_tags.js:88`):** Tags `advanced_ae:quantum_{helmet,chestplate,leggings,boots}` into `forge:voiderite_armor` (Tier 6+, requires Vaedric).
- **Quest (`pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:736,741`):** Tracks `advanced_ae:reaction_chamber` and `advanced_ae:quantum_core`.
- **Common config (`.cache/mod-reference/server-config/advanced_ae-common.toml`):**
  - **Quantum Computer:** `quantumComputerMaxSize = 7`, `quantumComputerAcceleratorThreads = 8`, `quantumComputerMaxMultiThreaders = 1` (×`4`), `quantumComputermaxDataEntanglers = 1` (×`4`).
  - **Quantum Armor:** `quantumArmorPercentageDamageAbsorption = 30`, `quantumArmorEvasionChance = 30`, `quantumArmorHpBuffer = 20`, `quantumArmorStrengthBoost = 10`, `quantumArmorAttackSpeedBoost = 5`, `quantumArmorLuckBoost = 2`, `quantumArmorMaxReachBoost = 5`, `quantumArmorRenegerationPerTick = 10` (÷10 = `1.0` heart/tick), `quantumArmorMaxFlightSpeed = 10`, `quantumArmorMagnetRange = 12`, `quantumArmorMaxWalkSpeed = 60` (÷10), `quantumArmorMaxSprintSpeed = 80` (÷10), `quantumArmorSwimSpeedBoost = 80` (÷10), `quantumArmorMaxStepHeight = 3`, `quantumArmorMaxJumpHeight = 3`.
  - **Misc:** `throughputMonitorCacheSize = 80`.
- **Empty `obtain` items (2 in TSV):**
  - `advanced_ae:adv_processing_pattern` — encoded in-world via `advanced_ae:adv_pattern_encoder`.
  - `advanced_ae:quantum_infusion_bucket` — bucketed from `advanced_ae:quantum_infusion_source` fluid produced by `data/advanced_ae/recipe/quantum_infusion.json` (`advanced_ae:reaction`, `20000` E, `4000` mB water + `quantum_infused_dust` → `1000` mB).

### Problems found

- **Empty legacy `data/minecraft/{advancements,recipes}/` directories** shipped in jar (ignored in NeoForge 1.21.1).
- **Cross-mod progression note:** `quantum_infusion_bucket` is consumed by `industrialforegoingextra:shaped/big_dissolution_chamber`; Quantum Computer blocks and `shattered_singularity` feed heavily into [omnisequence-transfinite](omnisequence-transfinite.md) (`molecularmanipulator`) and [ufo-future](ufo-future.md).

## Technical behaviour

- **Mixins (`mixins.aae.json`):** `12` common (`MixinContainerPatternModifier`, `MixinEncodedPatternItem`, `MixinIOBusPartInvoker`, `MixinLivingEntity`, `MixinPatternEncodingLogic`, `MixinPatternEncodingTermMenu`, `MixinPatternProviderLogic`, `appflux.MixinAdvPatternProviderLogic`, `appflux.MixinAdvPatternProviderLogicHost`, `appflux.MixinAdvPatternProviderMenu`, `cpu.MixinCraftingCPUMenu`, `cpu.MixinCraftingService`) and `4` client (`appflux.MixinAdvPatternProviderScreen`, `appflux.MixinSmallAdvPatternProviderScreen`, `client.BuiltInModelHooksAccessor`, `client.ModelBakeryMixin`).
- **Data footprint:** 105 recipes, 73 advancements, 18 loot tables, 5 Curios files.
- **Lang:** 246 keys (`81` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Fluid block (1) | `advanced_ae:quantum_infusion_block` | In-world fluid block (`hardness 20`). |
| Items & machines (1) | `advanced_ae:{adv_pattern_encoder,adv_pattern_provider,adv_pattern_provider_capacity_upgrade,adv_pattern_provider_part,adv_pattern_provider_upgrade,adv_processing_pattern,advanced_io_bus_part,attack_speed_card,auto_feeding_card,auto_stock_card,camo_card,data_entangler,evasion_card,flight_card,flight_drift_card,hp_buffer_card,import_export_bus_part,jump_height_card,lava_immunity_card,luck_card,magnet_card,night_vision_card,pick_craft_card,portable_workbench_card,printed_quantum_processor,quantum_accelerator,quantum_alloy,quantum_alloy_block,quantum_alloy_plate,quantum_alloy_slab,quantum_alloy_stairs,quantum_alloy_wall,quantum_boots,quantum_chestplate,quantum_core,quantum_crafter,quantum_crafter_terminal,quantum_helmet,quantum_infused_dust,quantum_infusion_bucket,quantum_leggings,quantum_multi_threader,quantum_processor,quantum_processor_press,quantum_storage_128}` | 67 items (Quantum Computer, Quantum Armor + cards, buses, processors, patterns); full stats in `advancedae.tsv`. |
| Items & machines (2) | `advanced_ae:{quantum_storage_256,quantum_storage_component,quantum_structure,quantum_unit,quantum_upgrade_base,reach_card,reaction_chamber,recharging_card,regeneration_card,shattered_singularity,small_adv_pattern_provider,small_adv_pattern_provider_part,sprint_speed_card,step_assist_card,stock_export_bus_part,strength_card,swim_speed_card,throughput_monitor,throughput_monitor_configurator,walk_speed_card,water_breathing_card,wireless_quantum_crafter_terminal}` | 67 items (Quantum Computer, Quantum Armor + cards, buses, processors, patterns); full stats in `advancedae.tsv`. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [geckolib](geckolib.md) (plus bundled `ae2addonlib` and `ae2wtlib_api`).
- **Connected addons & pack systems:** [applied-energistics-2-wireless-terminals](applied-energistics-2-wireless-terminals.md), [applied-flux](applied-flux.md), [armageddon](armageddon.md) (`forge:voiderite_armor` gate), [curios](curios.md), [omnisequence-transfinite](omnisequence-transfinite.md), [ufo-future](ufo-future.md).

## Needs a runtime test

- Confirm Quantum Armor upgrade cards (`evasion`, `flight`, `regeneration`) behave properly alongside Epic Fight and `armageddon_gear_tags.js`.

## Evidence

- Jar metadata & data: `AdvancedAE-1.6.12-1.21.1.jar` (`META-INF/jarjar/*.jar`, `mixins.aae.json`, `data/advanced_ae/recipe/quantum_infusion.json`, empty `data/minecraft/{advancements,recipes}/`).
- Pack files: `pack/kubejs/server_scripts/armageddon_gear_tags.js:88`, `pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:736,741`.
- Configs: `.cache/mod-reference/server-config/advanced_ae-common.toml`.
- Runtime data: `docs/mods/reference/data/advancedae.tsv` (68 rows).
