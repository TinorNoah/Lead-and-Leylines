+++
path = "mods/resonant-arcana.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Resonant Arcana - Iron's Spells & Spellbooks Addon

Resonant Arcana (`resonant_arcana`, `resonant-arcana-1.4.2-neoforge-1.21.1.jar`, `both` sides) is an Iron's Spells 'n Spellbooks addon adding 11 spell schools (`dragon`, `gravity`, `helvar`, `kraken`, `music`, `sandworm`, `shadow`, `soul`, `stellar`, `venom`, `yeti`), 248 registered spells, 9 themed grimoire spellbooks, 11 school upgrade orbs, 1 debug wand, and the `resonant_arcana:void_exile` pocket arena dimension used by the `void_exile` spell. It registers 316 TSV IDs: 1 block (`planet_befall_meteor`), 1 dimension (`void_exile`), 22 mob effects, 3 entities, 9 projectile/visual helper entities, 21 items, 248 spells, and 11 spell schools.

Required dependency: `irons_spellbooks`. Zero mixin JSONs. Uses a direct CurseForge CDN URL (`allowModDistribution = false` per `docs/mods/rules.md:56`).

## In this pack

- **No pack overrides or KubeJS scripts:** Uses default behavior with no Armageddon gear locks and no dimension lock on `resonant_arcana:void_exile` in `pack/kubejs/server_scripts/dimension_locks_and_collisions.js`.
- **Empty `obtain` item (`1` in TSV):** `resonant_arcana:debug_wand` (registered in `ResonantArcana.java:37`) is a creative/debug archive wand with no survival recipe or loot table.

### Problems found

- **Unlisted dimension:** `resonant_arcana:void_exile` is not listed in `dimension_locks_and_collisions.js` (it is a temporary spell-exile arena managed by `VoidExile`, not a survival destination).
- **Spell school ID overlap:** Registers `resonant_arcana:soul`, sharing the `soul` name with `eclipse_arcana:soul`.
- **Bosses'Rise / Alex's Caves optional art sounds:** `NativeSoundDesign.java` references `block_factorys_bosses` sounds (installed via `bossesrise`) and `alexscaves` sounds (Alex's Caves is **not** installed).
- **Spell count discrepancy:** `docs/mods/content.md:81` cites `178` core spells; the runtime TSV registers `248` spells across the 11 schools (including Bosses'Rise-themed `helvar`, `kraken`, `sandworm`, `yeti`, `dragon` schools and variant spells).

## Technical behaviour

- **Void Exile (`VoidExile.java`):** Flat void dimension (`minecraft:the_void`, 1-block `minecraft:barrier` floor, `bed_works = false`, `has_skylight = false`, `effects = minecraft:the_end`, `fixed_time = 6000`). Managed via world `SavedData` (`resonant_arcana_void_exile`), tracking exiled entities with a countdown timer (`message.exile_timer`) before returning them.
- **No mixins or GLMs:** Zero mixin JSONs; ships `138` recipes, `19` `irons_spellbooks` data entries, and `74` `tags/irons_spellbooks` entries.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Dimension | `resonant_arcana:void_exile` | Flat `minecraft:barrier`-floored void arena used temporarily by the `void_exile` spell. Not locked in `dimension_locks_and_collisions.js`. |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Living entities | `resonant_arcana:{kraken_grasp_visual,kraken_spell_visual,tactical_construct}` | `kraken_grasp_visual`, `kraken_spell_visual`, `tactical_construct`. |
| Projectiles & helpers (`entity-other`) | `resonant_arcana:{dragon_flame_spell_visual,god_avatar,helvar_sword_spell_visual,holy_sword,ice_spell_visual,rift_spell_visual,sand_spell_visual,spell_centrepiece,spell_item}` | 9 spell visuals/avatars (`dragon_flame_spell_visual`, `god_avatar`, `helvar_sword_spell_visual`, `holy_sword`, `ice_spell_visual`, `rift_spell_visual`, `sand_spell_visual`, `spell_centrepiece`, `spell_item`). |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Spell schools | `resonant_arcana:{dragon,gravity,helvar,kraken,music,sandworm,shadow,soul,stellar,venom,yeti}` | 11 schools (`dragon`, `gravity`, `helvar`, `kraken`, `music`, `sandworm`, `shadow`, `soul`, `stellar`, `venom`, `yeti`). |
| Spells (1) | `resonant_arcana:{absolute_glaciation,absolute_zero,absolution,amethyst_nova,angel_scream,arc_ricochet,arcane_creation,arcane_devastator,arcane_edge,arcane_hand,arcane_repulse,arcane_step,arcane_strike,arcane_volley,ashen_rebirth,astral_apocalypse,astral_comet,battle_tempo,blessing_of_vigor,blood_block,blood_explode,blood_lance,blood_needles,blood_price,blood_reap,blood_rend,blood_spark,blood_stun,blood_wave,bramble_ring,bulwark_chant,capture,celestial_shower,chain_lightning,choir_of_the_lost,cinder_cleave,cinder_fuse,cinder_step,confuse,consecration,corrosive_rain,crimson_apotheosis,crimson_eclipse,crimson_harvest,crimson_reversal,crimson_tether,cryo_lance,crystal_barrage,dark_wave,dawn_ward}` | 248 registered spells; full school/mana/cooldown stats in `resonant-arcana.tsv`. |
| Spells (2) | `resonant_arcana:{doom,doom_beam,dragon_breath,dragon_primordial_inferno,dragons_guard,dragons_pyre,dread_effigy,dusk_cleave,echo_bolt,echo_decoy,echo_ward,ember_veil,eternal_winter,event_horizon,eventide_horizon,evokers_edict,explosion,final_judgement,fire_comet,fire_twister,fireball,flame_shock_wave,flame_thrower,flame_wave,folded_passage,force_pull,force_push,frost_needle,frozen_aegis,funeral_bell,glacial_counter,glacial_prison,glacial_rupture,glacier_step,gorgon_gaze,gravity_bolt,gravity_choke,gravity_stamp,gravity_well,hailstorm,heavens_covenant,heavens_thunder,helvar_final_edict,helvars_fracture,helvars_rift,helvars_swordfall,i_am_atomic,ice_serpent,ice_spike_eruption,ignite}` | 248 registered spells; full school/mana/cooldown stats in `resonant-arcana.tsv`. |
| Spells (3) | `resonant_arcana:{judgement_ray,kraken_world_drown,krakens_grasp,krakens_undertow,krakens_wrath,last_stand,launch,leap,lightning,luminous_dart,martyrs_aegis,memory_fracture,mending_light,miasma_field,mirror_ice,music_bastion,music_bell,music_bolero,music_canon,music_counterpoint,music_dies_irae,music_encore,music_faultline,music_fervor,music_glissando,music_highland_call,music_hunt,music_lullaby,music_ode,music_parry,music_quickstep,music_requiem,music_sanctum,music_staccato,music_symphony,music_tempest,music_vigil,music_wellspring,music_work_song,musou_shinsetsu,mycelial_relay,night_bloom,nightfall,oathbreaker_chains,orbit_exchange,orbital_blades,orbital_ray,phantom_formation,phoenix_rush,pilgrim_step}` | 248 registered spells; full school/mana/cooldown stats in `resonant-arcana.tsv`. |
| Spells (4) | `resonant_arcana:{planet_befall,poison_spark,poison_wave,preserver_of_fortune,prismatic_ruin,radiant_sweep,renewal_hymn,resonant_guard,rho_aias,rift_blink,rift_collision,rift_draw,rime_nova,rime_thrust,sanctuary,sandworm_world_devourer,sandworms_eruption,sandworms_quicksand,sanguine_drain,sanguine_pact,sculk_wave,sekai_no_hakaisha,seraph_ascendant,seraphic_descent,shadow_bolt,shadow_cage,shatter,shrieking_pulse,singularity,smite,solar_cataclysm,solar_supernova,sonic_scream,soul_ascendancy,soul_aura,soul_cannon,soul_prison,soul_requiem,soul_seeker,soul_siphon,soulblast,spark,spatial_shear,spell_prism,spellbreaker,spore_totem,static_shock,stellar_andromeda,stellar_antigravity,stellar_aries}` | 248 registered spells; full school/mana/cooldown stats in `resonant-arcana.tsv`. |
| Spells (5) | `resonant_arcana:{stellar_cancer,stellar_eclipse,stellar_gemini,stellar_leo,stellar_libra,stellar_meteor_dive,stellar_nebula,stellar_north_star,stellar_orion,stellar_pisces,stellar_pleiades,stellar_pulsar,stellar_sagittarius,stellar_scorpio,stellar_starfall,stellar_taurus,stellar_virgo,storm_call,storm_rail,storm_step,stun,tempest_spear,thorn_lash,thunder_bolt,thunder_of_the_heavens,thunder_pulse,thunder_wave,thunderbrand,thunderclap,toxic_molt,umbral_step,veil_of_night,venom_bolt,verdant_awakening,viper_fangs,void_coronation,void_domain,void_exile,wardens_judgement,warscream,whiteout_hunt,winds_grand_ode,wisp_lantern,withering_hex,world_pyre,worldroot_catastrophe,yeti_world_heart,yetis_glacial_wall}` | 248 registered spells; full school/mana/cooldown stats in `resonant-arcana.tsv`. |
| Mob effects | `resonant_arcana:{arcane_edge,battle_tempo,cadence,covenant_grace,deafened,dragon_wings,encore_rest,fortune_talisman,glacial_guard,hammer_song,hunt_mark,hunting_song,petrified,phantom_formation,primal_instinct,royal_encore,seraph_flight,seraph_grace,stellar_attunement,thunderbrand,void_empowerment,warcry}` | 22 status effects (tempos, cadence, petrified, deafened, marks, shields, dragon wings, etc.). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special block | `resonant_arcana:planet_befall_meteor` | Placed/summoned meteor block. |
| Spellbooks, orbs & debug wand | `resonant_arcana:{book_of_blood,book_of_dead,book_of_forrest_spirit,book_of_star,deathchill_spell_book,debug_wand,dragon_upgrade_orb,golden_book,gravity_upgrade_orb,helvar_upgrade_orb,kraken_upgrade_orb,music_upgrade_orb,mythic_book,phoenix_spell_book,runic_echoes_spell_book,sandworm_upgrade_orb,shadow_upgrade_orb,soul_upgrade_orb,stellar_upgrade_orb,venom_upgrade_orb,yeti_upgrade_orb}` | 9 spellbooks (`book_of_blood`, `book_of_dead`, `book_of_forrest_spirit`, `book_of_star`, `deathchill_spell_book`, `golden_book`, `mythic_book`, `phoenix_spell_book`, `runic_echoes_spell_book`), 11 `*_upgrade_orb` items, and creative-only `debug_wand`. |

## Integrations

- **Required dependency:** [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md).
- **Optional sound/theme integrations:** [bossesrise](bossesrise.md) (`block_factorys_bosses` sounds present), [curios](curios.md). (`alexscaves` is not installed.)

## Needs a runtime test

- Confirm whether casting `void_exile` or using Waystones/Tempad inside `resonant_arcana:void_exile` can strand players or leave stale `resonant_arcana_void_exile` `SavedData`.
- Confirm missing `alexscaves` sounds degrade silently without client log spam.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/resonant-arcana/main/nl/townsandkingdoms/resonantarcana/`: `VoidExile.java:46-95,315`, `ResonantArcana.java:37`, `NativeSoundDesign.java:120-187`.
- Jar metadata & data: `resonant-arcana-1.4.2-neoforge-1.21.1.jar` (`data/resonant_arcana/dimension/void_exile.json`, `data/resonant_arcana/dimension_type/void_exile.json`, zero mixin JSONs).
- Runtime data: `docs/mods/reference/data/resonant-arcana.tsv` (316 rows).
