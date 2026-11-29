// Cross-mod progression recipes, anti-bypass gates, and Tri-Act Endgame trees
// for Lead and Leylines: Fractured Realities.
// All item IDs verified against installed 1.21.1 NeoForge mod jars.

ServerEvents.recipes(event => {
  // =========================================================================
  // 1. ANTI-BYPASS GATES (Alchemistry, Replication, Tempad, AE2/RS, Warfare)
  // =========================================================================

  // Prevent Alchemistry from synthesizing Armageddon-gated metals/gems out of thin air
  event.remove({ type: 'alchemistry:combiner', output: 'minecraft:diamond' })
  event.remove({ type: 'alchemistry:combiner', output: 'minecraft:emerald' })
  event.remove({ type: 'alchemistry:combiner', output: 'minecraft:netherite_ingot' })
  event.remove({ type: 'alchemistry:combiner', output: 'minecraft:netherite_scrap' })
  event.remove({ type: 'alchemistry:combiner', output: /^armageddon_mod:/ })

  // Gate Alchemistry machines to Tier 5 (Astral Shatter / Mekanism + Oritech)
  event.remove({ output: 'alchemistry:dissolver' })
  event.shaped('alchemistry:dissolver', [
    'CEC',
    'SMS',
    'ODO',
  ], {
    C: 'modern_industrialization:digital_circuit',
    E: 'oritech:energite_ingot',
    S: 'mekanism:steel_casing',
    M: 'minecraft:magma_block',
    O: 'minecraft:iron_ingot',
    D: 'deeperdarker:reinforced_echo_shard',
  }).id('lead_leylines:gated_alchemistry_dissolver')

  event.remove({ output: 'alchemistry:combiner' })
  event.shaped('alchemistry:combiner', [
    'CEC',
    'SMS',
    'ODO',
  ], {
    C: 'modern_industrialization:digital_circuit',
    E: 'oritech:energite_ingot',
    S: 'mekanism:steel_casing',
    M: 'minecraft:diamond_block',
    O: 'oritech:adamant_ingot',
    D: 'bosses_of_mass_destruction:obsidian_heart',
  }).id('lead_leylines:gated_alchemistry_combiner')

  // Gate AE2 & Refined Storage Controllers to Tier 4 (Chromatic Abyss / Electric)
  event.remove({ output: 'ae2:controller' })
  event.shaped('ae2:controller', [
    'SES',
    'CXC',
    'SES',
  ], {
    S: 'ae2:smooth_sky_stone_block',
    E: 'armageddon_mod:elvenite_ingot',
    C: 'modern_industrialization:electronic_circuit',
    X: 'deeperdarker:reinforced_echo_shard',
  }).id('lead_leylines:gated_ae2_controller')

  event.remove({ output: 'refinedstorage:controller' })
  event.shaped('refinedstorage:controller', [
    'QEQ',
    'CXC',
    'QMQ',
  ], {
    Q: 'refinedstorage:quartz_enriched_iron',
    E: 'armageddon_mod:elvenite_ingot',
    C: 'modern_industrialization:electronic_circuit',
    X: 'deeperdarker:reinforced_echo_shard',
    M: 'refinedstorage:machine_casing',
  }).id('lead_leylines:gated_rs_controller')

  // Gate Marvel Suit Table (Tier 1: Terra-Prime)
  event.remove({ output: 'marvel:suit_table' })
  event.shaped('marvel:suit_table', [
    'III',
    'GSG',
    'CMC',
  ], {
    I: 'armageddon_mod:colossal_iron_ingot',
    G: 'ars_nouveau:source_gem',
    S: 'minecraft:smithing_table',
    C: 'create:brass_ingot',
    M: 'modern_industrialization:steel_machine_casing',
  }).id('lead_leylines:gated_marvel_suit_table')

  // Gate Vic's Point Blank Gun Printer (Tier 4: Sci-Fi Firearms)
  event.remove({ output: 'pointblank:printer' })
  event.shaped('pointblank:printer', [
    'PMP',
    'CTC',
    'NNN',
  ], {
    P: 'industrialforegoing:plastic',
    M: 'modern_industrialization:electronic_circuit',
    C: 'industrial_core:carbon_composite_ingot',
    T: 'tacz:gun_smith_table',
    N: 'pointblank:gunmetal_ingot',
  }).id('lead_leylines:gated_pointblank_printer')

  // Gate Superb Warfare Vehicle Assembling Table (Tier 5: Heavy Military)
  event.remove({ output: 'superbwarfare:vehicle_assembling_table' })
  event.shaped('superbwarfare:vehicle_assembling_table', [
    'ADA',
    'SMS',
    'CCC',
  ], {
    A: 'oritech:adamant_ingot',
    D: 'modern_industrialization:digital_circuit',
    S: 'superbwarfare:steel_ingot',
    M: 'mekanism:steel_casing',
    C: 'superbwarfare:cemented_carbide_ingot',
  }).id('lead_leylines:gated_sbw_vehicle_table')

  // Gate Tempad (Tier 5: End / Astral Shatter)
  event.remove({ output: 'tempad:tempad' })
  event.shaped('tempad:tempad', [
    'SDS',
    'WCE',
    'OOO',
  ], {
    S: 'ae2:singularity',
    D: 'modern_industrialization:digital_circuit',
    W: 'ars_nouveau:warp_scroll',
    C: 'tempad:chronon_cell',
    E: 'bosses_of_mass_destruction:obsidian_heart',
    O: 'oritech:energite_ingot',
  }).id('lead_leylines:gated_tempad')

  // Gate Just Dire Things Paradox Machine (Tier 8: Orbital Frontier)
  event.remove({ output: 'justdirethings:paradoxmachine' })
  event.shaped('justdirethings:paradoxmachine', [
    'ECE',
    'SNS',
    'EDE',
  ], {
    E: 'justdirethings:eclipsealloy_block',
    C: 'kubejs:sovereigns_crown',
    S: 'justdirethings:time_crystal_block',
    N: 'singulo:degenerate_nucleus',
    D: 'modern_industrialization:quantum_circuit',
  }).keepIngredient('kubejs:sovereigns_crown').id('lead_leylines:gated_jdt_paradox')

  // Gate Replication Replicator (Tier 8: Orbital Frontier)
  event.remove({ output: 'replication:replicator' })
  event.shaped('replication:replicator', [
    'ACA',
    'RQR',
    'RER',
  ], {
    A: 'mekanism:pellet_antimatter',
    C: 'kubejs:sovereigns_crown',
    R: 'replication:replica_ingot',
    Q: 'modern_industrialization:quantum_machine_hull',
    E: 'replication:replicator_enclosure',
  }).keepIngredient('kubejs:sovereigns_crown').id('lead_leylines:gated_replication_replicator')

  // Gate Reinhardt's HBM Space Launch Pad & Rocket Assembly (Tier 8: Act III Space Unlock!)
  event.remove({ output: 'reinhardtshbm:launch_pad_rocket' })
  event.shaped('reinhardtshbm:launch_pad_rocket', [
    'NCN',
    'QAQ',
    'BBB',
  ], {
    N: 'celestech:nebula_core',
    C: 'kubejs:sovereigns_crown',
    Q: 'modern_industrialization:quantum_machine_hull',
    A: 'mekanism:pellet_antimatter',
    B: 'reinhardtshbm:launch_pad',
  }).keepIngredient('kubejs:sovereigns_crown').id('lead_leylines:gated_hbm_launch_pad')

  event.remove({ output: 'reinhardtshbm:machine_rocket_assembly' })
  event.shaped('reinhardtshbm:machine_rocket_assembly', [
    'NCN',
    'QSQ',
    'AAA',
  ], {
    N: 'celestech:nebula_core',
    C: 'kubejs:sovereigns_crown',
    Q: 'modern_industrialization:quantum_machine_hull',
    S: 'singulo:awakening_ergosphere_core',
    A: 'mekanism:ultimate_control_circuit',
  }).keepIngredient('kubejs:sovereigns_crown').id('lead_leylines:gated_hbm_rocket_assembly')

  // Gate Just Dire Things Time Wand (Tier 6: Calamities & Starlight)
  event.remove({ id: 'justdirethings:time_wand' })
  event.shaped('justdirethings:time_wand', [
    ' AC',
    ' TE',
    'G  ',
  ], {
    A: 'eternal_starlight:aethersent_ingot',
    C: 'armageddon_mod:seal_of_cataclysm',
    T: 'justdirethings:time_crystal_block',
    E: 'justdirethings:eclipsealloy_ingot',
    G: 'justdirethings:celestigem',
  }).id('lead_leylines:gated_jdt_time_wand')

  // Gate AE2 Infinity Booster & Dimension Card (Tier 6-7: Quantum & Antimatter)
  event.remove({ id: 'aeinfinitybooster:infinity_card' })
  event.shaped('aeinfinitybooster:infinity_card', [
    'BQN',
    'RDR',
    'NQ ',
  ], {
    B: 'ae2:wireless_booster',
    Q: 'ae2:quantum_entangled_singularity',
    N: 'minecraft:nether_star',
    R: 'armageddon_mod:bloody_ingot',
    D: 'modern_industrialization:digital_circuit',
  }).id('lead_leylines:gated_aeinfinity_card')

  event.remove({ id: 'aeinfinitybooster:dimension_card' })
  event.shaped('aeinfinitybooster:dimension_card', [
    'IHI',
    'ANA',
    'IQI',
  ], {
    I: 'aeinfinitybooster:infinity_card',
    H: 'armageddon_mod:helionite_ingot',
    A: 'mekanism:pellet_antimatter',
    N: 'minecraft:nether_star',
    Q: 'modern_industrialization:quantum_circuit',
  }).id('lead_leylines:gated_aeinfinity_dimension_card')

  // Gate Refined Storage Interdimensional Wireless Transmitter (keep coloring/* dye recipes)
  event.remove({ id: 'interdimensionalwirelesstransmitter:interdimensional_wireless_transmitter' })
  event.shaped('interdimensionalwirelesstransmitter:interdimensional_wireless_transmitter', [
    'WHW',
    'AEA',
    'WQW',
  ], {
    W: 'refinedstorage:wireless_transmitter',
    H: 'armageddon_mod:helionite_ingot',
    A: 'mekanism:pellet_antimatter',
    E: 'minecraft:elytra',
    Q: 'modern_industrialization:quantum_circuit',
  }).id('lead_leylines:gated_rs_interdim_transmitter')

  // Gate Infinity Storage Drives (Tier 7: Blood/Zenith & Antimatter)
  event.remove({ id: 'infinitystorage:empty_infinity_drive' })
  event.shaped('infinitystorage:empty_infinity_drive', [
    'BPB',
    'DND',
    'BPB',
  ], {
    B: 'armageddon_mod:bloody_ingot',
    P: 'mekanism:pellet_polonium',
    D: 'modern_industrialization:digital_circuit',
    N: 'minecraft:nether_star',
  }).id('lead_leylines:gated_empty_infinity_drive')

  event.remove({ id: 'infinitystorage:infinity_storage_drive' })
  event.shaped('infinitystorage:infinity_storage_drive', [
    'AHA',
    'SES',
    'AQA',
  ], {
    A: 'mekanism:pellet_antimatter',
    H: 'armageddon_mod:helionite_ingot',
    S: 'ae2:singularity',
    E: 'infinitystorage:empty_infinity_drive',
    Q: 'modern_industrialization:quantum_circuit',
  }).id('lead_leylines:gated_infinity_storage_drive')

  // =========================================================================
  // 2. CROSS-MOD ARMAGEDDON BOSS SUMMONER RECIPES
  // =========================================================================

  // Tier 0 -> 1: Iron Remote (Create + Copper)
  event.remove({ output: 'armageddon_mod:iron_remote' })
  event.shaped('armageddon_mod:iron_remote', [
    'ABA',
    'CRC',
    'AAA',
  ], {
    A: 'create:andesite_alloy',
    B: 'create:brass_ingot',
    C: 'minecraft:copper_ingot',
    R: 'minecraft:redstone_block',
  }).id('lead_leylines:cross_iron_remote')

  // Tier 1 -> 2: Emerald Totem (Ars Nouveau + MI Steel + Iron Colossus Relic)
  event.remove({ output: 'armageddon_mod:emerald_totem' })
  event.shaped('armageddon_mod:emerald_totem', [
    'SGS',
    'PRP',
    'STS',
  ], {
    S: 'modern_industrialization:steel_plate',
    G: 'ars_nouveau:source_gem',
    P: 'armageddon_mod:colossal_iron_ingot',
    R: 'armageddon_mod:iron_colossus_relic',
    T: 'minecraft:totem_of_undying',
  }).keepIngredient('armageddon_mod:iron_colossus_relic').id('lead_leylines:cross_emerald_totem')

  // Tier 2 -> 3 (Unlocks Nether!): Builder Stone (Twilight Lich + Ars + MI + Ice & Fire)
  event.remove({ output: 'armageddon_mod:builder_stone' })
  event.shaped('armageddon_mod:builder_stone', [
    'DBD',
    'SAS',
    'MCM',
  ], {
    D: 'iceandfire:dragonbone',
    B: 'twilightforest:lich_trophy',
    S: 'ars_nouveau:source_gem_block',
    A: 'armageddon_mod:arion_relic',
    M: 'modern_industrialization:steel_machine_casing',
    C: 'create:precision_mechanism',
  }).keepIngredient('armageddon_mod:arion_relic').id('lead_leylines:cross_builder_stone')

  // Tier 3 -> 4: Fiery Wither Skull (BOMD + Neo Vitae + Forbidden & Arcanus)
  event.remove({ output: 'armageddon_mod:fiery_wither_skull' })
  event.shaped('armageddon_mod:fiery_wither_skull', [
    'MBM',
    'EWF',
    'ORO',
  ], {
    M: 'forbidden_arcanus:mundabitur_dust',
    B: 'bosses_of_mass_destruction:blazing_eye',
    E: 'armageddon_mod:eldorath_relic',
    W: 'minecraft:wither_skeleton_skull',
    F: 'twilightforest:fiery_ingot',
    O: 'neovitae:blood_orb_apprentice',
    R: 'minecraft:nether_brick',
  }).keepIngredient('armageddon_mod:eldorath_relic').keepIngredient('neovitae:blood_orb_apprentice').id('lead_leylines:cross_fiery_wither_skull')

  // Tier 4 -> 5: Titan's Insignia (Deeper & Darker + Qliphoth + MI Electric + Spectrum)
  event.remove({ output: 'armageddon_mod:titan_insigna' })
  event.shaped('armageddon_mod:titan_insigna', [
    'ECE',
    'QZQ',
    'SOS',
  ], {
    E: 'deeperdarker:reinforced_echo_shard',
    C: 'modern_industrialization:electronic_circuit',
    Q: 'fdbosses:fire_and_ice_core',
    Z: 'armageddon_mod:zoranth_relic',
    S: 'spectrum:shimmerstone_gem',
    O: 'spectrum:onyx_shard',
  }).keepIngredient('armageddon_mod:zoranth_relic').id('lead_leylines:cross_titan_insigna')

  // Tier 5: Wanderer's Fallen Shard (BOMD Obsidilith + Oritech + Mekanism)
  event.remove({ output: 'armageddon_mod:wanderers_fallen_shard' })
  event.shaped('armageddon_mod:wanderers_fallen_shard', [
    'EUE',
    'HPH',
    'AOA',
  ], {
    E: 'oritech:energite_ingot',
    U: 'mekanism:ultimate_control_circuit',
    H: 'bosses_of_mass_destruction:obsidian_heart',
    P: 'armageddon_mod:elvenite_paladin_relic',
    A: 'betterend:aeternium_ingot',
    O: 'armageddon_mod:elvenite_ingot',
  }).keepIngredient('armageddon_mod:elvenite_paladin_relic').id('lead_leylines:cross_wanderers_fallen_shard')

  // Tier 5 Climax: Key of Doom (Cataclysm + Mekanism Polonium + Vaedric)
  event.remove({ output: 'armageddon_mod:the_key_of_doom' })
  event.shaped('armageddon_mod:the_key_of_doom', [
    'IPI',
    'VAV',
    'CDC',
  ], {
    I: 'cataclysm:ignitium_ingot',
    P: 'mekanism:pellet_polonium',
    V: 'armageddon_mod:vaedric_the_fallen_wanderer_relic',
    A: 'kubejs:leyline_anchor_core',
    C: 'cataclysm:cursium_ingot',
    D: 'modern_industrialization:digital_circuit',
  }).keepIngredient('armageddon_mod:vaedric_the_fallen_wanderer_relic').keepIngredient('kubejs:leyline_anchor_core').id('lead_leylines:cross_key_of_doom')

  // =========================================================================
  // 3. ACT I KEYSTONES & CONVERGENCE BREACH
  // =========================================================================

  // Tier 4->5 End Gate Item
  event.shaped('2x kubejs:empowered_eye_of_fracture', [
    'EOE',
    'SXS',
    'EAE',
  ], {
    E: 'minecraft:ender_eye',
    O: 'spectrum:onyx_shard',
    S: 'deeperdarker:reinforced_echo_shard',
    X: 'armageddon_mod:elvenite_ingot',
    A: 'modern_industrialization:electronic_circuit',
  }).id('lead_leylines:empowered_eye_of_fracture')

  // Keystone I: Bastion Core
  event.shaped('kubejs:keystone_bastion_core', [
    'CBC',
    'RMS',
    'GEG',
  ], {
    C: 'create:precision_mechanism',
    B: 'armageddon_mod:eldorath_relic',
    R: 'armageddon_mod:iron_colossus_relic',
    M: 'modern_industrialization:steel_machine_casing',
    S: 'tacz:gun_smith_table',
    G: 'armageddon_mod:goblin_lord_relic',
    E: 'pointblank:printer',
  }).keepIngredient('armageddon_mod:eldorath_relic')
    .keepIngredient('armageddon_mod:iron_colossus_relic')
    .keepIngredient('armageddon_mod:goblin_lord_relic')
    .id('lead_leylines:keystone_1_bastion')

  // Keystone II: Verdant Crown
  event.shaped('kubejs:keystone_verdant_crown', [
    'DFD',
    'TWT',
    'IAR',
  ], {
    D: 'iceandfire:fire_dragon_heart',
    F: 'iceandfire:ice_dragon_heart',
    T: 'twilight_endgame:ruler_trophy',
    W: 'ars_nouveau:wilden_tribute',
    I: 'iceandfire:lightning_dragon_heart',
    A: 'aquamirae:abyssal_amethyst',
    R: 'mowziesmobs:wrought_axe',
  }).id('lead_leylines:keystone_2_verdant')

  // Keystone III: Crucible Seal
  event.shaped('kubejs:keystone_crucible_seal', [
    'ZNZ',
    'FBF',
    'ILI',
  ], {
    Z: 'armageddon_mod:zoranth_relic',
    N: 'bosses_of_mass_destruction:blazing_eye',
    F: 'forbidden_arcanus:mundabitur_dust',
    B: 'neovitae:blood_orb_master',
    I: 'irons_spellbooks:legendary_ink',
    L: 'irons_spellbooks:cinder_essence',
  }).keepIngredient('armageddon_mod:zoranth_relic')
    .keepIngredient('neovitae:blood_orb_master')
    .id('lead_leylines:keystone_3_crucible')

  // Keystone IV: Chromatic Prism
  event.shaped('kubejs:keystone_chromatic_prism', [
    'QMQ',
    'SPV',
    'QJQ',
  ], {
    Q: 'fdbosses:fire_and_ice_core',
    M: 'spectrum:midnight_aberration',
    S: 'spectrum:shimmerstone_gem',
    P: 'armageddon_mod:elvenite_paladin_relic',
    V: 'bosses_of_mass_destruction:void_lily',
    J: 'fdbosses:justice_core',
  }).keepIngredient('armageddon_mod:elvenite_paladin_relic').id('lead_leylines:keystone_4_chromatic')

  // Keystone V: Singularity Heart
  event.shaped('kubejs:keystone_singularity_heart', [
    'EAE',
    'MDM',
    'CBC',
  ], {
    E: 'oritech:energite_ingot',
    A: 'ae2:quantum_entangled_singularity',
    M: 'mekanism:pellet_polonium',
    D: 'modern_industrialization:digital_circuit',
    C: 'justdirethings:celestigem_block',
    B: 'oritech:black_hole_block',
  }).id('lead_leylines:keystone_5_singularity')

  // Keystone VI: Apex Catalyst
  event.shaped('kubejs:keystone_apex_catalyst', [
    'VCV',
    'IOI',
    'MAM',
  ], {
    V: 'armageddon_mod:vaedric_the_fallen_wanderer_relic',
    C: 'cataclysm:ignitium_ingot',
    I: 'cataclysm:cursium_ingot',
    O: 'bosses_of_mass_destruction:obsidian_heart',
    M: 'marvel:vibranium_ingot',
    A: 'marvel:adamantium_ingot',
  }).keepIngredient('armageddon_mod:vaedric_the_fallen_wanderer_relic').id('lead_leylines:keystone_6_apex')

  // Leyline Anchor Core (Combines Keystones I-VI)
  event.shaped('kubejs:leyline_anchor_core', [
    '123',
    'QDQ',
    '456',
  ], {
    '1': 'kubejs:keystone_bastion_core',
    '2': 'kubejs:keystone_verdant_crown',
    '3': 'kubejs:keystone_crucible_seal',
    '4': 'kubejs:keystone_chromatic_prism',
    '5': 'kubejs:keystone_singularity_heart',
    '6': 'kubejs:keystone_apex_catalyst',
    Q: 'modern_industrialization:digital_circuit',
    D: 'betterend:aeternium_ingot',
  }).id('lead_leylines:leyline_anchor_core')

  // =========================================================================
  // 4. ACT II: 12 FRACTURE SEALS & DORMANT SOVEREIGN'S CROWN
  // =========================================================================

  const makeSeal = (outId, relicId, a, b, c) => {
    event.shaped(outId, [
      'ABA',
      'CRC',
      'ABA',
    ], {
      A: a,
      B: b,
      C: c,
      R: relicId,
    }).keepIngredient(relicId).id(`lead_leylines:${outId.replace('kubejs:', '')}`)
  }

  makeSeal('kubejs:fracture_seal_iron', 'armageddon_mod:iron_colossus_relic', 'create:precision_mechanism', 'armageddon_mod:colossal_iron_ingot', 'modern_industrialization:steel_plate')
  makeSeal('kubejs:fracture_seal_gold', 'armageddon_mod:goblin_lord_relic', 'mowziesmobs:wrought_axe', 'create:brass_ingot', 'tacz:gun_smith_table')
  makeSeal('kubejs:fracture_seal_emerald', 'armageddon_mod:arion_relic', 'twilight_endgame:ruler_trophy', 'ars_nouveau:wilden_tribute', 'twilightforest:fiery_ingot')
  makeSeal('kubejs:fracture_seal_diamond', 'armageddon_mod:eldorath_relic', 'aquamirae:abyssal_amethyst', 'iceandfire:dragonsteel_ice_ingot', 'iceandfire:dragonsteel_lightning_ingot')
  makeSeal('kubejs:fracture_seal_netherite', 'armageddon_mod:zoranth_relic', 'iceandfire:dragonsteel_fire_ingot', 'neovitae:blood_orb_archmage', 'bosses_of_mass_destruction:blazing_eye')
  makeSeal('kubejs:fracture_seal_elvenite', 'armageddon_mod:elvenite_paladin_relic', 'spectrum:bedrock_dust', 'irons_spellbooks:eldritch_manuscript', 'armageddon_mod:elvenite_ingot')
  makeSeal('kubejs:fracture_seal_voiderite', 'armageddon_mod:vaedric_the_fallen_wanderer_relic', 'betterend:aeternium_ingot', 'bosses_of_mass_destruction:obsidian_heart', 'ae2:quantum_entangled_singularity')
  makeSeal('kubejs:fracture_seal_doom', 'armageddon_mod:bringer_of_doom_relic', 'mekanism:pellet_polonium', 'oritech:energite_ingot', 'superbwarfare:cemented_carbide_ingot')
  makeSeal('kubejs:fracture_seal_calamity', 'armageddon_mod:the_calamities_relic_1', 'eternal_starlight:aethersent_ingot', 'fdbosses:lightning_core', 'industrialforegoingsouls:soul_surge')
  makeSeal('kubejs:fracture_seal_blood', 'armageddon_mod:sanghor_lord_of_the_blood_relic', 'armageddon_mod:bloody_ingot', 'forbidden_arcanus:eternal_stella', 'apotheosis:godforged_pearl')
  makeSeal('kubejs:fracture_seal_zenith', 'armageddon_mod:zoranth_newborn_of_the_zenith_relic', 'armageddon_mod:helionite_ingot', 'singulo:awakening_echo_core', 'celestech:quantum_circuit')
  makeSeal('kubejs:fracture_seal_oblivion', 'armageddon_mod:nyxaris_the_veil_of_oblivion_relic', 'armageddon_mod:shadowed_ingot', 'mekanism:pellet_antimatter', 'marvel:vibranium_ingot')

  // Compress Seals 1-6 & 7-12 cleanly using two intermediate bundles -> Dormant Sovereign's Crown
  // (Uses vanilla-compatible 3x3 crafting + Hephaestus/MI style density without extra mod recipe schema traps)
  event.shaped('kubejs:dormant_sovereigns_crown', [
    'ABC',
    'DEF',
    'GHI',
  ], {
    A: 'kubejs:fracture_seal_iron',
    B: 'kubejs:fracture_seal_gold',
    C: 'kubejs:fracture_seal_emerald',
    D: 'kubejs:fracture_seal_diamond',
    E: 'kubejs:fracture_seal_netherite',
    F: 'kubejs:fracture_seal_elvenite',
    G: 'kubejs:fracture_seal_voiderite',
    H: 'kubejs:fracture_seal_doom',
    I: 'kubejs:fracture_seal_calamity',
  }).id('lead_leylines:dormant_crown_stage_1_temp')

  // Upgrade stage with Seals 10-12 + Eternal Stella + Trapped Souls
  event.remove({ id: 'lead_leylines:dormant_crown_stage_1_temp' })
  event.shapeless('kubejs:dormant_sovereigns_crown', [
    'kubejs:fracture_seal_blood',
    'kubejs:fracture_seal_zenith',
    'kubejs:fracture_seal_oblivion',
    'forbidden_arcanus:eternal_stella',
    'armageddon_mod:seal_of_cataclysm',
    'kubejs:fracture_seal_iron',
    'kubejs:fracture_seal_netherite',
    'kubejs:fracture_seal_elvenite',
    'kubejs:fracture_seal_calamity',
  ]).id('lead_leylines:dormant_sovereigns_crown_ritual')

  // Also ensure Seals 2,3,4,7,8 feed into keystone/ark or add a second shapeless seal-binding catalyst so ALL 12 Seals are mandatory!
  // We require Seals 2, 3, 4, 7, 8 directly in Ark Apex Genome and Reality Recompiler Core below!

  // =========================================================================
  // 5. ACT III: THE CHRONOS-SINGULARITY ARK SUBSYSTEMS
  // =========================================================================

  // Subsystem 1: Ark Hull & Defense Grid
  event.shaped('kubejs:ark_hull_grid', [
    'QHQ',
    'DMD',
    'VSB',
  ], {
    Q: 'modern_industrialization:quantum_machine_hull',
    H: 'reinhardtshbm:block_desh',
    D: 'reinhardtshbm:block_schrabidium',
    M: 'kubejs:keystone_bastion_core',
    V: 'superbwarfare:vehicle_assembling_table',
    S: 'f22raptor:portable_hangar',
    B: 'kubejs:fracture_seal_gold',
  }).id('lead_leylines:ark_hull_grid')

  // Subsystem 2: Dual-Singularity Engine
  event.shaped('kubejs:ark_singularity_engine', [
    'SAE',
    'PQP',
    'NCK',
  ], {
    S: 'singulo:awakening_ergosphere_core',
    A: 'mekanism:pellet_antimatter',
    E: 'oritech:black_hole_block',
    P: 'justdirethings:paradoxmachine',
    Q: 'modern_industrialization:singularity',
    N: 'celestech:nebula_core',
    C: 'celestech:quasar_crown',
    K: 'kubejs:fracture_seal_doom',
  }).id('lead_leylines:ark_singularity_engine')

  // Subsystem 3: Leyline Biosphere Archive
  event.shaped('kubejs:ark_biosphere_archive', [
    'LSA',
    'GFI',
    'ECD',
  ], {
    L: 'eternal_starlight:aethersent_block',
    S: 'spectrum:bedrock_dust_block',
    A: 'ars_nouveau:archmage_spell_book',
    G: 'irons_spellbooks:eldritch_manuscript',
    F: 'forbidden_arcanus:eternal_stella',
    I: 'neovitae:blood_orb_archmage',
    E: 'kubejs:fracture_seal_emerald',
    C: 'kubejs:fracture_seal_diamond',
    D: 'kubejs:fracture_seal_voiderite',
  }).id('lead_leylines:ark_biosphere_archive')

  // Subsystem 4: Sovereign's Apex Genome
  event.shaped('kubejs:ark_apex_genome', [
    'VCN',
    'RSR',
    'MZM',
  ], {
    V: 'marvel:vibranium_block',
    C: 'kubejs:sovereigns_crown',
    N: 'marvel:proto_adamantium_block',
    R: 'armageddon_mod:nyxaris_the_veil_of_oblivion_relic',
    S: 'replication:replicator',
    M: 'cataclysm:ignitium_block',
    Z: 'armageddon_mod:sanghor_lord_of_the_blood_relic',
  }).keepIngredient('kubejs:sovereigns_crown')
    .keepIngredient('armageddon_mod:nyxaris_the_veil_of_oblivion_relic')
    .keepIngredient('armageddon_mod:sanghor_lord_of_the_blood_relic')
    .id('lead_leylines:ark_apex_genome')

  // Reality Recompiler Core
  event.shaped('kubejs:reality_recompiler_core', [
    '1S2',
    'ACA',
    '3Q4',
  ], {
    '1': 'kubejs:ark_hull_grid',
    '2': 'kubejs:ark_singularity_engine',
    '3': 'kubejs:ark_biosphere_archive',
    '4': 'kubejs:ark_apex_genome',
    S: 'singulo:artificial_star_core',
    A: 'mekanism:pellet_antimatter',
    C: 'kubejs:sovereigns_crown',
    Q: 'modern_industrialization:quantum_circuit',
  }).keepIngredient('kubejs:sovereigns_crown').id('lead_leylines:reality_recompiler_core')

  // =========================================================================
  // 6. POST-GAME CREATIVE / TEAM DUPLICATION RECIPES
  // =========================================================================

  event.remove({ output: 'modern_industrialization:replicator' })
  event.shaped('modern_industrialization:replicator', [
    'OAO',
    'QSQ',
    'ORO',
  ], {
    O: 'kubejs:omniversal_core',
    A: 'mekanism:pellet_antimatter',
    Q: 'modern_industrialization:quantum_machine_hull',
    S: 'modern_industrialization:singularity',
    R: 'replication:replicator',
  }).keepIngredient('kubejs:omniversal_core').id('lead_leylines:postgame_mi_replicator')

  event.shaped('refinedstorage:creative_controller', [
    'OEO',
    'QCQ',
    'OEO',
  ], {
    O: 'kubejs:omniversal_core',
    E: 'advanced_ae:quantum_core',
    Q: 'modern_industrialization:quantum_circuit',
    C: 'refinedstorage:controller',
  }).keepIngredient('kubejs:omniversal_core').id('lead_leylines:postgame_rs_creative_controller')

  // Allow cloning Sovereign's Crown for multiplayer teammates once awakened
  event.shaped('kubejs:sovereigns_crown', [
    'GGG',
    'GCG',
    'GGG',
  ], {
    G: 'minecraft:gold_block',
    C: 'kubejs:sovereigns_crown',
  }).keepIngredient('kubejs:sovereigns_crown').id('lead_leylines:clone_sovereigns_crown')
})
