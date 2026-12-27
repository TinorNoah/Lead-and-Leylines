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
      Text.aqua('Survey lens. Use ordinary Eyes of Ender in portal frames.'),
    ]
  )

  const keystones = [
    ['keystone_bastion_core', 'Keystone I: Bastion Core', 'Pell’s three machines. A familiar whistle.'],
    ['keystone_verdant_crown', 'Keystone II: Verdant Crown', 'A leaf caught in the last hour of evening.'],
    ['keystone_crucible_seal', 'Keystone III: Crucible Seal', 'Held to the light, it shows a door in a wall of fire.'],
    ['keystone_chromatic_prism', 'Keystone IV: Chromatic Prism', 'Press it to the jawbone to hear the low note.'],
    ['keystone_singularity_heart', 'Keystone V: Singularity Heart', 'Keep loose tools clear of the bench.'],
    ['keystone_apex_catalyst', 'Keystone VI: Apex Catalyst', 'Pell has cut a groove in the vice to hold it.'],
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
      Text.lightPurple('Six Reality Keystones bound around Aeternium.'),
      Text.yellow('Save the core and Key of Doom for the Breach pearl.'),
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
    ['fracture_seal_iron', 'Fracture Seal I: Iron', 'Iron Colossus · Precision Mechanisms, Colossal Iron, steel'],
    ['fracture_seal_gold', 'Fracture Seal II: Gold', 'Goblin Lord · Wrought Axes, brass, Gun Smith Tables'],
    ['fracture_seal_emerald', 'Fracture Seal III: Emerald', 'Arion · Ruler Trophies, Wilden Tribute, Fiery Ingots'],
    ['fracture_seal_diamond', 'Fracture Seal IV: Diamond', 'Eldorath · Abyssal Amethyst, ice and lightning Dragonsteel'],
    ['fracture_seal_netherite', 'Fracture Seal V: Netherite', 'Zoranth · Fire Dragonsteel, Archmage Blood Orbs, Blazing Eyes'],
    ['fracture_seal_elvenite', 'Fracture Seal VI: Elvenite', 'Paladin · Bedrock Dust, Eldritch Manuscripts, Elvenite'],
    ['fracture_seal_voiderite', 'Fracture Seal VII: Voiderite', 'Vaedric · Aeternium, Obsidian Hearts, entangled singularities'],
    ['fracture_seal_doom', 'Fracture Seal VIII: Doom', 'Bringer · Polonium, Energite, Cemented Carbide'],
    ['fracture_seal_calamity', 'Fracture Seal IX: Calamity', 'Calamities · Aethersent, Lightning Cores, Soul Surges'],
    ['fracture_seal_blood', 'Fracture Seal X: Blood', 'Sanghor · Bloody Ingots, Eternal Stellas, Godforged Pearls'],
    ['fracture_seal_zenith', 'Fracture Seal XI: Zenith', 'Zenith · Helionite, Awakening Echo Cores, Quantum Circuits'],
    ['fracture_seal_oblivion', 'Fracture Seal XII: Oblivion', 'Nyxaris · Shadowed Ingots, Antimatter, Vibranium'],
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
      Text.darkPurple('Seven Seals hold the sky. Save the other five for the Ark.'),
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
    ['ark_biosphere_archive', 'Ark Subsystem: Leyline Biosphere Archive', 'Holds the Emerald, Diamond and Voiderite Seals.'],
    ['ark_apex_genome', 'Ark Subsystem: Sovereign\'s Apex Genome', 'Returns the Crown and the relics of Sanghor and Nyxaris.'],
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
      Text.green('Reusable catalyst for the MI Replicator.'),
    ]
  )

  // --- Collectible Lore Items ---
  const loreItems = [
    ['lore_datapad_bastion', 'Water-Stained Datapad', 'The battery is dead. It works anyway.'],
    ['lore_datapad_keepers', 'Datapad in a Ration Tin', 'Somebody wanted this kept dry.'],
    ['lore_tablet_verdant', 'Tablet with a Pressed Leaf', 'The leaf is still green.'],
    ['lore_tablet_crucible', 'Warm Tablet', 'It has been warm for a very long time.'],
    ['lore_datapad_chromatic', 'Datapad with a Cracked Lens', 'It hums if you hold it near the ground.'],
    ['lore_datapad_failure', 'Datapad, Handled Too Often', 'The screen is worn in one place.'],
    ['lore_tablet_dominion', 'Thumb-Worn Tablet', 'Lighter than it ought to be.'],
    ['lore_datapad_ark', 'Bundle of Workshop Notes', 'Smells of coffee and solder.'],
  ]
  for (const [id, name, desc] of loreItems) {
    registerItem(id, name, 'uncommon', true, 1, [Text.gray(desc).italic(), Text.darkGray('Right-click to read')])
  }
})
