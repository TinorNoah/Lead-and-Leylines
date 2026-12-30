+++
path = "mods/vics-point-blank.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Vic's Point Blank

Vic's Point Blank (`pointblank`, `pointblank-neoforge-1.21-2.2.0.jar`, `both` sides) is the pack's second firearm system beside TaCZ. It registers 332 TSV IDs: 7 `entity-other` entries, 1 villager profession (`pointblank:arms_dealer`), and 324 items. Per pack convention, the 4 external content packs in `pack/pointblank/` register their items under the `pointblank` namespace, so their guns and parts appear inside `vics-point-blank.tsv`.

Required dependency: `geckolib`. Bundled JarJar libraries: none.

## In this pack

- **Gun Printer gated (`pack/kubejs/server_scripts/fractured_realities_recipes.js:74-85,374`):** Replaces `pointblank:printer` with `lead_leylines:gated_pointblank_printer` (`industrialforegoing:plastic`, `modern_industrialization:electronic_circuit`, `industrial_core:carbon_composite_ingot`, `tacz:gun_smith_table`, `pointblank:gunmetal_ingot`). Keystone I: Bastion also consumes `pointblank:printer` (line `374`).
- **Content packs (`pack/pointblank/`):** 4 packwiz zip pins — `cyberpunk-2077-guns-for-vics-point-blank.pw.toml` (`cp2077_*`), `point-blank-official-extension-half-life-pack.pw.toml` (`hl_*`), `point-blank-official-gun-gale-pack.pw.toml` (`ggo_*`), and `point-blank-official-point-blank-extended-edition.pw.toml` (`pbext_*`).
- **Load-fix tag override (`pack/global_packs/required_data/lead-leylines-load-fixes/data/apothic_pointblank/tags/item/gun/small_arms.json`):** Replaces the `apothic_pointblank` `gun/small_arms` item tag with 45 explicit `pointblank` firearms.
- **Quests:** `pack/config/ftbquests/quests/chapters/act1_chromatic_abyss.snbt:118` and `combat_arsenal_bosses.snbt:60` track `pointblank:printer`.
- **Common config (`.cache/mod-reference/server-config/pointblank-common.toml`):**
  - **Combat & world interaction:** `autoReloadEnabled = "CREATIVE"`, `headshotDamageModifier = 3.0`, `hitscanDamageModifier = 1.0`, `knockback = 1.0`, **`explosionDestroyBlocksEnabled = true`**, `bulletsBreakGlassEnabled = true`, `itemDropChance = 0.35`, `maxItemDropCount = 7`.
  - **Village & economy:** `armsDealerHouse = 10` (0–20), `emeraldExchangeRate = 100.0`.
  - **Rendering & HUD:** `pipScopesEnabled = true`, `pipScopeRefreshRate = 2`, `advancedIrisIntegrationEnabled = true`, `customShadersEnabled = true`, `goreEnabled = true`, `goreSoundsEnabled = true`, `shellEjectionEnabled = true`, `ammoIndicatorEnabled = true`, `heatIndicatorEnabled = true`.
- **Empty `obtain` items (175 in TSV; 149 have `obtain`):** 137 are `cp2077_*` extension-pack items and 38 are non-Cyberpunk items (`ammocreative`, `ammodefault`, `fn40`, `ggo_*`, `hl_*`, `pbext_*`, etc.) crafted through Point Blank's custom Gun Printer / extension-pack registry or creative-only.
- **Note on dossier vs TSV:** The automated dossier flagged `305` items without recipe/loot/trade in its raw scan, whereas the final runtime TSV (`vics-point-blank.tsv`) records `149` items with `obtain` and `175` empty.

### Problems found

- **Destructive explosions enabled:** `explosionDestroyBlocksEnabled = true` and `bulletsBreakGlassEnabled = true` allow ordnance and bullets to break world blocks.
- **Dead legacy plural loot table:** Ships `data/pointblank/loot_tables/chests/village/village_arms_dealer_barn.json` (ignored on NeoForge 1.21.1; only `blocks/{printer,workstation}.json` exist under singular `data/pointblank/loot_table/`).
- **Known client asset issues (`docs/mods/known-client-asset-issues.md:51,59`):** Misnamespaced missing texture `minecraft:item/cp2077_e305_prospecta` and GeckoLib geometry JSON versions newer than 4.9.3 supports.
- **Commented placeholder URLs:** `META-INF/neoforge.mods.toml` retains commented-out `example.invalid` template URLs.

## Technical behaviour

- **Mixins (5 common + 25 client):**
  - `pointblank.mixins.json`: 4 common (`EntityMixin`, `LivingEntityMixin`, `ServerGamePacketListenerImplMixin`, `StructureTemplatePoolMixin`) and 15 client (`AnimatableManagerAccessor`, `AnimationControllerAccessor`, `CompositeRenderTypeAccessor`, `GameRendererAccessorMixin`, `GameRendererMixin`, `GuiGraphicsItemDecorationsMixin`, `GuiMixin`, `ItemInHandRendererMixin`, `LevelRenderMixin`, `MinecraftAccessorMixin`, `MinecraftDualSwapMixin`, `MinecraftHotbarSelectionMixin`, `MultiPlayerGameModeMixin`, `MouseHandlerMixin`, `PostPassMixin`).
  - `pointblank.neoforge.mixins.json`: 1 common (`FallbackResourceManagerMixin`) and 4 client (`BakedModelMixin`, `AbstractContainerScreenMixin`, `CreativeModeInventoryScreenMixin`, `RenderTargetMixin`).
  - `pointblank.mixins.compat.iris.json`: 6 client (`IrisShadowRendererMixin`, `FinalPassRendererMixin`, `ProgramSetMixin`, `RenderTargetsMixin`, `ShadowRendererMixin`, `IrisRenderingPipelineMixin`).
- **Data files in jar:** 138 `data/pointblank/recipe/*.json`, 61 `data/pointblank/items/*.json`, 1 village structure NBT (`data/pointblank/structure/village/all_terrain/arms_dealer_barn.nbt`), 2 singular block loot tables (`printer`, `workstation`), 1 legacy plural chest loot table (`village_arms_dealer_barn`).
- **Villager & printer classes:** `VillagerRegistry`, `event/VillagerTradesEvent`, `block/entity/PrinterBlockEntity`, `util/Tradeable`. (Bytecode not decompiled; `javap` unavailable in this environment without system Java runtime.)

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Villager profession | `pointblank:arms_dealer` | Arms Dealer village house (`arms_dealer_barn.nbt`, `armsDealerHouse = 10`). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & entities (`entity-other`) | `pointblank:{at4_rocket,grenade,grenade20mm,grenade40mm,hl_rebar,javelin_rocket,smaw_rocket}` | 7 `entity-other` entries; full list in `vics-point-blank.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Base mod items (1) | `pointblank:{aa12,acog,aimpoint,aimpoint_t2,ak12,ak47,ak74,ak_romgrip,ak_suppressor,ammo12gauge,ammo338lapua,ammo357,ammo45acp,ammo46,ammo50ae,ammo50bmg,ammo545,ammo556,ammo57,ammo68,ammo762,ammo762x51,ammo9mm,ammocreative,ammodefault,ammolasercharge,an94,ar57,ar_muzzlebrake,ar_suppressor,ar_suppressor_tan,at4,at4_rocket,aug,aughbar,ballista,c14,cantedrail,citoricxs,delta,deserteagle,drake_scope,eaglescope,fn40,foregrip}` | 147 base firearms, attachments, ammo, blocks, and materials; full stats in `vics-point-blank.tsv`. |
| Base mod items (2) | `pointblank:{foregrip_tan,g3,g36c,g36k,g41,glock17,glock18,glockstock,gm6lynx,gp25,grenade,grenade20mm,grenade40mm,guninternals,gunmetal_ingot,gunmetal_mesh,gunmetal_nugget,hamr,hawk_scope,heragrip,hi_red,hi_red_zoom,hk416,holographic,holographic558,holographic_em,hp_suppressor,hs12,javelin,javelin_rocket,l96a1,l96a1_hyperbeast,lamg,m1014,m134minigun,m16a1,m16a3kit,m1911a1,m203launcher,m249,m32mgl,m4a1,m4a1_asiimov,m4a1mod1,m4sopmodii}` | 147 base firearms, attachments, ammo, blocks, and materials; full stats in `vics-point-blank.tsv`. |
| Base mod items (3) | `pointblank:{m4sopmodii_bartender,m590,m870,m870modshotgun,m9,m950,m9_stock,mk14ebr,mk48,moa,moa_hg,motor,mp5,mp7,operatorreflex,p30l,p30l_compensator,p90,precision_scope,printer,processor,rf_suppressor,rhino,ro635,rspec,scarl,scarl_iss,sg_suppressor,shortgrip,sl8,smaw,smaw_rocket,smg_muzzlebrake,smg_suppressor,spas12,spear,spearblack,specter,srs,star15,star15mod3receiver,stubbygrip,stubbygriptan,tmp,tti_viper}` | 147 base firearms, attachments, ammo, blocks, and materials; full stats in `vics-point-blank.tsv`. |
| Base mod items (4) | `pointblank:{uar10,ulg99cannon,ump45,usp45,vector,wa2000,wolf_scope,workstation,xm29,xm3,xm7,xm7_suppressor}` | 147 base firearms, attachments, ammo, blocks, and materials; full stats in `vics-point-blank.tsv`. |
| Cyberpunk 2077 pack (`cp2077_*`) (1) | `pointblank:{cp2077_addvantage,cp2077_addvantage_black,cp2077_arasaka_hjke11_yukimura,cp2077_arasaka_hjke11_yukimura_genjiroh,cp2077_arasaka_hjke11_yukimura_skippy,cp2077_arasaka_hjsh18_masamune,cp2077_arasaka_hjsh18_masamune_rogue,cp2077_arasaka_jkex2_kenshin,cp2077_arasaka_jkex2_kenshin_frank,cp2077_arasaka_jkex2_kenshin_royce,cp2077_arasaka_jkex2_kenshin_spy,cp2077_arasaka_nowaki,cp2077_arasaka_senkoh_lx,cp2077_arasaka_senkoh_lx_proto,cp2077_arasaka_tamayura,cp2077_budget_arms_carnage,cp2077_budget_arms_carnage_guts,cp2077_budget_arms_carnage_judy,cp2077_budget_arms_slaughtomatic,cp2077_ca_liberty,cp2077_ca_liberty_dex,cp2077_ca_liberty_padre,cp2077_ca_liberty_rogue,cp2077_ca_liberty_yori,cp2077_ca_m2067_defender,cp2077_ca_m2067_defender_kurt,cp2077_ca_unity,cp2077_ca_unity_angelica,cp2077_ca_unity_iconic,cp2077_cerberus_behavioral_system,cp2077_cerberus_behavioral_system_decoded,cp2077_chimera_core,cp2077_chimera_firecracker,cp2077_chimera_focus,cp2077_chimera_overclocker,cp2077_chimera_sharpshooter,cp2077_clearvue_mk8,cp2077_cqo_kanone_mini_mk72,cp2077_darra_da8_umbra,cp2077_darra_da8_umbra_paco,cp2077_darra_da8_umbra_xmod2,cp2077_darra_dr12_quasar,cp2077_darra_dr12_quasar_baron,cp2077_darra_dr5_nova,cp2077_darra_dr5_nova_doomdoom}` | 145 content-pack items; full stats in `vics-point-blank.tsv`. |
| Cyberpunk 2077 pack (`cp2077_*`) (2) | `pointblank:{cp2077_darra_dr5_nova_hitman,cp2077_e255_percipient,cp2077_e255_percipient_blue,cp2077_e305_prospecta,cp2077_fang,cp2077_gaki,cp2077_gaki_red,cp2077_ha_4grit,cp2077_ha_4grit_catahoula,cp2077_hpo_kanone_max_mk77,cp2077_hpo_kanone_max_mk77_tan,cp2077_hypercritical_red_skin,cp2077_kanetsugu,cp2077_kang_tao_a22b_chao,cp2077_kang_tao_a22b_chao_ogou,cp2077_kang_tao_g58_dian,cp2077_kang_tao_g58_dian_yinglong,cp2077_katana,cp2077_katana_e3,cp2077_katana_saburo,cp2077_katana_wakako,cp2077_ma_ma70_hb,cp2077_ma_ma70_hb_xmod2,cp2077_malorian_arms_3516,cp2077_malorian_arms_overture,cp2077_malorian_arms_overture_cassidy,cp2077_malorian_arms_overture_dante,cp2077_malorian_arms_overture_dodger,cp2077_malorian_arms_overture_kerry,cp2077_malorian_arms_overture_river,cp2077_militech_ar_lexington,cp2077_militech_hercules_3ax,cp2077_militech_m10af_lexington,cp2077_militech_m10af_lexington_rook,cp2077_militech_m10af_lexington_wilson,cp2077_militech_m10af_lexington_xmod2,cp2077_militech_m179_achilles,cp2077_militech_m179_achilles_nash,cp2077_militech_m179_achilles_xmod2,cp2077_militech_m251s_ajax,cp2077_militech_m251s_ajax_barghest,cp2077_militech_m251s_ajax_moron,cp2077_militech_m76e_omaha,cp2077_militech_m76e_omaha_suzie,cp2077_militech_mk31_hmg}` | 145 content-pack items; full stats in `vics-point-blank.tsv`. |
| Cyberpunk 2077 pack (`cp2077_*`) (3) | `pointblank:{cp2077_militech_ticon,cp2077_militech_ticon_gwent,cp2077_militech_ticon_reed,cp2077_mk2x_grandstand,cp2077_nokota_d5_copperhead,cp2077_nokota_d5_copperhead_psalm,cp2077_nokota_d5_sidewinder,cp2077_nokota_d5_sidewinder_dws,cp2077_nokota_ndi_osprey,cp2077_nue_compensator,cp2077_os1_gimleteye,cp2077_project_cynosure_erebus,cp2077_rostovic_db2_satara,cp2077_rostovic_db2_satara_brick,cp2077_rostovic_db2_testera,cp2077_rostovic_db2_testera_leon,cp2077_rostovic_db4_igla,cp2077_rostovic_db4_igla_sovereign,cp2077_rostovic_db4_palica,cp2077_rostovic_kolac,cp2077_rostovic_kolac_mike,cp2077_so21_saika,cp2077_techtronika_metel,cp2077_techtronika_metel_kurt,cp2077_techtronika_metel_taigan,cp2077_techtronika_rt46_burya,cp2077_techtronika_rt46_burya_comrade,cp2077_techtronika_rt46_burya_king,cp2077_techtronika_rt46_burya_laika,cp2077_techtronika_spt32_grad,cp2077_techtronika_spt32_grad_borzaya,cp2077_techtronika_spt32_grad_buck,cp2077_techtronika_spt32_grad_panam,cp2077_techtronika_spt32_grad_sparky,cp2077_tomahawk,cp2077_tomahawk_agaou,cp2077_tsunami_kappa,cp2077_tsunami_kappa_george,cp2077_tsunami_kappa_xmod2,cp2077_tsunami_kyubi,cp2077_tsunami_kyubi_chinook,cp2077_tsunami_kyubi_myers,cp2077_tsunami_kyubi_xmod2,cp2077_tsunami_nekomata,cp2077_tsunami_nekomata_breakthrough}` | 145 content-pack items; full stats in `vics-point-blank.tsv`. |
| Cyberpunk 2077 pack (`cp2077_*`) (4) | `pointblank:{cp2077_tsunami_nekomata_foxhound,cp2077_tsunami_nue,cp2077_tsunami_nue_bree,cp2077_tsunami_nue_jackie,cp2077_tsunami_nue_maiko,cp2077_tsunami_rasetsu,cp2077_tsunami_rasetsu_suppressor,cp2077_type_2067,cp2077_xc_10_cetus,cp2077_xc_10_strix}` | 145 content-pack items; full stats in `vics-point-blank.tsv`. |
| Extended Edition pack (`pbext_*`) | `pointblank:{pbext_4570govt,pbext_9x39mm,pbext_akm,pbext_akm74s,pbext_aks74u,pbext_asval,pbext_malyuk,pbext_mk2,pbext_pkm,pbext_pkp,pbext_vintorezkit}` | 11 content-pack items; full stats in `vics-point-blank.tsv`. |
| Gun Gale pack (`ggo_*`) | `pointblank:{ggo_fiveseven,ggo_hecate,ggo_kagemitsu,ggo_migita,ggo_pchan,ggo_pistolrail,ggo_sirius2,ggo_sirius2silencer}` | 8 content-pack items; full stats in `vics-point-blank.tsv`. |
| Half-Life pack (`hl_*`) | `pointblank:{hl_coltpython,hl_crowbar,hl_mp5,hl_mp7,hl_omegasight,hl_pulserifle,hl_pythonlaser,hl_rebar,hl_resistancecrossbow,hl_resistancescope,hl_spas12,hl_taucannon,hl_uspmatch}` | 13 content-pack items; full stats in `vics-point-blank.tsv`. |

## Integrations

- **Required dependency:** [geckolib](geckolib.md).
- **Cross-mod bridges & progression:** [apotheosis-x-point-blank-compat](apotheosis-x-point-blank-compat.md) (with `apothic_pointblank` `small_arms` tag override in `lead-leylines-load-fixes`), [timeless-and-classics-zero](timeless-and-classics-zero.md) (`tacz:gun_smith_table` required by the gated Point Blank printer recipe).

## Needs a runtime test

- Confirm `pointblank:arms_dealer` barn chests actually populate (legacy `data/pointblank/loot_tables/chests/village/village_arms_dealer_barn.json` is ignored on 1.21.1).
- Verify `explosionDestroyBlocksEnabled = true` obeys server claim protection.
- Check Iris shader compatibility with `pipScopesEnabled = true` and `advancedIrisIntegrationEnabled = true`.

## Evidence

- Jar metadata & data: `pointblank-neoforge-1.21-2.2.0.jar` (`META-INF/neoforge.mods.toml`, `pointblank*.mixins.json`, `data/pointblank/recipe/`, `data/pointblank/loot_table/`, `data/pointblank/loot_tables/chests/village/village_arms_dealer_barn.json`, `data/pointblank/structure/village/all_terrain/arms_dealer_barn.nbt`).
- Pack files: `pack/pointblank/*.pw.toml`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:74-85,374`, `pack/global_packs/required_data/lead-leylines-load-fixes/data/apothic_pointblank/tags/item/gun/small_arms.json`, `pack/config/ftbquests/quests/chapters/{act1_chromatic_abyss,combat_arsenal_bosses}.snbt`, `docs/mods/known-client-asset-issues.md:51,59`.
- Configs: `.cache/mod-reference/server-config/pointblank-common.toml`.
- Runtime data: `docs/mods/reference/data/vics-point-blank.tsv` (332 rows).
