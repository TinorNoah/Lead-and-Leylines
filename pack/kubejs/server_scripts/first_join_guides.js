// These mods hand out a guide on login and have no config to stop it. Count the guides before
// the login handlers run, then take back only what they added, so crafted copies stay.
// The Welcome quest's Akashic Tome holds every guide.
const JOIN_GUIDES = ['singulo:handbook', 'industrial_core:manual', 'worldledger:ledger_book']
const PlayerLoggedInEvent = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerLoggedInEvent')
const joinGuideCounts = {}

function countGuide(player, id) {
  let total = 0
  for (let slot = 0; slot < player.inventory.containerSize; slot++) {
    let stack = player.inventory.getItem(slot)
    if (stack.id == id) total += stack.count
  }
  return total
}

function countJoinGuides(player) {
  joinGuideCounts[player.uuid] = JOIN_GUIDES.map(id => countGuide(player, id))
}

function removeJoinGuides(player) {
  const before = joinGuideCounts[player.uuid]
  delete joinGuideCounts[player.uuid]
  if (!before) return
  JOIN_GUIDES.forEach((id, i) => {
    let added = countGuide(player, id) - before[i]
    for (let slot = player.inventory.containerSize - 1; slot >= 0 && added > 0; slot--) {
      let stack = player.inventory.getItem(slot)
      if (stack.id != id) continue
      let taken = Math.min(added, stack.count)
      stack.shrink(taken)
      added -= taken
    }
  })
}

NativeEvents.onEvent('highest', PlayerLoggedInEvent, event => countJoinGuides(event.getEntity()))
NativeEvents.onEvent('lowest', PlayerLoggedInEvent, event => removeJoinGuides(event.getEntity()))
