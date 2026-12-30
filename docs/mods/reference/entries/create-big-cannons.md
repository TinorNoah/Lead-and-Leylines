+++
path = "mods/create-big-cannons.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# create-big-cannons

Create Big Cannons (`createbigcannons`, `createbigcannons-5.11.7+mc.1.21.1.jar`, `both` sides) adds artillery engineering to Create: multi-material cannons, autocannons, drop mortars, cannon carriages, munitions, fuzes, casting/boring/building multiblocks, and fluid/block armor physics. It adds 9 special blocks, 23 projectile/helper entities, and 194 items/blocks.

Required dependencies: `create`, `ritchiesprojectilelib`.

## In this pack

- **No pack overrides or scripts:** `createbigcannons` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Addon note:** Companion addon `cbc_at` is listed in `docs/mods/known-client-asset-issues.md:30` for missing blockstate/model assets.
- **Default server config (`.cache/mod-reference/server-config/createbigcannons-server.toml`):** `disableAllCannonFailure = false`, `damageRestriction = "ALL_DAMAGE"`, `projectilesChangeSurroundings = true`, `munitionBlocksCanExplode = true`, **`projectilesCanChunkload = true`**, **`smokeCloudsCanChunkload = true`**, `maxCannonLength = 64`, `maxLoaderLength = 64`, `maxCannonCastHeight = 32`, `builtUpCannonHeatingTime = 6000`, `deployersCanUseLoadingTools = false`, `compat.sable.sableRecoilMultiplier = 40.0`, `sableImpactForceMultiplier = 40.0`.

### Problems found

- **Projectiles & smoke clouds chunkload by default:** `projectilesCanChunkload = true` and `smokeCloudsCanChunkload = true`, and `damageRestriction = "ALL_DAMAGE"` allows full block destruction on hits/explosions.
- **3 recipes placed under `minecraft:` namespace (no vanilla overrides):** `data/minecraft/recipe/{big_cannon_sheet_inexpensive,cannon_welder_mirrored,wrought_iron_drop_mortar_end_mirrored}.json`.
- **Legacy `data/forge/fluid_casting_time/` tags:** Ships `molten_{bronze,cast_iron,steel}.json` under `forge:` alongside `c/fluid_casting_time`.
- **32 common + 15 client mixins:** Heavily hooks Create contraptions and rotation propagation (`AbstractContraptionEntity`, `Contraption`, `KineticBlockEntity`, `KineticNetwork`, `RotationPropagator`, `Pulley*`, `Mechanical*`), `ExplosionMixin`, `ServerLevelMixin`, Sable, FramedBlocks, Simulated, and RPL.
- **30 items show empty `obtain` in TSV:** Nethersteel built-up/unbored cannon casting/boring layers, 4 molten buckets, AlmostUnified-unified `bronze_*`/`steel_*`, `cannon_crafting_wand`, and `autocannon_cartridge`.

## Technical behaviour

- **Block armor data:** Ships `block_armor` maps for `framedblocks` (235), `copycats` (43), `createbigcannons` (6), `create` (5), `minecraft` (5), and `c` (3).
- **Curios:** Adds `#curios:head` slot entry (`data/curios/curios/slots/head.json`, `data/curios/tags/item/head.json`).
- **Sable physics compat:** Integrates recoil/impact scaling (`40.0x`) and fuzed projectile detonation for Sable sub-levels.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & contraptions (`entity-other`) | `createbigcannons:{ap_autocannon,ap_shell,ap_shot,bag_of_grapeshot,cannon_carriage,drop_mortar_shell,flak_autocannon,flak_burst,fluid_blob_burst,fluid_shell,gas_cloud,grapeshot_burst,he_shell,machine_gun_bullet,mortar_stone,pitch_contraption,primed_propellant,shot,shrapnel_burst,shrapnel_shell,smoke_emitter,smoke_shell,traffic_cone}` | 23 artillery shells, bursts, clouds, carriage, and pitch contraption entities. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `createbigcannons:{built_up_cannon,cannon_builder_head,cannon_cast,cannon_drill_bit,finished_cannon_cast,molten_bronze,molten_cast_iron,molten_nethersteel,molten_steel}` | 9 `block` entries. |
| Items (1) | `createbigcannons:{ap_autocannon_round,ap_shell,ap_shot,autocannon_ammo_container,autocannon_barrel_cast_mould,autocannon_breech_cast_mould,autocannon_cartridge,autocannon_cartridge_sheet,autocannon_recoil_spring_cast_mould,bag_of_grapeshot,basin_foundry_lid,big_cartridge,big_cartridge_sheet,block_armor_inspection_tool,bronze_autocannon_barrel,bronze_autocannon_breech,bronze_autocannon_breech_extractor,bronze_autocannon_recoil_spring,bronze_block,bronze_cannon_barrel,bronze_cannon_chamber,bronze_cannon_end,bronze_ingot,bronze_quickfiring_breech,bronze_scrap,bronze_sliding_breech,bronze_sliding_breechblock,built_up_nethersteel_cannon_barrel,built_up_nethersteel_cannon_chamber,built_up_steel_cannon_barrel,built_up_steel_cannon_chamber,cannon_builder,cannon_carriage,cannon_crafting_wand,cannon_drill,cannon_end_cast_mould,cannon_loader,cannon_mount,cannon_mount_extension,cannon_welder,cast_iron_autocannon_barrel,cast_iron_autocannon_breech,cast_iron_autocannon_breech_extractor,cast_iron_autocannon_recoil_spring,cast_iron_block,cast_iron_cannon_barrel,cast_iron_cannon_chamber,cast_iron_cannon_end,cast_iron_ingot}` | Part of 194 items/blocks/cannon parts/munitions/fuzes; full stats in `create-big-cannons.tsv`. |
| Items (2) | `createbigcannons:{cast_iron_nugget,cast_iron_quickfiring_breech,cast_iron_sliding_breech,cast_iron_sliding_breechblock,casting_sand,congealed_nitro,creative_autocannon_ammo_container,delayed_impact_fuze,delayed_inertia_fuze,drop_mortar_shell,empty_autocannon_cartridge,empty_machine_gun_round,empty_powder_charge,filled_autocannon_cartridge,fixed_cannon_mount,flak_autocannon_round,fluid_shell,gas_mask,guncotton,gunpowder_pinch,hardened_nitro,he_shell,impact_fuze,incomplete_bronze_autocannon_breech,incomplete_bronze_autocannon_recoil_spring,incomplete_bronze_sliding_breech,incomplete_cast_iron_autocannon_breech,incomplete_cast_iron_autocannon_recoil_spring,incomplete_cast_iron_sliding_breech,incomplete_nethersteel_screw_breech,incomplete_steel_autocannon_breech,incomplete_steel_autocannon_recoil_spring,incomplete_steel_screw_breech,incomplete_steel_sliding_breech,inertia_fuze,large_cast_mould,large_nethersteel_cannon_layer,large_steel_cannon_layer,log_cannon_chamber,log_cannon_end,machine_gun_round,medium_cast_mould,medium_nethersteel_cannon_layer,medium_steel_cannon_layer,molten_bronze_bucket,molten_cast_iron_bucket,molten_nethersteel_bucket,molten_steel_bucket,mortar_stone}` | Part of 194 items/blocks/cannon parts/munitions/fuzes; full stats in `create-big-cannons.tsv`. |
| Items (3) | `createbigcannons:{mortar_stone_projectile,nethersteel_block,nethersteel_cannon_barrel,nethersteel_cannon_chamber,nethersteel_ingot,nethersteel_nugget,nethersteel_screw_breech,nethersteel_screw_lock,nitropowder,packed_guncotton,packed_gunpowder,pair_of_cannon_wheels,partial_bronze_autocannon_breech_extractor,partial_cast_iron_autocannon_breech_extractor,partial_recoil_spring,partial_steel_autocannon_breech_extractor,partially_assembled_machine_gun_round,partially_filled_autocannon_cartridge,partially_formed_autocannon_cartridge,partially_formed_big_cartridge,powder_charge,proximity_fuze,quickfiring_mechanism,ram_head,ram_rod,recoil_spring,screw_breech_cast_mould,shot_balls,shrapnel_shell,sliding_breech_cast_mould,small_cast_mould,small_nethersteel_cannon_layer,small_steel_cannon_layer,smoke_shell,solid_shot,spring_wire,steel_autocannon_barrel,steel_autocannon_breech,steel_autocannon_breech_extractor,steel_autocannon_recoil_spring,steel_block,steel_cannon_barrel,steel_cannon_chamber,steel_ingot,steel_quickfiring_breech,steel_scrap,steel_screw_breech,steel_screw_lock,steel_sliding_breech}` | Part of 194 items/blocks/cannon parts/munitions/fuzes; full stats in `create-big-cannons.tsv`. |
| Items (4) | `createbigcannons:{steel_sliding_breechblock,thick_nethersteel_cannon_chamber,thick_steel_cannon_chamber,timed_fuze,tracer_tip,traffic_cone,unbored_bronze_autocannon_barrel,unbored_bronze_autocannon_breech,unbored_bronze_autocannon_recoil_spring,unbored_bronze_cannon_barrel,unbored_bronze_cannon_chamber,unbored_bronze_sliding_breech,unbored_cast_iron_autocannon_barrel,unbored_cast_iron_autocannon_breech,unbored_cast_iron_autocannon_recoil_spring,unbored_cast_iron_cannon_barrel,unbored_cast_iron_cannon_chamber,unbored_cast_iron_sliding_breech,unbored_large_nethersteel_cannon_layer,unbored_large_steel_cannon_layer,unbored_medium_nethersteel_cannon_layer,unbored_medium_steel_cannon_layer,unbored_nethersteel_screw_breech,unbored_small_nethersteel_cannon_layer,unbored_small_steel_cannon_layer,unbored_steel_autocannon_barrel,unbored_steel_autocannon_breech,unbored_steel_autocannon_recoil_spring,unbored_steel_screw_breech,unbored_steel_sliding_breech,unbored_very_large_nethersteel_cannon_layer,unbored_very_large_steel_cannon_layer,unbored_very_small_nethersteel_cannon_layer,unbored_very_small_steel_cannon_layer,very_large_cast_mould,very_large_nethersteel_cannon_layer,very_large_steel_cannon_layer,very_small_cast_mould,very_small_nethersteel_cannon_layer,very_small_steel_cannon_layer,wired_fuze,worm,worm_head,wrought_iron_cannon_chamber,wrought_iron_cannon_end,wrought_iron_drop_mortar_end,yaw_controller}` | Part of 194 items/blocks/cannon parts/munitions/fuzes; full stats in `create-big-cannons.tsv`. |

## Integrations

- **Dependencies:** `create`, `ritchiesprojectilelib`.
- **Optional compat:** FramedBlocks, Copycats+, Sable, Simulated, Curios.

## Needs a runtime test

- Confirm whether `projectilesCanChunkload` / `smokeCloudsCanChunkload` and `damageRestriction = "ALL_DAMAGE"` match multiplayer server grief/chunk rules.

## Evidence

- Jar metadata & data: `createbigcannons-5.11.7+mc.1.21.1.jar` (`createbigcannons.mixins.json`, `data/minecraft/recipe/*.json`, `data/forge/fluid_casting_time/**`, `data/curios/**`).
- Config: `.cache/mod-reference/server-config/createbigcannons-server.toml`.
- Runtime data: `docs/mods/reference/data/create-big-cannons.tsv`.
