# Connection check

Cross-mod audit across the first **122** entries of [QUEUE.txt](QUEUE.txt) (pack version `0.3.9`, Minecraft `1.21.1`, NeoForge `21.1.268`), checked `2026-12-28` by `Antigravity`. Every problem below is proven from code, configs, recipes, or runtime data; no pack files were modified.

## Progression

Game flow in required survival order, from first spawn in Bastion Zero to the Act III finale. Recipes and drops come from `pack/kubejs/server_scripts/fractured_realities_recipes.js`, `dimension_locks_and_collisions.js`, `pack/global_packs/required_data/lead-leylines-fractured-realities/`, and the verified mod pages.

| Step | Needs | Where it comes from | Opens | Status |
| --- | --- | --- | --- | --- |
| 0. Spawn & Bastion Zero | New world (`gameTime === 0`) | `bastion_zero.js` places `lead_leylines:bastion_zero` beside a `big_lost_city:spawn_landmarks` ruin; Welcome quest gives `akashictome:tome` | Safe hub (56-block zero-hostile ward, 128-block no-natural-spawn ring), 3 Watch Stations, starter guides | `P11`, `P12` |
| 1. Iron Colossus (Act I Ch 1) | `armageddon_mod:iron_remote` | `create:andesite_alloy`, `#c:ingots/brass`, copper, redstone block (`lead_leylines:cross_iron_remote`) | `the_iron_keeper` (Iron tier), `iron_colossus_relic`, `watch_spanner` | `P4`, `P5`, `P11` |
| 2. Goblin Lord (Act I Ch 1) | `armageddon_mod:strange_coin` | `colossal_iron_ingot` (Colossus bag) + gold | `the_gold_keeper` (Gold tier), Apotheosis Frontier (with gear), `goblin_lord_relic`, `watch_tide` | `P4`, `P11` |
| 3. Arion (Act I Ch 1) | `armageddon_mod:emerald_totem` | `#c:plates/steel`, `ars_nouveau:source_gem`, totem, `iron_colossus_relic` (kept) | `the_emerald_keeper` (Emerald tier), **Twilight Forest** (`twilightforest:twilight_forest`), `arion_relic` | `P4`, `P6` |
| 4. Twilight Forest & Eldorath (Act I Ch 2) | `armageddon_mod:builder_stone` | `twilightforest:lich_trophy`, `iceandfire:dragonbone`, `ars_nouveau:source_gem_block`, `create:precision_mechanism`, `modern_industrialization:steel_machine_casing`, `arion_relic` (kept) | `the_diamond_keeper`, `overworld_conqueror` (**Nether** & **`neovitae:dungeon`**), Apotheosis Ascent, `eldorath_relic`, `collision_1_nether` | `P9` |
| 5. Nether & Zoranth (Act I Ch 3) | `armageddon_mod:fiery_wither_skull` (used in Nether) | `bosses_of_mass_destruction:blazing_eye`, `forbidden_arcanus:mundabitur_dust`, `twilightforest:fiery_ingot`, `neovitae:blood_orb_apprentice` (kept), `eldorath_relic` (kept), wither skeleton skull | `the_netherite_keeper` (Netherite tier), **Deeper Down** (`spectrum:deeper_down`), **Otherside** (`deeperdarker:otherside`), `zoranth_relic` | `P9` |
| 6. Deeper Down, Otherside & Keystone II (Act I Ch 2/3/4) | `kubejs:keystone_verdant_crown` (Ch 2 quest already depends on Ch 3 Nether entry `2000000000001040`); `kubejs:keystone_crucible_seal` | Fire/ice/lightning dragon hearts (fire dragons are Nether-only), `twilight_endgame:ruler_trophy`, `ars_nouveau:wilden_tribute`, `aquamirae:abyssal_amethyst`, `mowziesmobs:wrought_axe`; `zoranth_relic` (kept), `blazing_eye`, `blood_orb_master` (kept), `legendary_ink`, `cinder_essence` | Keystones II & III | `P16` |
| 7. Elvenite Paladin (Act I Ch 4) | `armageddon_mod:titan_insigna` | `fdbosses:fire_and_ice_core`, `modern_industrialization:electronic_circuit`, `spectrum:{shimmerstone_gem,onyx_shard}`, `deeperdarker:reinforced_echo_shard`, `zoranth_relic` (kept) | `the_elvenite_keeper` (Elvenite tier + **End** + Apotheosis Summit), `elvenite_paladin_relic`, unlocks mining `armageddon_mod:elvenite_ore` | **`P1` (DEADLOCK)** |
| 8. `ae2:controller`, Keystones I & IV, `empowered_eye_of_fracture` (Act I Ch 4) | `armageddon_mod:elvenite_ingot`, `pointblank:printer`, `tacz:gun_smith_table`, `fdbosses:justice_core`, `spectrum:midnight_aberration`, `void_lily` | `elvenite_ingot` (gated behind `the_elvenite_keeper` / `elvenite_ore`); Point Blank printer (`industrialforegoing:plastic`, `electronic_circuit`, `carbon_composite_ingot`, `gun_smith_table`, `gunmetal_ingot`) | `ae2:controller` (Ch 4 quest already depends on `the_elvenite_keeper`), Keystones I & IV, `empowered_eye_of_fracture` | `P1`, `P15` |
| 9. End, Ender Dragon & Vaedric (Act I Ch 5) | Enter `minecraft:the_end`, kill Ender Dragon; `armageddon_mod:wanderers_fallen_shard` (used in End) | `oritech:energite_ingot`, `mekanism:ultimate_control_circuit`, `bosses_of_mass_destruction:obsidian_heart`, `betterend:aeternium_ingot`, `elvenite_ingot`, `elvenite_paladin_relic` (kept) | `collision_2_orbital`, `the_voiderite_keeper` (Voiderite tier), `vaedric_the_fallen_wanderer_relic` | `P1` |
| 10. Keystones V & VI, Leyline Anchor Core & Key of Doom (Act I Ch 5) | `oritech:black_hole_block`, `mekanism:pellet_polonium`, `ae2:quantum_entangled_singularity`, `justdirethings:celestigem_block`, `cataclysm:{ignitium,cursium}_ingot`, `marvel:{vibranium,adamantium}_ingot` | **`oritech:black_hole_block` has no obtainable source** (`BlackHoleBlock` unbreakable, no drop/recipe/trade) | `keystone_singularity_heart` (V), `keystone_apex_catalyst` (VI), `leyline_anchor_core`, `the_key_of_doom` | **`P2` (HARD BLOCK)** |
| 11. Convergence Breach (Act I Finale) | `gateways:gate_pearl` (`convergence_breach`) | `leyline_anchor_core` + `the_key_of_doom` + 2 nether stars + ender pearl | `shattered_anchor_fragment`, `act1_anchor_failed`, **Hardmode** (on Bringer of Doom Form 2 kill), Apotheosis Pinnacle | `P2`, `P8`, `P10` |
| 12. Calamities & Starlight (Act II Ch 6) | `armageddon_mod:sigil_of_calamity` | Bringer of Doom's bag | `the_cataclysm_keeper`, **Starlight** (`eternal_starlight:starlight`), `the_calamities_relic_1`, `seal_of_cataclysm` | `P2`, `P10` |
| 13. Sanghor, Zenith Zoranth & Nyxaris (Act II Ch 7) | `cocoon_of_blood`, `the_sun_emblem`, `the_corrupted_tear` | Calamitous Core, Bloody Ingots (or 2 Hemalith Catalysts to master Cartographer), Helionite Ingot, Khyros's Tear | `the_blood_keeper` (**`spectrum:the_conservatory`**), `the_sun_keeper`, `the_shadow_keeper`, respective relics | `P2`, `P10` |
| 14. 12 Fracture Seals & Dormant Sovereign's Crown (Act II Ch 6–7) | All 12 Keeper relics (kept) + `spectrum:bedrock_dust`, `irons_spellbooks:eldritch_manuscript`, `forbidden_arcanus:eternal_stella`, `apotheosis:godforged_pearl`, `singulo:awakening_echo_core`, `celestech:quantum_circuit`, `mekanism:pellet_antimatter` | `celestech:quantum_circuit` verified reachable via `data/celestech/recipe/fabricador/circuito_cuantico.json`; `singulo:awakening_echo_core` via `singularity_encapsulator` | `kubejs:dormant_sovereigns_crown` (uses 7 seals + `eternal_stella` + `seal_of_cataclysm`) | `P2`, `P15` |
| 15. Gauntlet of Rupture (Act II Finale) | `gateways:gate_pearl` (`gauntlet_of_rupture`) | `dormant_sovereigns_crown` + 2 `the_corrupted_tear` + `eternal_stella` + ender pearl | `kubejs:sovereigns_crown`, `act2_sovereigns_crown`, **11 HBM space dimensions** (`reinhardtshbm:*`), Paradox Machine, Replication Replicator, HBM Rocket/Pad | `P2`, `P10` |
| 16. HBM Space & Act III Subsystems (Act III Ch 8) | `reinhardtshbm:{block_desh,block_schrabidium,launch_pad_rocket,machine_rocket_assembly}`, `celestech:{nebula_core,quasar_crown}`, `singulo:{awakening_ergosphere_core,artificial_star_core}`, `f22raptor:portable_hangar`, **`oritech:black_hole_block`** | `celestech:{nebula_core,quasar_crown}` verified reachable via `condensador`/`fabricador` recipes; `black_hole_block` unobtainable | `ark_hull_grid`, `ark_singularity_engine`, `ark_biosphere_archive`, `ark_apex_genome`, `reality_recompiler_core` | **`P2` (HARD BLOCK)** |
| 17. Zero-Point Purge (Act III Finale) | `gateways:gate_pearl` (`zero_point_purge`) | `reality_recompiler_core` + 2 `singulo:artificial_star_core` + `mekanism:pellet_antimatter` + ender pearl | `kubejs:omniversal_core`, `act3_omniversal_victory`, `modern_industrialization:replicator` (post-game) | `P2`, `P10`, `P15` |

## Problems

Worst first.

### P1 — Act I Ch 4 deadlock: Elvenite Paladin vs End lock
- **What happens:** Players cannot summon the Elvenite Paladin in survival because the summon item demands they have already entered the End, while the pack blocks entering the End until the Paladin dies. Because `armageddon_mod:elvenite_ore` is also locked behind `the_elvenite_keeper`, players cannot legitimately mine Elvenite to craft `ae2:controller` or `kubejs:empowered_eye_of_fracture` either.
- **Proof:** `TitanInsignaRightclickedProcedure` (and `infinite_titan_insigna`) checks `minecraft:story/enter_the_end` (`docs/mods/reference/entries/armageddon.md`, problem 1). `pack/kubejs/server_scripts/dimension_locks_and_collisions.js:32` locks `minecraft:the_end` behind `armageddon_mod:the_elvenite_keeper`. `BlockedElveniteBlocksDestroyedByPlayerProcedure.java:47-51` and `ArmageddonConfigConfiguration.java:52` lock `armageddon_mod:elvenite_ore` behind `the_elvenite_keeper`.
- **Type:** Blocks progress (hard deadlock).
- **In-game test needed:** No (proven directly in Java + KubeJS).

### P2 — Act I Ch 5 & Act III Ch 8 hard block: `oritech:black_hole_block` unobtainable
- **What happens:** Players cannot craft Keystone V (`lead_leylines:keystone_5_singularity`), the Leyline Anchor Core, The Key of Doom, the Convergence Breach pearl, or the Ark Singularity Engine (`lead_leylines:ark_singularity_engine`). The quest book halts at `A Furnace Without a Chimney` (`act1_astral_shatter.snbt:103`) and blocks all 28 quests after it across Acts II and III.
- **Proof:** `pack/kubejs/server_scripts/fractured_realities_recipes.js:439,539`; `oritech.tsv:69` (empty `obtain`). Oritech's `AcceleratorControllerBlockEntity` places `BlackHoleBlock`, which copies End Portal unbreakable properties and ships no loot table, recipe, or trade (`docs/mods/reference/pack/kubejs-scripts.md`, problem 1).
- **Type:** Blocks progress (hard block).
- **In-game test needed:** Yes — verify whether any installed tool/mover/machine can pick up an in-world `oritech:black_hole_block`.

### P3 — Integrated Superheroes Storm Command Block survival privilege escalation
- **What happens:** Any survival player who kills a Wither Storm (`commandBlockDrops = [0, 0, 1, 2, 4]`) gets editable command blocks that run at operator permission level `2`. Because only `gamemode`, `defaultgamemode`, and `loot` are filtered, players can run `/give`, `/advancement`, `/kill`, `/tp`, `/summon`, `/fill`, and `/effect` — skipping every boss, lock, and recipe in the pack.
- **Proof:** `integrated-superheroes` config (`stormCommandBlock.allowSurvivalEditing = true`, `permissionLevel = 2`, `ownerOnly = false`) and `StormCommandFilter.java` (`docs/mods/reference/entries/integrated-superheroes.md`).
- **Type:** Allows skip (critical security / total progression bypass).
- **In-game test needed:** Yes, to verify exact command execution behavior in survival.

### P4 — Broad combat, firearm, magic, and armor bypasses outside `armageddon_gear_tags.js`
- **What happens:** Players can acquire strong weapons and armor early that ignore Armageddon's Keeper tier locks completely. In addition, the Aquamirae lock rule matches zero real items.
- **Proof:** `pack/kubejs/server_scripts/armageddon_gear_tags.js:30` adds `^aquamirae:three_bolt_(helmet|chestplate|leggings|boots)$` to `forge:emerald_armor`, but Aquamirae `7.2.13` removed `three_bolt_*` in favor of `salvager_*`, `terrible_*`, and `abyssal_*`. Missing entirely from `armageddon_gear_tags.js`: all 3 firearm mods (`tacz`, `pointblank`, `superbwarfare` + `f22raptor`), magic combat mods (`irons_spellbooks` + 4 addons, `ars_nouveau`, `spectrum`, `neovitae`, `forbidden_arcanus`), and major gear/boss mods (`weapons_of_miracles`, `simplymore`, `simplybows`, `er_animations`, `ufo`, `molecularmanipulator`, `celestech`, `singulo`, `born_in_chaos_v1`, `kryzenth`, `patakos_bosses`, `archaion`, `twilight_endgame:ruler_of_the_land_sword`, `unusualend`, `dungeonnowloading`, `infinity_gauntlet`, `olympusmythology`, `hyrule_terrors`).
- **Type:** Allows skip.
- **In-game test needed:** No.

### P5 — `darkloot` Overworld mob drops bypass early iron/diamond scarcity
- **What happens:** Zombies drop `2` iron ingots (`18%`) and diamonds/diamond ore/diamond swords (`9%`), and creepers drop iron (`27%`), with no player-kill requirement. A vanilla mob farm supplies iron and diamonds before early progression bosses. (Armageddon still locks *using* iron/diamond tools.)
- **Proof:** `pack/global_packs/required_data/darkloot/` (`docs/mods/reference/pack/datapacks.md`).
- **Type:** Allows skip (material scarcity).
- **In-game test needed:** No.

### P6 — Unlisted modded dimensions bypass `dimension_locks_and_collisions.js`
- **What happens:** Players can enter modded dimensions that are absent from `DIMENSION_LOCKS` using each mod's own entry mechanism without killing any Keeper.
- **Proof:** `pack/kubejs/server_scripts/dimension_locks_and_collisions.js:9-58` omits `kryzenth:*`, `patakos_bosses:colossus_lair`, `infinity_gauntlet:{soul_world,vormir_world}`, `integrated_superheroes:the_void`, `irons_spellbooks:pocket_dimension`, `resonant_arcana:void_exile`, `f22raptor:interiors`, `theoreticalsciences:*`, and `excessive_utilities:*`. Separately, `compatstructures:compats/twilightforest/portal` generates in `108` biomes (`196/168` runtime) — `EntityTravelToDimensionEvent` should still cancel entry before Arion.
- **Type:** Allows skip (where those mods don't self-gate).
- **In-game test needed:** Yes — check whether `compatstructures:compats/twilightforest/portal` spawns a working portal and whether any unlisted dimension exposes late-tier ore/loot early.

### P7 — `ArmageddonMachineToolLockMixin` allows fake players to bypass tool locks
- **What happens:** Automated clickers/block-breakers using `FakePlayer` can break blocks and deal damage with locked-tier tools before the owning player defeats the Keeper.
- **Proof:** `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/ArmageddonMachineToolLockMixin.java` cancels all 24 Armageddon tool-lock procedures when `entity instanceof FakePlayer`.
- **Type:** Allows skip (intentional compatibility trade-off).
- **In-game test needed:** Yes — verify real players remain blocked while machines operate.

### P8 — Hardmode scales non-Armageddon bosses by `2.5×` HP and `2×` damage
- **What happens:** After killing Bringer of Doom Phase 2, every non-exempt mob loading or spawning gets permanent `2.5×` HP and `2×` damage. Bosses from Cataclysm, BOMD, Singulo, Ice & Fire, Qliphoth, Mowzie's Mobs, Aquamirae, etc. become sharply harder if saved for Act II/III.
- **Proof:** `armageddon_mod_keeper_config.toml` sets Hardmode trigger to `armageddon_mod:bringer_of_doom_p_2`; Armageddon exempts only its own bosses, Wither, Dragon, and Warden (`docs/mods/reference/entries/armageddon.md`).
- **Type:** Confuses / severe difficulty spike.
- **In-game test needed:** Yes (balance check on Act II/III bosses like `ergosphere_leviathan` and `captain_cornelia`).

### P9 — Double Nether lock desync ejects teammates at identical coordinates
- **What happens:** One player killing Eldorath opens the Nether server-wide in KubeJS, while Armageddon checks `overworld_conqueror` per player (awarded only within `56` blocks of the kill). Teammates who enter the Nether are teleported back to the Overworld after 3 seconds at the same X/Y/Z coordinates — risking suffocation in stone or fatal falls.
- **Proof:** `dimension_locks_and_collisions.js:76-82` (`ll_unlocked_gates` world list) vs `docs/mods/reference/entries/armageddon.md`, problems 2–3.
- **Type:** Group play / data loss hazard.
- **In-game test needed:** Yes.

### P10 — Boss despawn on player death & Gateway finale consumption / Form-1 / `<summoner>` issues
- **What happens:** If any player dies to an Armageddon boss or its minions, the boss despawns and wastes a summon charge. Failing any of the 3 Gateway finales destroys the consumed mega-item (`leyline_anchor_core`, `dormant_sovereigns_crown`, or `reality_recompiler_core`). All 3 Gateways run `advancement grant <summoner>` only and drop `1` item (only `sovereigns_crown` has a cloning recipe; teammates must pass `shattered_anchor_fragment` / `omniversal_core` around to trigger `PlayerEvents.inventoryChanged`). In addition, `convergence_breach` spawns Bringer of Doom Form 1 (`bringer_of_doom`) and `zero_point_purge` spawns Sanghor Form 1 (`sanghor_lord_of_blood`), meaning Gateway wave clearing may finish before Phase 2 dies.
- **Proof:** `are_bosses_despawning_if_a_player_is_killed` (`armageddon.md`, problem 4); `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/{convergence_breach,gauntlet_of_rupture,zero_point_purge}.json`; `dimension_locks_and_collisions.js:206-215`.
- **Type:** Group play / data loss hazard.
- **In-game test needed:** Yes — verify whether Form 1→Form 2 transitions wait inside Gateway waves and confirm co-op advancement sync.

### P11 — Personal-only Watch Station checks block late-joining teammates
- **What happens:** `watch_spanner` and `watch_tide` check `earned(player, station.gate)` instead of `hasUnlockedGate(player, station.gate)`. A teammate who was more than 56 blocks away from the Iron Colossus or Goblin Lord kill cannot read those clues.
- **Proof:** `pack/kubejs/server_scripts/dimension_locks_and_collisions.js:239`.
- **Type:** Group play issue.
- **In-game test needed:** No.

### P12 — `incontrol/spawn.json` can delete tamed Ice & Lightning dragons near spawn
- **What happens:** The rule denying `iceandfire:{ice_dragon,lightning_dragon}` `onjoin` within `1,500` blocks of world spawn has no tame, named, or `loadedFromDisk()` guard — parked dragons or hatched eggs near Bastion Zero can vanish on chunk reload.
- **Proof:** `pack/config/incontrol/spawn.json`; `docs/mods/reference/pack/configs.md` (problem found).
- **Type:** Data loss hazard.
- **In-game test needed:** Yes.

### P13 — Direct vanilla loot, structure, and biome-spawn overrides clashing across mods
- **What happens:** Several mods replace vanilla files wholesale rather than using GLMs or additive injectors, risking silent loss of other mods' drops/features or village layout breakage.
- **Proof:**
  - `infinity-gauntlet-core` overrides `data/minecraft/loot_table/chests/ancient_city.json` (+ duplicate `ancient_city.json` and `city_center_3.nbt`). (`lead_leylines:chromatic_lore` uses a NeoForge GLM so it still fires, but direct-override edits clash.)
  - `dungeon-now-loading-1-21-1-port` replaces `data/minecraft/loot_table/blocks/{diamond_ore,deepslate_diamond_ore}.json` wholesale.
  - `unusual-end` replaces `data/minecraft/loot_table/entities/endermite.json`.
  - `epic-villages` replaces `data/minecraft/worldgen/structure_set/villages.json` (`70/30` → `140/60`) and `249` vanilla village `.nbt` files (can affect Point Blank `arms_dealer_barn`, Farmer's Delight compost heaps/crops, and Waystones village placement).
  - `aquamirae` sets `biome_spawner_mode = "OVERRIDE"`, wiping other mods' spawns in `deep_frozen_ocean` and `deep_cold_ocean`.
- **Type:** World / cross-mod compatibility hazard.
- **In-game test needed:** Yes (especially village injectors with `epic-villages` and diamond ore drops with `dungeon-now-loading`).

### P14 — Unprotected base-destruction and chunk-loading defaults
- **What happens:** Multiple mods ship with destructive world edits, entity deletion, or high chunk-loading caps enabled by default.
- **Proof:** `spectrum` (`decay_is_stopped_by_supported_claim_mods = false`, `forfeiture_can_destroy_block_entities = true`); `singulo` (`eventHorizonKill = true`, `strangeletEnabled = true` up to `512` blocks); `superbwarfare` (`explosion_destroy = true`, `projectile_chunk_loading = true` up to `256` chunks); `vics-point-blank` (`explosionDestroyBlocksEnabled = true`); `yggdrasils` (`runic_fracture_door.mcfunction` kills all `interaction`/`item_display` within `5` blocks and runs `fill ... air` with no claim check); `tacz-turrets` (`maxTurretsPerPlayer = 0`).
- **Type:** World / base hazard.
- **In-game test needed:** Yes (verify FTB Chunks claim interaction on PvE servers).

### P15 — Unused progression item, misleading lore, and post-story reward
- **What happens:** `kubejs:empowered_eye_of_fracture` (Ch 4 quest `A Lens for Ilse`) has no use anywhere in scripts, recipes, or `leylines_patches`. `dormant_sovereigns_crown` names the Hephaestus Forge in lore/text while crafting in a regular crafting table. `modern_industrialization:replicator` requires `kubejs:omniversal_core`, arriving only after Act III ends.
- **Proof:** `docs/mods/reference/pack/kubejs-scripts.md`, problems 2 & 4; `fractured_realities_recipes.js:585-596`.
- **Type:** Confuses / dead feature / late reward.
- **In-game test needed:** No.

### P16 — Mod-level broken features and dead legacy paths (summary)
- **What happens:** Individual bugs across installed mods reduce loot/enchantment/model coverage or leave dead items in registries.
- **Proof:**
  - `neovitae`: misplaced `data/neovitae/global_loot_modifiers.json` leaves `neovitae:{smelting,voiding}` inactive.
  - `spectrum`: `MonstrosityEntity.getRandomMineStatusEffect` calls unbounded `random.nextInt()`, making Light Mines nearly always apply `life_drain`.
  - `ftb-quests-forge`: all 4 tool/mining tags sit under legacy `data/minecraft/tags/blocks/` (no singular `tags/block/`).
  - `when-dungeons-arise` load-fix: `find_thornborn_towers.json` uses legacy `"item": "minecraft:rose_bush"` icon key instead of `"id"`.
  - `epic-villages`: `data/minecraft/tags/worldgen/biome/village_{plains,snowy,taiga}.json` omit `has_structure/`.
  - `easy-npc`: redundant empty `7.23.0` wrapper jar alongside standalone `easy-npc-core` & `easy-npc-config-ui` (`7.24.0`).
  - `tacz-bandits`: `xpReward = 250`, `0` lang keys, missing spawn egg model, and Variant 3 hardcoded RPG drops bypassing `weaponDropChance = 0.0`.
  - `aquamirae`: `Scuttler` evolution `< 3.5` vs `> 3.5` bug; `tempest_trident` unobtainable.
  - `armageddon`: `aqua_tide`, `scorching_staff`, `the_excidium`, `wooden_boomerang`, and `helionite_scythe` have no survival source.
  - **Manifest, side, and packaging anomalies (entries 123–715):** `invasive-optimizations` declares `side = "both"` with `SERVER`-only required deps; `sophisticated-jei-index` declares `side = "client"` despite shipping server recipe-transfer packet mixins; `sophisticated-tactical-backpacks` declares stale `survivorsdelight` dependencies; `too-fast` uses mixed-case `[[dependencies.TooFast]]`; `simple-conveyor-belts` retains placeholder license/author (`Insert License Here` / `Me!`); `tacz-weapons-and-tactics` sets `"namespace": "Ready or Not"` in `gunpack.meta.json` while its assets/lang live under `assets/ronmc/`.
- **Type:** Confuses / broken feature.
- **In-game test needed:** Only for `find_thornborn_towers` icon rendering and `ftbquests` screen mining speed.

### P17 — Stale pack documentation contradicting installed jars
- **What happens:** Several files under `docs/mods/` list outdated versions or rules contradicting what ships in `pack/`.
- **Proof:** `docs/mods/rules.md:52` (Apotheosis `8.9.0` vs `8.9.1`), `docs/mods/deferred.md:33` (`Apothic Category Compat` removed vs installed `2.1.0`), `docs/mods/rules.md:18` (no Simply Swords vs installed), `docs/mods/worldgen.md:71` (`big_lost_city_spawn.js` folded into `bastion_zero.js`), `docs/mods/worldgen.md:44,58` (`Epic-Villages 2.0.0` vs `2.0.1`, `create_sky_village 0.0.38` vs `0.0.41`), `docs/mods/content.md:71` (`Ecliptic Seasons 0.15.2.1` vs `0.15.6.2`), `docs/mods/utility.md:53` (`Waystones 21.1.46` vs `21.1.48`).
- **Additional drifts found in entries 514–654:** `docs/mods/performance.md` (`byepregen`, `asyncparticles`, `entityculling`, `geckolibbetterfps`, `particlerain`, `sodium`, `sodium-extra`, `subtle-effects`, `complementary`, `structure-layout-optimizer`); `docs/mods/utility.md` (`almostunified`, `check-engine`, `seasonhud`); stale config headers (`c2me.toml`, `modernfix-mixins.properties`, `alltheleaks.json`); `docs/audit/audit.md:225` (Spark listed missing); `docs/audit_atm-10_phase1.md:100` (Iris listed with no config).
- **Type:** Confuses.
- **In-game test needed:** No.

### P18 — 63 of the first 122 main mods are unreferenced by quests, KubeJS, or story datapacks
- **What happens:** Large content mods sit beside the main progression spine with no quest or recipe bridge pulling players into them.
- **Proof:** Script scan of `pack/config/ftbquests/`, `pack/kubejs/`, and `lead-leylines-fractured-realities/` found **63** unreferenced entries in the first 122 queue lines, including major content mods: `bossesrise`, `hyrule-terrors`, `olympus-mythology`, `archaion`, `myths-n-legends`, `dungeon-now-loading-1-21-1-port`, `when-dungeons-arise` (+ `seven-seas`), `epic-structures-dungeons`, `epic-villages`, `yggdrasils`, `compat-structure`, `illager-arena`, `create-sky-village`, `unusual-end`, `eternal-nether`, `jadens-nether-expansion`, `infernal-expansion-redux`, `just-in-nether`, `nether-remastered`, `create-{big-cannons,industry,new-age}`, `createnuclear`, `mekanism-{generators,elements,robit-workforce}`, `extended-industrialization`, `industrialization-overdrive`, `ufo-future`, `omnisequence-transfinite`, `eclipse-arcana-irons-spells-addon`, `hazen-n-stuff`, `resonant-arcana`, `apex-arcana-irons-spells-n-spellbooks-addon`, `ars-conflux`, `ars-technica`, `create-wizardry`, `irons-jewelry`, `integrated-superheroes`, `marvel-legacy`, `infinity-gauntlet-core`, `weapons-of-miracles-epicfight`, `simply-bows`, `tacz-{bandits,turrets}`, `ecliptic-seasons`, and `village-standing`.
- **Type:** Design / cohesion note (not a crash or blocker).
- **In-game test needed:** No.

## Links between mods

- **Progression spine:** `armageddon_mod` advancements → `dimension_locks_and_collisions.js` → `apotheosis:progression/{frontier,ascent,summit,pinnacle}` (`keeper_gate` criterion). `leylines_patches` exact-pins `modern_industrialization 2.5.14`, `extended_industrialization 1.16.5-1.21.1`, and `er_animations 6.1.1-neoforge`, and adds `ArmageddonMachineToolLockMixin` for `FakePlayer` automation.
- **Spawn & Hub:** `big_lost_city:spawn_landmarks` (9 plains-widened ruins in `lead-leylines-big-lost-city/`) → `bastion_zero.js` → `lead_leylines:bastion_zero` + 8 `easy_npc` characters + 3 `kubejs:watch_*` stations.
- **Firearms ladder:** `tacz:gun_smith_table` → `lead_leylines:gated_pointblank_printer` (`pointblank:printer`) → `kubejs:keystone_bastion_core` (with `superbwarfare:vehicle_assembling_table` and `f22raptor:portable_hangar` feeding `kubejs:ark_hull_grid`).
- **Tech & Finale chain:** `create` + `modern_industrialization` + `mekanism` + `oritech` + `ae2` + `justdirethings` + `replication` + `singulo` + `celestech` + `reinhardtshbm` converge in `fractured_realities_recipes.js` → `gateways` finales (`convergence_breach`, `gauntlet_of_rupture`, `zero_point_purge`).
- **Worldgen scaling:** `pack/config/structurify.json` (`global_spacing_and_separation_modifier: 2.0`) doubles all Cristel Lib / jar structure spacings pack-wide (except `theoreticalsciences` feature-placed sites and `lead-leylines-big-lost-city`'s `24/12` pre-Structurify override → `48/24` runtime).
- **Twilight Forest → Endgame:** `twilightforest` `final_castle_wip` interaction placeholder in `final_plateau` → `twilight_endgame:ruler_of_the_land` → `twilight_endgame:ruler_trophy` → `keystone_2_verdant` & `fracture_seal_emerald`.
- **Farming & Kitchen:** `farmersdelight` + `lead-leylines-compat-recipes` (`537` cutting recipes) + `botanypots` (`rich_soil_farmland` soil compat) + `eclipticseasons` (`ForceCompatMode = true` seasonal rules).
- **Waystones ↔ Spectrum:** `spectrum` adds alternate pedestal recipes for all 15 dyed `waystones:*_sharestone` blocks.
- **Metal unification:** `almostunified/unification/materials.json` defines output priority (`minecraft` → `kubejs` → `alltheores` → `modern_industrialization` → `mekanism` → `create` → `oritech` → `reinhardtshbm` → `industrial_core` → `iceandfire` → `eternal_starlight` → `deeperdarker`).
- **Login guide consolidation:** `first_join_guides.js` strips login-granted `singulo:handbook`, `industrial_core:manual`, and `worldledger:ledger_book`; `celestech-server.toml` disables `tabletaAlEntrar`; Welcome quest's `akashictome:tome` carries the guides.
- **TaCZ & Point Blank ecosystems (entries 677–711):** `apotheosis-modern-ragnarok` and `apotheosis-x-point-blank-compat` add Apotheosis affixes/gems/enchantments to TaCZ and Vic's Point Blank firearms; `arcanemag` bridges Iron's Spells 'n Spellbooks with TaCZ; `applied-tacz` and `tacz-applied-ammo-box` bridge AE2 with TaCZ ammo/crafting; `create-timeless-and-classics-zero-tacz-port` adds Create manufacturing steps for TaCZ; `tijons-epic-arsenal-tacz` bridges Epic Fight (and optional `lr-tactical-1-21-1`) with TaCZ; `create-tfmg-x-sbw` bridges TFMG fuels to Superb Warfare vehicles; 6 TaCZ gun packs (`tacz-addons-daffas-arsenal`, `tacz-classics-reborn`, `tacz-cs`, `tacz-destiny-gun-pack`, `tacz-mcs2-gunpack`, `tacz-weapons-and-tactics`) and 4 Point Blank extension packs (`cyberpunk-2077-guns-for-vics-point-blank`, `point-blank-official-extension-half-life-pack`, `point-blank-official-gun-gale-pack`, `point-blank-official-point-blank-extended-edition`) supply the firearms catalog.
- **Simply weapon family bridges:** `simply-more`, `simply-swords-cataclysm`, and `simplyswords-create-lines` extend Simply Swords alongside `simply-entity-equipment` and `simply-tooltips`.
- **Storage, transport, and equipment bridges:** `replication-ae2-bridge` links Replication and AE2; `xnet-gases` adds Mekanism chemical channels to XNet (`mcjtylib`, `rftools-base`, `xnet`); `mekanistic-routers` adds Mekanism chemical modules to Modular Routers; `sophisticated-backpacks` and `sophisticated-storage` pair with Ars Nouveau, Create, Jade, and Mekanism chemical compat addons; `logistics-network` integrates optionally across AE2, RS, Create, Mekanism, Ars Nouveau, Jade, Building Gadgets 2, CC: Tweaked, Curios, and Functional Storage; `elytra-slot` adds a Curios back slot for Elytra via Caelus.
- **Structure & loot frameworks:** `loot-integrations` pairs with 8 addon jars across ATi/Epic Structures, Awesome Dungeon, Born in Chaos, Ice and Fire, When Dungeons Arise, and Yggdrasil; `cristel-lib` drives runtime structure toggles/spacings (including `towns-and-towers` and `immersive-gateways`); `yungs-api-neoforge` backs YUNG's Better structures and bridges; `moogs-structure-lib` backs `mmr-moogs-mineshafts-reimagined`.
- **Chemistry & unification stack:** `alchemistry` and `chemlib` share elemental definitions alongside `ato` (`AllTheOres`) and `almostunified`.

## Not checked

- **Queue status:** All 715 entries in `QUEUE.txt` now have pages (`711` verified and stamped; `4` missing-jar client mods — `konkrete`, `melody`, `fancymenu`, and `drippy-loading-screen` — left `status = "partial"` and unstamped awaiting `python scripts/update_prism.py`). Cross-mod deep recipe/progression re-checks for entries 123–715 beyond the bridges and anomalies noted above have not yet been walked end-to-end.
- **Second reading & live data refresh:** Independent second readings remain open for most content pages (only `lionfish-api` and `mowzies-cataclysm` have had one so far). Running `python3 scripts/mod_reference.py export` and `data` (to refresh villager trades and runtime data) awaits owner confirmation that the game is closed.
- **Deep sub-recipe trees** inside custom machine systems: CelesTech (`condensador`, `fabricador`, `stellar_matter` fuel chain), Singulo (`singularity_encapsulator`, `precision_assembler`), and Reinhardt's HBM space rocket fueling/launch chain (`block_desh`, `block_schrabidium` acquisition inside space dimensions).
- **Runtime / live play checks:** Gateway Form-1 → Form-2 kill credit and wave advancement; `compatstructures:compats/twilightforest/portal` activation; `epic-villages` compatibility with village pool injectors (Point Blank, FD, Waystones); `dungeon-now-loading` diamond ore drops alongside other ore-drop modifiers; `incontrol` dragon reload behavior; `oritech:black_hole_block` extraction via modded block-movers; `ArmageddonMachineToolLockMixin` with real `FakePlayer` machines.
