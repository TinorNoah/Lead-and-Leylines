// Sets the Overworld default spawn point beside the nearest Big Lost City landmark
// on initial world creation/load, once per save.

(() => {
  const BlcRegistries = Java.loadClass('net.minecraft.core.registries.Registries')
  const BlcTagKey = Java.loadClass('net.minecraft.tags.TagKey')
  const BlcResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const BlcHeightmapTypes = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')

  ServerEvents.loaded(event => {
    try {
      let blcData = event.server.persistentData
      if (blcData.getBoolean('ll_big_lost_city_spawn_set')) return

      let blcWorld = event.server.overworld()
      if (!blcWorld) return

      let blcTag = BlcTagKey.create(BlcRegistries.STRUCTURE, BlcResourceLocation.parse('big_lost_city:spawn_landmarks'))
      let blcFound = blcWorld.findNearestMapStructure(blcTag, BlockPos.ZERO, 100, false)
      if (!blcFound) {
        console.warn('[Lead & Leylines] No Big Lost City landmark found within 100 chunks of origin; keeping default world spawn.')
        return
      }

      // Offset 24 blocks south so players spawn on open terrain beside the ruin rather than inside walls.
      let blcX = blcFound.getX()
      let blcZ = blcFound.getZ() + 24
      blcWorld.getChunk(blcX >> 4, blcZ >> 4)
      let blcY = blcWorld.getHeight(BlcHeightmapTypes.MOTION_BLOCKING_NO_LEAVES, blcX, blcZ)
      let blcMinY = blcWorld.getSeaLevel() + 1
      if (blcY < blcMinY) blcY = blcMinY

      let blcSpawn = new BlockPos(blcX, blcY, blcZ)
      blcWorld.setDefaultSpawnPos(blcSpawn, 0.0)
      blcData.putBoolean('ll_big_lost_city_spawn_set', true)
      console.info('[Lead & Leylines] World spawn set beside Big Lost City landmark at ' + blcSpawn.getX() + ', ' + blcSpawn.getY() + ', ' + blcSpawn.getZ() + ' (structure center ' + blcFound.getX() + ', ' + blcFound.getZ() + ')')
    } catch (err) {
      console.error('[Lead & Leylines] Big Lost City spawn locator failed: ' + err)
    }
  })
})()
