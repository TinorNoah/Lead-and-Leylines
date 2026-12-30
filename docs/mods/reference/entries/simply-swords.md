+++
path = "mods/simply-swords.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Simply Swords [Fabric & Forge]

Simply Swords (`simplyswords`, `simplyswords-neoforge-1.70.2-1.21.1.jar`, `both` sides) adds tiered weapon archetypes (longswords, katanas, twinblades, rapiers, spears, glaives, scythes, chakrams, claymores, halberds, etc.), unique legendary weapons with special abilities/gem sockets/awakenings, Runic weapons, 49 gem powers, and a loot pity system. It registers 301 TSV IDs: 38 mob effects, 15 entities, 59 `entity-other` VFX/projectile entities, 49 gem powers, and 140 items.

Required dependencies: `architectury`, `fzzy_config`, `simplytooltips`.

## In this pack

- **Armageddon gear tier locks (`pack/kubejs/server_scripts/armageddon_gear_tags.js`):**
  - `iron_tools` (line `8`): `/^simplyswords:iron_/`
  - `emerald_tools` (line `24`): `/^simplyswords:gold_/`
  - `diamond_tools` (line `38`): `/^simplyswords:diamond_/`
  - `netherite_tools` (lines `57-58`): `/^simplyswords:netherite_/`, `/^simplyswords:runic_/`
  - **Unique weapons are NOT matched** by those regexes and remain unlocked across tiers.
- **Atlas fix (`pack/global_packs/required_resources/lead-leylines-item-atlas-fixes/assets/simplyswords/textures/item/bramblethorn_layer_old.png`):** Blanks an unreferenced `32×1920` texture so `blocks.png-atlas` stays under GPU limits (`docs/mods/content.md:38`).
- **Key server configs (`.cache/mod-reference/server-config/simplyswords/`):**
  - `general.toml`: `enableWeaponImplicits = true`, `enableNonPlayerWeaponAbilityUse = true`, `enableUniqueWeaponAwakening = true`, `enableUniqueGemSockets = true`, `containedRemnantTransformFrequency = 18000`, `nonPlayerWeaponAbilityDamageModifier = 0.5`, `weaponAbilityDamageToPlayersModifier = 0.5`.
  - `loot.toml`: `enableLootDrops = true`, `enableLootInVillages = false`, `standardLootTableWeight = 0.1`, `rareLootTableWeight = 0.4`, `runicLootTableWeight = 0.7`, `uniqueLootTableWeight = 0.05`, `uniqueSoftPityStart = 25`, `uniqueHardPity = 75`, `tabletHardPity = 60`, `minecraft:entities/ender_dragon = 5.0`.
- **Empty `obtain` items (9 in TSV):** `runic_tablet` (pity/chest loot via `loot.toml` `tabletHardPity = 60` and `ServerPlayerPityMixin`), `tampered_remnant` (`ContainedRemnantItem.java:89`), and 7 unique weapons (`bloodwake`, `dreadwhisper`, `gloampiercer`, `ionbound_stormscale`, `soulstalker`, `the_devourer`, `wraithmaw`) distributed through the Java loot/pity system (`LootableInventoryMixin`, `loot.toml`).

### Problems found

- **Pack rule contradiction (`docs/mods/rules.md:18`):** Lists `Simply Tooltips (so no Simply Swords)` under Keep out, yet `simply-swords`, `simply-bows`, `simply-more`, `simply-swords-cataclysm`, `simply-entity-equipment`, `simplyswords-create-lines`, and `simply-tooltips` are all installed.
- **Dead legacy plural paths:** Ships `data/simplyswords/recipes/eldritch_end/dreadtide_recipe.json` and `data/simplyswords/tags/blocks/empty_inverse_tag.json` (ignored on 1.21.1).
- **Unique weapons bypass Armageddon locks:** Only `iron_`, `gold_`, `diamond_`, `netherite_`, and `runic_` prefixes are tagged in `armageddon_gear_tags.js`.

## Technical behaviour

- **Mixins (`JAVA_21`):** `simplyswords-common.mixins.json` registers 18 common mixins (including `ServerPlayerPityMixin`, `LootableInventoryMixin`, `compat.BetterCombatServerNetworkMixin`, `compat.LootrDefaultLootFillerMixin`) and 14 client mixins (including `client.compat.SpellEngineSpellHotbarMixin`). `simplyswords.mixins.json` is empty (`0`/`0`).
- **Compat data inside jar:** Ships `levelz/item` (`358` files) and `mythicmetals/tags` (`27` files) for uninstalled mods, plus `343` `disabled_recipes/`.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entities & summons | `simplyswords:{battlestandard,battlestandarddark,caelestis_dreadglare,caelestis_hollow,caelestis_riftling,creeper_head,falling_sniffer,goat_stampede,riftmane_charger,simplyaxolotlentity,simplybeeentity,skeleton_minion,soulstalker_stride,watcher_bat,wolf_minion}` | 15 weapon-summoned/effect entities (`battlestandard*`, `caelestis_*`, `goat_stampede`, `riftmane_charger`, `skeleton_minion`, `wolf_minion`, `watcher_bat`, etc.). |
| VFX & projectile entities (`entity-other`) | `simplyswords:{atmospheric_visual,blood_plague_spread_visual,blood_stain_visual,bloodwake_blade_visual,bramble_root_visual,brimstone_claymore_visual,caelestis_breach_visual,caelestis_tentacle,chain_lightning_visual,dancing_blade_visual,dawnquiver_arrow,dawnquiver_bow_visual,dawnquiver_impact_visual,death_knell_visual,devourer_mass_visual,devourer_reprisal_visual,devourer_tendril_visual,dragon_maw_breath_cloud,dragon_maw_head_visual,dragon_wing_buffet_visual,dreadwhisper_visual,emberlash_smoulder_visual,faultline_spike_visual,flame_seed_visual,frostfall_entity,frostfall_ice_spike_visual,furnace_chain_visual,gloampiercer_clone_visual,gloampiercer_spear,icewhisper_comet_visual,implicit_status_visual,ionbound_stormscale_visual,lightning_phenomenon_visual,livyatan_entity,livyatan_wave_visual,magiblade_warden_head_visual,magispear_falling_spear_visual,magispear_firmament_visual,molten_rupture_visual,revival_candle_visual,riftmane_rift_visual,runic_entity,runic_slash_projectile,shadowsting_afterimage_visual,soul_pyre_visual,soul_pyre_wisp,soulkeeper_lantern_visual,soulrender_mark_visual,soulstalker_cleave,soulstalker_tentacle_visual,spear_entity,stars_edge_constellation_visual,stormscale_rod_visual,thrown_sword,twisted_blade_crescendo_visual,verdant_trail_visual,waxweaver_wax_visual,whisperwind_slash_visual,wraithmaw_cutlass}` | 59 visual/projectile entities driving unique weapon abilities. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `simplyswords:{astral_shift,battle_fatigue,bleed,blood_plague,bloodwake_frenzy,corrupted_wound,echo,elemental_vortex,fatal_flicker,ferocity,fire_vortex,flameseed,freeze,frenzy,frost_vortex,gloam_exposure,gloam_grasp,immolation,implicit_haste,ion_paralysis,magislam,magistorm,onslaught,pain,resilience,ribboncleave,ribbonwrath,shadow_dance,smouldering,soul_tether,spore_swarm,storm,sundered_armor,void_assault,voidcloak,ward,wax_encased,wildfire}` | 38 weapon debuffs, vortices, shields, and stance buffs. |
| Gem powers | `simplyswords:{active_defence,banehead_swarm,berserk,dancing_blades,dragon_maw,echo,empty_power,evocation,faultline,float,freeze,frost_ward,goat_stampede,greater_float,greater_imbued,greater_momentum,greater_pincushion,greater_shielding,greater_slow,greater_stoneskin,greater_swiftness,greater_trailblaze,greater_weaken,greater_zephyr,imbued,immolation,momentum,necromantic_arsenal,nullification,onslaught,pincushion,radiance,runic_slash,shielding,slow,sniffer_slam,stoneskin,stormlash,swiftness,throwing,trailblaze,unstable,verdant_trail,ward,weaken,wildfire,wing_buffet,wolf_pack,zephyr}` | 49 socketable gem power definitions (`enableUniqueGemSockets = true`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Weapons, runes & remnants (1) | `simplyswords:{arcanethyst,awakened_lichblade,bloodwake,bramblethorn,brimstone_claymore,caelestis,chompolotl,contained_remnant,dawnquiver,decaying_relic,diamond_chakram,diamond_claymore,diamond_cutlass,diamond_glaive,diamond_greataxe,diamond_greathammer,diamond_halberd,diamond_katana,diamond_longsword,diamond_rapier,diamond_sai,diamond_scythe,diamond_spear,diamond_twinblade,diamond_warglaive,dormant_relic,dreadwhisper,emberblade,emberlash,empowered_remnant,enigma,flamewind,frostfall,gloampiercer,gold_chakram,gold_claymore,gold_cutlass,gold_glaive,gold_greataxe,gold_greathammer,gold_halberd,gold_katana,gold_longsword,gold_rapier,gold_sai,gold_scythe,gold_spear,gold_twinblade,gold_warglaive,harbinger}` | 140 tiered, runic, and unique weapons plus remnants/tablets; full stats in `simply-swords.tsv`. |
| Weapons, runes & remnants (2) | `simplyswords:{hearthflame,hiveheart,icewhisper,ionbound_stormscale,iron_chakram,iron_claymore,iron_cutlass,iron_glaive,iron_greataxe,iron_greathammer,iron_halberd,iron_katana,iron_longsword,iron_rapier,iron_sai,iron_scythe,iron_spear,iron_twinblade,iron_warglaive,livyatan,magiblade,magiscythe,magispear,mjolnir,molten_edge,netherfused_gem,netherite_chakram,netherite_claymore,netherite_cutlass,netherite_glaive,netherite_greataxe,netherite_greathammer,netherite_halberd,netherite_katana,netherite_longsword,netherite_rapier,netherite_sai,netherite_scythe,netherite_spear,netherite_twinblade,netherite_warglaive,ribboncleaver,riftmane,righteous_relic,runefused_gem,runic_chakram,runic_claymore,runic_cutlass,runic_forge,runic_glaive}` | 140 tiered, runic, and unique weapons plus remnants/tablets; full stats in `simply-swords.tsv`. |
| Weapons, runes & remnants (3) | `simplyswords:{runic_greataxe,runic_greathammer,runic_halberd,runic_katana,runic_longsword,runic_rapier,runic_sai,runic_scythe,runic_spear,runic_tablet,runic_twinblade,runic_warglaive,shadowsting,slumbering_lichblade,soulkeeper,soulpyre,soulrender,soulstalker,soulstealer,stars_edge,stormbringer,storms_edge,stormscale,sunfire,sword_on_a_stick,tainted_relic,tampered_remnant,tempest,the_devourer,thunderbrand,toxic_longsword,twisted_blade,waking_lichblade,watcher_claymore,watching_warglaive,waxweaver,whisperwind,wickpiercer,wraithfang,wraithmaw}` | 140 tiered, runic, and unique weapons plus remnants/tablets; full stats in `simply-swords.tsv`. |

## Integrations

- **Required dependencies:** [architectury-api](architectury-api.md), [fzzy-config](fzzy-config.md), [simply-tooltips](simply-tooltips.md).
- **Installed Simply ecosystem:** [simply-bows](simply-bows.md), [simply-more](simply-more.md), [simply-swords-cataclysm](simply-swords-cataclysm.md), [simply-entity-equipment](simply-entity-equipment.md), [simplyswords-create-lines](simplyswords-create-lines.md).

## Needs a runtime test

- Confirm whether `docs/mods/rules.md:18` should be updated to reflect the Simply Swords stack being intentionally installed.
- Confirm unique weapon awakening/gem sockets and the pity loot system (`uniqueSoftPityStart = 25`, `uniqueHardPity = 75`) drop cleanly in-game.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/simply-swords/main/`: `RunicTabletItem.java:26-29`, `ContainedRemnantItem.java:89`.
- Jar metadata & data: `simplyswords-neoforge-1.70.2-1.21.1.jar` (`simplyswords-common.mixins.json`, legacy plural `recipes/` & `tags/blocks/` files).
- Pack files: `pack/kubejs/server_scripts/armageddon_gear_tags.js:8,24,38,57-58`, `pack/global_packs/required_resources/lead-leylines-item-atlas-fixes/assets/simplyswords/textures/item/bramblethorn_layer_old.png`.
- Configs: `.cache/mod-reference/server-config/simplyswords/{general,loot}.toml`.
- Runtime data: `docs/mods/reference/data/simply-swords.tsv` (301 rows).
