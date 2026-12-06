# Complete Inventory: Dimensions, Bosses, Mobs & Dungeons

> **Source**: Jar-level audit across all `660` installed packwiz entries (`658` mod/pack archives verified in Prism `.minecraft/mods` + `.cache/mod-files`; only 2 TaCZ gun-pack zips were not cached locally).
> **Purpose**: Single ground-truth roster for designing **Lead and Leylines** FTB Quest chapters, progression gates, and boss/dungeon integration.
> **Note on Status**: Items marked **(Currently Gated/Mapped)** already appear in [`dimension_locks_and_collisions.js`](../../pack/kubejs/server_scripts/dimension_locks_and_collisions.js), [`fractured_realities_recipes.js`](../../pack/kubejs/server_scripts/fractured_realities_recipes.js), or existing [`pack/config/ftbquests/quests/chapters/`](../../pack/config/ftbquests/quests/chapters/). Items marked **(Unintegrated / Side)** are live in the world/pack today without a dedicated progression gate or full quest coverage.

---

## 1. Dimensions Overview

Every dimension registered across installed mods (`data/*/dimension/*.json` plus vanilla realms):

| Dimension ID | Mod | Access / Role | Current Lock (`dimension_locks_and_collisions.js`) |
|---|---|---|---|
| `minecraft:overworld` | Vanilla + `Terralith` + `BWG` + `Regions Unexplored` | Starting realm (`Tier 0+`) | Open |
| `twilightforest:twilight_forest` | `The Twilight Forest` | Classic boss-progression realm (`Tier 2`) | Locked (`armageddon_mod:the_emerald_keeper` — Arion) |
| `minecraft:the_nether` | Vanilla + `BetterNether` + `Amplified Nether` + `Eternal Nether` + `Infernal Expansion` + `Jaden's Nether Expansion` | Nether progression (`Tier 3`) + `Nether Remastered` 4-piece Seal | Locked (`armageddon_mod:overworld_conqueror` — Eldorath) |
| `neovitae:dungeon` | `Neo Vitae` (Blood Magic) | Demon Realm / Endless Dungeon (`Tier 3+`) | Locked (`armageddon_mod:overworld_conqueror` — Eldorath) |
| `spectrum:deeper_down` | `Spectrum` | Underground chromatic/deep realm (`Tier 4`) | Locked (`armageddon_mod:the_netherite_keeper` — Zoranth) |
| `deeperdarker:otherside` | `Deeper and Darker` | Sculk dimension (`Tier 4`) | Locked (`armageddon_mod:the_netherite_keeper` — Zoranth) |
| `minecraft:the_end` | Vanilla + `BetterEnd` + `Nullscape` + `Unusual End` | End progression (`Tier 5`) | Locked (`armageddon_mod:the_elvenite_keeper` — Elvenite Paladin) |
| `eternal_starlight:starlight` | `Eternal Starlight` | Astral dimension (`Tier 6`) | Locked (`armageddon_mod:the_cataclysm_keeper` — The Calamities) |
| `spectrum:the_conservatory` | `Spectrum` | Late Spectrum realm (`Tier 7`) | Locked (`armageddon_mod:the_blood_keeper` — Sanghor) |
| `reinhardtshbm:orbit`, `mun`, `minmus`, `duna`, `ike`, `dres`, `eve`, `laythe`, `moho`, `tekto`, `thatmo` *(11 bodies)* | `Reinhardt's HBM NeoforgePort` | Orbital & planetary space progression (`Tier 8`) | Locked (`lead_leylines:act2_sovereigns_crown`) |
| `excessive_utilities:the_depths` | `Excessive Utilities` | Dark mining/ancient-city realm (`excessive_utilities:ancient_city`) | **Unlocked** *(Unintegrated)* |
| `excessive_utilities:the_last_millennium` | `Excessive Utilities` | Peaceful void/quarry pocket dimension | **Unlocked** *(Unintegrated)* |
| `excessive_utilities:quantum_quarry`, `_end`, `_nether` | `Excessive Utilities` | Internal Quantum Quarry mining dimensions | Internal |
| `molecularmanipulator:detached_signal_realm` | `OmniSequence: Transfinite` | Endgame AE2 anomaly/rewriting dimension | **Unlocked** *(Unintegrated)* |
| `irons_spellbooks:pocket_dimension` | `Iron's Spells 'n Spellbooks` | Pocket Dimension spell realm | Spell-gated |
| `f22raptor:interiors` | `SKY ACES` | Aircraft / carrier interior instances | Vehicle interior |

---

## 2. Complete Bosses & Minibosses Roster

Organized by mod and grouped into **Main Spine**, **Major Boss Mods**, **Dimension & Magic Bosses**, **Folklore / Dungeon / World Minibosses**, and **Tech / Space Bosses**.

### A. Vanilla & Custom Pack Gateways

| Mod | Boss / Encounter | Entity ID(s) | Arena / Trigger | Status |
|---|---|---|---|---|
| **Vanilla** | Ender Dragon | `minecraft:ender_dragon` | The End central island (rebuilt by `YUNG's Better End Island`) | Gated (`Tier 5`) |
| **Vanilla** | Wither | `minecraft:wither` | Summoned | Active (`Tier 3+`) |
| **Vanilla** | Warden | `minecraft:warden` | Deep Dark / Ancient Cities (`Luki's Ancient Cities`) | Active (`Tier 3–4`) |
| **Vanilla** | Elder Guardian | `minecraft:elder_guardian` | Ocean Monuments (`YUNG's Better Ocean Monuments`) | Active |
| **Gateways (`lead_leylines`)** | Convergence Breach | `lead_leylines:convergence_breach` | 4 waves: Pillager/Vindicator → Bonescaller/Dark Vortex → Blade/Gunner Android → **Bringer of Doom** | Active (`Tier 5`) |
| **Gateways (`lead_leylines`)** | Gauntlet of Rupture | `lead_leylines:gauntlet_of_rupture` | 4 waves: Fire/Ice Malkuth Warriors → Famine/Chaos/Discord → **Echo Sentinel** → **Nyxaris** | Active (`Tier 7`) |
| **Gateways (`lead_leylines`)** | Zero-Point Purge | `lead_leylines:zero_point_purge` | 3 waves: Axe/Bit Androids + Combat Drone → **Zoranth Zenith** + **Sanghor** → **Ergosphere Leviathan** + **Nyxaris** | Active (`Tier 9`) |

### B. Armageddon (`armageddon.pw.toml`) — Progression Spine

| Boss / Encounter | Entity ID(s) | Summon / Progression Tier | Status |
|---|---|---|---|
| **The Iron Colossus** | `armageddon_mod:the_iron_colossus` | `armageddon_mod:iron_remote` (`Tier 1`) | Gated Spine |
| **The Goblin Lord** | `armageddon_mod:the_gobelin_lord` *(+ Little Sword/Mage Goblins)* | Overworld / `Tier 1` (unlocks Apothic Frontier) | Gated Spine |
| **Arion, Tyrant of the Emerald Wrath** | `armageddon_mod:arion_tyrant_of_the_emerald_wrath_soldat`, `_ravager` | `armageddon_mod:emerald_totem` (`Tier 2` — unlocks Twilight Forest) | Gated Spine |
| **Eldorath the Ancient Builder** | `armageddon_mod:eldoraththe_ancient_builder` | `armageddon_mod:builder_stone` (`Tier 3` — unlocks Nether & Neo Vitae Dungeon) | Gated Spine |
| **Zoranth, the Forgotten One** | `armageddon_mod:zoranththe_forgotten_one` | `armageddon_mod:fiery_wither_skull` (`Tier 4` — unlocks Deeper Down & Otherside) | Gated Spine |
| **The Elvenite Paladin** | `armageddon_mod:the_elvenite_paladin` | `armageddon_mod:titan_insigna` (`Tier 4` — unlocks The End) | Gated Spine |
| **Vaedric, the Fallen Wanderer** | `armageddon_mod:vaedricthe_fallen_wanderer` | `armageddon_mod:wanderers_fallen_shard` (`Tier 5`) | Gated Spine |
| **Bringer Of Doom** *(2 phases)* | `armageddon_mod:bringer_of_doom`, `_p_2` | `armageddon_mod:the_key_of_doom` / `Convergence Breach` (`Tier 5` — Act I Twist) | Gated Spine |
| **The Four Calamities** *(1st, 2nd, 4th + Chaos/Discord illusions)* | `armageddon_mod:the_famine`, `the_chaos`, `the_discord` *(+ `the_discord_illusion`)* | Hardmode / `the_cataclysm_keeper` (`Tier 6` — unlocks Eternal Starlight) | Gated Spine |
| **Sanghor, Lord Of Blood** *(2 phases)* | `armageddon_mod:sanghor_lord_of_blood`, `p_2` | `Tier 7` (unlocks Spectrum Conservatory) | Gated Spine |
| **Zoranth, Newborn of the Zenith** | `armageddon_mod:zoranth_newborn_of_the_zenith` | `Tier 7` | Gated Spine |
| **Nyxaris, the Veil of Oblivion** | `armageddon_mod:nyxaris_the_veil_of_oblivion` | `Tier 7` (`Gauntlet of Rupture`) | Gated Spine |
| *Other Armageddon Boss-Tagged Entities* | `armageddon_mod:ancient_allay`, `sunbeam_1`, `passive_sunbeam` | Boss minions / hazards | — |

### C. Major Boss Mods

| Mod | Boss | Entity ID | Structure / Arena / Dimension | Status |
|---|---|---|---|---|
| **L_Ender's Cataclysm** | **Netherite Monstrosity** | `cataclysm:netherite_monstrosity` | `cataclysm:soul_black_smith` *(Nether)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** | **Ignis** | `cataclysm:ignis` | `cataclysm:burning_arena` *(Nether)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** | **Ender Guardian** | `cataclysm:ender_guardian` | `cataclysm:ruined_citadel` *(End)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** | **The Harbinger** | `cataclysm:the_harbinger` | `cataclysm:ancient_factory` *(Overworld underground)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** | **The Leviathan** | `cataclysm:the_leviathan` | `cataclysm:sunken_city` *(Overworld deep ocean)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** | **Ancient Remnant** | `cataclysm:ancient_remnant` | `cataclysm:cursed_pyramid` *(Overworld desert)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** | **Maledictus** | `cataclysm:maledictus` | `cataclysm:frosted_prison` *(Overworld cold)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** | **Scylla** | `cataclysm:scylla` | `cataclysm:acropolis` *(Overworld)* | Mapped (`Tier 5+`) |
| **L_Ender's Cataclysm** *(Minibosses)* | Ender Golem, Coralssus, Kobolediator, Wadjet, The Prowler, Amethyst Crab, Aptrgangr, Clawdian, Ignited Revenant, Ignited Berserker | `cataclysm:ender_golem`, `coralssus`, `kobolediator`, `wadjet`, `the_prowler`, `amethyst_crab`, `aptrgangr`, `clawdian`, `ignited_revenant`, `ignited_berserker` | Respective Cataclysm structures & `cataclysm:amethyst_nest` | Side / Dungeon |
| **Cataclysm: SpellBosses** | Phantom Ignis, Reconstituted Harbinger, Spirit of the Multidimensional Predator, Cursed Ice Revenant, Spirit of the Storm Empress | `cataclysm_spellbosses:phantom_ignis`, `phantom_harbinger`, `phantom_leviathan`, `phantom_maledictus`, `phantom_scylla` | Iron's Spells summonable boss echoes | **Unintegrated** |
| **Bosses of Mass Destruction** | **Night Lich** | `bosses_of_mass_destruction:lich` | `bosses_of_mass_destruction:lich_tower` *(Overworld)* | Mapped (`Combat` chapter) |
| **Bosses of Mass Destruction** | **Nether Gauntlet** | `bosses_of_mass_destruction:gauntlet` | `bosses_of_mass_destruction:gauntlet_arena` *(Nether)* | Mapped (`Tier 3+`) |
| **Bosses of Mass Destruction** | **Void Blossom** | `bosses_of_mass_destruction:void_blossom` | `bosses_of_mass_destruction:void_blossom` *(Overworld caves)* | Mapped (`Combat` chapter) |
| **Bosses of Mass Destruction** | **Obsidilith** | `bosses_of_mass_destruction:obsidilith` | `bosses_of_mass_destruction:obsidilith_arena` *(The End)* | Mapped (`Tier 5`) |
| **Qliphoth Awakening** | **Malkuth** *(Fire & Ice Warriors)* | `fdbosses:malkuth` | `fdbosses:malkuth_arena` *(Overworld Deep Ocean)* | Mapped (`Tier 4+`) |
| **Qliphoth Awakening** | **Chesed** *(Judgement Bird / Monolith)* | `fdbosses:chesed` | `fdbosses:chesed_arena` *(Overworld)* | Mapped (`Tier 4+`) |
| **Qliphoth Awakening** | **Geburah** | `fdbosses:geburah` | `fdbosses:geburah_arena` *(The End — End City)* | Mapped (`Tier 5–6`) |
| **Mowzie's Mobs** | **Ferrous Wroughtnaut** | `mowziesmobs:ferrous_wroughtnaut` | `mowziesmobs:wrought_chamber` *(Overworld underground)* | Mapped (`Tier 2+`) |
| **Mowzie's Mobs** | **Umvuthi, the Sunbird** | `mowziesmobs:umvuthi` | `mowziesmobs:umvuthana_grove` *(Overworld savanna)* | Mapped (`Tier 2+`) |
| **Mowzie's Mobs** | **Frostmaw** | `mowziesmobs:frostmaw` | `mowziesmobs:frostmaw_spawn` *(Overworld snowy)* | Mapped (`Tier 2+`) |
| **Mowzie's Mobs** | **Tongbi, the Sculptor** | `mowziesmobs:sculptor` | `mowziesmobs:monastery` *(Overworld mountain)* | Mapped (`Tier 2+`) |
| **Bosses' Rise** | **Ashlord, The Infernal Dragon** | `block_factorys_bosses:infernal_dragon` | `block_factorys_bosses:dragon_tower` | **Unintegrated** *(only `Cataclysm's Rise` Eye links)* |
| **Bosses' Rise** | **Nerakyss, The Kraken** | `block_factorys_bosses:kraken` | `block_factorys_bosses:kraken_ship` | **Unintegrated** |
| **Bosses' Rise** | **Sirok, The Sandworm** | `block_factorys_bosses:sandworm` | `block_factorys_bosses:sandworm_nest` | **Unintegrated** |
| **Bosses' Rise** | **Helvar, the Underworld Knight** | `block_factorys_bosses:underworld_knight` | `block_factorys_bosses:underworld_arena` | **Unintegrated** |
| **Bosses' Rise** | **Skor, The Yeti** | `block_factorys_bosses:yeti` | `block_factorys_bosses:yeti_hideout` | **Unintegrated** |
| **Aquamirae** | **Ghost of Captain Cornelia** *(+ Maze Mother)* | `aquamirae:captain_cornelia`, `aquamirae:maze_mother` | `aquamirae:pirate_ship` / `aquamirae:ice_maze` *(Overworld frozen ocean)* | Mapped (`Tier 2`) |

### D. Dimension & Magic-System Bosses

| Mod | Boss | Entity ID | Arena / Dimension / Trigger | Status |
|---|---|---|---|---|
| **The Twilight Forest** | **Naga** | `twilightforest:naga` | `twilightforest:naga_courtyard` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **The Twilight Forest** | **Twilight Lich** | `twilightforest:lich` | `twilightforest:lich_tower` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **The Twilight Forest** | **Minoshroom** | `twilightforest:minoshroom` | `twilightforest:labyrinth` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **The Twilight Forest** | **Hydra** | `twilightforest:hydra` | `twilightforest:hydra_lair` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **The Twilight Forest** | **Knight Phantom** | `twilightforest:knight_phantom` | `twilightforest:knight_stronghold` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **The Twilight Forest** | **Ur-Ghast** | `twilightforest:ur_ghast` | `twilightforest:dark_tower` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **The Twilight Forest** | **Alpha Yeti** | `twilightforest:alpha_yeti` | `twilightforest:yeti_cave` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **The Twilight Forest** | **Snow Queen** | `twilightforest:snow_queen` | `twilightforest:aurora_palace` *(Twilight Forest)* | Mapped (`Tier 2`) |
| **Twilight Endgame** | **Ruler Of The Land** | `twilight_endgame:ruler_of_the_land` | `twilightforest:final_castle` *(Twilight Forest Plateau)* | Mentioned in Combat/TF |
| **Spellbooks of Twilight** | **Exanimated Twilight Lich** | `twilight_spellbooks:ominous_lich` | Twilight / Iron's Spells summonable boss | **Unintegrated** |
| **Deeper and Darker** | **Stalker** *(miniboss/boss bar)* | `deeperdarker:stalker` | `deeperdarker:otherside` / `ancient_temple` | Mapped (`Tier 4`) |
| **Eternal Starlight** | **The Gatekeeper** | `eternal_starlight:the_gatekeeper` | `eternal_starlight:starlight` / Gatekeeper encounter | Mapped (`Tier 6`) |
| **Eternal Starlight** | **Starlight Golem** | `eternal_starlight:starlight_golem` | `eternal_starlight:golem_forge` *(Starlight)* | Mapped (`Tier 6`) |
| **Eternal Starlight** | **Lunar Monstrosity** | `eternal_starlight:lunar_monstrosity` | `eternal_starlight:cursed_garden` *(Starlight)* | Mapped (`Tier 6`) |
| **Eternal Starlight** | **Solar Creeper** | `eternal_starlight:solar_creeper` | `eternal_starlight:starlight` *(boss-tagged)* | **Unintegrated** |
| **Unusual End** | **Endstone Golem** | `unusualend:endstone_golem` | End (`unusualend:ancient_end_tower` / summon) | **Unintegrated** |
| **Unusual End** | **EnderBlob Queen** *(In Dev)* | `unusualend:enderblob_queen` | The End (`c:bosses` tag) | **Unintegrated** |
| **Iron's Spells 'n Spellbooks** | **The Dead King** | `irons_spellbooks:dead_king` | `irons_spellbooks:catacombs` *(Overworld)* | Mapped (`Magic` chapter) |
| **Iron's Spells 'n Spellbooks** | **Echo of Tyros, First Flamebearer** | `irons_spellbooks:fire_boss` | `irons_spellbooks:citadel` *(Nether Bastion)* | **Unintegrated** |
| **Hazen 'N Stuff** *(Minibosses)* | Aptos (Legate), Aegis (Prefect), Pyromus (Tribune), Bishop of Deceit, Nameless One, The Recluse, Void Wanderer | `hazennstuff:aptos`, `aegis`, `pyromus`, `bishop_of_deceit`, `nameless_one`, `the_recluse`, `void_wanderer` | Iron's Spells / Flamebearer encounters | **Unintegrated** |
| **Ars Nouveau** | **Wilden Chimera** | `ars_nouveau:wilden_boss` | Wilden Ritual (`ars_nouveau:wilden_boss`) | Mapped (`Tier 2` / Magic) |
| **Spectrum** | **Monstrosity** (`§kMonstrosity`) | `spectrum:monstrosity` | `spectrum:deeper_down` / `the_conservatory` | **Unintegrated** |
| **Neo Vitae (Blood Magic)** | **Daemonium Doloris** | `neovitae:daemonium_doloris` | `neovitae:dungeon` *(Demon Dungeon)* | **Unintegrated** |

### E. Folklore, Dungeon & World Bosses / Minibosses

| Mod | Boss / Miniboss | Entity ID | Arena / Trigger | Status |
|---|---|---|---|---|
| **Ice and Fire CE** | **Dread Queen** *(+ Dread Lich, Fire/Ice/Lightning Dragons Stages 1–5, Gorgon, Hydra, Cyclops, Sea Serpent)* | `iceandfire:dread_queen` *(+ `dread_lich`, `fire_dragon`, `ice_dragon`, `lightning_dragon`, `gorgon`, `hydra`, `cyclops`, `sea_serpent`)* | `iceandfire:mausoleum` *(Dread Queen)*; dragon roosts/caves; gorgon temple; hydra cave | Dragons in `Tier 2`; Dread Queen/Mausoleum **Unintegrated** |
| **Born in Chaos** | **Lord Pumpkinhead** / **Lord The Headless** *(+ Sir Pumpkinhead, Krampus, Nightmare Stalker, Supreme Bonescaller, Missionary, Dire Hound Leader)* | `born_in_chaos_v1:lord_pumpkinhead`, `lord_pumpkinhead_withouta_horse`, `lord_the_headless`, `lord_pumpkinhead_head` | `born_in_chaos_v1:infernal_pumpkin` / Chaos summon | **Unintegrated** |
| **Illager Invasion** | **Invoker** | `illagerinvasion:invoker` | `illagerinvasion:labyrinth` / mansion-like raid boss | **Unintegrated** |
| **Mutant Monsters** | Mutant Zombie, Mutant Skeleton, Mutant Creeper, Mutant Enderman, Mutant Snow Golem | `mutantmonsters:mutant_zombie`, `mutant_skeleton`, `mutant_creeper`, `mutant_enderman`, `mutant_snow_golem` | Overworld / End rare spawns | **Unintegrated** |
| **Companions!** | **Sacred Pontiff** *(+ His Holiness)* | `companions:sacred_pontiff`, `companions:his_holiness` | `companions:companions_*` structures | **Unintegrated** |
| **Myths & Legends** | **The Black Charro**, **Cogwork Construct**, **Warborn Aegis** | `mythsandlegends:black_charro`, `cogwork_construct`, `warborn_aegis` | `mythsandlegends:ancient_vestiges`, `mausoleum`, `scorched_nest`, `old_camp` | **Unintegrated** |
| **Archaion** | **Last of Deepslate** *(+ Archaic Raid)* | `archaion:last_of_deepslate` | `archaion:ancient_keep` *(Overworld deep underground)* | **Unintegrated** |
| **Zelda: Hyrule Terrors** | **Hinox**, **Guardian Stalker** | `hyrule_terrors:hinox`, `hyrule_terrors:guardian_stalker` | `hyrule_terrors:hinox_clearing`, `guardian_ruins` | **Unintegrated** |
| **Dungeon Now Loading** | **Chaos Spawner**, **Fairkeeper Boros**, **Fairkeeper Ouros** | `dungeonnowloading:chaos_spawner`, `fairkeeper_boros`, `fairkeeper_ouros` | `dungeonnowloading:labyrinth` *(Chaos Spawner)*, `dungeonnowloading:temple_of_duality` *(Boros & Ouros)* | **Unintegrated** |
| **Marvel Superheroes** | **Red Skull**, **Baron Zemo**, **Winter Soldier** | `marvel:red_skull`, `marvel:baron_zemo`, `marvel:winter_soldier` | `marvel:hydra_base_*` / `hydra_outpost_*` | **Unintegrated** *(Suits in Powers, Hydra bosses unquested)* |

### F. Tech & Space Bosses

| Mod | Boss | Entity ID | Arena / Trigger | Status |
|---|---|---|---|---|
| **Singulo** | **Horizon Warden**, **Echo Sentinel**, **Gravity Remnant**, **Foundry Overseer**, **Ergosphere Leviathan**, **The Last Archivist** *(+ Containment Hauler, Rogue Hull Repairer)* | `singulo:horizon_warden`, `echo_sentinel`, `gravity_remnant`, `foundry_overseer`, `ergosphere_leviathan`, `last_archivist` | `singulo:android_lab`, `culture_facility`, `final_lab`, `observation_post`, `research_building`, `sunken_reactor` | `Echo Sentinel` & `Ergosphere Leviathan` in Gateways; all 6 ruin bosses **Unintegrated** |
| **Reinhardt's HBM** | **Mask Man**, **Balls-O-Tron Prime**, **Quackos The Elder One**, **Martian Invasion Ship (UFO)**, **Hunter Chopper**, **Radioactive Angel**, **Meltdown Elemental**, **War Behemoth** | `reinhardtshbm:entity_mob_mask_man`, `entity_bot_prime_head`, `entity_elder_one`, `entity_ufo`, `entity_hunter_chopper`, `entity_ntm_bfa`, `entity_ntm_radiation_blaze`, `entity_war_behemoth` | HBM world invasions / Bosses (`boss_maskman`, `boss_ufo`, `boss_worm`, `boss_meltdown`, `boss_creeper`) | **Unintegrated** |

---

## 3. Complete Mobs Roster

All mods adding non-boss creatures, grouped by role/realm:

### Hostile Overhauls, Illagers, Chaos & Mythic Mobs
- **Born in Chaos** (`born-in-chaos.pw.toml`): 50+ unique hostile/chaos mobs including `Decaying Zombie`, `Zombie Bruiser`, `Zombie Clown`, `Zombie Fisherman`, `Zombie Lumberjack`, `Barrel Zombie`, `Decrepit Skeleton`, `Skeleton Thrasher`, `Skeleton Demoman`, `Siamese Skeletons`, `Bonescaller`, `Supreme Bonescaller`, `Door Knight`, `Fallen Chaos Knight`, `Phantom Creeper`, `Dark Vortex`, `Nightmare Stalker`, `Lifestealer`, `Scarlet Persecutor`, `Spirit of Chaos`, `Restless Spirit`, `Seared Spirit`, `Infernal Spirit`, `Spirit Guide`, `Dread Hound`, `Dire Hound Leader`, `Felsteed`, `Diamond Termite`, `Spiders Mother`, `Baby Spider`, `Corpse Fly`, `Corpse Maggot`, `Corpse Fish`, `Glutton Fish`, `Bloody Gadfly`, `Thornshell Crab`, `Swarmer`, `Firelight`, `Bone Imp`, `Pumpkinhead`, `Mr. Pumpkin`, `Mrs Pumpkin`, `Senor Pumpkin`, `Pumpkin Bruiser`, `Pumpkin Dunce`, `Pumpkin Spirit`, `Krampus`, `Krampus Henchman`, `Missionary`.
- **Illager Invasion** (`illager-invasion.pw.toml`): `Alchemist`, `Archivist`, `Basher`, `Firecaller`, `Inquisitor`, `Invoker` *(boss)*, `Marauder`, `Necromancer`, `Provoker`, `Sorcerer`, `Surrendered` (+ Illusioner egg).
- **Ice and Fire CE** (`iceandfire-ce.pw.toml`): `Fire Dragon`, `Ice Dragon`, `Lightning Dragon`, `Black Frost`, `Cockatrice`, `Cyclops`, `Death Worm`, `Gorgon`, `Hydra`, `Sea Serpent`, `Siren`, `Stymphalian Bird`, `Troll` (Forest/Frost/Mountain), `Ghost`, `Pixie`, `Amphithere`, `Hippocampus`, `Hippogryph`, `Dread Beast`, `Dread Ghoul`, `Dread Knight` (+ Horse), `Dread Lich`, `Dread Queen`, `Dread Scuttler`, `Dread Thrall`.
- **Myths & Legends** (`myths-n-legends.pw.toml`): `Abaddon`, `Alp`, `Amarok`, `Candle Keeper`, `The Chronicler`, `Cogling`, `Condemned Soul`, `Draugr`, `Eidolon`, `Gargoyle`, `Gearbound Headsman`, `Imp`, `Jiangshi`, `Karakondjul`, `Lampad`, `Omecuaime`, `Possessed Armor` (Knight/Archer/Inquisitor/Lancer), `Scorched Sentinel`, `Shade Jelly`, `Shadow Horse`, + 3 bosses.
- **Archaion** (`archaion.pw.toml`): `Brave`, `Deepslate Sentinel`, `Grimoray`, `Haunter`, `Slated`, `Wight`, + `Last of Deepslate` boss.
- **Zelda: Hyrule Terrors** (`hyrule-terrors.pw.toml`): `Bokoblin`, `Lizalfos`, `Stalmoblin`, `Chuchu` (Blue/Red/Yellow/White), `Keese` (Normal/Fire/Ice/Electric), `Fairy`, `Hinox`, `Guardian Stalker`.
- **Olympus!** (`olympus-mythology.pw.toml`): `Harpy`, `Elite Harpy`.
- **Dungeon Now Loading** (`dungeon-now-loading-1-21-1-port.pw.toml`): `Ballista Golem`, `Copper Creep`, `Garhold` / `Broken Garhold`, `Hollow`, `Repulsor`, `Scuttle`, `Sealed Chaos`, `Seeping Soul`, `Spawner Carrier`, `Whimper`, `Serpent Caller`, + 3 bosses.
- **Mowzie's Mobs** (`mowzies-mobs.pw.toml`): `Foliaath` / `Baby Foliaath`, `Grottol`, `Lantern`, `Naga`, `Bluff`, `Elokosa` / `Elokosa Howler`, `Umvuthana` / `Umvuthana Raptor` / `Umvuthana Crane`, + 4 bosses.
- **L_Ender's Cataclysm** (`lendercataclysm.pw.toml`): `Amethyst Crab`, `Cindaria`, `Clawdian`, `Coral Golem`, `Coralssus`, `Deepling` / `Angler` / `Brute` / `Priest` / `Warlock`, `Draugr` / `Royal Draugr` / `Elite Draugr`, `Drowned Host`, `Ender Golem`, `Endermaptera`, `Hippocamtus`, `Ignited Berserker`, `Ignited Revenant`, `Kobolediator`, `Koboleton`, `Lionfish`, `Modern Remnant`, `Nameless Sorcerer(W.I.P)`, `Netherite Ministrosity`, `Onyx`, `Symbiocto`, `The Baby Leviathan`, `The Prowler`, `The Watcher`, `Urchinkin`, `Wadjet`, `Aptrgangr`, + 8 bosses.
- **Bosses' Rise** (`bossesrise.pw.toml`): `Pirate Captain`, `Pirate Rook`, `Crossbow Pirate`, `Ashlord Guard`, `Flaming Ashlord Guard`, `Flaming Ashlord Shooter`, `Frozen Skeleton`, `Soul Skeleton`, `Wither Knight`, `Ghost Tentacle`, `Crate Pile`, `Pile Of Bones`, `Anchor`, + 5 bosses.
- **Aquamirae** (`aquamirae.pw.toml`): `Abyssal Scyphoid`, `Anglerfish`, `Eel`, `Golden Moth`, `Maw`, `Maze Mother`, `Scuttler`, `Shellback`, `Shipbreaker`, `Spinefish`, `Tortured Soul`, `Maze Captain/Pillager/Vindicator` loot tables, + `Ghost of Captain Cornelia`.
- **Marvel Superheroes** (`marvel-superheroes.pw.toml`): `Hydra Agent`, `Iron Man Sentry` / `Mark 38` / `Iron Patriot Sentry`, + 3 villain bosses.
- **Artifacts** (`artifacts.pw.toml`): `Mimic`.
- **Supplementaries** (`supplementaries.pw.toml`): `Plunderer`, `Red Merchant`.
- **Weapons of Miracles** (`weapons-of-miracles-epicfight.pw.toml`): `Lycanth`, `Saulomonk`, `Hollow`, `Evil Skeleton`, `Lupus Rex` *(spawn eggs)*.

### Vanilla Mob Variants & Biome Wildlife
- **Creeper Overhaul** (`creeper-overhaul.pw.toml`): 16 biome creepers (Badlands, Bamboo, Beach, Birch, Cave, Dark Oak, Desert, Dripstone, Hills, Jungle, Mushroom, Ocean, Savannah, Snowy, Spruce, Swamp).
- **Enderman Overhaul** (`enderman-overhaul.pw.toml`): 18 biome endermen + `Scarab` + `Spirit`.
- **Variants & Ventures** (`variants-and-ventures.pw.toml`): `Gelid`, `Murk`, `Thicket`, `Verdant` (undead/mob variants).
- **Mekanism Additions** (`mekanism-additions.pw.toml`): 6 baby mobs (`Baby Bogged`, `Baby Creeper`, `Baby Enderman`, `Baby Skeleton`, `Baby Stray`, `Baby Wither Skeleton`).
- **Critters and Companions** (`critters-and-companions.pw.toml`): 16 wildlife/pet species (`Dragonfly`, `Dumbo Octopus`, `Ferret`, `Jumping Spider`, `Koi Fish`, `Ladybug`, `Leaf Insect`, `Otter`, `Red Panda`, `Roly-Poly`, `Sea Bunny`, `Shima Enaga`, `Snail`, `Stag Beetle`, `Stick Bug`, `Acorn Weevil`).
- **Spawn** (`spawn-mod.pw.toml`): 27 wildlife/marine/island mobs (`Angler Fish`, `Tuna`, `Seahorse`, `Snail`, `Hamster`, `Ant`, `Clam`, `Sea Cow`, `Flukeshroom`, `Octopus`, `Herring`, `Pilot Fish`, `Blenny`, `Bluefish`, `Sunfish`, `Stickbug`, `Barracuda`, `Coastal Crab`, `Spider Crab`, `Stranded`, `Barbed`, `Iguana`, `Marine Iguana`, `Seal`, `Booby`, `Dodo`, `Firekeeper`, `Trevally`).
- **Companions!** (`companions-mod.pw.toml`): Tameable/hostile companions (`Antlion`/`Wild Antlion`, `Cornelius Croak`, `Croissant Dragon`, `Dinamo`/`Broken Dinamo`, `Teddy`/`Mutated Teddy`, `Golden Allay`, `Living Candle`, `Bubble Frog`, `Ender Frog`, `Firework Toad`, `Nether Bullfrog`, `Puppet`, `Puppet Glove`/`Magic Glove`, `Cloak`, `Ember Pole`, `Mankh`, `Gargoyle`, `Soul Mage`, `Shade Bat`/`Maw`/`Sword`, `Illager Tesla Golem`, `Wild Imp`/`Imp`, + `Sacred Pontiff` boss).
- **Oh The Biomes We've Gone** (`oh-the-biomes-weve-gone.pw.toml`): `Man O War`, `Oddion`, `Pumpkin Warden`.
- **Neapolitan** (`neapolitan.pw.toml`): `Chimpanzee`, `Plantain Spider`.
- **YUNG's Cave Biomes** (`yungs-cave-biomes.pw.toml`): `Ice Cube`, `Sand Snapper`.

### Gun-Armed Mobs & Turrets
- **TaCZ Armed Pillagers** (`tacz-armed-pillagers.pw.toml`): Pillagers spawn wielding TaCZ guns.
- **TaCZ Armed Piglins** (`tacz-armed-piglins.pw.toml`): Piglins spawn wielding TaCZ guns.
- **TaCZ Armed Skeletons** (`tacz-armed-skeletons.pw.toml`): Skeletons spawn wielding TaCZ guns.
- **TaCZ Bandits** (`tacz-bandits.pw.toml`): Biome-spawning gun-wielding bandits.
- **TaCZ Turrets** (`tacz-turrets.pw.toml`): Placeable tiered `Sentry Turret` entities (`scrap` through `ultimate` & `oritech`).

### Magic & Arcane Mobs / Familiars
- **Iron's Spells 'n Spellbooks** (`irons-spells-n-spellbooks.pw.toml`): `Pyromancer`, `Cryomancer`, `Necromancer`, `Archevoker`, `Priest`, `Apothecarist`, `Cultist`, `Ancient Knight` (`citadel_keeper`), `Ice Spider`, `Catacombs Zombie`, `Magehunter Vindicator`, + 2 bosses.
- **Hazen 'N Stuff** (`hazen-n-stuff.pw.toml`): `Dryad`, `Electromancer`, `Piglin Pyromancer`, `Necromancer`, `Servant of Ender`, `Flesh Mound`, + 7 Flamebearer/arcane minibosses.
- **Alshanex's Familiars** (`alshanexs-familiars.pw.toml`): 13 tameable mage/class familiars (`Lightning Mage`, `Archmage`, `Summoner`, `Necromancer`, `Hunter`, `Druid`, `Illusionist`, `Scorcher`, `Cleric`, `Plague Doctor`, `Bard`, `Frostling`, `Dragoon`) + `Lost Soul`, `Summoned Shadow`.
- **Farmer's Spell 'n Spell Book** (`farmers-spell.pw.toml`): `Foodgeist`.
- **Ars Nouveau** (`ars-nouveau.pw.toml`): `Starbuncle`, `Drygmy`, `Whirlisprig`, `Wixie`, `Bookwyrm`, `Amethyst Golem`, `Alakarkinos`, `Weald Walkers` (Blazing/Cascading/Flourishing/Vexing), `Wilden Hunter`, `Wilden Stalker`, `Wilden Defender`, + `Wilden Chimera`.
- **Ars Elemental** (`ars-elemental.pw.toml`): `Flashjack`, `Siren`, `Wraith`.
- **Forbidden and Arcanus** (`forbidden-arcanus.pw.toml`): `Lost Soul`, `Corrupt Lost Soul`, `Enchanted Lost Soul`, `Dark Trader`.
- **Neo Vitae** (`neovitae.pw.toml`): 10 `Daemonium` demon-dungeon entities (`Animaris`, `Corrodis`, `Cruoris`, `Doloris` [boss], `Fervidis`, `Glaciaris`, `Ignis`, `Pestis`, `Rancoris`, `Voraxis`), `Slime of Vitae`, and Necromancy Servants.
- **Spectrum** (`spectrum.pw.toml`): `Crawfish`, `Egg Laying Wooly Pig`, `Eraser`, `Kindling`, `Koi`, `Lurking Lizard`, `Marrow`, `Preservation Turret`, `Splinterspawn`, + `Monstrosity`.

### Dimension-Specific Mobs (Nether, Twilight Forest, Otherside, End, Starlight)
- **BetterNether** (`betternether-neoforge.pw.toml`): `Firefly`, `Flying Pig`, `Hydrogen Jellyfish`, `Jungle Skeleton`, `Naga`, `Skull`.
- **Eternal Nether** (`eternal-nether.pw.toml`): `Corpor`, `Piglin Hunter`, `Piglin Prisoner`, `Warped Enderman`, `Wex`, `Withered Skeleton Horse`, `Wither Skeleton Knight`, `Wraither`.
- **Infernal Expansion Redux** (`infernal-expansion-redux.pw.toml`): `Blindsight`, `Glowsilk Moth`, `Glowsquito`, `Voline`, `Warpbeetle`.
- **Jaden's Nether Expansion** (`jadens-nether-expansion.pw.toml`): `Warphopper`, `Apparition`, `Wisp`, `Vessel`, `Ecto Slab`, `Banshee`, `Stampede`, `Carcass`.
- **Just-In NETHER** (`just-in-nether.pw.toml`): `Bullkin`, `Zombified Bullkin`, `Bullkin Brute`, `Bullkindar`, `Dullkin`, `Pigmar`.
- **The Twilight Forest** (`the-twilight-forest.pw.toml`) + **Dungeons & Villages**: 40+ creatures (`Kobold`, `Redcap`, `Redcap Sapper`, `Skeleton Druid`, `Minotaur`, `Maze Slime`, `Carminite Golem/Ghastguard/Ghastling/Broodling`, `Towerwood Borer`, `Goblin Knight`, `Block and Chain Goblin`, `Death Tome`, `Helmet Crab`, `Wraith`, `Adherent`, `Harbinger Cube`, `Roving Cube`, `Troll`, `Giant Miner`, `Armored Giant`, `Yeti`, `Winter Wolf`, `Snow Guardian`, `Stable/Unstable Ice Core`, `Questing Ram`, forest wildlife, `Twilight Trader`, + 8 bosses).
- **Deeper and Darker** (`deeperdarker.pw.toml`): `Anger Pot`, `Fear Pot`, `Sorrow Pot`, `Angler Fish`, `Sculk Centipede`, `Sculk Leech`, `Sculk Snapper`, `Shattered`, `Shriek Worm`, `Sludge`, + `Stalker`.
- **BetterEnd** (`betterend-neoforge.pw.toml`): `Cubozoa`, `Dragonfly`, `End Fish`, `End Slime`, `Shadow Walker`, `Silk Moth`.
- **Unusual End** (`unusual-end.pw.toml`): `Bluk`, `Bolok`, `Dragling`, `Enderblob`, `Flampyr`, `Enderbulb`, `Small Enderbulb`, `Ender Trapper`, `Glub`, `Spunkler`, `Undead Enderling`, + 2 bosses.
- **Eternal Starlight** (`eternal-starlight.pw.toml`): 30+ astral creatures (`Boarwarf`, `Astral Golem`, `Aethersent Golem`, `Grimstone Golem`, `Gleech`, `Lonestar Skeleton`, `Nightfall Spider`, `Seeker`, `Thirst Walker`, `Creteor`, `Tiny Creteor`, `Stranghoul`, `Ent`, `Ratlin`, `Zombified Ratlin`, `Shadow Snail`, `Yeti`, `Aurora Deer`, `Crystallized Moth`, `Shimmer Lacewing`, `Starfire Bird`, `Rookfish`, `Luminofish`, `Luminaris`, `Coniceras`, `Twilight Gaze`, `Freeze`, `Permafrost`, `Tangled`, `Tangled Skull`, `Ectostone`, + 4 bosses).

### Tech, Space & Automation Mobs
- **Singulo** (`singulo.pw.toml`): 8 named facility Androids (`Alma`, `Nox`, `Lumina`, `Ciel`, `Rouge`, `Soleil`, `Eclair`, `Verna`), `Security Drone`, `Cargo Drone`, `Warden Singularity`, + 6 ruin bosses.
- **Reinhardt's HBM** (`reinhardts-hbm-neoforgeport.pw.toml`): 8 Glyphid variants (`Glyphid`, `Scout`, `Digger`, `Brawler`, `Blaster`, `Bombardier`, `Behemoth`, `Brenda`, `Big Johnson`), 6 Creeper variants (`Nuclear`, `Tainted`, `Phosgene`, `Volatile`, `Golden`, `Flesh`), `Cyber/Tesla/Taint Crab`, `Taint Crawler`, `Tankbot`, `FBI Agent` & `FBI Drone`, `Undead Soldier`, `Depth Squid`, `Scrapfish`, `Scutterfish`, `Scuttlecrab`, `Sifter Eel`, `Pigeon`, `Duck`, `Parasitic Maggot`, `Mini/Macro UFO`, + bosses.
- **CelesTech** (`celestech.pw.toml`): `Combat Drone`, `Stellar Alien`.
- **UFO FUTURE** (`ufo-future.pw.toml`): 7 AE2/endgame resource bees (`Matter Ball`, `Scrap`, `Scrap Box`, `Cryotheum`, `White Dwarf Fragment`, `Neutron Star Fragment`, `Pulsar Fragment`).
- **Create Nuclear** (`createnuclear.pw.toml`): `Irradiated Cat`, `Irradiated Chicken`, `Irradiated Cow`, `Irradiated Wolf`.
- **Oritech Things** (`oritech-things.pw.toml`): `Amethyst Fish`.

---

## 4. Complete Dungeons, Boss Arenas & Structures Roster

Across `40` structure-bearing mod jars, the pack ships **`680` true `worldgen/structure` definitions**, plus overhaul/template-pool mods (`Epic Structures: Villages`, `Create: Dynamic Village`, `Compat Structure`, `YUNG's Better End Island`, `Structurify` at `2.0x` spacing, `Lootr`, and `Loot Integrations` packs).

### A. Overworld Dungeons & Mega-Structures

| Mod | Count | Key Dungeons / Landmarks |
|---|---|---|
| **When Dungeons Arise** | 40 | `abandoned_temple`, `aviary`, `bandit_towers`, `bandit_village`, `bathhouse`, `ceryneian_hind`, `coliseum`, `fishing_hut`, `foundry`, `giant_mushroom`, `greenwood_pub`, `heavenly_challenger`, `heavenly_conqueror`, `heavenly_rider`, `illager_campsite/corsair/fort/galley/windmill`, `infested_temple`, `jungle_tree_house`, `keep_kayra`, `kisegi_sanctuary`, `lighthouse`, `mechanical_nest`, `merchant_campsite`, `mining_complex/system`, `monastery`, `mushroom_house/mines/village`, `plague_asylum`, `scorched_mines`, `shiraz_palace`, `small_blimp`, `thornborn_towers`, `typhon`, `undead_pirate_ship`, `wishing_well` |
| **When Dungeons Arise: Seven Seas** | 5 | `corsair_corvette`, `pirate_junk`, `small_yacht`, `unicorn_galleon`, `victory_frigate` |
| **Yggdrasils** | 18 *(17 OW + 1 Nether)* | Gigantic Norse structures: `alfheim_tree`, `asflors`, `asgard`, `cubeoid`, `dokkalfar_ruins`, `folkvangr`, `glaosheimr`, `helblom`, `helheim`, `lifblom`, `neogard`, `proto_fracture`, `runic_fracture`, `runic_labyrinth`, `vanaheim`, `voroblom`, `zenflors` *(+ `nether_alfheim_tree`)* |
| **ATi Structures** | 55 | `ancient_temple`, `ancient_vessel`, `arachnid_dwelling`, `ati_stoneworks`, `castillo`, `catalonian_castle`, `dark_keep`, `dark_tower`, `deepslate_keep`, `desert_outpost`, `dojo`, `fortified_temple`, `gnome_hut`, `granite_fort`, `haunted_ruin`, `herobrine_stronghold`, `ice_tribe`, `illager_homestead/tower`, `jungle_grotto/settlement`, `lighthouse`, `manor`, `marble_chateau`, `monastery_tower`, `mosque`, `mud_tower`, `nomadic_camp`, `old_fort/home/residence`, `overgrown_outpost`, `pufferfish_cave`, `quarry`, `rotten_log`, `rotting_temple` (+ underground), `ruined_castle`, `sculk_deposit`, `silverfish_nest`, `sinking_temple`, `small_keep`, `spider_nest`, `steam_house`, `storage_house/shack`, `stray_ruins`, `tavern`, `underground_monument`, `underwater_dungeon`, `villager_inn`, `warden_monument`, `wither_cavern`, `wither_keep`, `woodland_keep` |
| **Awesome Dungeon** | 9 | `abandoned_oak_palace`, `better_default_jungle_temple`, `desert_temple_husk`, `jungle_giant_tree`, `mushroom_abandonned`, `swamp_big_temple`, `the_usine`, `the_ztower`, `witch_castle` |
| **Awesome Dungeon Ocean** | 10 | `brigantine`, `frigate_large`, `frigate_medium`, `ocean_cage`, `ocean_quad`, `ocean_ruin_pillager`, `ocean_ruin_vanilla_temple`, `ocean_temple_quad`, `ocean_the_column_temple`, `ocean_warn_temple` |
| **Dungeon Now Loading** | 2 | `labyrinth` *(Chaos Spawner)*, `temple_of_duality` *(Fairkeeper Boros & Ouros)* |
| **Illager Arena** | 1 | `illager_arena:illager_arena` *(Desert arena with vanilla illagers & loot)* |
| **YUNG's Overworld Replacements** | 8 | `betterdungeons` (`skeleton_dungeon`, `spider_dungeon`, `zombie_dungeon`, `small_dungeon`, + Nether `small_nether_dungeon`), `betterdeserttemples:desert_temple`, `betteroceanmonuments:ocean_monument`, `betterstrongholds:stronghold` |
| **Luki's Overhauls** | 2 | `minecraft:ancient_city`, `minecraft:mansion` |
| **Epic Structures** | 18 + Villages | `dungeons` (12: `large_dungeon`, `ice/plains/sand_obelisk`, small/medium/large ice/plains/sand dungeons), `igloo` (2), `jungle_temples` (3), `witch_huts` (1), plus `Epic Villages` vanilla village overhaul |
| **Moog's Mineshafts (MMR)** | 16 *(15 OW + 1 Nether)* | Biome mineshafts & underground mineshafts (`dark_oak`, `deep_dark`, `desert`, `jungle`, `mesa`, `taiga`, `mushroom`, `snowy`, generic underground, + `nether_mineshaft`) |
| **Towns and Towers** | 60 | Biome villages, exclusive themed villages (`classic`, `iberian`, `mediterranean`, `nilotic`, `piglin`, `rustic`, `swedish`, `tudor`, `wandering_trader_camp`), biome pillager outposts, `mimic_desert`, `wreckage_ocean` |
| **Medieval Buildings** | 5 | `fort`, `house_1`, `house_2`, `ship`, `tower` |
| **Create Sky / Dynamic Village** | 2 + Professions | `create_sky_village:highwind_village`, `skyvillage`; `Dynamic Village` adds 74 Create village building specs & professions |
| **Big Lost City** | 42 | Abandoned modern/apocalyptic Overworld ruins (`tallskyscraper`, `blackskyscraper`, `redskyscraper`, 3 ruined skyscrapers, `powerplant`, `warehouse`, `store_1`, `house_1`–`3`, `ferriswheel`, 2 shipping containers, 10 cars, 14 deco props, 3 tents); 9 major landmarks serve as the new-world spawn target |
| **Terralith** | 28 | `fortified_village`, `fortified_desert_village`, `desert_outpost`, `glacial_hut`, `igloo`, `mage_complex`, `mage_tower` (+ 4 skylands variants), `rubble_*` (6), `spire`, `underground/frosted_dungeon`, `giant_bee_hive`, `mining_outpost`, `oak_cabin`, `old_refinery`, `sunken_tower`, `valley_lodge`, `witch_hut` |
| **Oh The Biomes We've Gone** | 18 | 6 themed villages (`forgotten`, `pumpkin_patch`, `red_rock`, `salem`, `skyris`, `swamp`), `bog_trial`, `aspen_manor_1/2`, `prairie_house`, `abandoned_prairie_house`, arches, `rugged_fossil`, etc. |
| **Spawn** | 8 | `dodo_island`, `ant_mount`, `octopolis`, `cold_island`, `sandy_island`, `tide_pool`, `tropical_island`, `volcanic_island` |
| **Supplementaries** | 2 | `galleon`, `road_sign` |
| **Compat Structure** | 102 template pools | Cross-mod village/structure integrations |

### B. Overworld Boss, Mob, Magic & Tech Dungeons

| Mod | Count | Structures |
|---|---|---|
| **L_Ender's Cataclysm** *(Overworld)* | 12 | `ancient_factory`, `cursed_pyramid`, `desert_occupied_village`, `desert_site`, `desert_temple`, `frosted_prison`, `abandoned_spire/temple/village`, `sunken_city`, `acropolis`, `amethyst_nest` |
| **Bosses of Mass Destruction** *(OW)* | 2 | `lich_tower`, `void_blossom` |
| **Qliphoth Awakening** *(OW)* | 2 | `chesed_arena`, `malkuth_arena` |
| **Mowzie's Mobs** | 4 | `wrought_chamber`, `umvuthana_grove`, `frostmaw_spawn`, `monastery` |
| **Bosses' Rise** | 5 | `dragon_tower`, `kraken_ship`, `sandworm_nest`, `underworld_arena`, `yeti_hideout` |
| **Aquamirae** | 6 | `pirate_ship`, `pirate_outpost`, `pirate_shelter`, `shipwreck`, `surface/arch`, `surface/spiral` |
| **Ice and Fire CE** | 13 | `fire_dragon_roost/cave`, `ice_dragon_roost/cave`, `lightning_dragon_roost/cave`, `cyclops_cave`, `gorgon_temple`, `hydra_cave`, `siren_island`, `mausoleum`, `graveyard`, `pixie_village` |
| **Born in Chaos** | 31 | `clown_caravan_*` (3), `dark_tower_*` (3), `observation_tower_*` (2), `farm`, `firewell`, `infernal_pumpkin`, `mound_of_hounds`, + 19 memorial `grave_*` structures |
| **Cataclysm of Chaos** | 1 | `cataclysm_of_chaos:grave_ubee` |
| **Illager Invasion** | 5 | `firecaller_hut`, `illager_fort`, `illusioner_tower`, `labyrinth`, `sorcerer_hut` |
| **Companions!** | 5 *(4 OW + 1 Nether)* | `companions_babayaga`, `companions_factory`, `companions_monkey_temple`, `companions_teddytower` *(+ `companions_tent` in Nether)* |
| **Myths & Legends** | 5 | `ancient_vestiges`, `chronicler_house`, `mausoleum`, `old_camp`, `scorched_nest` |
| **Archaion** | 1 | `archaion:ancient_keep` *(Trial-chambers depth)* |
| **Zelda: Hyrule Terrors** | 6 | `bokoblin_fort`, `bokoblin_fort_tree_1/2`, `great_fairy_fountain`, `guardian_ruins`, `hinox_clearing` |
| **Olympus!** | 1 | `olympusmythology:celestial_parthenon` |
| **Marvel Superheroes** | 6 | `hydra_base_classic/mountain/winter`, `hydra_outpost_classic/mountain/winter` |
| **Iron's Spells 'n Spellbooks** *(OW)* | 7 | `catacombs`, `evoker_fort`, `ice_spider_den`, `impaled_icebreaker`, `mangrove_hut`, `mountain_tower`, `pyromancer_tower` |
| **Alshanex's Familiars** *(OW)* | 3 | `graveyard`, `hunter_campsite`, `origin_island` |
| **Ars Nouveau + Elemental + Additions** | 8 | `guardian/hunter/stalker_wilden_den`, `starbuncle_shrine`, `arcane_library`, `nexus_tower`, `ruined_portal`, `ruined_portal_large` |
| **Apotheosis** | 4 | `tower_leaf`, `tower_main`, `tower_sand`, `tower_spruce` |
| **Spectrum** *(OW + Deeper Down)* | 11 | `city_below`, `excavation_site`, `forsaken_cathedral`, `lizard_den/*` (4), `pedestal_ruins_stone/deepslate`, `preservation_ruins`, `undergrowth_manor` |
| **AE2** | 1 | `ae2:meteorite` |
| **Singulo** | 7 | `android_lab`, `culture_facility`, `final_lab`, `meteor_crater`, `observation_post`, `research_building`, `sunken_reactor` |
| **Reinhardt's HBM** *(OW + Space)* | 59 | `bunker`, `city`, `factory`, `military_base`, `aircraft_carrier`, `submarine`, `oil_rig`, `labolatory`, `library_dungeon`, `jungle_dungeon`, `meteor_dungeon`, `ancient_tomb`, `desert_atom`, `falloutshelter_house`, `silo`/`trenches`, `spaceship`, `vertibird`, plus off-world bases (`mun_base`, `minmus_base`, `moho_base`, `duna_comms`, `dres_rbmk`, `ike_artifact`, `laythe_nuke_sub`, `thatmo2`, etc.) |

### C. Nether Structures

| Mod | Count | Structures |
|---|---|---|
| **YUNG's Better Nether Fortresses** | 1 | `betterfortresses:fortress` |
| **YUNG's Better Dungeons** | 1 *(of 5)* | `betterdungeons:small_nether_dungeon` |
| **L_Ender's Cataclysm** | 2 *(of 15)* | `cataclysm:burning_arena` *(Ignis)*, `cataclysm:soul_black_smith` *(Netherite Monstrosity)* |
| **Bosses of Mass Destruction** | 1 *(of 4)* | `bosses_of_mass_destruction:gauntlet_arena` *(Nether Gauntlet)* |
| **Iron's Spells 'n Spellbooks** | 2 *(of 9)* | `irons_spellbooks:citadel` *(Echo of Tyros / Ancient Knight)*, `irons_spellbooks:ancient_battleground` |
| **BetterNether** | 11 | `nether_city`, `ghast_hive`, `jungle_temples`, `pyramid`, `mega_lava_lake`, `altars`, `gardens`, `pillars`, `portals`, `respawn_points`, `spawn_altar_ladder` |
| **Eternal Nether** | 3 | `catacomb`, `citadel`, `piglin_manor` |
| **Jaden's Nether Expansion** | 5 | `chapel`, `devils_misfortune`, `mega_fossil`, `mega_fossil_campsite`, `sanctum` |
| **Infernal Expansion Redux** | 1 | `infernalexp:heaven_portal` |
| **Just-In NETHER** | 1 | `just_in_nether:bullkin_bastion` |
| **Nether Villager Trader** | 1 | `nethervillagertrader:nether_trader_mansion` |
| **Companions!** | 1 *(of 5)* | `companions:companions_tent` |
| **Yggdrasils** | 1 *(of 18)* | `yggdrasil:nether_alfheim_tree` |
| **Moog's Mineshafts (MMR)** | 1 *(of 16)* | `mmr:nether_mineshaft` |

### D. End, Twilight Forest, Otherside, Starlight & Depths Structures

| Dimension | Mod | Count | Structures |
|---|---|---|---|
| **The End** | **YUNG's Better End Island** | Overhaul | Rebuilt central Dragon-fight island |
| **The End** | **L_Ender's Cataclysm** | 1 *(of 15)* | `cataclysm:ruined_citadel` *(Ender Guardian)* |
| **The End** | **Bosses of Mass Destruction** | 1 *(of 4)* | `bosses_of_mass_destruction:obsidilith_arena` *(Obsidilith)* |
| **The End** | **Qliphoth Awakening** | 1 *(of 3)* | `fdbosses:geburah_arena` *(Geburah)* |
| **The End** | **BetterEnd** | 38 | `end_village`, `eternal_portal`, `crashed_ship`, `end_bridge`, `foggy_mushroomland_library/tree_house`, `shadow_forest_small_mansion`, `lantern_woods_cabin`, `umbrella_jungle_house_1/2`, ruins, lakes, mountains |
| **The End** | **Nullscape** | 2 | `nullscape:dragon_skeleton`, `nullscape:rift` |
| **The End** | **Unusual End** | 10 | `ancient_end_tower`, `flying_end_ship`, `warped_flying_end_ship`, `warped_station`, `wanderer_island`, `end_house`, `gloopy_nest`, `small_gloopy_ruins`, `chorus_cane`, `firefly_nest` |
| **The End** | **Awesome Dungeon The End** | 5 | `end_castle_evoker`, `end_hardcastle`, `end_palace`, `end_pill`, `end_pyramid` |
| **The End** | **Alshanex's Familiars** | 1 *(of 4)* | `alshanex_familiars:end_laboratory` |
| **The End** | **OmniSequence: Transfinite** | 2 | `molecularmanipulator:end_warp_ruin`, `twin_singularity_observation_ring` |
| **Twilight Forest** | **The Twilight Forest** | 21 | `naga_courtyard`, `lich_tower`, `labyrinth`, `hydra_lair`, `knight_stronghold`, `dark_tower`, `yeti_cave`, `aurora_palace`, `troll_cave`, `final_castle`, `giant_house`, `hedge_maze`, `hollow_hill` (S/M/L), `hollow_tree`, `quest_grove`, `mushroom_tower`, etc. |
| **Twilight Forest** | **TF Dungeons & Villages** | 2 | `tf_dnv:dungeon_hedge`, `tf_dnv:twilight_village` |
| **Otherside** | **Deeper and Darker** | 1 | `deeperdarker:ancient_temple` |
| **Otherside** | **Deeper Additional Structures** | 4 | `das:deep_fortress`, `das:deep_spawner_1`, `das:deep_spawner_2`, `das:deep_spawner_3` |
| **Starlight** | **Eternal Starlight** | 8 | `golem_forge`, `cursed_garden`, `stranghoul_den`, `portal_ruins_*` (5 biomes) |
| **The Depths** | **Excessive Utilities** | 1 | `excessive_utilities:ancient_city` |

---

## 5. Chapter-Planning Takeaways & Gaps Found

Before defining each quest chapter and progression tier, note these structural findings from the jar + script audit:

1. **Stale Plan References from `1ebd498`**: Earlier `docs/plan/` files and existing chapters still mention **Lost Cities** (`lostcities:lostcity` — removed; **Big Lost City** was added `2026-12-06` as an Overworld ruined-city replacement), **Refined Storage** (removed), **Incendium** (not installed), and **PneumaticCraft** (not installed). Existing chapter files (`act1_fallen_metropolis.snbt`, etc.) and `progression-and-gates.md` should be cleaned up as we redefine each chapter.
2. **Newly Audited / Unintegrated Boss & Dungeon Content** ready to assign to chapters & tiers:
   - **Early/Mid Overworld Dungeons & Minibosses**: `Bosses' Rise` (5 bosses + 5 arenas), `Dungeon Now Loading` (`Labyrinth` + `Temple of Duality` + 3 bosses), `Zelda: Hyrule Terrors` (`Hinox`, `Guardian Stalker`, 6 ruins), `Myths & Legends` (3 bosses + 5 structures), `Archaion` (`Ancient Keep` + `Last of Deepslate`), `Illager Invasion` (`Invoker` + 5 structures), `Illager Arena`, `Companions!` (`Sacred Pontiff` + 5 structures), `Mutant Monsters`, `Yggdrasils` (18 Norse mega-dungeons), `ATi Structures` (55 structures), `Awesome Dungeon` (+ Ocean / End).
   - **Magic & Nether/End Expansion Bosses**: `Iron's Spells` (`Echo of Tyros` in Nether Citadel), `Hazen 'N Stuff` (7 Flamebearer/arcane minibosses), `Cataclysm: SpellBosses` (5 phantom summons), `Spellbooks of Twilight` (`Exanimated Twilight Lich`), `Neo Vitae` (`neovitae:dungeon` + `Daemonium Doloris`), `Spectrum` (`Monstrosity`), `Ice & Fire CE` (`Dread Queen` / `Mausoleum`), `Unusual End` (`Endstone Golem`, `EnderBlob Queen`).
   - **Tech / Space / Endgame Bosses & Realms**: `Singulo` (6 ruin bosses + 7 ruin facilities), `Reinhardt's HBM` (legacy Overworld ruins, 11 space bases/dimensions, `Mask Man`, `UFO`, `Balls-O-Tron Prime`, `Radioactive Angel`, `Meltdown Elemental`), `Excessive Utilities` (`The Depths` + `Ancient City`), `OmniSequence: Transfinite` (`Detached Signal Realm` + 2 End ruins).
   - **Unlocked Dimensions to Decide On**: `excessive_utilities:the_depths` and `molecularmanipulator:detached_signal_realm` currently have no `EntityTravelToDimensionEvent` lock in `dimension_locks_and_collisions.js`.
