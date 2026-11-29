// Enforces bypass-proof linear dimension locks via NeoForge EntityTravelToDimensionEvent,
// triggers Live Reality Collision broadcasts/advancements, and handles Lore item reading.

const EntityTravelToDimensionEvent = Java.loadClass('net.neoforged.neoforge.event.entity.EntityTravelToDimensionEvent')
const ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const DIMENSION_LOCKS = {
  'lostcities:lostcity': {
    adv: 'armageddon_mod:the_iron_keeper',
    msg: 'The Metropolis Rift is sealed. Defeat The Iron Colossus to unlock the Outer Lost Cities.',
  },
  'twilightforest:twilight_forest': {
    adv: 'armageddon_mod:the_emerald_keeper',
    msg: 'The Emerald Seal binds the Verdant Veil. Defeat Arion, Tyrant of the Emerald Wrath.',
  },
  'minecraft:the_nether': {
    adv: 'armageddon_mod:overworld_conqueror',
    msg: 'The Scorched Crucible is locked. Defeat Eldorath the Ancient Builder (Overworld Conqueror).',
  },
  'neovitae:dungeon': {
    adv: 'armageddon_mod:overworld_conqueror',
    msg: 'The Blood Dungeon requires the Nether Seal to be broken (Defeat Eldorath).',
  },
  'spectrum:deeper_down': {
    adv: 'armageddon_mod:the_netherite_keeper',
    msg: 'The Chromatic Abyss is veiled. Defeat Zoranth, the Forgotten One.',
  },
  'deeperdarker:otherside': {
    adv: 'armageddon_mod:the_netherite_keeper',
    msg: 'The Otherside trembles behind the Netherite Seal. Defeat Zoranth, the Forgotten One.',
  },
  'minecraft:the_end': {
    adv: 'armageddon_mod:the_elvenite_keeper',
    msg: 'The Astral Shatter is locked. Defeat The Elvenite Paladin.',
  },
  'eternal_starlight:starlight': {
    adv: 'armageddon_mod:the_cataclysm_keeper',
    msg: 'The Starlight Frontier opens only after Act I fails and The Calamities fall.',
  },
  'spectrum:the_conservatory': {
    adv: 'armageddon_mod:the_blood_keeper',
    msg: 'The Conservatory is sealed by blood. Defeat Sanghor, Lord of Blood.',
  },
}

const HBM_SPACE_DIMS = [
  'reinhardtshbm:orbit',
  'reinhardtshbm:mun',
  'reinhardtshbm:minmus',
  'reinhardtshbm:duna',
  'reinhardtshbm:ike',
  'reinhardtshbm:dres',
  'reinhardtshbm:eve',
  'reinhardtshbm:laythe',
  'reinhardtshbm:moho',
  'reinhardtshbm:tekto',
  'reinhardtshbm:thatmo',
]

for (const dimId of HBM_SPACE_DIMS) {
  DIMENSION_LOCKS[dimId] = {
    adv: 'lead_leylines:act2_sovereigns_crown',
    msg: 'The Orbital Corridor is closed. Awaken The Sovereign\'s Crown (Complete Act II: Dominion).',
  }
}

function hasUnlockedGate(player, advId) {
  const server = player.server
  if (!server) return false

  const holder = server.getAdvancements().get(ResourceLocation.parse(advId))
  if (holder && player.getAdvancements().getOrStartProgress(holder).isDone()) {
    return true
  }

  // Team / world sync fallback so FTB Teams / co-op squads progress cleanly together
  const gates = server.persistentData.getCompound('ll_unlocked_gates')
  if (gates && gates.getBoolean(advId)) {
    return true
  }
  return false
}

function recordGateUnlock(server, advId) {
  const gates = server.persistentData.getCompound('ll_unlocked_gates')
  gates.putBoolean(advId, true)
  server.persistentData.put('ll_unlocked_gates', gates)
}

function grantCustomAdvancement(player, advId) {
  const server = player.server
  if (!server) return
  const holder = server.getAdvancements().get(ResourceLocation.parse(advId))
  if (!holder) return
  const prog = player.getAdvancements().getOrStartProgress(holder)
  if (!prog.isDone()) {
    for (const crit of prog.getRemainingCriteria()) {
      player.getAdvancements().award(holder, crit)
    }
  }
  recordGateUnlock(server, advId)
}

// 1. Intercept ALL dimension travel (Portals, Waystones, Tempad, Ars Warp, Teleporters)
NativeEvents.onEvent(EntityTravelToDimensionEvent, event => {
  const entity = event.getEntity()
  if (!(entity instanceof ServerPlayer)) return
  if (entity.isCreative() || entity.isSpectator()) return

  const targetDim = event.getDimension().location().toString()
  const lock = DIMENSION_LOCKS[targetDim]
  if (!lock) return

  if (!hasUnlockedGate(entity, lock.adv)) {
    event.setCanceled(true)
    entity.setStatusMessage(Text.red(lock.msg))
    entity.playNotifySound('minecraft:block.respawn_anchor.deplete', 'players', 0.8, 0.7)
  }
})

// 2. Sync Armageddon & story gates, Apotheosis World Tiers, and Live Reality Collisions
const APOTHEOSIS_TIER_GATES = {
  'armageddon_mod:the_gold_keeper': 'apotheosis:progression/frontier',
  'armageddon_mod:overworld_conqueror': 'apotheosis:progression/ascent',
  'armageddon_mod:the_elvenite_keeper': 'apotheosis:progression/summit',
  'lead_leylines:act1_anchor_failed': 'apotheosis:progression/pinnacle',
}

function grantApotheosisKeeperGate(player, apothAdvId) {
  const server = player.server
  if (!server) return
  const holder = server.getAdvancements().get(ResourceLocation.parse(apothAdvId))
  if (!holder) return
  const prog = player.getAdvancements().getOrStartProgress(holder)
  if (!prog.getCriterion('keeper_gate').isDone()) {
    player.getAdvancements().award(holder, 'keeper_gate')
  }
}

const WATCHED_ADVANCEMENTS = [
  'armageddon_mod:the_iron_keeper',
  'armageddon_mod:the_gold_keeper',
  'armageddon_mod:the_emerald_keeper',
  'armageddon_mod:overworld_conqueror',
  'armageddon_mod:the_netherite_keeper',
  'armageddon_mod:the_elvenite_keeper',
  'armageddon_mod:the_cataclysm_keeper',
  'armageddon_mod:the_blood_keeper',
  'lead_leylines:act1_anchor_failed',
  'lead_leylines:act2_sovereigns_crown',
  'lead_leylines:act3_omniversal_victory',
]

for (const advId of WATCHED_ADVANCEMENTS) {
  PlayerEvents.advancement(advId, event => {
    const { player, server } = event
    recordGateUnlock(server, advId)

    const apothTierAdv = APOTHEOSIS_TIER_GATES[advId]
    if (apothTierAdv) {
      grantApotheosisKeeperGate(player, apothTierAdv)
      for (const p of server.getPlayers()) {
        grantApotheosisKeeperGate(p, apothTierAdv)
      }
    }

    if (advId === 'armageddon_mod:overworld_conqueror') {
      grantCustomAdvancement(player, 'lead_leylines:collision_1_nether')
      server.tell(Text.gold('[FRACTURE ALERT] ').append(Text.red('Collision #1 detected! The Nether Seal has broken and foreign resonant energies are bleeding into Bastion Zero.')))
    } else if (advId === 'lead_leylines:act1_anchor_failed') {
      server.tell(Text.darkRed('[CRITICAL ALERT] ').append(Text.red('The Rift Anchor overloaded and shattered! Armageddon Hardmode unleashed — Act II: Dominion is now unlocked.')))
    } else if (advId === 'lead_leylines:act2_sovereigns_crown') {
      server.tell(Text.lightPurple('[DOMINION] ').append(Text.aqua('The Sovereign\'s Crown has awakened! Orbital Launch Corridor stabilized — Act III: The Chronos-Singularity Ark is now unlocked.')))
    } else if (advId === 'lead_leylines:act3_omniversal_victory') {
      server.tell(Text.gold('[CONFLUENCE COMPLETE] ').append(Text.green('Zero-Point Purge defeated! The New Confluence is compiled — Post-Game Omniversal recipes unlocked.')))
    }
  })
}

PlayerEvents.loggedIn(event => {
  const { player } = event
  for (const [keeperAdv, apothAdv] of Object.entries(APOTHEOSIS_TIER_GATES)) {
    if (hasUnlockedGate(player, keeperAdv)) {
      grantApotheosisKeeperGate(player, apothAdv)
    }
  }
})

PlayerEvents.advancement('minecraft:end/kill_dragon', event => {
  const { player, server } = event
  grantCustomAdvancement(player, 'lead_leylines:collision_2_orbital')
  server.tell(Text.aqua('[FRACTURE ALERT] ').append(Text.yellow('Collision #2 detected! An unidentified orbital signal just crashed through the Astral Shatter.')))
})

// Sync Gateway / item milestones when players pick up or hold Finale drops
const ITEM_ADVANCEMENT_MAP = {
  'kubejs:shattered_anchor_fragment': 'lead_leylines:act1_anchor_failed',
  'kubejs:sovereigns_crown': 'lead_leylines:act2_sovereigns_crown',
  'kubejs:omniversal_core': 'lead_leylines:act3_omniversal_victory',
}

for (const [itemId, advId] of Object.entries(ITEM_ADVANCEMENT_MAP)) {
  PlayerEvents.inventoryChanged(itemId, event => {
    grantCustomAdvancement(event.player, advId)
  })
}

// 3. Collectible Lore Item Reader
const LORE_TEXTS = {
  'kubejs:lore_datapad_bastion': [
    '§b[COMMANDER VANCE — LOG #01: BASTION ZERO]',
    '§7Day 14 since the sky tore open. Our city block landed smack inside an unfamiliar forest, with medieval walls a mile west. Keep the TaCZ armory locked until the Iron Colossus stops jamming our smelters.',
  ],
  'kubejs:lore_datapad_keepers': [
    '§b[WARDEN KAEL — BRIEFING #02: THE TWELVE SEALS]',
    '§7The Keepers are not monsters—they are emergency pins holding the planet\'s crust together. Break them in order, or the elements themselves refuse to bond.',
  ],
  'kubejs:lore_tablet_verdant': [
    '§a[ARCHIVIST LYRA — TABLET #03: THE VERDANT VEIL]',
    '§7The Twilight canopy does not obey our sun. Its Ruler at the Final Castle guards the oldest leyline root, while dragons roost on the frozen ridges beyond.',
  ],
  'kubejs:lore_tablet_crucible': [
    '§6[INSCRIPTION #04: THE SCORCHED CRUCIBLE]',
    '§7Beneath Eldorath\'s seal lies an ocean of brimstone, crude oil, and fire-wyrms. Blood altars and arcane steel forge what surface fire cannot.',
  ],
  'kubejs:lore_datapad_chromatic': [
    '§d[DR. ARIS SOLIS — REPORT #05: CHROMATIC BLEED]',
    '§7White light split into solid matter deep underground. Between Spectrum\'s pigments, the Otherside\'s sculk, and Qliphoth\'s anomalies, reality is wearing thin.',
  ],
  'kubejs:lore_datapad_failure': [
    '§c[EMERGENCY LOG #06: ANCHOR COLLAPSE]',
    '§7The Six Keystones weren\'t enough to mend the Anchor—they overloaded it. Hardmode breaches are pouring out. If we cannot heal this world, we must dominate it long enough to build an Ark.',
  ],
  'kubejs:lore_tablet_dominion': [
    '§5[CODEX #07: CROWN OF DOMINION]',
    '§7Bind all Twelve Keepers into Twelve Fracture Seals inside the Hephaestus Forge. Only the Sovereign\'s Crown can hold the sky steady for an orbital launch.',
  ],
  'kubejs:lore_datapad_ark': [
    '§b[PROJECT CHRONOS #08: ORBITAL ARK]',
    '§7With the Crown holding the Fracture at bay, HBM\'s launch pads can finally pierce the stratosphere. Harvest the moons, tame Singulo\'s black hole, and compile a new Confluence.',
  ],
}

for (const [itemId, lines] of Object.entries(LORE_TEXTS)) {
  ItemEvents.rightClicked(itemId, event => {
    const { player, level } = event
    if (level.isClientSide()) return
    for (const line of lines) player.tell(line)
    player.playNotifySound('minecraft:item.book.page_turn', 'players', 0.8, 1.0)
    player.addItemCooldown(event.item.item, 20)
  })
}
