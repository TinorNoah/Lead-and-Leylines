// On a brand-new world: puts Bastion Zero (the spawn hub) on the flattest side of the nearest Big Lost City
// landmark and moves the Overworld spawn onto its plaza. Runs once per save.
// Existing saves are never built over; ops can place the hub with /function lead_leylines:bastion_zero/build.

(() => {
  const BlcRegistries = Java.loadClass('net.minecraft.core.registries.Registries')
  const BlcTagKey = Java.loadClass('net.minecraft.tags.TagKey')
  const BlcResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const BlcHeightmapTypes = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')

  const HUB_RADIUS = 22
  const HUB_GAP = 6
  const HUB_SPAWN_OFFSET = 12

  // Landmarks are up to 64 blocks long and rotate at random, so use the real footprint.
  function landmarkFootprint(level, pos) {
    let box = null
    for (let start of level.getChunk(pos.getX() >> 4, pos.getZ() >> 4).getAllStarts().values()) {
      if (!start.isValid()) continue
      let b = start.getBoundingBox()
      if (!box) box = { minX: b.minX(), maxX: b.maxX(), minZ: b.minZ(), maxZ: b.maxZ() }
      box.minX = Math.min(box.minX, b.minX())
      box.maxX = Math.max(box.maxX, b.maxX())
      box.minZ = Math.min(box.minZ, b.minZ())
      box.maxZ = Math.max(box.maxZ, b.maxZ())
    }
    return box
  }

  // Loads every chunk under a hub centred here. y = median ground height, spread = how uneven it is.
  function surveySite(level, x, z) {
    let heights = []
    for (let dx = -HUB_RADIUS; dx <= HUB_RADIUS; dx += 11) {
      for (let dz = -HUB_RADIUS; dz <= HUB_RADIUS; dz += 11) {
        level.getChunk((x + dx) >> 4, (z + dz) >> 4)
        heights.push(level.getHeight(BlcHeightmapTypes.MOTION_BLOCKING_NO_LEAVES, x + dx, z + dz))
      }
    }
    heights.sort((a, b) => a - b)
    return {
      x: x,
      z: z,
      y: Math.max(heights[heights.length >> 1], level.getSeaLevel() + 1),
      spread: heights[heights.length - 1] - heights[0],
    }
  }

  ServerEvents.loaded(event => {
    try {
      let blcData = event.server.persistentData
      if (blcData.getBoolean('ll_big_lost_city_spawn_set')) return

      let blcWorld = event.server.overworld()
      if (!blcWorld || blcWorld.getLevelData().getGameTime() > 0) return

      let blcTag = BlcTagKey.create(BlcRegistries.STRUCTURE, BlcResourceLocation.parse('big_lost_city:spawn_landmarks'))
      let blcFound = blcWorld.findNearestMapStructure(blcTag, BlockPos.ZERO, 100, false)
      let blcBox = blcFound ? landmarkFootprint(blcWorld, blcFound) : null
      let hub
      if (blcBox) {
        let reach = HUB_GAP + HUB_RADIUS
        let midX = (blcBox.minX + blcBox.maxX) >> 1
        let midZ = (blcBox.minZ + blcBox.maxZ) >> 1
        hub = [
          [midX, blcBox.maxZ + reach],
          [midX, blcBox.minZ - reach],
          [blcBox.maxX + reach, midZ],
          [blcBox.minX - reach, midZ],
        ].map(site => surveySite(blcWorld, site[0], site[1]))
          .reduce((best, site) => (site.spread < best.spread ? site : best))
      } else {
        console.warn('[Lead & Leylines] No Big Lost City landmark found within 100 chunks of origin; building Bastion Zero at the default spawn.')
        let spawn = blcWorld.getSharedSpawnPos()
        hub = surveySite(blcWorld, spawn.getX(), spawn.getZ())
      }

      event.server.runCommandSilent(`execute in minecraft:overworld positioned ${hub.x} ${hub.y} ${hub.z} run function lead_leylines:bastion_zero/build`)

      // Radius 0 keeps first joins on the plaza instead of on a hub roof. 180 = facing the Anchor.
      event.server.runCommandSilent('gamerule spawnRadius 0')
      blcWorld.setDefaultSpawnPos(new BlockPos(hub.x, hub.y, hub.z + HUB_SPAWN_OFFSET), 180.0)
      blcData.putBoolean('ll_big_lost_city_spawn_set', true)
      console.info(`[Lead & Leylines] Bastion Zero built at ${hub.x}, ${hub.y}, ${hub.z} (ground spread ${hub.spread})`)
    } catch (err) {
      console.error('[Lead & Leylines] Bastion Zero setup failed: ' + err)
    }
  })
})()
