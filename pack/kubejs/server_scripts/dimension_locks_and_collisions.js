// Enforces bypass-proof linear dimension locks via NeoForge EntityTravelToDimensionEvent,
// triggers Live Reality Collision broadcasts/advancements, and handles Lore item reading.

const EntityTravelToDimensionEvent = Java.loadClass('net.neoforged.neoforge.event.entity.EntityTravelToDimensionEvent')
const ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const DIMENSION_LOCKS = {
  'twilightforest:twilight_forest': {
    adv: 'armageddon_mod:the_emerald_keeper',
    msg: 'The water shows a forest that isn\'t here. Something green and furious is still holding it shut.',
  },
  'minecraft:the_nether': {
    adv: 'armageddon_mod:overworld_conqueror',
    msg: 'Heat, and then nothing. Whoever built this lock is still standing beside it.',
  },
  'neovitae:dungeon': {
    adv: 'armageddon_mod:overworld_conqueror',
    msg: 'The door has a pulse. It isn\'t yours yet.',
  },
  'spectrum:deeper_down': {
    adv: 'armageddon_mod:the_netherite_keeper',
    msg: 'The colours stop at the edge. Someone has been forgotten here, and they are in the way.',
  },
  'deeperdarker:otherside': {
    adv: 'armageddon_mod:the_netherite_keeper',
    msg: 'Something on the far side leans on the door when you do. It isn\'t time.',
  },
  'minecraft:the_end': {
    adv: 'armageddon_mod:the_elvenite_keeper',
    msg: 'The dark looks back, politely, and waits. Someone sworn to this door has not let you by.',
  },
  'eternal_starlight:starlight': {
    adv: 'armageddon_mod:the_cataclysm_keeper',
    msg: 'You can see the stars from here. They do not know you yet.',
  },
  'spectrum:the_conservatory': {
    adv: 'armageddon_mod:the_blood_keeper',
    msg: 'The glass is warm, and it is red all the way through. Not while its owner lives.',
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
    msg: 'The sky will not hold still long enough to climb.',
  }
}

function earned(player, advId) {
  const holder = player.server.getAdvancements().get(ResourceLocation.parse(advId))
  return holder && player.getAdvancements().getOrStartProgress(holder).isDone()
}

function hasUnlockedGate(player, advId) {
  const server = player.server
  if (!server) return false

  if (earned(player, advId)) return true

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

// Rhino shares a for-of binding between delayed handlers. Bind each ID in its own call.
WATCHED_ADVANCEMENTS.forEach(advId => {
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

    if (advId === 'armageddon_mod:the_iron_keeper') {
      if (server.persistentData.getBoolean('ll_first_watch')) player.tell(Text.gold('Pell · The contact closed! Come try the spanner plate at the workshop.'))
    } else if (advId === 'armageddon_mod:the_gold_keeper') {
      if (server.persistentData.getBoolean('ll_first_watch')) player.tell(Text.aqua('Maren · There’s a sound under the boards. Come down to the tide gauge by the Commons.'))
    } else if (advId === 'armageddon_mod:overworld_conqueror') {
      grantCustomAdvancement(player, 'lead_leylines:collision_1_nether')
      server.tell(Text.gray('Every flame you can see leans the same way, and then stands up straight again. Somewhere behind you, something has stopped moving.').italic())
    } else if (advId === 'lead_leylines:act1_anchor_failed') {
      server.tell(Text.red('For four seconds the ferry lands. Then the Anchor splits. Stay clear of the breach.').italic())
    } else if (advId === 'lead_leylines:act2_sovereigns_crown') {
      server.tell(Text.gold('Ilse draws the coastline in ink. The sky holds steady above the launch pad.').italic())
    } else if (advId === 'lead_leylines:act3_omniversal_victory') {
      server.tell(Text.white('Somebody, a long way off, is finishing a joke.').italic())
    }
  })
})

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
  server.tell(Text.gray('One of the stars blinks. A moment later, it blinks again, exactly as long.').italic())
})

// Sync Gateway / item milestones when players pick up or hold Finale drops
const ITEM_ADVANCEMENT_MAP = {
  'kubejs:shattered_anchor_fragment': 'lead_leylines:act1_anchor_failed',
  'kubejs:sovereigns_crown': 'lead_leylines:act2_sovereigns_crown',
  'kubejs:omniversal_core': 'lead_leylines:act3_omniversal_victory',
}

Object.keys(ITEM_ADVANCEMENT_MAP).forEach(itemId => {
  const advId = ITEM_ADVANCEMENT_MAP[itemId]
  PlayerEvents.inventoryChanged(itemId, event => {
    grantCustomAdvancement(event.player, advId)
  })
})

// Personal clues never write to the shared travel ledger.
const WATCH = {
  bell: {
    sound: 'minecraft:block.bell.use',
    line: 'One pull. Three knocks come back up the cable. Vance writes down the time. He had the page open already.',
  },
  spanner: {
    gate: 'armageddon_mod:the_iron_keeper',
    hint: 'Pell has tied the contact open with string. Come back after the Iron Colossus.',
    sound: 'minecraft:block.copper_bulb.turn_on',
    line: 'The contact snaps shut. A woman calls fares through the static. Six to cross. Five paid. One carried.',
  },
  tide: {
    gate: 'armageddon_mod:the_gold_keeper',
    hint: 'The needle catches on the edge of a coin. Come back after the Goblin Lord.',
    sound: 'minecraft:entity.boat.paddle_water',
    line: 'Six wet prints rise on the board. Five big hands and a little one. Maren kneels to put her palm against it. “All right, love. We’ll hold the boat.”',
  },
}

function readWatch(player, glyph) {
  const station = WATCH[glyph]
  if (station.gate && !earned(player, station.gate)) {
    player.setStatusMessage(Text.gold(station.hint))
    return
  }
  const holder = player.server.getAdvancements().get(ResourceLocation.parse('lead_leylines:watch_' + glyph))
  if (holder) player.getAdvancements().award(holder, 'trigger')
  player.tell(Text.aqua(station.line))
  player.playNotifySound(station.sound, 'players', 0.8, 1.0)
}

Object.keys(WATCH).forEach(glyph => {
  BlockEvents.rightClicked('kubejs:watch_' + glyph, event => {
    if (event.level.isClientSide() || String(event.hand) !== 'MAIN_HAND' || !event.item.isEmpty()) return
    readWatch(event.player, glyph)
    event.cancel()
  })
})

// 3. Collectible Lore Item Reader
const LORE_TEXTS = {
  'kubejs:lore_datapad_bastion': [
    '§b[Vance, fourteenth day]',
    '§7I keep starting this with the date, and I keep crossing it out. Forty-one of us tonight. A man arrived with half a piano. We asked him what happened to the rest and he said, "She is still playing it."',
    '§7At 03:15 the ferry bell rang under the floor. Maren made me carry a bucket down to the gallery. Salt water, she said, tasting the tip of her finger. Then she asked me how many times it rang.',
  ],
  'kubejs:lore_datapad_keepers': [
    '§b[Kael, scratched on the back of a ration card]',
    '§7Twelve. I have found where twelve of them stand. They do not hunt and they do not wander. I drew the places on one sheet for Ilse and she went very quiet, and then she joined them up.',
    '§7Found an allium in the crease of an iron hand. There was a child’s mitten underneath it. I put the flower back.',
  ],
  'kubejs:lore_tablet_verdant': [
    '§a[A stone tablet. The hand is old, but somebody has pressed a fresh leaf into it.]',
    '§7It is always the last hour of evening here. We asked the trees when morning would come. They said that we had asked them that yesterday, and that they were sorry.',
  ],
  'kubejs:lore_tablet_crucible': [
    '§6[A tablet, still warm]',
    '§7He built the door to keep the fire in. Then he sat down on our side of it, so that we would not think he had done it to be cruel.',
  ],
  'kubejs:lore_datapad_chromatic': [
    '§d[Solis, recording 5]',
    '§7Down here the light comes apart, and you can pick up the pieces. I dropped a blue one. I heard it land. Then I heard somebody, very carefully, put it back where I had found it.',
    '§7I said thank you. I am a scientist, but I was raised properly.',
  ],
  'kubejs:lore_datapad_failure': [
    '§c[Unsigned. The handwriting changes twice.]',
    '§7It worked. That is what I need somebody to understand. For about four seconds it worked, and I could smell my own kitchen. Then every one of us, all at once, tried to go home by the same door.',
  ],
  'kubejs:lore_tablet_dominion': [
    '§5[A tablet. The last line has been worn smooth by thumbs.]',
    '§7It was never made to be worn. It was made to be held out, to whoever came next, by somebody who was very tired.',
  ],
  'kubejs:lore_datapad_ark': [
    '§b[Pell, spare paper, coffee ring]',
    '§7Everyone keeps asking me how big it has to be. I said, how many are coming? And nobody would answer me. So I have started with the doors. I am making the doors really wide.',
  ],
}

Object.keys(LORE_TEXTS).forEach(itemId => {
  const lines = LORE_TEXTS[itemId]
  ItemEvents.rightClicked(itemId, event => {
    const { player, level } = event
    if (level.isClientSide()) return
    for (const line of lines) player.tell(line)
    // The radio also works where spawn protection blocks non-operators from using the plaques.
    if (itemId === 'kubejs:lore_datapad_bastion' && (player.isShiftKeyDown() || !player.server.persistentData.getBoolean('ll_first_watch'))) {
      for (const glyph of Object.keys(WATCH)) {
        if (!WATCH[glyph].gate || earned(player, WATCH[glyph].gate)) readWatch(player, glyph)
      }
    }
    player.playNotifySound('minecraft:item.book.page_turn', 'players', 0.8, 1.0)
    player.addItemCooldown(event.item.item, 20)
  })
})
