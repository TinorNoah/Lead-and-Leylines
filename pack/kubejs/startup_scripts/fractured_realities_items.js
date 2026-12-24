// Registers custom Tri-Act progression items (Act I Keystones, Act II Fracture
// Seals & Sovereign's Crown, Act III Ark Subsystems) and collectible Lore items.
// Each item uses pack/kubejs/assets/kubejs/textures/item/<id>.png; a new item needs a texture there.

StartupEvents.registry('item', event => {
  const registerItem = (id, name, rarity, glow, maxStack, lines) => {
    const b = event.create(`kubejs:${id}`)
      .displayName(name)
      .maxStackSize(maxStack)
      .rarity(rarity)
      .glow(glow)
    for (const line of lines) b.tooltip(line)
  }

  // --- Act I: The Repair ---
  registerItem(
    'empowered_eye_of_fracture',
    'Empowered Eye of Fracture',
    'rare',
    true,
    16,
    [
      Text.gray('Stabilized with Chromatic Onyx and Otherside Echo.'),
      Text.aqua('Required to open the End Stronghold portals.'),
    ]
  )

  const keystones = [
    ['keystone_bastion_core', 'Keystone I: Bastion Core', 'Terra-Prime Industry, Arsenal & Overworld Keepers.'],
    ['keystone_verdant_crown', 'Keystone II: Verdant Crown', 'The Verdant Veil: Twilight, Dragons & Source Magic.'],
    ['keystone_crucible_seal', 'Keystone III: Crucible Seal', 'The Scorched Crucible: Nether, Blood & Eldritch Spells.'],
    ['keystone_chromatic_prism', 'Keystone IV: Chromatic Prism', 'The Chromatic Abyss: Spectrum, Qliphoth & Otherside.'],
    ['keystone_singularity_heart', 'Keystone V: Singularity Heart', 'The Astral Shatter: Mekanism, Oritech & Space-Tech.'],
    ['keystone_apex_catalyst', 'Keystone VI: Apex Catalyst', 'Fracture Shards: Heroes, Cataclysm & End Guardians.'],
  ]
  for (const [id, name, desc] of keystones) {
    registerItem(id, name, 'epic', true, 1, [
      Text.gold(desc),
      Text.gray('Socket component for the Leyline Anchor Core.'),
    ])
  }

  registerItem(
    'leyline_anchor_core',
    'Leyline Anchor Core',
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
    ['fracture_seal_iron', 'Fracture Seal I: Iron', 'Iron Colossus + Create Precision'],
    ['fracture_seal_gold', 'Fracture Seal II: Gold', 'Goblin Lord + TaCZ Masterwork + Mowzie'],
    ['fracture_seal_emerald', 'Fracture Seal III: Emerald', 'Arion + Twilight Ruler + Ars Source'],
    ['fracture_seal_diamond', 'Fracture Seal IV: Diamond', 'Eldorath + Aquamirae + Ice & Lightning Dragons'],
    ['fracture_seal_netherite', 'Fracture Seal V: Netherite', 'Zoranth + Fire Dragon + Neo Vitae + MI Oil'],
    ['fracture_seal_elvenite', 'Fracture Seal VI: Elvenite', 'Elvenite Paladin + Spectrum + Iron\'s Spells'],
    ['fracture_seal_voiderite', 'Fracture Seal VII: Voiderite', 'Vaedric + BetterEnd + Obsidilith + Digital Storage'],
    ['fracture_seal_doom', 'Fracture Seal VIII: Doom', 'Bringer of Doom + Mekanism + Oritech + Point Blank/SBW'],
    ['fracture_seal_calamity', 'Fracture Seal IX: Calamity', 'The Calamities + Qliphoth + Eternal Starlight + IF Souls'],
    ['fracture_seal_blood', 'Fracture Seal X: Blood', 'Sanghor + Cataclysm Ignitium + Forbidden & Arcanus + Apotheosis'],
    ['fracture_seal_zenith', 'Fracture Seal XI: Zenith', 'Zoranth Zenith + Singulo Star + CelesTech'],
    ['fracture_seal_oblivion', 'Fracture Seal XII: Oblivion', 'Nyxaris + MI Quantum + Mekanism Antimatter + Heroes'],
  ]
  for (const [id, name, desc] of seals) {
    registerItem(id, name, 'rare', true, 1, [
      Text.darkPurple(desc),
      Text.gray('One of the Twelve Seals of Dominion.'),
    ])
  }

  registerItem(
    'dormant_sovereigns_crown',
    'Dormant Sovereign\'s Crown',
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
    ['ark_hull_grid', 'Ark Subsystem: Hull & Defense Grid', 'MI Quantum Hulls, HBM Space Alloys & Combined Arsenal.'],
    ['ark_singularity_engine', 'Ark Subsystem: Dual-Singularity Engine', 'Singulo Black Hole, Oritech Singularity, Antimatter & Paradox.'],
    ['ark_biosphere_archive', 'Ark Subsystem: Leyline Biosphere Archive', 'Twilight, Starlight, Chromatic, Arcane & Culinary Archives.'],
    ['ark_apex_genome', 'Ark Subsystem: Sovereign\'s Apex Genome', 'Twelve Keeper Relics, Qliphoth, Cataclysm & Hero Catalysts.'],
  ]
  for (const [id, name, desc] of arkParts) {
    registerItem(id, name, 'epic', true, 1, [
      Text.aqua(desc),
      Text.gray('Required to compile the Reality Recompiler Core.'),
    ])
  }

  registerItem(
    'reality_recompiler_core',
    'Reality Recompiler Core',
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
    ['lore_datapad_bastion', 'Lore Datapad #01: Bastion Zero', 'Right-click to read Commander Vance\'s arrival log.'],
    ['lore_datapad_keepers', 'Lore Datapad #02: The Twelve Seals', 'Right-click to read Warden Kael\'s Keeper briefing.'],
    ['lore_tablet_verdant', 'Leyline Tablet #03: The Verdant Veil', 'Right-click to read Archivist Lyra\'s Twilight notes.'],
    ['lore_tablet_crucible', 'Leyline Tablet #04: The Scorched Crucible', 'Right-click to read the Infernal Forge inscription.'],
    ['lore_datapad_chromatic', 'Lore Datapad #05: The Chromatic Bleed', 'Right-click to read Dr. Aris Solis\'s Otherside report.'],
    ['lore_datapad_failure', 'Emergency Log #06: Anchor Collapse', 'Right-click to read the Act II revelation transcript.'],
    ['lore_tablet_dominion', 'Leyline Tablet #07: Crown of Dominion', 'Right-click to read the Twelve Fracture Seals codex.'],
    ['lore_datapad_ark', 'Project Chronos #08: Orbital Ark', 'Right-click to read the Act III Ark blueprint log.'],
  ]
  for (const [id, name, desc] of loreItems) {
    registerItem(id, name, 'uncommon', true, 1, [Text.aqua(desc)])
  }
})
