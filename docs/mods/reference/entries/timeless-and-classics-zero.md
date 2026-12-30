+++
path = "mods/timeless-and-classics-zero.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# [TaCZ] Timeless and Classics Zero Guns

Timeless and Classics Zero (`tacz`, `tacz-neoforge-1.21.1-1.2.0-hotfix2.jar`, `both` sides) is the pack's primary firearm framework, adding data-driven guns, ammo, attachments, gunsmith/ammo/attachment workbenches, and ammo storage blocks. It registers 245 TSV IDs: 3 blocks, 2 `entity-other` entries, 17 items, 25 ammo types, 70 guns, and 128 attachments. External gunpacks in `pack/tacz/` extend it at runtime (6 packwiz gunpacks: `tacz-addons-daffas-arsenal`, `tacz-classics-reborn`, `tacz-cs`, `tacz-destiny-gun-pack`, `tacz-mcs2-gunpack`, `tacz-weapons-and-tactics`).

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries (5): `bcel-6.6.1`, `commons-math3-3.6.1`, `luaj-core-3.0.8-figura`, `luaj-jse-3.0.8-figura`, `simplebedrockmodel-2.6.4-neoforge-mc1.21.1`.

## In this pack

- **Recipe & progression gates (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):** Uses `tacz:gun_smith_table` as an ingredient in the gated Point Blank Gun Printer (`lead_leylines:gated_pointblank_printer`, line `83`), Keystone I: Bastion (`lead_leylines:keystone_1_bastion`, line `372`), and `kubejs:fracture_seal_gold` (line `487`).
- **Common config (`pack/config/tacz-common.toml`):** `HideGunPackCompatibilityWarning = true` (silences gunpack version-conversion warnings).
- **Server config (`.cache/mod-reference/server-config/tacz-server.toml`):**
  - **Combat multipliers:** `DamageBaseMultiplier = 1.0`, `ArmorIgnoreBaseMultiplier = 1.0`, `HeadShotBaseMultiplier = 1.0`, `WeightSpeedMultiplier = 0.015` (1.5% slow per kg).
  - **Movement & anti-cheat:** `EnableCrawl = true`, `EnableCrawlWithoutGun = true`, `CrawlMaxUpAngle = 45.0`, `CrawlMaxDownAngle = 30.0`, `UseHipFireInaccuracyWhileAirborne = false`, `AmmoBoxStackSize = 3`, `EnableDefaultGunSmithTableFilter = true`, `BulletHitBlockEffectSendDistance = 128`, `ServerShootNetworkCheck = true`, `ServerShootCooldownCheck = true`.
- **External gunpacks (`pack/tacz/`):** `tacz-addons-daffas-arsenal.pw.toml`, `tacz-classics-reborn.pw.toml`, `tacz-cs.pw.toml`, `tacz-destiny-gun-pack.pw.toml`, `tacz-mcs2-gunpack.pw.toml`, `tacz-weapons-and-tactics.pw.toml`.
- **Loot-table fixes (`pack/global_packs/required_data/lead-leylines-load-fixes/data/reinhardtshbm/loot_table/chests/`):** `pool_red_pedestal.json`, `safe/vault_standard.json`, `safe/vault_reinforced.json`, and `safe/vault_unbreakable.json` roll `reinhardtshbm:random_tacz_gun` conditioned on `reinhardtshbm:tacz_guns_available`.
- **Keybinds (`pack/config/defaultoptions/keybindings.txt:12-19`):** `crawl` → `Z`, `fire_select` → `J`, `zoom` → `Middle Mouse`, `refit` → `[`, `tacz_refit.open_editor` → `F4`.
- **UI & Quests:** Custom tooltip frame `ll_ns_tacz` in `pack/config/tooltipoverhaul/custom_frames.json:1073-1075`. Quest chapter `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt:32` tracks `tacz:gun_smith_table`.
- **Pack compatibility mixins (`leylines_patches`):** `TaczPackUpgraderRecipeDirMixin`, `TacticalBreachingGunshotLogMixin`, and `ClientTacticalBreachingHeatGuardMixin` under `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/`.
- **Empty `obtain` items (3 in TSV):**
  - `tacz:ammo_storage_gold` and `tacz:ammo_storage_diamond`: craftable via custom recipe serializer `tacz:ammo_storage_upgrade` (`data/tacz/recipe/ammo_storage_{gold,diamond}.json`), which omits a standard `result` field and is therefore missed by the static recipe scan.
  - `tacz:attachment`: generic base item carrier for data-driven attachment variants (used as the base ID by 19 external gunpack recipes/entries in TSV `used_in`).

### Problems found

- **Default gunpack layout keeps duplicate plural folders:** Inside `assets/tacz/custom/tacz_default_gun/data/tacz/`, the jar ships legacy `recipes/` (199 JSONs; 203 paths incl. dirs) and `advancements/` (24) alongside the `compat_1_21_1` singular `recipe/` (217 JSONs across all gunpack paths) and `advancement/` (24) trees. Top-level `data/tacz/` contains only 18 singular `recipe/` files and 0 `recipes/` files.
- **No Armageddon gear locks:** TaCZ guns and attachments are not tagged in `armageddon_gear_tags.js`.

## Technical behaviour

- **Mixins (5 common + 15 client):**
  - `tacz.mixins.json`: 5 common (`ClipContextMixin`, `LivingEntityMixin`, `ServerGamePacketListenerImplMixin`, `ServerPlayerMixin`, `ServerPlayNetHandlerMixin`) and 13 client (`AbstractButtonMixin`, `CreativeModeInventoryScreenMixin`, `EntityRenderDispatcherMixin`, `GameRendererMixin`, `HumanoidModelMixin`, `ItemInHandLayerMixin`, `ItemInHandRendererMixin`, `LanguageMixin`, `LocalPlayerMixin`, `MouseHandlerMixin`, `PlayerModelMixin`, `RenderSystemAccessor`, `SoundManagerPreparationsMixin`).
  - `tacz.compat.iris.mixins.json`: 1 client (`UnflushableWrapperAccessor`).
  - `tacz.compat.acceleratedrendering.mixins.json`: 1 client (`BedrockPartMixin`).
- **Global Loot Modifier (1):** `tacz:loot_table_injector` (`data/neoforge/loot_modifiers/global_loot_modifiers.json` → `data/tacz/loot_modifiers/loot_table_injector.json`), injecting gunpack `tacz_loot_injectors` such as `spawn_bonus_chest_taurus943.json`.
- **Scripting & models:** Bundles LuaJ (`luaj-core`, `luaj-jse`) and BCEL for gunpack logic scripts (`tacz/scripts×14` in jar) and `simplebedrockmodel` for Bedrock-format firearm models.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & displays (`entity-other`) | `tacz:{bullet,target_minecart}` | 2 `entity-other` entries; see `timeless-and-classics-zero.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Blocks | `tacz:{ammo_workbench,attachment_workbench,gun_smith_table}` | 3 blocks; full stats in `timeless-and-classics-zero.tsv`. |
| Core items | `tacz:{ammo,ammo_box,ammo_storage,ammo_storage_diamond,ammo_storage_gold,attachment,glow_gun_pegboard,gun_display_case,gun_pegboard,gun_smith_table,modern_kinetic_gun,statue,target,target_minecart,workbench_a,workbench_b,workbench_c}` | 17 items (incl. workbenches, ammo boxes, ammo storage tiers, base `attachment` carrier); see notes above for the 3 empty-obtain entries. |
| Ammo | `tacz:{12g,22wmr,300blk,308,30_06,338,357mag,40mm,45_70,45acp,46x30,500mag,50ae,50bmg,545x39,556x45,57x28,58x42,68x51fury,762x25,762x39,762x54,792x57,9mm,rpg_rocket}` | 25 default gunpack ammo types; full list in `timeless-and-classics-zero.tsv`. |
| Guns (1) | `tacz:{aa12,ai_awp,ak12,ak47,ak74m,aug,b93r,cz75,db_long,db_short,deagle,deagle_golden,fn_evolys,fn_fal,g36k,glock_17,hcar,hk416d,hk_g3,hk_mk23,hk_mp5a5,hk_mp7a1,hm50b,kar98,lonetrail,m1014,m107,m16a1,m16a4,m1866,m1897,m1911,m249,m320,m4a1,m700,m870,m95,m9a4,mcx_spear_lt,minigun,mk14,mk18,mrad,p320,p90,pkm,qbz_191,qbz_95,qr_24}` | 70 default gunpack guns; full list in `timeless-and-classics-zero.tsv`. |
| Guns (2) | `tacz:{rhino357,rpg7,rpk,scar_h,scar_l,scar_mk20,sks_tactical,spas_12,spr15hb,springfield1873,svd,taurus500,taurus943,tec_9,timeless50,type_81,ump45,urgi,uzi,vector45}` | 70 default gunpack guns; full list in `timeless-and-classics-zero.tsv`. |
| Attachments (1) | `tacz:{ammo_mod_fmj,ammo_mod_he,ammo_mod_hp,ammo_mod_i,ammo_mod_overpressure_recoil,ammo_mod_slug,bayonet_6h3,bayonet_m9,deagle_golden_long_barrel,extended_mag_1,extended_mag_2,extended_mag_3,grip_cobra,grip_cqr,grip_magpul_afg,grip_magpul_afg_2,grip_osovets_black,grip_rk0,grip_rk1_b25u,grip_rk6,grip_se_5,grip_td,grip_troy,grip_vertical_military,grip_vertical_ranger,grip_vertical_talon,laser_compact,laser_lopro,laser_ngal,laser_nightstick,laser_peq15,laser_peq6,light_extended_mag_1,light_extended_mag_2,light_extended_mag_3,muzzle_brake_cthulhu,muzzle_brake_cyclone_d2,muzzle_brake_mastiff_sg,muzzle_brake_pioneer,muzzle_brake_timeless50,muzzle_brake_trex,muzzle_choke_sg,muzzle_compensator_trident,muzzle_silencer_knight_qd,muzzle_silencer_mirage,muzzle_silencer_phantom_s1,muzzle_silencer_ptilopsis,muzzle_silencer_sg,muzzle_silencer_socom_rc1,muzzle_silencer_ursus}` | 128 default gunpack attachments; full list in `timeless-and-classics-zero.tsv`. |
| Attachments (2) | `tacz:{muzzle_silencer_vulture,muzzle_silencer_wraith,oem_barrel_cannon,oem_grip_cover,oem_m16a1_handguard_a2,oem_m1897_bayonet,oem_side_cover,oem_sight_1,oem_sight_2,oem_sight_aug,oem_sight_hk,oem_stock_heavy,oem_stock_light,oem_stock_removed,oem_stock_tactical,oem_stock_unfolded,scope_1866_4x,scope_1873_6x,scope_98k,scope_acog_ta31,scope_amg_10,scope_aug_default,scope_c79,scope_contender,scope_elcan_4x,scope_hamr,scope_lpvo_1_6,scope_mk4ert,scope_mk5hd,scope_pso_1,scope_qmk152,scope_reap_ir,scope_retro_2x,scope_standard_8x,scope_vudu,scope_xl50,scope_xm157,shotgun_extended_mag_1,shotgun_extended_mag_2,shotgun_extended_mag_3,sight_1p87,sight_552,sight_acro_pistol,sight_acro_rifle,sight_apm4s,sight_coyote,sight_deltapoint_pistol,sight_deltapoint_rifle,sight_exp3,sight_fastfire_pistol}` | 128 default gunpack attachments; full list in `timeless-and-classics-zero.tsv`. |
| Attachments (3) | `tacz:{sight_fastfire_rifle,sight_infitac_fmp13,sight_okp7,sight_p90,sight_pk06_pistol,sight_pk06_rifle,sight_rmr_dot,sight_sro_dot,sight_srs_02,sight_t1,sight_t2,sight_uh1,sniper_extended_mag_1,sniper_extended_mag_2,sniper_extended_mag_3,stock_ak12,stock_carbon_bone_c5,stock_heavy_ctr,stock_heavy_spas_12,stock_hk_slim_line,stock_m4ss,stock_militech_b5,stock_moe,stock_psg,stock_ripstock,stock_sba3,stock_tactical_ar,stock_tactical_spas_12}` | 128 default gunpack attachments; full list in `timeless-and-classics-zero.tsv`. |

## Integrations

- **Installed TaCZ addons & bridges:** [applied-tacz](applied-tacz.md), [create-timeless-and-classics-zero-tacz-port](create-timeless-and-classics-zero-tacz-port.md), [destiny-x-tacz](destiny-x-tacz.md), [dont-punch-my-tacz](dont-punch-my-tacz.md), [elite-x-quality-guns](elite-x-quality-guns.md), [emf-compat-tacz](emf-compat-tacz.md), [jet-just-enough-tacz](jet-just-enough-tacz.md), [tacz-addon](tacz-addon.md), [tacz-applied-ammo-box](tacz-applied-ammo-box.md), [tacz-armed-piglins](tacz-armed-piglins.md), [tacz-armed-pillagers](tacz-armed-pillagers.md), [tacz-armed-skeletons](tacz-armed-skeletons.md), [tacz-bandits](tacz-bandits.md), [tacz-bullet-proof-enchant](tacz-bullet-proof-enchant.md), [tacz-jade-compatibility-timeless-and-classics-zero](tacz-jade-compatibility-timeless-and-classics-zero.md), [tacz-pack-upgrader](tacz-pack-upgrader.md), [tacz-refit](tacz-refit.md), [tacz-tactical-breaching](tacz-tactical-breaching.md), [tacz-turrets](tacz-turrets.md), [tijons-epic-arsenal-tacz](tijons-epic-arsenal-tacz.md).
- **Pack compatibility & progression:** [leylines-patches](leylines-patches.md) (mixins listed above), [vics-point-blank](vics-point-blank.md) (Point Blank printer recipe consumes `tacz:gun_smith_table`).

## Needs a runtime test

- Verify `tacz:ammo_storage_gold` and `tacz:ammo_storage_diamond` upgrade crafting (`tacz:ammo_storage_upgrade`) works in JEI/EMI and in-game crafting tables.
- Confirm `tacz:loot_table_injector` spawns `spawn_bonus_chest_taurus943` cleanly under NeoForge 1.21.1 with `compat_1_21_1` active.

## Evidence

- Jar metadata & data: `tacz-neoforge-1.21.1-1.2.0-hotfix2.jar` (`META-INF/neoforge.mods.toml`, `META-INF/jarjar/*.jar`, `tacz*.mixins.json`, `data/neoforge/loot_modifiers/global_loot_modifiers.json`, `data/tacz/recipe/ammo_storage_{gold,diamond}.json`, `assets/tacz/custom/tacz_default_gun/data/tacz/`).
- Pack files: `pack/config/tacz-common.toml`, `pack/tacz/*.pw.toml`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:83,372,487`, `pack/config/defaultoptions/keybindings.txt:12-19`, `pack/config/tooltipoverhaul/custom_frames.json:1073-1075`, `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt:32`, `pack/global_packs/required_data/lead-leylines-load-fixes/data/reinhardtshbm/loot_table/chests/`.
- Compatibility mixins: `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/{ClientTacticalBreachingHeatGuardMixin,TacticalBreachingGunshotLogMixin,TaczPackUpgraderRecipeDirMixin}.java`.
- Configs: `.cache/mod-reference/server-config/tacz-server.toml`.
- Runtime data: `docs/mods/reference/data/timeless-and-classics-zero.tsv` (245 rows).
