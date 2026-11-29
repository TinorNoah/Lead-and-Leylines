// Registers custom Tri-Act progression items (Act I Keystones, Act II Fracture
// Seals & Sovereign's Crown, Act III Ark Subsystems) and collectible Lore items.

StartupEvents.registry('item', event => {
  const registerItem = (id, name, model, rarity, glow, maxStack, lines) => {
    const b = event.create(`kubejs:${id}`)
      .displayName(name)
      .maxStackSize(maxStack)
      .rarity(rarity)
      .glow(glow)
      .modelGenerator(m => m.parent(model))
    for (const line of lines) b.tooltip(line)
  }

  // --- Act I: The Repair ---
  registerItem(
    'empowered_eye_of_fracture',
    'Empowered Eye of Fracture',
    'minecraft:item/ender_eye',
    'rare',
    true,
    16,
    [
      Text.gray('Stabilized with Chromatic Onyx and Otherside Echo.'),
      Text.aqua('Required to open the End Stronghold portals.'),
    ]
  )

  const keystones = [
    ['keystone_bastion_core', 'Keystone I: Bastion Core', 'minecraft:item/netherite_ingot', 'Terra-Prime Industry, Arsenal & Overworld Keepers.'],
    ['keystone_verdant_crown', 'Keystone II: Verdant Crown', 'minecraft:item/emerald', 'The Verdant Veil: Twilight, Dragons & Source Magic.'],
    ['keystone_crucible_seal', 'Keystone III: Crucible Seal', 'minecraft:item/blaze_powder', 'The Scorched Crucible: Nether, Blood & Eldritch Spells.'],
    ['keystone_chromatic_prism', 'Keystone IV: Chromatic Prism', 'minecraft:item/amethyst_shard', 'The Chromatic Abyss: Spectrum, Qliphoth & Otherside.'],
    ['keystone_singularity_heart', 'Keystone V: Singularity Heart', 'minecraft:item/heart_of_the_sea', 'The Astral Shatter: Mekanism, Oritech & Space-Tech.'],
    ['keystone_apex_catalyst', 'Keystone VI: Apex Catalyst', 'minecraft:item/echo_shard', 'Fracture Shards: Heroes, Cataclysm & End Guardians.'],
  ]
  for (const [id, name, model, desc] of keystones) {
    registerItem(id, name, model, 'epic', true, 1, [
      Text.gold(desc),
      Text.gray('Socket component for the Leyline Anchor Core.'),
    ])
  }

  registerItem(
    'leyline_anchor_core',
    'Leyline Anchor Core',
    'minecraft:item/nether_star',
    'epic',
    true,
    1,
    [
      Text.lightPurple('Six Reality Keystones bound around a Quantum Heart.'),
      Text.yellow('Craft with the Key of Doom to summon the Convergence Breach.'),
    ]
  )

  registerItem(
    'shattered_anchor_fragment',
    'Shattered Anchor Fragment',
    'minecraft:item/prismarine_shard',
    'epic',
    true,
    16,
    [
      Text.red('The Rift Anchor overloaded and shattered.'),
      Text.gray('Act II: Dominion is now revealed in the Quest Book.'),
    ]
  )

  // --- Act II: Dominion (12 Fracture Seals & Sovereign's Crown) ---
  const seals = [
    ['fracture_seal_iron', 'Fracture Seal I: Iron', 'minecraft:item/iron_ingot', 'Iron Colossus + Create Precision'],
    ['fracture_seal_gold', 'Fracture Seal II: Gold', 'minecraft:item/gold_ingot', 'Goblin Lord + TaCZ Masterwork + Mowzie'],
    ['fracture_seal_emerald', 'Fracture Seal III: Emerald', 'minecraft:item/emerald', 'Arion + Twilight Ruler + Ars Source'],
    ['fracture_seal_diamond', 'Fracture Seal IV: Diamond', 'minecraft:item/diamond', 'Eldorath + Aquamirae + Ice & Lightning Dragons'],
    ['fracture_seal_netherite', 'Fracture Seal V: Netherite', 'minecraft:item/netherite_ingot', 'Zoranth + Fire Dragon + Neo Vitae + MI Oil'],
    ['fracture_seal_elvenite', 'Fracture Seal VI: Elvenite', 'minecraft:item/amethyst_shard', 'Elvenite Paladin + Spectrum + Iron\'s Spells'],
    ['fracture_seal_voiderite', 'Fracture Seal VII: Voiderite', 'minecraft:item/chorus_fruit', 'Vaedric + BetterEnd + Obsidilith + Digital Storage'],
    ['fracture_seal_doom', 'Fracture Seal VIII: Doom', 'minecraft:item/fire_charge', 'Bringer of Doom + Mekanism + Oritech + Point Blank/SBW'],
    ['fracture_seal_calamity', 'Fracture Seal IX: Calamity', 'minecraft:item/echo_shard', 'The Calamities + Qliphoth + Eternal Starlight + IF Souls'],
    ['fracture_seal_blood', 'Fracture Seal X: Blood', 'minecraft:item/redstone', 'Sanghor + Cataclysm Ignitium + Forbidden & Arcanus + Apotheosis'],
    ['fracture_seal_zenith', 'Fracture Seal XI: Zenith', 'minecraft:item/glowstone_dust', 'Zoranth Zenith + Singulo Star + CelesTech'],
    ['fracture_seal_oblivion', 'Fracture Seal XII: Oblivion', 'minecraft:item/nether_star', 'Nyxaris + MI Quantum + Mekanism Antimatter + Heroes'],
  ]
  for (const [id, name, model, desc] of seals) {
    registerItem(id, name, model, 'rare', true, 1, [
      Text.darkPurple(desc),
      Text.gray('One of the Twelve Seals of Dominion.'),
    ])
  }

  registerItem(
    'dormant_sovereigns_crown',
    'Dormant Sovereign\'s Crown',
    'minecraft:item/golden_helmet',
    'epic',
    true,
    1,
    [
      Text.darkPurple('All Twelve Fracture Seals forged in the Hephaestus Forge.'),
      Text.yellow('Use to craft the Gauntlet of Rupture Gateway Pearl.'),
    ]
  )

  registerItem(
    'sovereigns_crown',
    'The Sovereign\'s Crown',
    'minecraft:item/golden_helmet',
    'epic',
    true,
    1,
    [
      Text.gold('Dominion over the Shattered Confluence achieved.'),
      Text.aqua('Catalyst for Act III: The Chronos-Singularity Ark & HBM Space.'),
    ]
  )

  // --- Act III: The Chronos-Singularity Ark ---
  const arkParts = [
    ['ark_hull_grid', 'Ark Subsystem: Hull & Defense Grid', 'minecraft:item/heavy_core', 'MI Quantum Hulls, HBM Space Alloys & Combined Arsenal.'],
    ['ark_singularity_engine', 'Ark Subsystem: Dual-Singularity Engine', 'minecraft:item/ender_pearl', 'Singulo Black Hole, Oritech Singularity, Antimatter & Paradox.'],
    ['ark_biosphere_archive', 'Ark Subsystem: Leyline Biosphere Archive', 'minecraft:item/enchanted_golden_apple', 'Twilight, Starlight, Chromatic, Arcane & Culinary Archives.'],
    ['ark_apex_genome', 'Ark Subsystem: Sovereign\'s Apex Genome', 'minecraft:item/totem_of_undying', 'Twelve Keeper Relics, Qliphoth, Cataclysm & Hero Catalysts.'],
  ]
  for (const [id, name, model, desc] of arkParts) {
    registerItem(id, name, model, 'epic', true, 1, [
      Text.aqua(desc),
      Text.gray('Required to compile the Reality Recompiler Core.'),
    ])
  }

  registerItem(
    'reality_recompiler_core',
    'Reality Recompiler Core',
    'minecraft:item/beacon',
    'epic',
    true,
    1,
    [
      Text.aqua('Four Ark Subsystems synchronized around a Stabilized Singularity.'),
      Text.yellow('Craft with Singulo\'s Artificial Star Core for Zero-Point Purge.'),
    ]
  )

  registerItem(
    'omniversal_core',
    'Omniversal Core',
    'minecraft:item/nether_star',
    'epic',
    true,
    16,
    [
      Text.lightPurple('The Confluence has been compiled into a stable universe.'),
      Text.green('Unlocks Post-Game Replicator & Creative Mastery recipes.'),
    ]
  )

  // --- Collectible Lore Items ---
  const loreItems = [
    ['lore_datapad_bastion', 'Lore Datapad #01: Bastion Zero', 'minecraft:item/paper', 'Right-click to read Commander Vance\'s arrival log.'],
    ['lore_datapad_keepers', 'Lore Datapad #02: The Twelve Seals', 'minecraft:item/paper', 'Right-click to read Warden Kael\'s Keeper briefing.'],
    ['lore_tablet_verdant', 'Leyline Tablet #03: The Verdant Veil', 'minecraft:item/book', 'Right-click to read Archivist Lyra\'s Twilight notes.'],
    ['lore_tablet_crucible', 'Leyline Tablet #04: The Scorched Crucible', 'minecraft:item/book', 'Right-click to read the Infernal Forge inscription.'],
    ['lore_datapad_chromatic', 'Lore Datapad #05: The Chromatic Bleed', 'minecraft:item/paper', 'Right-click to read Dr. Aris Solis\'s Otherside report.'],
    ['lore_datapad_failure', 'Emergency Log #06: Anchor Collapse', 'minecraft:item/music_disc_5', 'Right-click to read the Act II revelation transcript.'],
    ['lore_tablet_dominion', 'Leyline Tablet #07: Crown of Dominion', 'minecraft:item/book', 'Right-click to read the Twelve Fracture Seals codex.'],
    ['lore_datapad_ark', 'Project Chronos #08: Orbital Ark', 'minecraft:item/music_disc_5', 'Right-click to read the Act III Ark blueprint log.'],
  ]
  for (const [id, name, model, desc] of loreItems) {
    registerItem(id, name, model, 'uncommon', true, 1, [Text.aqua(desc)])
  }
})
