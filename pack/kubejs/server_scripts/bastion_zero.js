// Bastion Zero, the spawn hub. On a brand-new world: finds level ground near the closest Big Lost City
// landmark, places the structure from scripts/build_bastion_zero.py, joins it to the terrain, and moves the
// Overworld spawn into its arrival hall. Runs once per save; existing saves are never built over.
// Afterwards the ward keeps hostile mobs out of the base.

(() => {
  const BzRegistries = Java.loadClass('net.minecraft.core.registries.Registries')
  const BzTagKey = Java.loadClass('net.minecraft.tags.TagKey')
  const BzResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const BzHeightmapTypes = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
  const BzMutablePos = Java.loadClass('net.minecraft.core.BlockPos$MutableBlockPos')
  const BzMob = Java.loadClass('net.minecraft.world.entity.Mob')
  const BzEnemy = Java.loadClass('net.minecraft.world.entity.monster.Enemy')
  const BzNeutral = Java.loadClass('net.minecraft.world.entity.NeutralMob')
  const BzPlayer = Java.loadClass('net.minecraft.world.entity.player.Player')
  const BzAABB = Java.loadClass('net.minecraft.world.phys.AABB')
  const BzChunkStatus = Java.loadClass('net.minecraft.world.level.chunk.status.ChunkStatus')
  const EntityJoinLevelEvent = Java.loadClass('net.neoforged.neoforge.event.entity.EntityJoinLevelEvent')

  // Must match scripts/build_bastion_zero.py.
  const HALF = 50 // structure half width
  const DEPTH = 16 // layers below the floor
  const WALL = 48 // outer wall half width
  const SPAWN_Z = 38 // arrival hall, inside the emblem

  // The ward: nothing hostile inside BASE, no wild hostile spawns inside FIELD.
  const BASE = 56
  const FIELD = 128
  const WILD_SPAWNS = ['NATURAL', 'CHUNK_GENERATION', 'PATROL', 'REINFORCEMENT', 'EVENT', 'JOCKEY']

  let ward // undefined until the first load or tick after a script reload

  // ---- site ----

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

  // True when another surface structure (village, tower, ruin) reaches into the site.
  // Only loads structure starts, which costs far less than generating the chunks.
  function siteTaken(level, site) {
    const M = HALF + 4
    for (let cx = (site.x - M - 96) >> 4; cx <= (site.x + M + 96) >> 4; cx++) {
      for (let cz = (site.z - M - 96) >> 4; cz <= (site.z + M + 96) >> 4; cz++) {
        for (let start of level.getChunk(cx, cz, BzChunkStatus.STRUCTURE_STARTS, true).getAllStarts().values()) {
          if (!start.isValid()) continue
          let b = start.getBoundingBox()
          if (b.maxY() > site.y - 6 && b.maxX() > site.x - M && b.minX() < site.x + M && b.maxZ() > site.z - M && b.minZ() < site.z + M) return true
        }
      }
    }
    return false
  }

  // Asks the terrain generator for heights on a 16-block grid, so no chunk is generated for rejected sites.
  function pickSite(level, box) {
    const STEP = 16
    const SPAN = 18 // grid cells searched each way
    const REACH = 3 // grid cells covered by the base each way (3 * 16 = 48)
    const generator = level.getChunkSource().getGenerator()
    const random = level.getChunkSource().randomState()
    const sea = level.getSeaLevel()
    const midX = (box.minX + box.maxX) >> 1
    const midZ = (box.minZ + box.maxZ) >> 1
    const heights = {}
    const height = (i, k) => {
      let key = i + ',' + k
      if (heights[key] === undefined) {
        heights[key] = generator.getBaseHeight(midX + i * STEP, midZ + k * STEP, BzHeightmapTypes.OCEAN_FLOOR_WG, level, random)
      }
      return heights[key]
    }
    let sites = []
    for (let i = -SPAN + REACH; i <= SPAN - REACH; i++) {
      for (let k = -SPAN + REACH; k <= SPAN - REACH; k++) {
        let x = midX + i * STEP
        let z = midZ + k * STEP
        if (x + HALF + 8 > box.minX && x - HALF - 8 < box.maxX && z + HALF + 8 > box.minZ && z - HALF - 8 < box.maxZ) continue
        let sample = []
        let wet = 0
        for (let dx = -REACH; dx <= REACH; dx++) {
          for (let dz = -REACH; dz <= REACH; dz++) {
            let h = height(i + dx, k + dz)
            if (h < sea) wet++
            sample.push(h)
          }
        }
        sample.sort((a, b) => a - b)
        let spread = sample[sample.length - 4] - sample[3]
        // Level ground first, then dry ground, then a view of the city.
        let score = spread + wet * 2 + Math.max(Math.abs(i), Math.abs(k)) * 0.4
        sites.push({ x: x, z: z, y: Math.max(sample[sample.length >> 1], sea + 1), spread: spread, score: score })
      }
    }
    sites.sort((a, b) => a.score - b.score)
    for (let i = 0; i < Math.min(sites.length, 60); i++) if (!siteTaken(level, sites[i])) return sites[i]
    return sites[0]
  }

  // ---- joining the base to the terrain ----

  // Hills, trees and plants go first, without block updates, so nothing pops off as an item.
  function clearSite(level, hub) {
    const air = Block.getBlock('minecraft:air').defaultBlockState()
    const pos = new BzMutablePos()
    for (let x = hub.x - HALF; x <= hub.x + HALF; x++) {
      for (let z = hub.z - HALF; z <= hub.z + HALF; z++) {
        if (Math.abs(x - hub.x) + Math.abs(z - hub.z) > 82) continue
        for (let y = level.getHeight(BzHeightmapTypes.WORLD_SURFACE, x, z); y > hub.y - 2; y--) {
          pos.set(x, y, z)
          if (!level.getBlockState(pos).isAir()) level.setBlock(pos, air, 18)
        }
        // Drain aquifers, or blocks placed into them come out waterlogged and flood the gallery.
        for (let y = hub.y - 2; y >= hub.y - DEPTH; y--) {
          pos.set(x, y, z)
          if (!level.getBlockState(pos).getFluidState().isEmpty()) level.setBlock(pos, air, 18)
        }
      }
    }
  }

  function groundY(level, x, z) {
    return level.getHeight(BzHeightmapTypes.MOTION_BLOCKING_NO_LEAVES, x, z)
  }

  function joinTerrain(level, hub) {
    const brick = Block.getBlock('kubejs:bastion_brick').defaultBlockState()
    const stair = Block.getBlock('kubejs:bastion_brick_stairs').defaultBlockState()
    const air = Block.getBlock('minecraft:air').defaultBlockState()
    const Facing = Java.loadClass('net.minecraft.world.level.block.StairBlock').FACING
    const Direction = Java.loadClass('net.minecraft.core.Direction')
    const set = (x, y, z, state) => level.setBlock(new BlockPos(x, y, z), state, 2)

    // Foundations reach down wherever the land drops away under the wall.
    for (let x = -WALL; x <= WALL; x++) {
      for (let z = -WALL; z <= WALL; z++) {
        if (Math.max(Math.abs(x), Math.abs(z)) < 44 && Math.abs(x) + Math.abs(z) < 74) continue
        let y = hub.y - DEPTH
        if (level.getBlockState(new BlockPos(hub.x + x, y, hub.z + z)).getBlock() != brick.getBlock()) continue
        for (y--; y > level.getMinBuildHeight() && !level.getBlockState(new BlockPos(hub.x + x, y, hub.z + z)).canOcclude(); y--) {
          set(hub.x + x, y, hub.z + z, brick)
        }
      }
    }

    // A causeway from the gate that climbs or drops one block per step until it meets the ground.
    let floor = hub.y
    let level3 = 0
    for (let i = 0; i < 48 && level3 < 3; i++) {
      let z = hub.z + WALL + 1 + i
      let target = groundY(level, hub.x, z) - 1
      let next = floor + Math.max(-1, Math.min(1, target - floor))
      level3 = next == target ? level3 + 1 : 0
      for (let x = hub.x - 3; x <= hub.x + 3; x++) {
        if (next < floor) set(x, floor, z, stair.setValue(Facing, Direction.NORTH))
        else if (next > floor) set(x, next, z, stair.setValue(Facing, Direction.SOUTH))
        else set(x, next, z, brick)
        let base = next < floor ? next : next > floor ? next - 1 : next - 1
        for (let y = base; y > base - 24 && !level.getBlockState(new BlockPos(x, y, z)).canOcclude(); y--) set(x, y, z, brick)
        for (let y = Math.max(next, floor) + 1; y <= Math.max(next, floor) + 6; y++) set(x, y, z, air)
      }
      floor = next
    }
  }

  // ---- first start ----

  function setWard(data) {
    ward = data.contains('ll_bastion_zero') ? data.getCompound('ll_bastion_zero') : null
    if (ward) ward = { x: ward.getInt('x'), y: ward.getInt('y'), z: ward.getInt('z') }
  }

  function buildHub(server, level) {
    let tag = BzTagKey.create(BzRegistries.STRUCTURE, BzResourceLocation.parse('big_lost_city:spawn_landmarks'))
    let found = level.findNearestMapStructure(tag, BlockPos.ZERO, 100, false)
    let box = found ? landmarkFootprint(level, found) : null
    if (!box) {
      console.warn('[Lead & Leylines] No Big Lost City landmark within 100 chunks of origin; building Bastion Zero near the default spawn.')
      let spawn = level.getSharedSpawnPos()
      box = { minX: spawn.getX(), maxX: spawn.getX(), minZ: spawn.getZ(), maxZ: spawn.getZ() }
    }
    // y is the floor block, one below the first free block.
    let hub = pickSite(level, box)
    hub.y -= 1

    // Raise the ward and move spawn before any of these chunks exist, so nothing hostile is generated here.
    let saved = server.persistentData.getCompound('ll_bastion_zero')
    saved.putInt('x', hub.x)
    saved.putInt('y', hub.y)
    saved.putInt('z', hub.z)
    server.persistentData.put('ll_bastion_zero', saved)
    setWard(server.persistentData)
    level.setDefaultSpawnPos(new BlockPos(hub.x, hub.y + 1, hub.z + SPAWN_Z), 180.0)
    // The open skylight above this single column keeps arrivals off the roof.
    server.runCommandSilent('gamerule spawnRadius 0')

    let area = `${hub.x - HALF} ${hub.z - HALF} ${hub.x + HALF} ${hub.z + HALF + 48}`
    server.runCommandSilent(`execute in minecraft:overworld run forceload add ${area}`)
    try {
      clearSite(level, hub)
      server.runCommandSilent(`execute in minecraft:overworld run place template lead_leylines:bastion_zero ${hub.x - HALF} ${hub.y - DEPTH} ${hub.z - HALF}`)
      let bell = level.getBlockState(new BlockPos(hub.x - 5, hub.y + 2, hub.z + 32))
      if (bell.getBlock() != Block.getBlock('kubejs:watch_bell')) throw 'the intake bell is missing'
      if (groundY(level, hub.x, hub.z + SPAWN_Z) !== hub.y + 1) throw 'the intake skylight is obstructed'
      joinTerrain(level, hub)
      server.runCommandSilent(`execute in minecraft:overworld positioned ${hub.x}.0 ${hub.y} ${hub.z}.0 run function lead_leylines:bastion_zero/populate`)
    } finally {
      server.runCommandSilent(`execute in minecraft:overworld run forceload remove ${area}`)
    }

    // Whatever still came loose at the edges.
    const sweep = `execute in minecraft:overworld positioned ${hub.x} ${hub.y} ${hub.z} run kill @e[type=item,distance=..90]`
    server.runCommandSilent(sweep)
    server.scheduleInTicks(100, () => server.runCommandSilent(sweep))

    server.persistentData.putBoolean('ll_first_watch', true)
    console.info(`[Lead & Leylines] Bastion Zero built at ${hub.x}, ${hub.y}, ${hub.z} (ground spread ${hub.spread})`)
  }

  ServerEvents.loaded(event => {
    let data = event.server.persistentData
    setWard(data)
    let level = event.server.overworld()
    if (data.getBoolean('ll_big_lost_city_spawn_set') || !level || level.getLevelData().getGameTime() > 0) return
    try {
      buildHub(event.server, level)
      data.putBoolean('ll_big_lost_city_spawn_set', true)
    } catch (err) {
      console.error('[Lead & Leylines] Bastion Zero setup failed: ' + err)
    }
  })

  // New players face south by default even with the world spawn angle set.
  function faceIntake(event) {
    const p = event.player
    if (!ward || !p.level.isOverworld() || !event.server.persistentData.getBoolean('ll_first_watch')) return
    if (p.getX() === ward.x + 0.5 && p.getZ() === ward.z + SPAWN_Z + 0.5 && p.getY() === ward.y + 1) {
      p.connection.teleport(p.getX(), p.getY(), p.getZ(), 180, 0)
    }
  }
  PlayerEvents.loggedIn(faceIntake)
  PlayerEvents.respawned(faceIntake)

  // Don't spend a summon charge or a pearl on an encounter the ward would erase.
  const summons = [
    'armageddon_mod:iron_remote', 'armageddon_mod:strange_coin', 'armageddon_mod:emerald_totem',
    'armageddon_mod:builder_stone', 'armageddon_mod:fiery_wither_skull', 'armageddon_mod:titan_insigna',
    'armageddon_mod:wanderers_fallen_shard', 'armageddon_mod:the_key_of_doom', 'gateways:gate_pearl',
  ]
  BlockEvents.rightClicked(event => {
    if (!ward || !event.level.isOverworld() || summons.indexOf(String(event.item.id)) < 0) return
    if (wardDistance(event.block) <= FIELD) {
      event.player.setStatusMessage(Text.gold('Beyond the ward first. Go 100 blocks past the south gate.'))
      event.cancel()
    }
  })

  // ---- the ward ----

  function wardDistance(entity) {
    return Math.max(Math.abs(entity.getX() - ward.x), Math.abs(entity.getZ() - ward.z))
  }

  function isHostile(entity) {
    // KubeJS: entity.type is the id string, entity.entityType the real type.
    if (String(entity.type).startsWith('easy_npc:')) return false
    return entity instanceof BzEnemy || String(entity.entityType.getCategory().name()) == 'MONSTER'
  }

  NativeEvents.onEvent(EntityJoinLevelEvent, event => {
    if (!ward) return
    // An exception here would stop the chunk from loading, so never let one out.
    try {
      let entity = event.getEntity()
      let level = event.getLevel()
      if (!(entity instanceof BzMob) || level.isClientSide() || String(level.dimension) != 'minecraft:overworld') return
      let far = wardDistance(entity)
      if (far > FIELD || !isHostile(entity)) return
      let type = entity.getSpawnType()
      if (far <= BASE || (type && WILD_SPAWNS.indexOf(String(type.name())) >= 0)) event.setCanceled(true)
    } catch (err) {
      console.error('[Lead & Leylines] Ward check failed: ' + err)
    }
  })

  // Whatever walks in is turned to smoke; neutral animals just calm down.
  ServerEvents.tick(event => {
    if (ward === undefined) setWard(event.server.persistentData)
    if (!ward || event.server.getTickCount() % 10 != 0) return
    let level = event.server.overworld()
    let inside = false
    for (let p of level.players) if (wardDistance(p) < BASE + 48) inside = true
    if (!inside) return
    let box = new BzAABB(ward.x - BASE, ward.y - 24, ward.z - BASE, ward.x + BASE, ward.y + 80, ward.z + BASE)
    for (let mob of level.getEntitiesOfClass(BzMob, box)) {
      if (isHostile(mob)) {
        level.sendParticles('minecraft:smoke', mob.getX(), mob.getY() + 0.8, mob.getZ(), 12, 0.3, 0.5, 0.3, 0.02)
        mob.discard()
      } else if (mob.getTarget() instanceof BzPlayer) {
        if (mob instanceof BzNeutral) mob.stopBeingAngry()
        mob.setTarget(null)
      }
    }
  })
})()
