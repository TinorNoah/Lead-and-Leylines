+++
path = "mods/create-big-cannons-advanced-technologies.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create Big Cannons: Advanced Technologies

Create Big Cannons: Advanced Technologies (`cbc_at`, `cbc_at_Neoforge_1.21.1_0.1.4c.jar`, `both` sides, All-Rights-Reserved, author `_dsvv`) expands Create Big Cannons with heavy/twin/vertical autocannons, rocket pods, rifled barrels, silencers, muzzle brakes, fume extractors, and APDS/APDSFS/HEAT/cluster/rocket munitions (`245` TSV rows: `21` projectiles + `224` items, `186` empty-obtain).

## In this pack

- **Build:** `cbc_at_Neoforge_1.21.1_0.1.4c.jar` (`side = "both"`, `pack/mods/create-big-cannons-advanced-technologies.pw.toml`).
- **Pack recipe disables (`pack/global_packs/required_data/lead-leylines-load-fixes/data/cbc_at/recipe/`):** Disables `4` broken recipes via `neoforge:false`:
  - `cutting/rocket_pod_breech_cast_mould.json`
  - `cutting/rocket_pod_rail_cast_mould.json`
  - `cutting/twin_autocannon_barrel_cast_mould.json`
  - `munition/rocket/rocket_fuzing.json`
- **Runtime config (`cbc_at-server.toml`):** `[big_cannons].disablePhysicRework = false` (uses CBC:AT's projectile velocity rework).

## Weapons and vehicles

### Projectiles and rockets (`21` `entity-other` rows)

| Name | ID | Notes |
| --- | --- | --- |
| entity.cbc_at.ap_rocket | `cbc_at:ap_rocket` | misc |
| entity.cbc_at.apds_projectile | `cbc_at:apds_projectile` | misc |
| entity.cbc_at.apdsfs_projectile | `cbc_at:apdsfs_projectile` | misc |
| entity.cbc_at.cluster_projectile | `cbc_at:cluster_projectile` | misc |
| entity.cbc_at.flak_rocket | `cbc_at:flak_rocket` | misc |
| entity.cbc_at.ha_ap_projectile | `cbc_at:ha_ap_projectile` | misc |
| entity.cbc_at.ha_apds_projectile | `cbc_at:ha_apds_projectile` | misc |
| entity.cbc_at.ha_apdsfs_projectile | `cbc_at:ha_apdsfs_projectile` | misc |
| entity.cbc_at.ha_he_projectile | `cbc_at:ha_he_projectile` | misc |
| entity.cbc_at.ha_heat_copper_ray | `cbc_at:ha_heat_copper_ray` | misc |
| entity.cbc_at.ha_heat_projectile | `cbc_at:ha_heat_projectile` | misc |
| entity.cbc_at.ha_hef_projectile | `cbc_at:ha_hef_projectile` | misc |
| entity.cbc_at.ha_smoke_projectile | `cbc_at:ha_smoke_projectile` | misc |
| entity.cbc_at.he_projectile | `cbc_at:he_projectile` | misc |
| entity.cbc_at.he_rocket | `cbc_at:he_rocket` | misc |
| entity.cbc_at.hei_projectile | `cbc_at:hei_projectile` | misc |
| entity.cbc_at.hei_rocket | `cbc_at:hei_rocket` | misc |
| entity.cbc_at.medium_ap_rocket | `cbc_at:medium_ap_rocket` | misc |
| entity.cbc_at.medium_he_rocket | `cbc_at:medium_he_rocket` | misc |
| entity.cbc_at.medium_heat_rocket | `cbc_at:medium_heat_rocket` | misc |
| entity.cbc_at.medium_hef_rocket | `cbc_at:medium_hef_rocket` | misc |

### Cannon parts, moulds, and munitions (`224` `item` rows)

The **`186` empty-obtain items** stem from three causes:
- **Legacy 1.20.x `data/cbc_at/loot_tables/` (`292` files):** Uses the plural folder name instead of 1.21.1 `loot_table/`, so CBC:AT blocks have no loaded mined loot tables.
- **Legacy 1.20.x `data/cbc_at/recipes/` (`44` files):** Uses the plural folder name instead of 1.21.1 `recipe/`, so those 44 recipes never load.
- **CBC block recipes & custom munition recipe types:** `144` `data/cbc_at/block_recipes/` (casting/boring/built-up cannon steps) and custom `cbc_at` assembly/fuzing/tracer recipe types (`caseless_munition_assembly`, `cluster_munition_assembly`, `ha_munition_fuzing`, `ha_munition_assembly`, `ha_munition_tracer`, `ha_munition_tracer_removal`, `ha_munition_unfuzing`, `medium_rocket_assembly`, `rocket_assembly`, `rocket_munition_fuzing`), plus the `3` disabled cast-mould recipes in `lead-leylines-load-fixes`.

| Name | ID | Obtain / notes |
| --- | --- | --- |
| AP Rocket | `cbc_at:ap_rocket_item` | — |
| Armor Piercing Discarding Sabot (APDS) Autocannon Round | `cbc_at:apds_item` | recipe crafting_shaped×1 [cbc_at:munition/autocannon/apds_item] |
| Armor Piercing Discarding Sabot Fin Stabilised (APDSFS) Autocannon Round | `cbc_at:apdsfs_item` | recipe crafting_shaped×1 [cbc_at:munition/autocannon/apdsfs_item] |
| Charged AP Shot | `cbc_at:armor_piercing_cartridge` | — |
| Caseless AP Shot | `cbc_at:armor_piercing_caseless` | — |
| Charged AP Shell | `cbc_at:armor_piercing_shell_cartridge` | — |
| Caseless AP Shell | `cbc_at:armor_piercing_shell_caseless` | — |
| Autocannon Muzzle Brake Cast Mould | `cbc_at:autocannon_muzzle_brake_mould` | recipe create:cutting×1 [cbc_at:cutting/autocannon_muzzle_brake_cast_mould] |
| Autocannon Suppressor Cast Mould | `cbc_at:autocannon_silencer_mould` | recipe create:cutting×1 [cbc_at:cutting/autocannon_silencer_cast_mould] |
| Bronze Autocannon Muzzle Brake | `cbc_at:bronze_autocannon_muzzle_brake` | — |
| Bronze Autocannon Suppressor | `cbc_at:bronze_autocannon_silencer` | — |
| Bronze Fume Extractor | `cbc_at:bronze_fume_extractor` | — |
| Bronze Heavy Autocannon Barrel | `cbc_at:bronze_heavy_autocannon_barrel` | — |
| Bronze Heavy Autocannon Breech | `cbc_at:bronze_heavy_autocannon_breech` | — |
| Bronze Heavy Autocannon Muzzle Brake | `cbc_at:bronze_heavy_autocannon_muzzle_brake` | — |
| Bronze Heavy Autocannon Manual Breech | `cbc_at:bronze_heavy_autocannon_qfbreech` | — |
| Bronze Heavy Autocannon Recoil Spring | `cbc_at:bronze_heavy_autocannon_recoil_spring` | — |
| Bronze Heavy Autocannon Suppressor | `cbc_at:bronze_heavy_autocannon_silencer` | — |
| Bronze Muzzle Brake | `cbc_at:bronze_muzzle_brake` | — |
| Bronze Rifled Barrel | `cbc_at:bronze_rifled_barrel` | — |
| Bronze Rocket Pod Breech | `cbc_at:bronze_rocket_pod_breech` | — |
| Bronze Rocket Pod | `cbc_at:bronze_rocket_pod_rail` | — |
| Bronze Suppressor | `cbc_at:bronze_silencer` | — |
| Bronze Twin Autocannon Barrel | `cbc_at:bronze_twin_autocannon_barrel` | — |
| Bronze Twin Autocannon Breech | `cbc_at:bronze_twin_autocannon_breech` | — |
| Bronze Twin Autocannon Muzzle Brake | `cbc_at:bronze_twin_autocannon_muzzle_brake` | — |
| Bronze Twin Autocannon Recoil Spring | `cbc_at:bronze_twin_autocannon_recoil_spring` | — |
| Bronze Twin Autocannon Suppressor | `cbc_at:bronze_twin_autocannon_silencer` | — |
| Bronze Vertical Twin Autocannon Barrel | `cbc_at:bronze_vert_twin_autocannon_barrel` | — |
| Bronze Vertical Twin Autocannon Breech | `cbc_at:bronze_vert_twin_autocannon_breech` | — |
| Bronze Vertical Twin Autocannon Muzzle Brake | `cbc_at:bronze_vert_twin_autocannon_muzzle_brake` | — |
| Bronze Vertical Twin Autocannon Recoil Spring | `cbc_at:bronze_vert_twin_autocannon_recoil_spring` | — |
| Bronze Vertical Twin Autocannon Suppressor | `cbc_at:bronze_vert_twin_autocannon_silencer` | — |
| Built Up Nethersteel Rifled Barrel | `cbc_at:built_up_nethersteel_rifled_barrel` | — |
| Built Up Nethersteel Suppressor | `cbc_at:built_up_nethersteel_silencer` | — |
| Built Up Steel Rifled Barrel | `cbc_at:built_up_steel_rifled_barrel` | — |
| Built Up Steel Suppressor | `cbc_at:built_up_steel_silencer` | — |
| Cast Iron Autocannon Muzzle Brake | `cbc_at:cast_iron_autocannon_muzzle_brake` | — |
| Cast Iron Autocannon Suppressor | `cbc_at:cast_iron_autocannon_silencer` | — |
| Cast Iron Fume Extractor | `cbc_at:cast_iron_fume_extractor` | — |
| Cast Iron Heavy Autocannon Barrel | `cbc_at:cast_iron_heavy_autocannon_barrel` | — |
| Cast Iron Heavy Autocannon Breech | `cbc_at:cast_iron_heavy_autocannon_breech` | — |
| Cast Iron Heavy Autocannon Muzzle Brake | `cbc_at:cast_iron_heavy_autocannon_muzzle_brake` | — |
| Cast Iron Heavy Autocannon Manual Breech | `cbc_at:cast_iron_heavy_autocannon_qfbreech` | — |
| Cast Iron Heavy Autocannon Recoil Spring | `cbc_at:cast_iron_heavy_autocannon_recoil_spring` | — |
| Cast Iron Heavy Autocannon Suppressor | `cbc_at:cast_iron_heavy_autocannon_silencer` | — |
| Cast Iron Muzzle Brake | `cbc_at:cast_iron_muzzle_brake` | — |
| Cast Iron Rifled Barrel | `cbc_at:cast_iron_rifled_barrel` | — |
| Cast Iron Rocket Pod Breech | `cbc_at:cast_iron_rocket_pod_breech` | — |
| Cast Iron Rocket Pod | `cbc_at:cast_iron_rocket_pod_rail` | — |
| Cast Iron Suppressor | `cbc_at:cast_iron_silencer` | — |
| Cast Iron Twin Autocannon Barrel | `cbc_at:cast_iron_twin_autocannon_barrel` | — |
| Cast Iron Twin Autocannon Breech | `cbc_at:cast_iron_twin_autocannon_breech` | — |
| Cast Iron Twin Autocannon Muzzle Brake | `cbc_at:cast_iron_twin_autocannon_muzzle_brake` | — |
| Cast Iron Twin Autocannon Recoil Spring | `cbc_at:cast_iron_twin_autocannon_recoil_spring` | — |
| Cast Iron Twin Autocannon Suppressor | `cbc_at:cast_iron_twin_autocannon_silencer` | — |
| Cast Iron Vertical Twin Autocannon Barrel | `cbc_at:cast_iron_vert_twin_autocannon_barrel` | — |
| Cast Iron Vertical Twin Autocannon Breech | `cbc_at:cast_iron_vert_twin_autocannon_breech` | — |
| Cast Iron Vertical Twin Autocannon Muzzle Brake | `cbc_at:cast_iron_vert_twin_autocannon_muzzle_brake` | — |
| Cast Iron Vertical Twin Autocannon Recoil Spring | `cbc_at:cast_iron_vert_twin_autocannon_recoil_spring` | — |
| Cast Iron Vertical Twin Autocannon Suppressor | `cbc_at:cast_iron_vert_twin_autocannon_silencer` | — |
| Cluster Munition | `cbc_at:cluster` | — |
| Charged Cluster Munition | `cbc_at:cluster_cartridge` | — |
| Caseless Cluster Munition | `cbc_at:cluster_caseless` | — |
| Creative Heavy Autocannon Ammo Container | `cbc_at:creative_heavy_autocannon_ammo_box` | — |
| Flak Rocket | `cbc_at:flak_rocket_item` | — |
| Charged Fluid Shell | `cbc_at:fluid_shell_cartridge` | — |
| Caseless Fluid Shell | `cbc_at:fluid_shell_caseless` | — |
| Fume Extractor Cast Mould | `cbc_at:fume_extractor_cast_mould` | recipe create:cutting×1 [cbc_at:cutting/fume_extractor_cast_mould] |
| Charged Grapeshot | `cbc_at:grapeshot_cartridge` | recipe crafting_shapeless×1 [cbc_at:munition/grapeshot_cartridge] |
| Caseless Grapeshot | `cbc_at:grapeshot_caseless` | recipe crafting_shapeless×1 [cbc_at:munition/grapeshot_caseless] |
| Armor Piercing (AP) Heavy Autocannon Round | `cbc_at:ha_ap_item` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/ha_ap_item] |
| Armor Piercing Discarding Sabot (APDS) Heavy Autocannon Round | `cbc_at:ha_apds_item` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/ha_apds_item] |
| Armor Piercing Discarding Sabot Fin Stabilized (APDSFS) Heavy Autocannon Round | `cbc_at:ha_apdsfs_item` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/ha_apdsfs_item] |
| High Explosive (HE) Heavy Autocannon Round | `cbc_at:ha_he_item` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/ha_he_item] |
| High Explosive Anti Tank (HEAT) Heavy Autocannon Round | `cbc_at:ha_heat_item` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/ha_heat_item] |
| High Explosive Fragmentation (HE-F) Heavy Autocannon Round | `cbc_at:ha_hef_item` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/ha_hef_item] |
| Smoke Heavy Autocannon Round | `cbc_at:ha_smoke_item` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/ha_smoke_item] |
| High Explosive (HE) Autocannon Round | `cbc_at:he_item` | recipe crafting_shaped×1 [cbc_at:munition/autocannon/he_item] |
| HE Rocket | `cbc_at:he_rocket_item` | — |
| Heavy Autocannon Ammo Container | `cbc_at:heavy_autocannon_ammo_box` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/heavy_autocannon_ammo_box] |
| Heavy Autocannon Barrel Cast Mould | `cbc_at:heavy_autocannon_barrel_mould` | recipe create:cutting×1 [cbc_at:cutting/heavy_autocannon_barrel_cast_mould] |
| Heavy Autocannon Breech Cast Mould | `cbc_at:heavy_autocannon_breech_mould` | recipe create:cutting×1 [cbc_at:cutting/heavy_autocannon_breech_cast_mould] |
| Heavy Autocannon Cartridge | `cbc_at:heavy_autocannon_cartridge` | — |
| Empty Heavy Autocannon Cartridge | `cbc_at:heavy_autocannon_empty_cartridge` | recipe crafting_shaped×1 [cbc_at:munition/heavy_autocannon_munition/heavy_autocannon_empty_cartridge] |
| Heavy Autocannon Muzzle Brake Cast Mould | `cbc_at:heavy_autocannon_muzzle_brake_mould` | recipe create:cutting×1 [cbc_at:cutting/heavy_autocannon_muzzle_brake_cast_mould] |
| Heavy Autocannon Manual Breech Cast Mould | `cbc_at:heavy_autocannon_qfbreech_mould` | recipe create:cutting×1 [cbc_at:cutting/heavy_autocannon_qfbreech_cast_mould] |
| Heavy Autocannon Recoil Spring Cast Mould | `cbc_at:heavy_autocannon_recoil_spring_mould` | recipe create:cutting×1 [cbc_at:cutting/heavy_autocannon_recoil_spring_cast_mould] |
| Heavy Autocannon Suppressor Cast Mould | `cbc_at:heavy_autocannon_silencer_mould` | recipe create:cutting×1 [cbc_at:cutting/heavy_autocannon_silencer_cast_mould] |
| High Explosive Incendiary (HE-I) Autocannon Round | `cbc_at:hei_item` | recipe crafting_shaped×1 [cbc_at:munition/autocannon/hei_item] |
| HEI Rocket | `cbc_at:hei_rocket_item` | — |
| Charged HE Shell | `cbc_at:high_explosive_cartridge` | — |
| Caseless HE Shell | `cbc_at:high_explosive_caseless` | — |
| Medium AP Rocket | `cbc_at:medium_ap_rocket_item` | — |
| Medium HE Rocket | `cbc_at:medium_he_rocket_item` | — |
| Medium HEAT Rocket | `cbc_at:medium_heat_rocket_item` | — |
| Medium HEF Rocket | `cbc_at:medium_hef_rocket_item` | — |
| Muzzle Brake Cast Mould | `cbc_at:muzzle_brake_cast_mould` | recipe create:cutting×1 [cbc_at:cutting/muzzle_brake_cast_mould] |
| Nethersteel Fume Extractor | `cbc_at:nethersteel_fume_extractor` | — |
| Nethersteel Muzzle Brake | `cbc_at:nethersteel_muzzle_brake` | — |
| Nethersteel Rifled Barrel | `cbc_at:nethersteel_rifled_barrel` | — |
| Nethersteel Suppressor | `cbc_at:nethersteel_silencer` | — |
| Rifled Barrel Cast Mould | `cbc_at:rifled_barrel_cast_mould` | recipe create:cutting×1 [cbc_at:cutting/rifled_barrel_cast_mould] |
| Rocket Pod Breech Cast Mould | `cbc_at:rocket_pod_breech_mould` | — |
| Rocket Pod Cast Mould | `cbc_at:rocket_pod_rail_mould` | — |
| Charged Shrapnel Shell | `cbc_at:shrapnel_cartridge` | — |
| Caselesss Shrapnel Shell | `cbc_at:shrapnel_caseless` | — |
| Suppressor Cast Mould | `cbc_at:silencer_cast_mould` | recipe create:cutting×1 [cbc_at:cutting/silencer_cast_mould] |
| Charged Smoke Shell | `cbc_at:smoke_cartridge` | — |
| Caseless Smoke Shell | `cbc_at:smoke_caseless` | — |
| Charged Solid Shot | `cbc_at:solid_cartridge` | — |
| Caseless Solid Shot | `cbc_at:solid_caseless` | — |
| Steel Autocannon Muzzle Brake | `cbc_at:steel_autocannon_muzzle_brake` | — |
| Steel Autocannon Suppressor | `cbc_at:steel_autocannon_silencer` | — |
| Steel Fume Extractor | `cbc_at:steel_fume_extractor` | — |
| Steel Heavy Autocannon Barrel | `cbc_at:steel_heavy_autocannon_barrel` | — |
| Steel Heavy Autocannon Breech | `cbc_at:steel_heavy_autocannon_breech` | — |
| Steel Heavy Autocannon Muzzle Brake | `cbc_at:steel_heavy_autocannon_muzzle_brake` | — |
| Steel Heavy Autocannon Manual Breech | `cbc_at:steel_heavy_autocannon_qfbreech` | — |
| Steel Heavy Autocannon Recoil Spring | `cbc_at:steel_heavy_autocannon_recoil_spring` | — |
| Steel Heavy Autocannon Suppressor | `cbc_at:steel_heavy_autocannon_silencer` | — |
| Steel Muzzle Brake | `cbc_at:steel_muzzle_brake` | — |
| Steel Rifled Barrel | `cbc_at:steel_rifled_barrel` | — |
| Steel Rocket Pod Breech | `cbc_at:steel_rocket_pod_breech` | — |
| Steel Rocket Pod | `cbc_at:steel_rocket_pod_rail` | — |
| Steel Suppressor | `cbc_at:steel_silencer` | — |
| Steel Twin Autocannon Barrel | `cbc_at:steel_twin_autocannon_barrel` | — |
| Steel Twin Autocannon Breech | `cbc_at:steel_twin_autocannon_breech` | — |
| Steel Twin Autocannon Muzzle Brake | `cbc_at:steel_twin_autocannon_muzzle_brake` | — |
| Steel Twin Autocannon Recoil Spring | `cbc_at:steel_twin_autocannon_recoil_spring` | — |
| Steel Twin Autocannon Suppressor | `cbc_at:steel_twin_autocannon_silencer` | — |
| Steel Vertical Twin Autocannon Barrel | `cbc_at:steel_vert_twin_autocannon_barrel` | — |
| Steel Vertical Twin Autocannon Breech | `cbc_at:steel_vert_twin_autocannon_breech` | — |
| Steel Vertical Twin Autocannon Muzzle Brake | `cbc_at:steel_vert_twin_autocannon_muzzle_brake` | — |
| Steel Vertical Twin Autocannon Recoil Spring | `cbc_at:steel_vert_twin_autocannon_recoil_spring` | — |
| Steel Vertical Twin Autocannon Suppressor | `cbc_at:steel_vert_twin_autocannon_silencer` | — |
| Twin Autocannon Barrel Cast Mould | `cbc_at:twin_autocannon_barrel_mould` | — |
| Twin Autocannon Breech Cast Mould | `cbc_at:twin_autocannon_breech_mould` | recipe create:cutting×1 [cbc_at:cutting/twin_autocannon_breech_cast_mould] |
| Twin Autocannon Muzzle Brake Cast Mould | `cbc_at:twin_autocannon_muzzle_brake_mould` | recipe create:cutting×1 [cbc_at:cutting/twin_autocannon_muzzle_brake_cast_mould] |
| Twin Autocannon Recoil Spring Cast Mould | `cbc_at:twin_autocannon_recoil_spring_mould` | recipe create:cutting×1 [cbc_at:cutting/twin_autocannon_recoil_spring_cast_mould] |
| Twin Autocannon Suppressor Cast Mould | `cbc_at:twin_autocannon_silencer_mould` | recipe create:cutting×1 [cbc_at:cutting/twin_autocannon_silencer_cast_mould] |
| Unbored Bronze Autocannon Muzzle Brake | `cbc_at:unbored_bronze_autocannon_muzzle_brake` | — |
| Unbored Bronze Autocannon Suppressor | `cbc_at:unbored_bronze_autocannon_silencer` | — |
| Unbored Bronze Fume Extractor | `cbc_at:unbored_bronze_fume_extractor` | — |
| Unbored Bronze Heavy Autocannon Barrel | `cbc_at:unbored_bronze_heavy_autocannon_barrel` | — |
| Unbored Bronze Heavy Autocannon Breech | `cbc_at:unbored_bronze_heavy_autocannon_breech` | — |
| Unbored Bronze Heavy Autocannon Muzzle Brake | `cbc_at:unbored_bronze_heavy_autocannon_muzzle_brake` | — |
| Unbored Bronze Heavy Autocannon Manual Breech | `cbc_at:unbored_bronze_heavy_autocannon_qfbreech` | — |
| Unbored Bronze Heavy Autocannon Recoil Spring | `cbc_at:unbored_bronze_heavy_autocannon_recoil_spring` | — |
| Unbored Bronze Heavy Autocannon Suppressor | `cbc_at:unbored_bronze_heavy_autocannon_silencer` | — |
| Unbored Bronze Muzzle Brake | `cbc_at:unbored_bronze_muzzle_brake` | — |
| Unbored Bronze Rifled Barrel | `cbc_at:unbored_bronze_rifled_barrel` | — |
| Unbored Bronze Rocket Pod Breech | `cbc_at:unbored_bronze_rocket_pod_breech` | — |
| Unbored Bronze Rocket Pod | `cbc_at:unbored_bronze_rocket_pod_rail` | — |
| Unbored Bronze Suppressor | `cbc_at:unbored_bronze_silencer` | — |
| Unbored Bronze Twin Autocannon Barrel | `cbc_at:unbored_bronze_twin_autocannon_barrel` | — |
| Unbored Bronze Twin Autocannon Breech | `cbc_at:unbored_bronze_twin_autocannon_breech` | — |
| Unbored Bronze Twin Autocannon Muzzle Brake | `cbc_at:unbored_bronze_twin_autocannon_muzzle_brake` | — |
| Unbored Bronze Twin Autocannon Recoil Spring | `cbc_at:unbored_bronze_twin_autocannon_recoil_spring` | — |
| Unbored Bronze Twin Autocannon Suppressor | `cbc_at:unbored_bronze_twin_autocannon_silencer` | — |
| Unbored Bronze Vertical Twin Autocannon Barrel | `cbc_at:unbored_bronze_vert_twin_autocannon_barrel` | — |
| Unbored Bronze Vertical Twin Autocannon Breech | `cbc_at:unbored_bronze_vert_twin_autocannon_breech` | — |
| Unbored Bronze Vertical Twin Autocannon Muzzle Brake | `cbc_at:unbored_bronze_vert_twin_autocannon_muzzle_brake` | — |
| Unbored Bronze Vertical Twin Autocannon Recoil Spring | `cbc_at:unbored_bronze_vert_twin_autocannon_recoil_spring` | — |
| Unbored Bronze Vertical Twin Autocannon Suppressor | `cbc_at:unbored_bronze_vert_twin_autocannon_silencer` | — |
| Unbored Cast Iron Autocannon Muzzle Brake | `cbc_at:unbored_cast_iron_autocannon_muzzle_brake` | — |
| Unbored Cast Iron Autocannon Suppressor | `cbc_at:unbored_cast_iron_autocannon_silencer` | — |
| Unbored Cast Iron Fume Extractor | `cbc_at:unbored_cast_iron_fume_extractor` | — |
| Unbored Cast Iron Heavy Autocannon Barrel | `cbc_at:unbored_cast_iron_heavy_autocannon_barrel` | — |
| Unbored Cast Iron Heavy Autocannon Breech | `cbc_at:unbored_cast_iron_heavy_autocannon_breech` | — |
| Unbored Cast Iron Heavy Autocannon Muzzle Brake | `cbc_at:unbored_cast_iron_heavy_autocannon_muzzle_brake` | — |
| Unbored Cast Iron Heavy Autocannon Manual Breech | `cbc_at:unbored_cast_iron_heavy_autocannon_qfbreech` | — |
| Unbored Cast Iron Heavy Autocannon Recoil Spring | `cbc_at:unbored_cast_iron_heavy_autocannon_recoil_spring` | — |
| Unbored Cast Iron Heavy Autocannon Suppressor | `cbc_at:unbored_cast_iron_heavy_autocannon_silencer` | — |
| Unbored Cast Iron Muzzle Brake | `cbc_at:unbored_cast_iron_muzzle_brake` | — |
| Unbored Cast Iron Rifled Barrel | `cbc_at:unbored_cast_iron_rifled_barrel` | — |
| Unbored Cast Iron Rocket Pod Breech | `cbc_at:unbored_cast_iron_rocket_pod_breech` | — |
| Unbored Cast Iron Rocket Pod | `cbc_at:unbored_cast_iron_rocket_pod_rail` | — |
| Unbored Cast Iron Suppressor | `cbc_at:unbored_cast_iron_silencer` | — |
| Unbored Cast Iron Twin Autocannon Barrel | `cbc_at:unbored_cast_iron_twin_autocannon_barrel` | — |
| Unbored Cast Iron Twin Autocannon Breech | `cbc_at:unbored_cast_iron_twin_autocannon_breech` | — |
| Unbored Cast Iron Twin Autocannon Muzzle Brake | `cbc_at:unbored_cast_iron_twin_autocannon_muzzle_brake` | — |
| Unbored Cast Iron Twin Autocannon Recoil Spring | `cbc_at:unbored_cast_iron_twin_autocannon_recoil_spring` | — |
| Unbored Cast Iron Twin Autocannon Suppressor | `cbc_at:unbored_cast_iron_twin_autocannon_silencer` | — |
| Unbored Cast Iron Vertical Twin Autocannon Barrel | `cbc_at:unbored_cast_iron_vert_twin_autocannon_barrel` | — |
| Unbored Cast Iron Vertical Twin Autocannon Breech | `cbc_at:unbored_cast_iron_vert_twin_autocannon_breech` | — |
| Unbored Cast Iron Vertical Twin Autocannon Muzzle Brake | `cbc_at:unbored_cast_iron_vert_twin_autocannon_muzzle_brake` | — |
| Unbored Cast Iron Vertical Twin Autocannon Recoil Spring | `cbc_at:unbored_cast_iron_vert_twin_autocannon_recoil_spring` | — |
| Unbored Cast Iron Vertical Twin Autocannon Suppressor | `cbc_at:unbored_cast_iron_vert_twin_autocannon_silencer` | — |
| Unbored Nethersteel Fume Extractor | `cbc_at:unbored_nethersteel_fume_extractor` | — |
| Unbored Nethersteel Muzzle Brake | `cbc_at:unbored_nethersteel_muzzle_brake` | — |
| Unbored Nethersteel Rifled Barrel | `cbc_at:unbored_nethersteel_rifled_barrel` | — |
| Unbored Nethersteel Suppressor | `cbc_at:unbored_nethersteel_silencer` | — |
| Unbored Steel Autocannon Muzzle Brake | `cbc_at:unbored_steel_autocannon_muzzle_brake` | — |
| Unbored Steel Autocannon Suppressor | `cbc_at:unbored_steel_autocannon_silencer` | — |
| Unbored Steel Fume Extractor | `cbc_at:unbored_steel_fume_extractor` | — |
| Unbored Steel Heavy Autocannon Barrel | `cbc_at:unbored_steel_heavy_autocannon_barrel` | — |
| Unbored Steel Heavy Autocannon Breech | `cbc_at:unbored_steel_heavy_autocannon_breech` | — |
| Unbored Steel Heavy Autocannon Muzzle Brake | `cbc_at:unbored_steel_heavy_autocannon_muzzle_brake` | — |
| Unbored Steel Heavy Autocannon Manual Breech | `cbc_at:unbored_steel_heavy_autocannon_qfbreech` | — |
| Unbored Steel Heavy Autocannon Recoil Spring | `cbc_at:unbored_steel_heavy_autocannon_recoil_spring` | — |
| Unbored Steel Heavy Autocannon Suppressor | `cbc_at:unbored_steel_heavy_autocannon_silencer` | — |
| Unbored Steel Muzzle Brake | `cbc_at:unbored_steel_muzzle_brake` | — |
| Unbored Steel Rifled Barrel | `cbc_at:unbored_steel_rifled_barrel` | — |
| Unbored Steel Rocket Pod Breech | `cbc_at:unbored_steel_rocket_pod_breech` | — |
| Unbored Steel Rocket Pod | `cbc_at:unbored_steel_rocket_pod_rail` | — |
| Unbored Steel Suppressor | `cbc_at:unbored_steel_silencer` | — |
| Unbored Steel Twin Autocannon Barrel | `cbc_at:unbored_steel_twin_autocannon_barrel` | — |
| Unbored Steel Twin Autocannon Breech | `cbc_at:unbored_steel_twin_autocannon_breech` | — |
| Unbored Steel Twin Autocannon Muzzle Brake | `cbc_at:unbored_steel_twin_autocannon_muzzle_brake` | — |
| Unbored Steel Twin Autocannon Recoil Spring | `cbc_at:unbored_steel_twin_autocannon_recoil_spring` | — |
| Unbored Steel Twin Autocannon Suppressor | `cbc_at:unbored_steel_twin_autocannon_silencer` | — |
| Unbored Steel Vertical Twin Autocannon Barrel | `cbc_at:unbored_steel_vert_twin_autocannon_barrel` | — |
| Unbored Steel Vertical Twin Autocannon Breech | `cbc_at:unbored_steel_vert_twin_autocannon_breech` | — |
| Unbored Steel Vertical Twin Autocannon Muzzle Brake | `cbc_at:unbored_steel_vert_twin_autocannon_muzzle_brake` | — |
| Unbored Steel Vertical Twin Autocannon Recoil Spring | `cbc_at:unbored_steel_vert_twin_autocannon_recoil_spring` | — |
| Unbored Steel Vertical Twin Autocannon Suppressor | `cbc_at:unbored_steel_vert_twin_autocannon_silencer` | — |
| Vertical Twin Autocannon Barrel Cast Mould | `cbc_at:vert_twin_autocannon_barrel_mould` | recipe create:cutting×1 [cbc_at:cutting/vert_twin_autocannon_barrel_cast_mould] |
| Vertical Twin Autocannon Breech Cast Mould | `cbc_at:vert_twin_autocannon_breech_mould` | recipe create:cutting×1 [cbc_at:cutting/vert_twin_autocannon_breech_cast_mould] |
| Vertical Twin Autocannon Muzzle Brake Cast Mould | `cbc_at:vert_twin_autocannon_muzzle_brake_mould` | recipe create:cutting×1 [cbc_at:cutting/vert_twin_autocannon_muzzle_brake_cast_mould] |
| Vertical Twin Autocannon Recoil Spring Cast Mould | `cbc_at:vert_twin_autocannon_recoil_spring_mould` | recipe create:cutting×1 [cbc_at:cutting/vert_twin_autocannon_recoil_spring_cast_mould] |
| Vertical Twin Autocannon Suppressor Cast Mould | `cbc_at:vert_twin_autocannon_silencer_mould` | recipe create:cutting×1 [cbc_at:cutting/vert_twin_autocannon_silencer_cast_mould] |
| Wrought Iron Rocket Rail | `cbc_at:wrought_iron_medium_rocket_rail` | recipe crafting_shaped×1 [cbc_at:medium_rocket_rail] |
| Wrought Iron Rocket Rail End | `cbc_at:wrought_iron_medium_rocket_rail_breech` | recipe crafting_shaped×1 [cbc_at:medium_rocket_rail_breech] |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21,)`, `minecraft` `[1.21.1,1.22)`, `create` `[6.0.9,)` ([create](create.md)), and `createbigcannons` `[5.10,)` ([create-big-cannons](create-big-cannons.md)). No access transformer and no nested JarJar libraries.
- **Mixins (`cbc_at.mixins.json`, `JAVA_21`):** `6` common (`AbstractAutocannonProjectileMixin`, `BigCannonBlockMixin`, `CannonMountPointMixin`, `MountedAutocannonContraptionMixin`, `MountedBigCannonContraptionMixin`, `CannonCarriageEntityMixin`), `0` client, `0` server.
- **Data dirs in jar:** `data/cbc_at/loot_tables` (`292`, legacy plural), `data/createbigcannons/createbigcannons` (`156`), `data/cbc_at/block_recipes` (`144`), `data/cbc_at/recipe` (`52`), `data/cbc_at/recipes` (`44`, legacy plural), `data/minecraft/tags` (`4`), `data/create/tags` (`1`).

## Integrations

- **Required dependencies:** [create](create.md) and [create-big-cannons](create-big-cannons.md).

## Needs a runtime test

- Verify whether CBC:AT blocks drop nothing when broken due to the legacy `data/cbc_at/loot_tables/` directory name.
- Audit which survival recipes are lost under legacy `data/cbc_at/recipes/` (`44` files) in addition to the `4` disabled in `lead-leylines-load-fixes`.

## Evidence

- `pack/mods/create-big-cannons-advanced-technologies.pw.toml` (`cbc_at_Neoforge_1.21.1_0.1.4c.jar`, sha1 `c209e451ae6830dc2cc83c3b3cc9cb0490778998`, `side = "both"`).
- `pack/global_packs/required_data/lead-leylines-load-fixes/data/cbc_at/recipe/`.
- `META-INF/neoforge.mods.toml`, `cbc_at.mixins.json`, jar data directory counts.
- Runtime config `cbc_at-server.toml`.
- Runtime inventory: `docs/mods/reference/data/create-big-cannons-advanced-technologies.tsv` (`21` `entity-other`, `224` `item`, `186` empty-obtain).
