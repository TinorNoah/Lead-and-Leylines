+++
path = "mods/eclipse-arcana-irons-spells-addon.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Eclipse Arcana - Iron's Spells Addon

Eclipse Arcana (`eclipse_arcana`, `eclipse_arcana-1.8.0.jar`, `both` sides) is a major Iron's Spells 'n Spellbooks addon adding 9 base spell schools (`atomic`, `card`, `chrono`, `crystal`, `dream`, `lunar`, `soul`, `void`, `water`), 2 hidden schools (`convergence`, `divergence`), 181 registered spells, 9 arena bosses, 19 structures, school covenants with buildable halls/raids/wars, spell combos, and elites. It registers 533 TSV IDs: 2 blocks, 42 mob effects, 59 living entities, 16 projectile/helper entities, 203 items, 181 spells, 11 spell schools, and 19 structures.

Required dependency: `irons_spellbooks`. Optional dependency in `neoforge.mods.toml`: `unraveling_spells` (not installed). Uses a direct CurseForge CDN URL (`allowModDistribution = false` per `docs/mods/rules.md:56`).

## In this pack

- **No pack overrides or KubeJS scripts:** Runs with default server/common configs and no Armageddon gear locks.
- **Key config (`.cache/mod-reference/server-config/eclipse_arcana-common.toml`):**
  - **Enemies & Elites:** `enemies.naturalSpawns = true` (`spawnChance = 0.5`, `maxNearby = 3`, `healthMultiplier = 1.0`, `weaponDropChance = 0.025`, `adeptFission = true`, all 9 enemy types enabled). `elites.enabled = true` (`spawnChance = 0.05`, `health = 1.6`, `damage = 1.25`, `ringDropChance = 0.15`, `crackedTomeChance = 0.25`, `fromSpawnEggs = false`).
  - **Spell Combos:** `combos.enabled = true`, `windowSeconds = 8`, `betweenPlayers = true`, `partnerRange = 32`, `secretCooldownSeconds = 45`.
  - **School mechanics:** All enabled (`moonPhases`, `timeDebt` limit `12` / delay `4`s / discount `0.3`, `cardHand`, `capturedSouls`, `crystalArmor`, `soaked`, `lucidity`, `mass`).
  - **Spells:** `players.castOnAllies = true`, `spells.quantumTunnelCarves = true`, `groundZeroCountdownSeconds = 10`, `timeStopEasterEggOdds = 50`.
  - **Covenant Halls, Raids & Wars:** `raidersBreakBlocks = true`, `mobsBreakBlocks = false`, `daysBetweenWars = 7.0`, `bossChance = 0.35`, `affectBosses = false`, `grudgePerRaid = 15`, `raidCost = 20`, `sharedRewards = true`.
- **Empty `obtain` items (72 in TSV):** 27 `*_spawn_egg` items, 27 covenant items (`9 × *_covenant_{altar,codex,pendant}` — 18 non-altar codex/pendant + 9 covenant altars), 9 boss altars (`clockwright_altar`, `geode_altar`, `hart_altar`, `house_altar`, `matron_altar`, `somnambulist_altar`, `specimen_altar`, `tidecaller_altar`, `unlit_altar`), 5 `ninefold_{helmet,chestplate,leggings,boots,staff}` items, 2 `convergence_{ring,spell_book}` items, `covenant_mark`, and `town_planner`.

### Problems found

- **Block griefing enabled:** `raidersBreakBlocks = true` (covenant raiders) and `spells.quantumTunnelCarves = true` can break world blocks.
- **Spell school ID overlap:** Registers `eclipse_arcana:soul`, sharing the `soul` name with `resonant_arcana:soul`.
- **Store description mismatch:** Store description states `125` spells; the jar registers `181` spells (including hidden-school and combo/boss spells).
- **No Armageddon gear locks:** Covenant/boss weapons, rings, and armor are not tagged into Armageddon tier locks.

## Technical behaviour

- **Mixins (`eclipse_arcana.mixins.json`, `JAVA_21`):** 7 common mixins (`EntityMixin`, `PlayerMixin`, `LivingEntityMixin`, `MobMixin`, `UnravelingConfigMixin`, `UnravelingLearningMixin`, `SpellCastingMobMixin`) and 4 client mixins (`LevelRendererMixin`, `EntityRenderDispatcherMixin`, `LivingEntityRendererMixin`, `GeoEntityRendererMixin`).
- **Global Loot Modifiers (12):** 9 school chest loot modifiers (`atomic`, `card`, `chrono`, `crystal`, `dream`, `lunar`, `soul`, `void`, `water`), `combo_shards`, `secret_lore`, and `secret_lore_rare` (registered via `data/neoforge/loot_modifiers/global_loot_modifiers.json`).
- **Hall wings data:** Includes `703` `data/eclipse_arcana/hall_wing/` JSON definitions for modular Covenant Halls.

## Bosses, raids and events

| Name | ID | Stats (from `com/eclipsearcana/entity/boss/`) |
| --- | --- | --- |
| Unlit Sovereign | `eclipse_arcana:unlit_sovereign` | `700.0` HP, `10.0` armor, `4.0` toughness, `12.0` attack damage (Void). |
| Eclipse Hart | `eclipse_arcana:eclipse_hart` | `660.0` HP, `8.0` armor, `12.0` attack damage (Lunar). |
| Specimen Zero | `eclipse_arcana:specimen_zero` | `650.0` HP, `8.0` armor, `2.0` toughness, `14.0` attack damage (Atomic). |
| Tidecaller | `eclipse_arcana:tidecaller` | `640.0` HP, `8.0` armor, `11.0` attack damage (Water). |
| Ossuary Matron | `eclipse_arcana:ossuary_matron` | `620.0` HP, `6.0` armor, `10.0` attack damage (Soul). |
| Geode Heart | `eclipse_arcana:geode_heart` | `600.0` HP, `12.0` armor, `4.0` toughness, `12.0` attack damage (Crystal). |
| Somnambulist | `eclipse_arcana:somnambulist` | `600.0` HP, `6.0` armor, `10.0` attack damage (Dream). |
| The Clockwright | `eclipse_arcana:the_clockwright` | `600.0` HP, `10.0` armor, `4.0` toughness, `12.0` attack damage (Chrono). |
| The House | `eclipse_arcana:the_house` | `560.0` HP, `6.0` armor, `9.0` attack damage (Card). |

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Structures | `eclipse_arcana:{charnel_choir,containment_site,drowned_rotunda,escapement,event_horizon,event_horizon_end,gilded_ace,great_orrery,high_table,hollow_geode,moonseer_observatory,singing_geode,somnolent_manor,stopped_hour,sublevel_zero,tidecaller_rotunda,unlit_throne,waking_manor,whispering_ossuary}` | 19 school sanctums, observatories, containment sites, geodes, manors, and boss arenas (`event_horizon`, `event_horizon_end`, `charnel_choir`, `great_orrery`, etc.). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Non-boss entities | `eclipse_arcana:{atomic_adept,atomic_mount,card_mount,cardsharp,chrono_mount,clockwright,court_card,covenant_mage,croupier,crystal_mount,crystal_turret,deckling,dream_copy,dream_decoy,dream_mount,dream_peddler,driftwool,fissionling,gemcutter,gloomray,hourwarden,isotope_broker,lunar_mount,matron_shade,matron_soul,moonblade,moonstag,night_terror,nightmare_weaver,pendulum_anchor,prism_sentinel,prismback_crab,reef_serpent,reliquarian,resonator,severed_spirit,soul_mount,soul_reaper,spell_turret,star_chartist,the_eclipse_hart,the_geode_heart,the_opposite,the_ossuary_matron,the_somnambulist,the_tidecaller,the_unlit_sovereign,tickshell,tide_warden,tidemonger,town_worker,void_archivist,void_mount,void_stalker,water_mount,wraithhound}` | School enemies, elites, mounts, traders, town workers, covenant mages, spell turrets, boss adds (`crystal_turret`, `dream_copy`, `matron_shade`, `matron_soul`, `pendulum_anchor`, `resonator`), and creatures. |
| Projectiles & helpers (`entity-other`) | `eclipse_arcana:{atomic_core,card_guard,card_spread,card_trick,conjured_weapon,flood_water,leviathan,scrying_shard,slot_machine,spell_projectile,spell_visual,stuck_card,surfboard,tide_serpent,water_splash,water_whip}` | 16 spell visuals, projectiles, slot machine, surfboard, tide serpent, and leviathan entities. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Spell schools | `eclipse_arcana:{atomic,card,chrono,convergence,crystal,divergence,dream,lunar,soul,void,water}` | 9 base schools plus 2 hidden schools (`convergence`, `divergence`). |
| Spells (1) | `eclipse_arcana:{abyssal_grasp,ace_in_the_hole,antimatter,armory_of_ages,as_it_was,atom_splitter,atomic,aurora_veil,banishment,black_sun,black_tide,blood_moon,borrowed_blows,bubble_barrier,caltrops,card_toss,chain_reaction,collapsing_star,cosmic_ray,court_cards,covalent_bond,crescent_dance,crescent_edge,critical_landing,crushing_depths,crushing_weight,crystal_bloom,crystal_wall,daydream,daydream_decoy,dead_mans_hand,dead_zone,deal_the_blade,diamond_dust,diamond_skin,dismantle,doomsday_clock,double_exposure,dream_eater,dream_legion,dreamcatcher,dreamwalk,drown,drowsy_bolt,eclipse,electron_shell,entropy_field,ethereal_form,event_horizon,excited_state}` | 181 registered spells; full mana/cooldown/school stats in `eclipse-arcana-irons-spells-addon.tsv`. |
| Spells (2) | `eclipse_arcana:{fan_of_cards,fast_forward,feral_moon,fever_dream,fifty_two_pickup,flood,focusing_lattice,fusion,fusion_core,gem_spikes,geode_prison,geode_sense,grand_convergence,gravity_well,ground_zero,half_life_beacon,harvest_souls,haunt,healing_rain,hoofprint_rewind,hourglass_nova,house_cut,house_of_cards,howl,ionize,jokers_gambit,kaleidoscope,kindred_spirits,last_rites,leviathan,lucid_dream,lucky_draw,lullaby,lunar_cycle,lunar_lance,maelstrom,maglev,marked_card,mass_hysteria,meltdown,mend_time,mirror_image,misdeal,moonbeam,moonfall,moonhounds,moonlit_charge,moonsight,moonwell,neutron_scatter}` | 181 registered spells; full mana/cooldown/school stats in `eclipse-arcana-irons-spells-addon.tsv`. |
| Spells (3) | `eclipse_arcana:{night_terrors,night_veil,nightmare,null_step,nullify,oblivion_rift,past_self,phase_shift,prism_beam,prismatic_lance,prophetic_dream,quantum_tunnel,quicken,reapers_run,reaping_scythe,refraction,requiem,resonance,restless_dead,rewind,rolling_breaker,royal_flush,scrying_shard,severance,shard_barrage,shard_volley,shardbreaker,shatterflow,shatterpoint,shuffle,silver_tide,silvered_blade,singularity,skyfall_snatch,sleepwalk,sleepwalkers_blade,sleight_of_hand,slumber_cloud,snapback,soul_edge,soul_extraction,soul_siphon,soul_spark,soulstorm,spectral_chains,spirit_torrent,spirit_ward,splash,stacked_deck,starwalk}` | 181 registered spells; full mana/cooldown/school stats in `eclipse-arcana-irons-spells-addon.tsv`. |
| Spells (4) | `eclipse_arcana:{stasis,stutter,sundial,supernova,surf,sweet_dreams,temporal_shard,the_sundering,tidal_wave,tidewalker,time_bomb,time_dilation,time_stop,top_deck,transmutation,tsunami,undertow_strikes,unwritten_hour,void_bolt,void_magnet,wailing_banshee,water_bolt,water_jet,water_whip,weight_of_ages,whirlpool,wild_deal,wild_draw,wormhole,zero_gravity,zero_hour}` | 181 registered spells; full mana/cooldown/school stats in `eclipse-arcana-irons-spells-addon.tsv`. |
| Mob effects | `eclipse_arcana:{asleep,bloodlust,brittle,crystallized,daydream,desynced,diamond_skin,dream_shrunk,drowsy,eclipsed,encased,ethereal,excited,feral,focused,heavy,house_cut,hysteria,ionized,kindred,lucid,lucky_streak,maglev,meltdown,misdealt,moonlit,moonstruck,quickened,refracting,restless_dead,severed,silvered,soaked,spirit,split,stacked_deck,terrified,time_frozen,time_slowed,veiled,void_magnet,water_walking}` | 42 status effects (sleep, lucidity, crystallized, eclipsed, desynced, feral, etc.). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `eclipse_arcana:{conjured_crystal,war_trophy}` | `conjured_crystal` and `war_trophy`. |
| Boss & covenant altars | `eclipse_arcana:{atomic_covenant_altar,card_covenant_altar,chrono_covenant_altar,clockwright_altar,crystal_covenant_altar,dream_covenant_altar,geode_altar,hart_altar,house_altar,lunar_covenant_altar,matron_altar,somnambulist_altar,soul_covenant_altar,specimen_altar,tidecaller_altar,unlit_altar,void_covenant_altar,water_covenant_altar}` | 9 boss summoning altars and 9 school covenant altars. |
| Covenant codices & pendants | `eclipse_arcana:{atomic_covenant_codex,atomic_covenant_pendant,card_covenant_codex,card_covenant_pendant,chrono_covenant_codex,chrono_covenant_pendant,crystal_covenant_codex,crystal_covenant_pendant,dream_covenant_codex,dream_covenant_pendant,lunar_covenant_codex,lunar_covenant_pendant,soul_covenant_codex,soul_covenant_pendant,void_covenant_codex,void_covenant_pendant,water_covenant_codex,water_covenant_pendant}` | School covenant progression items. |
| Spawn eggs | `eclipse_arcana:{atomic_adept_spawn_egg,cardsharp_spawn_egg,clockwright_spawn_egg,croupier_spawn_egg,deckling_spawn_egg,dream_peddler_spawn_egg,driftwool_spawn_egg,fissionling_spawn_egg,gemcutter_spawn_egg,gloomray_spawn_egg,hourwarden_spawn_egg,isotope_broker_spawn_egg,moonblade_spawn_egg,moonstag_spawn_egg,nightmare_weaver_spawn_egg,prism_sentinel_spawn_egg,prismback_crab_spawn_egg,reef_serpent_spawn_egg,reliquarian_spawn_egg,soul_reaper_spawn_egg,star_chartist_spawn_egg,tickshell_spawn_egg,tide_warden_spawn_egg,tidemonger_spawn_egg,void_archivist_spawn_egg,void_stalker_spawn_egg,wraithhound_spawn_egg}` | 27 creative/debug spawn eggs. |
| Weapons, armor, rings, books & materials (1) | `eclipse_arcana:{atomic_mount_sigil,atomic_ring,atomic_rune,atomic_spell_book,atomic_upgrade_orb,bone_rosary,card_mount_sigil,card_ring,card_rune,card_spell_book,card_upgrade_orb,cardmaster_boots,cardmaster_chestplate,cardmaster_helmet,cardmaster_leggings,chrono_mount_sigil,chrono_ring,chrono_rune,chrono_spell_book,chrono_upgrade_orb,chronomancer_boots,chronomancer_chestplate,chronomancer_helmet,chronomancer_leggings,clockhand_rapier,collapsed_star,combo_shard,containment_boots,containment_chestplate,containment_helmet,containment_leggings,convergence_prism,convergence_ring,convergence_spell_book,covenant_mark,crescent_saber,crystal_mount_sigil,crystal_ring,crystal_rune,crystal_spell_book,crystal_upgrade_orb,dealers_edge,dream_mount_sigil,dream_ring,dream_rune,dream_spell_book,dream_upgrade_orb,dreamdust,dreamweaver_boots,dreamweaver_chestplate}` | School equipment, rings, Ninefold/Convergence items, cracked tomes, and materials; full stats in `eclipse-arcana-irons-spells-addon.tsv`. |
| Weapons, armor, rings, books & materials (2) | `eclipse_arcana:{dreamweaver_helmet,dreamweaver_leggings,drowned_pearl,eclipse_antler,eminence,enchanted_deck,escapement_heart,fault_shard,geodebreaker,grimoire,hollow_star_staff,holo_projector,house_marker,loaded_dice,lullaby_locket,lunar_mount_sigil,lunar_ring,lunar_rune,lunar_spell_book,lunar_upgrade_orb,matron_reliquary,moonseer_boots,moonseer_chestplate,moonseer_helmet,moonseer_leggings,moonspire_staff,moonstone,music_box,ninefold_boots,ninefold_chestplate,ninefold_helmet,ninefold_leggings,ninefold_staff,nucleus_glaive,orbital_staff,pendulum_staff,prism_scepter,prism_shard,prismguard_boots,prismguard_chestplate,prismguard_helmet,prismguard_leggings,riftcleaver,sandmans_sickle,singing_crystal,soul_essence,soul_mount_sigil,soul_ring,soul_rune,soul_spell_book}` | School equipment, rings, Ninefold/Convergence items, cracked tomes, and materials; full stats in `eclipse-arcana-irons-spells-addon.tsv`. |
| Weapons, armor, rings, books & materials (3) | `eclipse_arcana:{soul_upgrade_orb,soul_vessel,soulbinder_boots,soulbinder_chestplate,soulbinder_helmet,soulbinder_leggings,soulreaper,specimen_sample,spell_power_orb,starlight_lure,storm_conch,temporal_sand,tidal_pearl,tidebreaker,tidecaller_boots,tidecaller_chestplate,tidecaller_helmet,tidecaller_leggings,town_ledger,town_planner,tuning_fork,unlit_relic,unstable_isotope,void_mount_sigil,void_ring,void_rune,void_shard,void_spell_book,void_upgrade_orb,voidwalker_boots,voidwalker_chestplate,voidwalker_helmet,voidwalker_leggings,water_mount_sigil,water_ring,water_rune,water_spell_book,water_upgrade_orb,wound_mainspring,zero_core}` | School equipment, rings, Ninefold/Convergence items, cracked tomes, and materials; full stats in `eclipse-arcana-irons-spells-addon.tsv`. |

## Integrations

- **Required dependency:** [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md).
- **Optional (not installed):** `unraveling_spells`.

## Needs a runtime test

- Confirm `raidersBreakBlocks = true` and `spells.quantumTunnelCarves = true` respect server claim protection.
- Verify the 9 boss altars and covenant progression work cleanly in multiplayer alongside the other ISS addons.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/eclipse-arcana-irons-spells-addon/main/com/eclipsearcana/entity/boss/` (`EclipseHart.java`, `GeodeHeart.java`, `OssuaryMatron.java`, `Somnambulist.java`, `SpecimenZero.java`, `TheClockwright.java`, `TheHouse.java`, `Tidecaller.java`, `UnlitSovereign.java`).
- Jar metadata & data: `eclipse_arcana-1.8.0.jar` (`eclipse_arcana.mixins.json`, `META-INF/neoforge.mods.toml`, 12 GLM files, 703 `hall_wing/` files).
- Config: `.cache/mod-reference/server-config/eclipse_arcana-common.toml`.
- Runtime data: `docs/mods/reference/data/eclipse-arcana-irons-spells-addon.tsv` (533 rows).
