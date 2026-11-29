# Tri-Act Endgame Architecture (`The Repair -> Dominion -> The Ark`)

The endgame combines **world stabilization**, **total boss dominion**, and **orbital ark reconstruction** into three escalating acts that reveal sequentially as earlier acts conclude. All custom items are registered in [`pack/kubejs/startup_scripts/fractured_realities_items.js`](../../pack/kubejs/startup_scripts/fractured_realities_items.js), recipes live in [`pack/kubejs/server_scripts/fractured_realities_recipes.js`](../../pack/kubejs/server_scripts/fractured_realities_recipes.js), and finale events live in [`pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/`](../../pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways).

```mermaid
flowchart TD
    A["Act I: Build 6 Reality Keystones"] --> B["kubejs:leyline_anchor_core + armageddon_mod:the_key_of_doom"]
    B --> C["Gateway: lead_leylines:convergence_breach"]
    C --> D["TWIST: Anchor Shatters -> kubejs:shattered_anchor_fragment"]
    D -->|"Reveals Act II + Pinnacle + Starlight"| E["Act II: Forge 12 Fracture Seals"]
    E --> F["kubejs:dormant_sovereigns_crown"]
    F --> G["Gateway: lead_leylines:gauntlet_of_rupture"]
    G --> H["Awaken kubejs:sovereigns_crown"]
    H -->|"Reveals Act III + Unlocks HBM Space"| I["Act III: Build 4 Ark Subsystems"]
    I --> J["kubejs:reality_recompiler_core"]
    J --> K["Gateway: lead_leylines:zero_point_purge"]
    K --> L["Earn kubejs:omniversal_core"]
    L --> M["Post-Game: MI Replicator + RS Creative Controller"]
```

---

## 1. Act I — *The Repair* (Tiers 0–5, Visible from Start)

### Step 1A: Six Reality Keystones

| Keystone (`kubejs:*`) | Recipe ID (`lead_leylines:*`) | Required Cross-Mod Components | Reusable Keep-Ingredients |
|---|---|---|---|
| `keystone_bastion_core` | `keystone_1_bastion` | `create:precision_mechanism`, `modern_industrialization:steel_machine_casing`, `tacz:gun_smith_table`, `pointblank:printer` | `armageddon_mod:eldorath_relic`, `armageddon_mod:iron_colossus_relic`, `armageddon_mod:goblin_lord_relic` |
| `keystone_verdant_crown` | `keystone_2_verdant` | `iceandfire:fire_dragon_heart`, `iceandfire:ice_dragon_heart`, `iceandfire:lightning_dragon_heart`, `twilight_endgame:ruler_trophy`, `ars_nouveau:wilden_tribute`, `aquamirae:abyssal_amethyst`, `mowziesmobs:wrought_axe` | — |
| `keystone_crucible_seal` | `keystone_3_crucible` | `bosses_of_mass_destruction:blazing_eye`, `forbidden_arcanus:mundabitur_dust`, `irons_spellbooks:legendary_ink`, `irons_spellbooks:cinder_essence` | `armageddon_mod:zoranth_relic`, `neovitae:blood_orb_master` |
| `keystone_chromatic_prism` | `keystone_4_chromatic` | `fdbosses:fire_and_ice_core`, `fdbosses:justice_core`, `spectrum:midnight_aberration`, `spectrum:shimmerstone_gem`, `bosses_of_mass_destruction:void_lily` | `armageddon_mod:elvenite_paladin_relic` |
| `keystone_singularity_heart` | `keystone_5_singularity` | `oritech:energite_ingot`, `oritech:black_hole_block`, `ae2:quantum_entangled_singularity`, `mekanism:pellet_polonium`, `modern_industrialization:digital_circuit`, `justdirethings:celestigem_block` | — |
| `keystone_apex_catalyst` | `keystone_6_apex` | `cataclysm:ignitium_ingot`, `cataclysm:cursium_ingot`, `bosses_of_mass_destruction:obsidian_heart`, `marvel:vibranium_ingot`, `marvel:adamantium_ingot` | `armageddon_mod:vaedric_the_fallen_wanderer_relic` |

### Step 1B: `kubejs:leyline_anchor_core` → `lead_leylines:convergence_breach`

- **Anchor Core (`lead_leylines:leyline_anchor_core`)**: Combines all 6 Keystones + `modern_industrialization:digital_circuit` + `betterend:aeternium_ingot`. Also acts as a reusable `.keepIngredient` inside `armageddon_mod:the_key_of_doom`.
- **Gateway Pearl (`lead_leylines:convergence_breach_pearl`)**: Uses `gateways:gate_recipe` with `kubejs:leyline_anchor_core`, `armageddon_mod:the_key_of_doom`, `minecraft:nether_star`, and `minecraft:ender_pearl`.
- **Gateway Waves (`convergence_breach.json`, size `large`, color `#55FFFF`)**:
  1. Wave 1: `6x minecraft:pillager`, `4x minecraft:vindicator`
  2. Wave 2: `4x born_in_chaos_v1:bonescaller`, `3x born_in_chaos_v1:dark_vortex`
  3. Wave 3: `2x singulo:blade_android`, `2x singulo:gunner_android`
  4. Wave 4: `1x armageddon_mod:bringer_of_doom` (`+50% max_health`, `+25% attack_damage`)
- **Act I Twist Rewards**: Drops `kubejs:shattered_anchor_fragment` and runs `advancement grant <summoner> only lead_leylines:act1_anchor_failed` (also synced via `PlayerEvents.inventoryChanged('kubejs:shattered_anchor_fragment')`), unlocking **Apotheosis Pinnacle**, revealing **Act II: Dominion**, and opening the **Starlight Frontier** upon slaying The Calamities.

---

## 2. Act II — *Dominion* (Tiers 6–7, Hidden Until Act I Twist)

### Step 2A: Twelve Fracture Seals (`kubejs:fracture_seal_*`)

Each Seal preserves its Keeper relic via `.keepIngredient(relicId)` and binds mastery from its corresponding content mods:

| Seal (`kubejs:*`) | Keeper Relic | Cross-Mod Catalysts |
|---|---|---|
| `fracture_seal_iron` | `armageddon_mod:iron_colossus_relic` | `create:precision_mechanism`, `armageddon_mod:colossal_iron_ingot`, `modern_industrialization:steel_plate` |
| `fracture_seal_gold` | `armageddon_mod:goblin_lord_relic` | `mowziesmobs:wrought_axe`, `create:brass_ingot`, `tacz:gun_smith_table` |
| `fracture_seal_emerald` | `armageddon_mod:arion_relic` | `twilight_endgame:ruler_trophy`, `ars_nouveau:wilden_tribute`, `twilightforest:fiery_ingot` |
| `fracture_seal_diamond` | `armageddon_mod:eldorath_relic` | `aquamirae:abyssal_amethyst`, `iceandfire:dragonsteel_ice_ingot`, `iceandfire:dragonsteel_lightning_ingot` |
| `fracture_seal_netherite` | `armageddon_mod:zoranth_relic` | `iceandfire:dragonsteel_fire_ingot`, `neovitae:blood_orb_archmage`, `bosses_of_mass_destruction:blazing_eye` |
| `fracture_seal_elvenite` | `armageddon_mod:elvenite_paladin_relic` | `spectrum:bedrock_dust`, `irons_spellbooks:eldritch_manuscript`, `armageddon_mod:elvenite_ingot` |
| `fracture_seal_voiderite` | `armageddon_mod:vaedric_the_fallen_wanderer_relic` | `betterend:aeternium_ingot`, `bosses_of_mass_destruction:obsidian_heart`, `ae2:quantum_entangled_singularity` |
| `fracture_seal_doom` | `armageddon_mod:bringer_of_doom_relic` | `mekanism:pellet_polonium`, `oritech:energite_ingot`, `superbwarfare:cemented_carbide_ingot` |
| `fracture_seal_calamity` | `armageddon_mod:the_calamities_relic_1` | `eternal_starlight:aethersent_ingot`, `fdbosses:lightning_core`, `industrialforegoingsouls:soul_surge` |
| `fracture_seal_blood` | `armageddon_mod:sanghor_lord_of_the_blood_relic` | `armageddon_mod:bloody_ingot`, `forbidden_arcanus:eternal_stella`, `apotheosis:godforged_pearl` |
| `fracture_seal_zenith` | `armageddon_mod:zoranth_newborn_of_the_zenith_relic` | `armageddon_mod:helionite_ingot`, `singulo:awakening_echo_core`, `celestech:quantum_circuit` |
| `fracture_seal_oblivion` | `armageddon_mod:nyxaris_the_veil_of_oblivion_relic` | `armageddon_mod:shadowed_ingot`, `mekanism:pellet_antimatter`, `marvel:vibranium_ingot` |

### Step 2B: `kubejs:dormant_sovereigns_crown` → `lead_leylines:gauntlet_of_rupture`

- **Dormant Crown (`lead_leylines:dormant_sovereigns_crown_ritual`)**: Shapeless binding of `fracture_seal_{iron,netherite,elvenite,calamity,blood,zenith,oblivion}` + `forbidden_arcanus:eternal_stella` + `armageddon_mod:seal_of_cataclysm`. *(Remaining Seals `gold`, `emerald`, `diamond`, `voiderite`, and `doom` are mandatory ingredients in Act III Ark Subsystems so every single Seal is used!)*
- **Gateway Pearl (`lead_leylines:gauntlet_of_rupture_pearl`)**: Uses `kubejs:dormant_sovereigns_crown`, `armageddon_mod:the_corrupted_tear`, `forbidden_arcanus:eternal_stella`, and `minecraft:ender_pearl`.
- **Gateway Waves (`gauntlet_of_rupture.json`, size `large`, color `#AA00FF`)**:
  1. Wave 1: `2x fdbosses:fire_malkuth_warrior`, `2x fdbosses:ice_malkuth_warrior`
  2. Wave 2: `armageddon_mod:the_famine`, `armageddon_mod:the_chaos`, `armageddon_mod:the_discord`
  3. Wave 3: `1x singulo:echo_sentinel`
  4. Wave 4: `1x armageddon_mod:nyxaris_the_veil_of_oblivion` (`+75% max_health`, `+35% attack_damage`)
- **Act II Rewards**: Drops `kubejs:sovereigns_crown` and grants `lead_leylines:act2_sovereigns_crown`, unlocking **Act III**, **Reinhardt's HBM Space Launch Pad & Rocket Assembly**, **Just Dire Things Paradox Machine**, **Replication Replicator**, and the co-op **Crown cloning recipe** (`lead_leylines:clone_sovereigns_crown` using 8 `minecraft:gold_block` around a kept Crown).

---

## 3. Act III — *The Chronos-Singularity Ark* & Post-Game (Tiers 8–9, Hidden Until Act II Clear)

### Step 3A: Four Ark Subsystems

| Subsystem (`kubejs:*`) | Recipe ID (`lead_leylines:*`) | Required Ingredients & Cross-Mod Reach |
|---|---|---|
| `ark_hull_grid` | `ark_hull_grid` | `modern_industrialization:quantum_machine_hull`, `reinhardtshbm:block_desh`, `reinhardtshbm:block_schrabidium`, `kubejs:keystone_bastion_core`, `superbwarfare:vehicle_assembling_table`, `f22raptor:portable_hangar`, `kubejs:fracture_seal_gold` |
| `ark_singularity_engine` | `ark_singularity_engine` | `singulo:awakening_ergosphere_core`, `mekanism:pellet_antimatter`, `oritech:black_hole_block`, `justdirethings:paradoxmachine`, `modern_industrialization:singularity`, `celestech:nebula_core`, `celestech:quasar_crown`, `kubejs:fracture_seal_doom` |
| `ark_biosphere_archive` | `ark_biosphere_archive` | `eternal_starlight:aethersent_block`, `spectrum:bedrock_dust_block`, `ars_nouveau:archmage_spell_book`, `irons_spellbooks:eldritch_manuscript`, `forbidden_arcanus:eternal_stella`, `neovitae:blood_orb_archmage`, `kubejs:fracture_seal_emerald`, `kubejs:fracture_seal_diamond`, `kubejs:fracture_seal_voiderite` |
| `ark_apex_genome` | `ark_apex_genome` | `marvel:vibranium_block`, `marvel:proto_adamantium_block`, `replication:replicator`, `cataclysm:ignitium_block` + reusable `kubejs:sovereigns_crown`, `armageddon_mod:nyxaris_the_veil_of_oblivion_relic`, `armageddon_mod:sanghor_lord_of_the_blood_relic` |

### Step 3B: `kubejs:reality_recompiler_core` → `lead_leylines:zero_point_purge`

- **Reality Recompiler Core (`lead_leylines:reality_recompiler_core`)**: Combines all 4 Ark Subsystems + `singulo:artificial_star_core` + `mekanism:pellet_antimatter` + `modern_industrialization:quantum_circuit` + kept `kubejs:sovereigns_crown`.
- **Gateway Pearl (`lead_leylines:zero_point_purge_pearl`)**: Uses `kubejs:reality_recompiler_core`, `singulo:artificial_star_core`, `mekanism:pellet_antimatter`, and `minecraft:ender_pearl`.
- **Gateway Waves (`zero_point_purge.json`, size `large`, color `#FFAA00`)**:
  1. Wave 1: `2x singulo:axe_android`, `2x singulo:bit_android`, `3x celestech:combat_drone`
  2. Wave 2: `1x armageddon_mod:zoranth_newborn_of_the_zenith`, `1x armageddon_mod:sanghor_lord_of_blood`
  3. Wave 3 Finale: `1x singulo:ergosphere_leviathan` + `1x armageddon_mod:nyxaris_the_veil_of_oblivion` (`+100% max_health`, `+50% attack_damage`)
- **Confluence Victory Rewards**: Drops `kubejs:omniversal_core` and grants `lead_leylines:act3_omniversal_victory`.

### Step 3C: Post-Game Mastery Unlocks

- `modern_industrialization:replicator` (`lead_leylines:postgame_mi_replicator`): Requires kept `kubejs:omniversal_core` + `mekanism:pellet_antimatter` + `modern_industrialization:quantum_machine_hull` + `modern_industrialization:singularity` + `replication:replicator`.
- `refinedstorage:creative_controller` (`lead_leylines:postgame_rs_creative_controller`): Requires kept `kubejs:omniversal_core` + `advanced_ae:quantum_core` + `modern_industrialization:quantum_circuit` + `refinedstorage:controller`.
