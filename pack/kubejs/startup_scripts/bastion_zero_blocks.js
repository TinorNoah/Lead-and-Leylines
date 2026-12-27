// Building blocks of the Bastion Zero hub (scripts/build_bastion_zero.py places them).
// Textures: pack/kubejs/assets/kubejs/textures/block/<id>.png

StartupEvents.registry('block', event => {
  const T = 'kubejs:block/'
  const title = id => id.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')

  const common = (b, id, light) => {
    b.displayName(title(id)).hardness(2.5).resistance(9).requiresTool().tagBlock('minecraft:mineable/pickaxe')
    if (light) b.lightLevel(light / 15)
    return b
  }
  const cube = (id, light) => common(event.create(`kubejs:${id}`).texture(T + id), id, light)
  const faces = (id, side, top, bottom, light) =>
    common(event.create(`kubejs:${id}`), id, light)
      .textures({ particle: T + side, north: T + side, south: T + side, east: T + side, west: T + side, up: T + top, down: T + bottom })
  const pillar = id => common(event.create(`kubejs:${id}`, 'pillar').textures({ side: T + id, end: `${T + id}_top` }), id)
  const front = (id, side, light) =>
    common(event.create(`kubejs:${id}`, 'cardinal'), id, light)
      .textures({ particle: T + side, front: T + id, side: T + side, top: T + side, bottom: T + side })

  // Hull, masonry and floors
  for (const id of ['plating', 'plating_riveted', 'panel', 'panel_trim', 'vent', 'tile', 'tile_worn', 'grate', 'hazard', 'concrete', 'concrete_cracked', 'brick', 'brick_patched']) {
    cube(`bastion_${id}`)
  }
  cube('bastion_light', 15)
  cube('bastion_light_teal', 15)
  faces('bastion_crate', 'bastion_crate', 'bastion_crate_top', 'bastion_crate_top')
  pillar('bastion_girder')
  pillar('bastion_conduit')

  // Shaped sets
  const shaped = (id, type, tex) => common(event.create(`kubejs:${id}`, type).texture(T + tex), id)
  for (const m of ['brick', 'plating', 'panel']) {
    shaped(`bastion_${m}_stairs`, 'stairs', `bastion_${m}`)
    shaped(`bastion_${m}_slab`, 'slab', `bastion_${m}`)
  }
  shaped('bastion_tile_stairs', 'stairs', 'bastion_tile')
  shaped('bastion_brick_wall', 'wall', 'bastion_brick').tagBlock('minecraft:walls')

  // Instruments and furniture
  front('console_wave', 'bastion_plating', 7)
  front('console_map', 'bastion_plating', 7)
  front('console_static', 'bastion_plating', 5)
  front('server_rack', 'bastion_vent', 4)
  front('sample_drawers', 'bastion_crate')
  for (const id of ['watch_bell', 'watch_spanner', 'watch_tide']) front(id, 'bastion_plating_riveted', 8)
  front('notice_board', 'bastion_panel')
  front('chalkboard', 'bastion_panel')
  faces('specimen_tank', 'specimen_tank', 'bastion_plating_riveted', 'bastion_plating_riveted', 10)
  faces('holo_table', 'bastion_plating_riveted', 'holo_table', 'bastion_plating', 10)
  faces('desk_papers', 'bastion_panel_trim', 'desk_papers', 'bastion_panel')
  for (const c of ['tl', 'tr', 'bl', 'br']) cube(`emblem_${c}`, 4)

  // The Anchor
  cube('anchor_shard', 9)
  cube('anchor_shard_dim', 2)
  cube('rift_scar', 7)
})
