# Tiered Progression, Locks, Gear Tags & Anti-Bypass Gates

Progression spans **10 linear tiers (`Tier 0`–`Tier 9`)** anchored to **Armageddon's Keeper advancement chain**, enforced through NeoForge dimension travel interception, KubeJS item tag injection, Apotheosis World Tier advancement overrides, Almost Unified material rules, and custom cross-mod recipes.

---

## 1. Tiers 0–9 Progression Spine

| Tier | Act / Reality | Keeper Boss & Advancement Gate | Dimensions Unlocked | Core Mods Expanded | Major Unlocks |
|---|---|---|---|---|---|
| **0** | Act I — Bastion Zero | Starter hub & Iron prep | `minecraft:overworld` (Big Lost City landmarks) | Vanilla, Farmer's Delight, Create basics, Backpacks, Easy NPC, TaCZ prep | Basic shelter, Steam prep, `armageddon_mod:iron_remote` |
| **1** | Act I — Terra-Prime | **Iron Colossus** (`armageddon_mod:the_iron_keeper`) → **Goblin Lord** (`the_gold_keeper`) | Overworld, first optional surveys after Gold | Create Precision, MI Steam Age, TaCZ Gun Smith, Marvel Suit Table, Apothic **Frontier** | Tier 1 tools/armor, Early Hero Suits, overworld salvage |
| **2** | Act I — The Verdant Veil | **Arion** (`armageddon_mod:the_emerald_keeper`) | `twilightforest:twilight_forest` | Twilight Forest + Twilight Endgame, Ice & Fire Dragons, Aquamirae, Ars Nouveau, Mowzie's Mobs | Tier 2 gear, Source & Wilden rituals, Twilight progression, `builder_stone` |
| **3** | Act I — The Scorched Crucible | **Eldorath** (`armageddon_mod:overworld_conqueror`) | `minecraft:the_nether`, `neovitae:dungeon` | BetterNether, Incendium, Neo Vitae, Iron's Spells, Forbidden & Arcanus, MI Oil Age, PneumaticCraft, **Collision #1**, Apothic **Ascent** | Nether ores, Crude Oil, Blood Altars, Eldritch Spells, `fiery_wither_skull` |
| **4** | Act I — The Chromatic Abyss | **Zoranth** (`armageddon_mod:the_netherite_keeper`) → **Elvenite Paladin** (`the_elvenite_keeper`) | `spectrum:deeper_down`, `deeperdarker:otherside` → `minecraft:the_end` (post-Elvenite) | Deeper & Darker, Spectrum, Qliphoth Awakening, MI Electric Age, AE2 Controller, Industrial Foregoing, Vic's Point Blank, Apothic **Summit** | Digital storage networks, Sci-fi firearms, Echo/Chromatic tech, `empowered_eye_of_fracture` |
| **5** | Act I — The Astral Shatter | Ender Dragon (`kill_dragon`) → **Vaedric** (`the_voiderite_keeper`) → **Bringer of Doom** (breach plus second phase) | End Islands + **Collision #2** + **Act I Twist (Collision #3)** | BetterEnd, Nullscape, Unusual End, Mekanism, Oritech, Alchemistry, Tempad, Superb Warfare, SKY ACES, Cataclysm, Apothic **Pinnacle** | Polonium, Black Hole tech, Heavy military vehicles, Hero apex suits → **Anchor Shatters → Act II Revealed** |
| **6** | Act II — The Starlight Frontier *(Hidden)* | **The Calamities** (`armageddon_mod:the_cataclysm_keeper`) | `eternal_starlight:starlight` | Eternal Starlight, Armageddon Hardmode, Qliphoth bosses, Just Dire Things `time_wand`, IF Souls, Seals I–IX | Starlight Aethersent alloys, Time acceleration, Hardmode Keepers |
| **7** | Act II — Blood, Zenith & The Crown *(Hidden)* | **Sanghor** (`the_blood_keeper`), **Zoranth Zenith**, **Nyxaris** | `spectrum:the_conservatory` | AEInfinityBooster, Infinity Storage Drives, Seals X–XII, `dormant_sovereigns_crown`, **Gauntlet of Rupture** | Cross-dimensional wireless, `kubejs:sovereigns_crown` → **Act III Revealed** |
| **8** | Act III — The Orbital Frontier *(Hidden)* | Crown-gated Space & Singularity milestones | HBM orbit and ten worlds | Reinhardt's HBM Rockets & Alloys, Singulo, CelesTech, MI Quantum, Replication Replicator, JDT Paradox Machine | Off-world Desh/Schrabidium, Ergosphere cores, Paradox automation |
| **9** | Act III — Zero-Point Purge & Post-Game *(Hidden)* | **Zero-Point Purge** (`lead_leylines:act3_omniversal_victory`) | No additional travel lock | `ark_*` Subsystems → `reality_recompiler_core` → `omniversal_core` → MI Replicator | Infinite post-game mastery & base scaling |

---

## 2. Dimension Lock Enforcement (`dimension_locks_and_collisions.js`)

The 19 destinations below have pack travel locks. The [nine optional surveys](story-and-realities.md#off-the-chart) have quest prerequisites and their own portal mechanics. The Theoretical Sciences orbital station and HBM orbit are separate destinations.

Implemented via NeoForge `EntityTravelToDimensionEvent` in [`pack/kubejs/server_scripts/dimension_locks_and_collisions.js`](../../pack/kubejs/server_scripts/dimension_locks_and_collisions.js). The handler applies to survival and adventure players when travel posts this event.

- **Co-op Team Sync**: `recordGateUnlock(server, advId)` writes unlocked gates to `server.persistentData.ll_unlocked_gates`, and `hasUnlockedGate(player, advId)` checks both individual advancements and the world ledger so multiplayer teams progress together cleanly.

| Locked Dimension ID | Required Advancement ID |
|---|---|
| `twilightforest:twilight_forest` | `armageddon_mod:the_emerald_keeper` |
| `minecraft:the_nether` | `armageddon_mod:overworld_conqueror` |
| `neovitae:dungeon` | `armageddon_mod:overworld_conqueror` |
| `spectrum:deeper_down` | `armageddon_mod:the_netherite_keeper` |
| `deeperdarker:otherside` | `armageddon_mod:the_netherite_keeper` |
| `minecraft:the_end` | `armageddon_mod:the_elvenite_keeper` |
| `eternal_starlight:starlight` | `armageddon_mod:the_cataclysm_keeper` |
| `spectrum:the_conservatory` | `armageddon_mod:the_blood_keeper` |
| `reinhardtshbm:orbit`, `mun`, `minmus`, `duna`, `ike`, `dres`, `eve`, `laythe`, `moho`, `tekto`, `thatmo` *(11 space bodies)* | `lead_leylines:act2_sovereigns_crown` |

---

## 3. Armageddon Gear Tier Tags (`armageddon_gear_tags.js`)

Armageddon enforces tool/armor lockouts through the **`forge:`** tag namespace (not `armageddon_mod:`). [`pack/kubejs/server_scripts/armageddon_gear_tags.js`](../../pack/kubejs/server_scripts/armageddon_gear_tags.js) maps modded equipment across 6 tiers (`+523` item tag additions verified on boot):

| Forge Tag Tier | Gate Keeper | Mapped Tools / Armor Mods |
|---|---|---|
| `forge:iron_tools` / `iron_armor` | Iron Colossus | Simply Swords `iron_*`, Mekanism Tools `bronze_*`, `lapis_lazuli_*`, `osmium_*` |
| `forge:emerald_tools` / `emerald_armor` | Arion | Twilight `ironwood`/`steeleaf`/`knightmetal`, Simply Swords `gold_*`, Aquamirae `three_bolt_*`, Marvel `captain_america`, `wolverine_claws`, `spider_man`, `spider_gwen`, `daredevil` |
| `forge:diamond_tools` / `diamond_armor` | Eldorath | Twilight `fiery`/`phantom`/`yeti`/`arctic`, Ice & Fire `dragonbone`/`armor_*`, Simply Swords `diamond_*`, BetterNether `cincinnasite`/`nether_ruby`, Mekanism Tools `refined_glowstone`/`refined_obsidian`, Marvel `ant_man` |
| `forge:netherite_tools` / `netherite_armor` | Zoranth | Deeper & Darker `warden_*`, Ice & Fire `dragonsteel_*`, BetterEnd `terminite`/`aeternium`, Eternal Starlight `thermal_springstone`/`deepsilver`, Simply Swords `netherite_*`/`runic_*`, Marvel `adamantium_claws`, `black_panther` |
| `forge:elvenite_tools` / `elvenite_armor` | Elvenite Paladin | Cataclysm signature weapons & `ignitium`/`cursium` armor, Eternal Starlight `aethersent`/`starlit_diamond`, Mekanism `meka_tool` & `mekasuit_*`, Marvel `mjolnir`, `stormbreaker`, Iron Man / War Machine / Thor / Vibranium suits |
| `forge:voiderite_tools` / `voiderite_armor` | Vaedric | Modern Industrialization `quantum_sword` & `quantum_*` armor, AdvancedAE `quantum_*` armor |

---

## 4. Apotheosis World Tier Keeper Gates

Overrides in [`pack/global_packs/required_data/lead-leylines-fractured-realities/data/apotheosis/advancement/progression/`](../../pack/global_packs/required_data/lead-leylines-fractured-realities/data/apotheosis/advancement/progression) keep Apotheosis's native equipped-rarity/kill criteria and add `"keeper_gate": { "trigger": "minecraft:impossible" }`, synced live and on `PlayerEvents.loggedIn` in `dimension_locks_and_collisions.js`:

| Apotheosis Tier (`apotheosis:progression/*`) | Required Keeper Advancement | Synced Online + Login |
|---|---|---|
| `frontier` | `armageddon_mod:the_gold_keeper` (**The Goblin Lord**) | Yes |
| `ascent` | `armageddon_mod:overworld_conqueror` (**Eldorath**) | Yes |
| `summit` | `armageddon_mod:the_elvenite_keeper` (**Elvenite Paladin**) | Yes |
| `pinnacle` | `lead_leylines:act1_anchor_failed` (**Act I Anchor Collapse**) | Yes |

---

## 5. Anti-Bypass Recipe Gates & Cross-Mod Summoners (`fractured_realities_recipes.js`)

### Anti-Bypass & Progression Gates

| Output Item(s) | Tier Gate | Key Required Progression Catalysts |
|---|---|---|
| `alchemistry:combiner` synthesizable ores/gems (`diamond`, `emerald`, `netherite_*`, `armageddon_mod:*`) | Blocked | Combiner bypasses permanently removed |
| `marvel:suit_table` | Tier 1 | `armageddon_mod:colossal_iron_ingot`, `ars_nouveau:source_gem`, `create:brass_ingot`, `modern_industrialization:steel_machine_casing` |
| `ae2:controller` | Tier 4 | `armageddon_mod:elvenite_ingot`, `modern_industrialization:electronic_circuit`, `deeperdarker:reinforced_echo_shard` |
| `pointblank:printer` | Tier 4 | `industrialforegoing:plastic`, `modern_industrialization:electronic_circuit`, `industrial_core:carbon_composite_ingot`, `tacz:gun_smith_table`, `pointblank:gunmetal_ingot` |
| `alchemistry:dissolver`, `alchemistry:combiner` | Tier 5 | `modern_industrialization:digital_circuit`, `oritech:energite_ingot`, `oritech:adamant_ingot`, `mekanism:steel_casing`, `deeperdarker:reinforced_echo_shard`, `bosses_of_mass_destruction:obsidian_heart` |
| `superbwarfare:vehicle_assembling_table` | Tier 5 | `oritech:adamant_ingot`, `modern_industrialization:digital_circuit`, `mekanism:steel_casing`, `superbwarfare:cemented_carbide_ingot` |
| `tempad:tempad` | Tier 5 | `ae2:singularity`, `modern_industrialization:digital_circuit`, `ars_nouveau:warp_scroll`, `tempad:chronon_cell`, `bosses_of_mass_destruction:obsidian_heart`, `oritech:energite_ingot` |
| `justdirethings:time_wand` | Tier 6 | `eternal_starlight:aethersent_ingot`, `armageddon_mod:seal_of_cataclysm`, `justdirethings:time_crystal_block`, `justdirethings:eclipsealloy_ingot`, `justdirethings:celestigem` |
| `aeinfinitybooster:infinity_card` | Tier 6–7 | `ae2:wireless_booster`, `ae2:quantum_entangled_singularity`, `armageddon_mod:bloody_ingot`, `modern_industrialization:digital_circuit` |
| `infinitystorage:empty_infinity_drive` | Tier 7 | `armageddon_mod:bloody_ingot`, `mekanism:pellet_polonium`, `modern_industrialization:digital_circuit`, `minecraft:nether_star` |
| `aeinfinitybooster:dimension_card`, `infinitystorage:infinity_storage_drive` | Tier 7 | `armageddon_mod:helionite_ingot`, `mekanism:pellet_antimatter`, `modern_industrialization:quantum_circuit` (+ `minecraft:elytra` / `ae2:singularity`) |
| `justdirethings:paradoxmachine`, `replication:replicator`, `reinhardtshbm:launch_pad_rocket`, `reinhardtshbm:machine_rocket_assembly` | Tier 8 | Kept `kubejs:sovereigns_crown`, `modern_industrialization:quantum_machine_hull`, `mekanism:pellet_antimatter` / `singulo:*` / `celestech:nebula_core` |
| `modern_industrialization:replicator` | Post-Game | Kept `kubejs:omniversal_core` + Quantum/Antimatter endgame blocks |

### Cross-Mod Armageddon Boss Summoners & End Key

- `armageddon_mod:iron_remote`: `create:andesite_alloy` + `create:brass_ingot` + Copper + Redstone Block
- `armageddon_mod:strange_coin` needs one Colossal Iron Ingot and four gold ingots. The summoner must have earned the Iron victory. The Forge Hammer is a quest step between Iron and the coin. It does not change the crafting recipe.
- `armageddon_mod:emerald_totem`: Kept `iron_colossus_relic` + MI `steel_plate` + `ars_nouveau:source_gem` + `colossal_iron_ingot`
- `armageddon_mod:builder_stone`: Kept `arion_relic` + `iceandfire:dragonbone` + `twilightforest:lich_trophy` + MI `steel_machine_casing` + `create:precision_mechanism`
- `armageddon_mod:fiery_wither_skull`: Kept `eldorath_relic` & `neovitae:blood_orb_apprentice` + `forbidden_arcanus:mundabitur_dust` + `bosses_of_mass_destruction:blazing_eye` + `twilightforest:fiery_ingot`
- `armageddon_mod:titan_insigna`: Kept `zoranth_relic` + `deeperdarker:reinforced_echo_shard` + `fdbosses:fire_and_ice_core` + `spectrum:shimmerstone_gem` + MI `electronic_circuit`
- `armageddon_mod:wanderers_fallen_shard`: Kept `elvenite_paladin_relic` + `oritech:energite_ingot` + `mekanism:ultimate_control_circuit` + `bosses_of_mass_destruction:obsidian_heart` + `betterend:aeternium_ingot`
- `armageddon_mod:the_key_of_doom`: Kept `vaedric_the_fallen_wanderer_relic` & `kubejs:leyline_anchor_core` + `cataclysm:ignitium_ingot` + `cataclysm:cursium_ingot` + `mekanism:pellet_polonium` + MI `digital_circuit`
- `kubejs:empowered_eye_of_fracture` *(x2)*: Survey lens for the quest. Fill portal frames with ordinary Eyes of Ender. Craft the lens using `minecraft:ender_eye` + `spectrum:onyx_shard` + `deeperdarker:reinforced_echo_shard` + `armageddon_mod:elvenite_ingot` + MI `electronic_circuit`

---

## 6. Almost Unified Priority (`materials.json`)

[`pack/config/almostunified/unification/materials.json`](../../pack/config/almostunified/unification/materials.json) unifies `dusts`, `gears`, `gems`, `ingots`, `nuggets`, `ores`, `plates`, `raw_materials`, `rods`, `storage_blocks`, `storage_blocks/raw_*`, and `wires` with `recipe_viewer_hiding: true` and `loot_unification: true` in priority order:

`minecraft` → `kubejs` → `alltheores` → `modern_industrialization` → `mekanism` → `create` → `oritech` → `reinhardtshbm` → `industrial_core` → `iceandfire` → `eternal_starlight` → `deeperdarker`.
