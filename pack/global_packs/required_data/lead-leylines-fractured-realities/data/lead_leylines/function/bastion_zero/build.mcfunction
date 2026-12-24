# Bastion Zero, the spawn hub. Origin = plaza centre, at the height players stand on. Faces south (+z).
# Runs once per new world from pack/kubejs/server_scripts/big_lost_city_spawn.js. To place it by hand,
# stand where the centre goes: /function lead_leylines:bastion_zero/build (replaces a 45x45 area).
# Vanilla blocks only: one unknown id stops the whole file loading. Nothing here skips a progression gate.

kill @e[tag=bastion_zero,distance=..64]

# --- Ground: clear the footprint, fill down to the terrain, lay the octagonal plaza ---
fill ~-22 ~ ~-13 ~22 ~20 ~13 air
fill ~-18 ~ ~-18 ~18 ~20 ~18 air
fill ~-13 ~ ~-22 ~13 ~20 ~22 air
fill ~-22 ~21 ~-13 ~22 ~36 ~13 air
fill ~-18 ~21 ~-18 ~18 ~36 ~18 air
fill ~-13 ~21 ~-22 ~13 ~36 ~22 air
fill ~-22 ~-14 ~-13 ~22 ~-3 ~13 tuff replace #minecraft:replaceable
fill ~-18 ~-14 ~-18 ~18 ~-3 ~18 tuff replace #minecraft:replaceable
fill ~-13 ~-14 ~-22 ~13 ~-3 ~22 tuff replace #minecraft:replaceable
fill ~-22 ~-2 ~-13 ~22 ~-2 ~13 deepslate_bricks
fill ~-18 ~-2 ~-18 ~18 ~-2 ~18 deepslate_bricks
fill ~-13 ~-2 ~-22 ~13 ~-2 ~22 deepslate_bricks
fill ~-22 ~-1 ~-13 ~22 ~-1 ~13 polished_deepslate
fill ~-18 ~-1 ~-18 ~18 ~-1 ~18 polished_deepslate
fill ~-13 ~-1 ~-22 ~13 ~-1 ~22 polished_deepslate
fill ~-11 ~-1 ~-6 ~11 ~-1 ~6 deepslate_tiles
fill ~-9 ~-1 ~-9 ~9 ~-1 ~9 deepslate_tiles
fill ~-6 ~-1 ~-11 ~6 ~-1 ~11 deepslate_tiles
fill ~-2 ~-1 ~5 ~2 ~-1 ~22 stone_bricks
fill ~-2 ~-1 ~-11 ~2 ~-1 ~-5 stone_bricks
fill ~-11 ~-1 ~-2 ~-5 ~-1 ~2 stone_bricks
fill ~5 ~-1 ~-2 ~11 ~-1 ~2 stone_bricks

# Fracture damage and overgrowth
setblock ~-1 ~-1 ~9 cracked_stone_bricks
setblock ~2 ~-1 ~14 cracked_stone_bricks
setblock ~0 ~-1 ~17 cracked_stone_bricks
setblock ~-2 ~-1 ~20 mossy_stone_bricks
setblock ~1 ~-1 ~21 mossy_stone_bricks
setblock ~-2 ~-1 ~13 mossy_stone_bricks
setblock ~2 ~-1 ~7 mossy_stone_bricks
setblock ~-8 ~-1 ~4 cracked_deepslate_tiles
setblock ~-9 ~-1 ~5 cracked_deepslate_tiles
setblock ~8 ~-1 ~-4 cracked_deepslate_tiles
setblock ~9 ~-1 ~-5 cracked_deepslate_tiles
setblock ~4 ~-1 ~9 cracked_deepslate_tiles
setblock ~-4 ~-1 ~-9 cracked_deepslate_tiles
fill ~13 ~-1 ~10 ~16 ~-1 ~13 moss_block
fill ~14 ~-1 ~14 ~15 ~-1 ~15 moss_block
fill ~-16 ~-1 ~-13 ~-13 ~-1 ~-10 moss_block
fill ~-15 ~-1 ~13 ~-12 ~-1 ~15 moss_block
fill ~11 ~-1 ~-16 ~13 ~-1 ~-13 moss_block
setblock ~14 ~ ~12 flowering_azalea
setblock ~15 ~ ~14 azalea
setblock ~13 ~ ~11 moss_carpet
setblock ~16 ~ ~12 moss_carpet
setblock ~15 ~ ~10 fern
setblock ~-15 ~ ~-12 flowering_azalea
setblock ~-13 ~ ~-11 moss_carpet
setblock ~-14 ~ ~-13 fern
setblock ~-13 ~ ~14 azalea
setblock ~-15 ~ ~15 fern
setblock ~-12 ~ ~13 moss_carpet
setblock ~12 ~ ~-15 flowering_azalea
setblock ~13 ~ ~-14 moss_carpet

# --- Six leyline veins, one colour per Reality Keystone, lit from below ---
fill ~-8 ~-2 ~ ~8 ~-2 ~ sea_lantern
fill ~-8 ~-1 ~ ~-5 ~-1 ~ cyan_stained_glass
fill ~5 ~-1 ~ ~8 ~-1 ~ purple_stained_glass
fill ~-6 ~-2 ~4 ~-4 ~-2 ~6 sea_lantern
fill ~4 ~-2 ~4 ~6 ~-2 ~6 sea_lantern
fill ~-6 ~-2 ~-6 ~-4 ~-2 ~-4 sea_lantern
fill ~4 ~-2 ~-6 ~6 ~-2 ~-4 sea_lantern
setblock ~-4 ~-1 ~4 orange_stained_glass
setblock ~-5 ~-1 ~4 orange_stained_glass
setblock ~-5 ~-1 ~5 orange_stained_glass
setblock ~-6 ~-1 ~5 orange_stained_glass
setblock ~-6 ~-1 ~6 orange_stained_glass
setblock ~4 ~-1 ~4 lime_stained_glass
setblock ~5 ~-1 ~4 lime_stained_glass
setblock ~5 ~-1 ~5 lime_stained_glass
setblock ~6 ~-1 ~5 lime_stained_glass
setblock ~6 ~-1 ~6 lime_stained_glass
setblock ~4 ~-1 ~-4 red_stained_glass
setblock ~5 ~-1 ~-4 red_stained_glass
setblock ~5 ~-1 ~-5 red_stained_glass
setblock ~6 ~-1 ~-5 red_stained_glass
setblock ~6 ~-1 ~-6 red_stained_glass
setblock ~-4 ~-1 ~-4 magenta_stained_glass
setblock ~-5 ~-1 ~-4 magenta_stained_glass
setblock ~-5 ~-1 ~-5 magenta_stained_glass
setblock ~-6 ~-1 ~-5 magenta_stained_glass
setblock ~-6 ~-1 ~-6 magenta_stained_glass

# --- Keystone pedestals: empty frames players can fill with the real Keystones ---
setblock ~-7 ~ ~7 chiseled_polished_blackstone
setblock ~7 ~ ~7 chiseled_polished_blackstone
setblock ~7 ~ ~-7 chiseled_polished_blackstone
setblock ~-7 ~ ~-7 chiseled_polished_blackstone
setblock ~-9 ~ ~ chiseled_polished_blackstone
setblock ~9 ~ ~ chiseled_polished_blackstone
setblock ~-7 ~ ~8 dark_oak_wall_sign[facing=south]{is_waxed:1b,front_text:{has_glowing_text:1b,color:"orange",messages:['""','"Keystone I"','"Bastion Core"','""']}}
setblock ~7 ~ ~8 dark_oak_wall_sign[facing=south]{is_waxed:1b,front_text:{has_glowing_text:1b,color:"lime",messages:['""','"Keystone II"','"Verdant Crown"','""']}}
setblock ~7 ~ ~-6 dark_oak_wall_sign[facing=south]{is_waxed:1b,front_text:{has_glowing_text:1b,color:"red",messages:['""','"Keystone III"','"Crucible Seal"','""']}}
setblock ~-7 ~ ~-6 dark_oak_wall_sign[facing=south]{is_waxed:1b,front_text:{has_glowing_text:1b,color:"magenta",messages:['""','"Keystone IV"','"Chromatic Prism"','""']}}
setblock ~-9 ~ ~1 dark_oak_wall_sign[facing=south]{is_waxed:1b,front_text:{has_glowing_text:1b,color:"cyan",messages:['""','"Keystone V"','"Singularity"','"Heart"']}}
setblock ~9 ~ ~1 dark_oak_wall_sign[facing=south]{is_waxed:1b,front_text:{has_glowing_text:1b,color:"purple",messages:['""','"Keystone VI"','"Apex Catalyst"','""']}}
summon glow_item_frame ~-7 ~1 ~7 {Facing:1b,Tags:["bastion_zero"]}
summon glow_item_frame ~7 ~1 ~7 {Facing:1b,Tags:["bastion_zero"]}
summon glow_item_frame ~7 ~1 ~-7 {Facing:1b,Tags:["bastion_zero"]}
summon glow_item_frame ~-7 ~1 ~-7 {Facing:1b,Tags:["bastion_zero"]}
summon glow_item_frame ~-9 ~1 ~ {Facing:1b,Tags:["bastion_zero"]}
summon glow_item_frame ~9 ~1 ~ {Facing:1b,Tags:["bastion_zero"]}

# --- The Shattered Rift Anchor ---
fill ~-3 ~ ~-4 ~3 ~ ~4 polished_blackstone_brick_slab
fill ~-4 ~ ~-3 ~4 ~ ~3 polished_blackstone_brick_slab
fill ~-3 ~ ~-3 ~3 ~ ~3 polished_blackstone_bricks
fill ~-2 ~1 ~-2 ~2 ~1 ~2 polished_blackstone_brick_slab
fill ~-1 ~1 ~-1 ~1 ~3 ~1 polished_blackstone_bricks
fill ~ ~1 ~-1 ~ ~3 ~1 chiseled_polished_blackstone
fill ~-1 ~2 ~ ~1 ~2 ~ crying_obsidian
fill ~ ~2 ~-1 ~ ~2 ~1 crying_obsidian
setblock ~1 ~3 ~-1 cracked_polished_blackstone_bricks
setblock ~-1 ~1 ~1 cracked_polished_blackstone_bricks
fill ~-1 ~4 ~ ~1 ~6 ~ polished_blackstone
fill ~ ~4 ~-1 ~ ~6 ~1 polished_blackstone
setblock ~1 ~6 ~ air
setblock ~ ~6 ~-1 polished_blackstone_wall
fill ~ ~4 ~ ~ ~9 ~ crying_obsidian
setblock ~-1 ~7 ~ polished_blackstone_wall
setblock ~ ~10 ~ amethyst_block
# The tip hangs where the blast left it
fill ~1 ~13 ~ ~1 ~15 ~ crying_obsidian
setblock ~1 ~12 ~ polished_blackstone_wall
setblock ~2 ~14 ~ polished_blackstone
setblock ~1 ~14 ~1 polished_blackstone
setblock ~1 ~16 ~ polished_blackstone_wall
# One floating shard per vein
summon block_display ~-3 ~6 ~2 {Tags:["bastion_zero"],brightness:{sky:15,block:15},block_state:{Name:"minecraft:orange_stained_glass"},transformation:{left_rotation:[0.27f,0.36f,0.18f,0.87f],right_rotation:[0f,0f,0f,1f],scale:[0.6f,1.6f,0.6f],translation:[0f,0f,0f]}}
summon block_display ~3 ~8 ~2 {Tags:["bastion_zero"],brightness:{sky:15,block:15},block_state:{Name:"minecraft:lime_stained_glass"},transformation:{left_rotation:[0.18f,-0.27f,0.36f,0.87f],right_rotation:[0f,0f,0f,1f],scale:[0.5f,1.4f,0.5f],translation:[0f,0f,0f]}}
summon block_display ~3 ~5 ~-2 {Tags:["bastion_zero"],brightness:{sky:15,block:15},block_state:{Name:"minecraft:red_stained_glass"},transformation:{left_rotation:[-0.27f,0.18f,0.36f,0.87f],right_rotation:[0f,0f,0f,1f],scale:[0.6f,1.2f,0.6f],translation:[0f,0f,0f]}}
summon block_display ~-2 ~9 ~-3 {Tags:["bastion_zero"],brightness:{sky:15,block:15},block_state:{Name:"minecraft:magenta_stained_glass"},transformation:{left_rotation:[0.36f,0.27f,-0.18f,0.87f],right_rotation:[0f,0f,0f,1f],scale:[0.5f,1.7f,0.5f],translation:[0f,0f,0f]}}
summon block_display ~-3 ~11 ~ {Tags:["bastion_zero"],brightness:{sky:15,block:15},block_state:{Name:"minecraft:cyan_stained_glass"},transformation:{left_rotation:[-0.18f,0.36f,0.27f,0.87f],right_rotation:[0f,0f,0f,1f],scale:[0.5f,1.3f,0.5f],translation:[0f,0f,0f]}}
summon block_display ~3 ~12 ~-1 {Tags:["bastion_zero"],brightness:{sky:15,block:15},block_state:{Name:"minecraft:purple_stained_glass"},transformation:{left_rotation:[0.36f,-0.18f,0.27f,0.87f],right_rotation:[0f,0f,0f,1f],scale:[0.6f,1.5f,0.6f],translation:[0f,0f,0f]}}
summon text_display ~ ~4.5 ~2.2 {alignment:"center",Tags:["bastion_zero"],text:'[{"text":"BASTION ZERO","color":"gold","bold":true},{"text":"\\nWhere seven realities collided","color":"gray","bold":false}]',transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],scale:[1.6f,1.6f,1.6f],translation:[0f,0f,0f]}}

# --- West: Forward Operating Base (Commander Vance) ---
fill ~-21 ~-1 ~-5 ~-12 ~5 ~5 deepslate_bricks hollow
fill ~-20 ~-1 ~-4 ~-13 ~-1 ~4 polished_andesite
fill ~-21 ~4 ~-5 ~-12 ~4 ~5 gray_concrete outline
fill ~-20 ~4 ~-4 ~-13 ~4 ~4 air
fill ~-20 ~5 ~-4 ~-13 ~5 ~4 smooth_stone
fill ~-12 ~ ~-1 ~-12 ~2 ~1 air
setblock ~-12 ~3 ~-2 yellow_concrete
setblock ~-12 ~3 ~-1 black_concrete
setblock ~-12 ~3 ~0 yellow_concrete
setblock ~-12 ~3 ~1 black_concrete
setblock ~-12 ~3 ~2 yellow_concrete
fill ~-12 ~1 ~-4 ~-12 ~2 ~-3 iron_bars
fill ~-12 ~1 ~3 ~-12 ~2 ~4 iron_bars
fill ~-11 ~ ~-4 ~-11 ~ ~-3 packed_mud
fill ~-11 ~ ~3 ~-11 ~ ~4 packed_mud
fill ~-10 ~ ~-4 ~-10 ~ ~-3 mud_brick_slab
fill ~-10 ~ ~3 ~-10 ~ ~4 mud_brick_slab
setblock ~-20 ~1 ~-2 target
setblock ~-20 ~1 ~0 target
setblock ~-20 ~1 ~2 target
fill ~-20 ~ ~-4 ~-19 ~ ~-4 barrel
setblock ~-20 ~1 ~-4 barrel
setblock ~-17 ~ ~-4 smithing_table
setblock ~-16 ~ ~-4 damaged_anvil[facing=north]
setblock ~-14 ~ ~-4 crafting_table
setblock ~-20 ~ ~4 furnace[facing=north]
setblock ~-19 ~ ~4 furnace[facing=north]
setblock ~-17 ~ ~4 cartography_table
setblock ~-16 ~ ~4 lectern[facing=north]
setblock ~-14 ~ ~4 barrel
setblock ~-18 ~4 ~ lantern[hanging=true]
setblock ~-14 ~4 ~-3 lantern[hanging=true]
setblock ~-14 ~4 ~3 lantern[hanging=true]
fill ~-20 ~6 ~-4 ~-20 ~8 ~-4 lightning_rod
fill ~-12 ~6 ~-5 ~-12 ~6 ~-3 deepslate_brick_wall
fill ~-12 ~6 ~3 ~-12 ~6 ~5 deepslate_brick_wall
fill ~-21 ~5 ~4 ~-19 ~5 ~5 air
setblock ~-21 ~4 ~5 cobbled_deepslate_slab
summon text_display ~-11.4 ~4.2 ~ {Rotation:[-90f,0f],alignment:"center",Tags:["bastion_zero"],text:'{"text":"FORWARD OPERATING BASE","color":"yellow"}'}

# --- East: Cracked Observatory (Archivist Lyra) ---
fill ~12 ~-1 ~-5 ~21 ~4 ~5 tuff_bricks hollow
fill ~13 ~-1 ~-4 ~20 ~-1 ~4 calcite
fill ~13 ~4 ~-4 ~20 ~4 ~4 air
fill ~12 ~4 ~-5 ~21 ~4 ~5 chiseled_tuff_bricks outline
fill ~13 ~4 ~-4 ~20 ~4 ~4 air
fill ~13 ~5 ~-4 ~20 ~5 ~4 waxed_oxidized_cut_copper
fill ~14 ~5 ~-3 ~19 ~5 ~3 air
fill ~14 ~6 ~-3 ~19 ~6 ~3 waxed_weathered_cut_copper
fill ~15 ~6 ~-2 ~18 ~6 ~2 air
fill ~15 ~7 ~-2 ~18 ~7 ~2 waxed_oxidized_cut_copper
# The crack the telescope now looks through
fill ~17 ~5 ~1 ~20 ~7 ~4 air
fill ~20 ~3 ~3 ~21 ~4 ~5 air
fill ~18 ~7 ~-2 ~18 ~7 ~0 air
setblock ~22 ~ ~4 tuff_brick_slab
setblock ~22 ~ ~2 tuff_brick_stairs[facing=west]
fill ~12 ~ ~-1 ~12 ~2 ~1 air
fill ~12 ~1 ~-3 ~12 ~2 ~-3 purple_stained_glass
fill ~12 ~1 ~3 ~12 ~2 ~3 purple_stained_glass
fill ~15 ~1 ~-5 ~18 ~2 ~-5 purple_stained_glass
fill ~14 ~ ~-4 ~14 ~3 ~-4 bookshelf
fill ~19 ~ ~-4 ~20 ~2 ~-4 bookshelf
fill ~20 ~ ~-3 ~20 ~2 ~-2 bookshelf
fill ~20 ~ ~-1 ~20 ~ ~1 bookshelf
fill ~13 ~ ~4 ~15 ~2 ~4 bookshelf
setblock ~20 ~1 ~ cobweb
setblock ~20 ~3 ~-4 cobweb
fill ~14 ~ ~-1 ~16 ~ ~1 purple_carpet
setblock ~17 ~ ~-3 lectern[facing=south]
setblock ~16 ~ ~-4 candle[candles=3,lit=true]
setblock ~19 ~1 ~1 candle[candles=2,lit=true]
setblock ~19 ~ ~1 bookshelf
setblock ~18 ~ ~2 polished_tuff
setblock ~18 ~1 ~2 polished_tuff_wall
summon block_display ~18.1 ~1.7 ~2 {Tags:["bastion_zero"],block_state:{Name:"minecraft:waxed_copper_block"},transformation:{left_rotation:[-0.38f,0f,0f,0.92f],right_rotation:[0f,0f,0f,1f],scale:[0.7f,0.7f,3.2f],translation:[-0.35f,0f,-0.8f]}}
setblock ~13 ~3 ~-3 lantern
setblock ~13 ~3 ~-4 tuff_brick_slab[type=top]
setblock ~13 ~2 ~-3 tuff_brick_wall
fill ~13 ~ ~-3 ~13 ~1 ~-3 tuff_brick_wall
summon text_display ~11.4 ~4.2 ~ {Rotation:[90f,0f],alignment:"center",Tags:["bastion_zero"],text:'{"text":"CRACKED OBSERVATORY","color":"light_purple"}'}

# --- North: Containment Wing (Dr. Aris Solis) ---
fill ~-6 ~-1 ~-21 ~6 ~5 ~-12 white_concrete hollow
fill ~-5 ~-1 ~-20 ~5 ~-1 ~-13 light_gray_concrete
fill ~-6 ~4 ~-21 ~6 ~4 ~-12 cyan_concrete outline
fill ~-5 ~4 ~-20 ~5 ~4 ~-13 air
fill ~-1 ~ ~-12 ~1 ~2 ~-12 air
fill ~-5 ~1 ~-12 ~-3 ~2 ~-12 light_blue_stained_glass
fill ~3 ~1 ~-12 ~5 ~2 ~-12 light_blue_stained_glass
fill ~-5 ~ ~-20 ~5 ~3 ~-20 gray_concrete
fill ~-4 ~ ~-20 ~-4 ~2 ~-20 moss_block
fill ~0 ~ ~-20 ~0 ~2 ~-20 amethyst_block
fill ~4 ~ ~-20 ~4 ~2 ~-20 sculk
fill ~-5 ~ ~-19 ~-5 ~3 ~-19 light_gray_concrete
fill ~-3 ~ ~-19 ~-1 ~3 ~-19 light_gray_concrete
fill ~1 ~ ~-19 ~3 ~3 ~-19 light_gray_concrete
fill ~5 ~ ~-19 ~5 ~3 ~-19 light_gray_concrete
fill ~-4 ~ ~-19 ~-4 ~2 ~-19 lime_stained_glass
fill ~0 ~ ~-19 ~0 ~2 ~-19 magenta_stained_glass
# Pod three did not hold
setblock ~4 ~2 ~-19 cyan_stained_glass
setblock ~4 ~ ~-19 sculk
setblock ~4 ~-1 ~-18 sculk
setblock ~3 ~-1 ~-18 sculk
setblock ~4 ~-1 ~-17 sculk
setblock ~5 ~-1 ~-17 sculk
setblock ~-4 ~3 ~-19 waxed_copper_bulb[lit=true]
setblock ~0 ~3 ~-19 waxed_copper_bulb[lit=true]
setblock ~4 ~3 ~-19 waxed_copper_bulb
fill ~-3 ~5 ~-16 ~-3 ~5 ~-15 sea_lantern
fill ~3 ~5 ~-16 ~3 ~5 ~-15 sea_lantern
fill ~-5 ~ ~-17 ~-5 ~ ~-14 smooth_stone
setblock ~-5 ~1 ~-17 observer[facing=east]
setblock ~-5 ~1 ~-15 observer[facing=east]
setblock ~-5 ~1 ~-14 potted_warped_fungus
fill ~5 ~ ~-15 ~5 ~ ~-14 smooth_stone
setblock ~5 ~1 ~-14 observer[facing=west]
setblock ~5 ~1 ~-15 potted_blue_orchid
fill ~-4 ~6 ~-19 ~-4 ~8 ~-19 lightning_rod
setblock ~4 ~6 ~-14 light_gray_concrete
setblock ~4 ~6 ~-15 iron_trapdoor
summon text_display ~ ~4.2 ~-11.4 {alignment:"center",Tags:["bastion_zero"],text:'{"text":"CONTAINMENT WING","color":"aqua"}'}

# --- Broken perimeter wall, lamps and the south gate ---
fill ~-13 ~ ~22 ~-6 ~ ~22 cobbled_deepslate_wall
fill ~7 ~ ~22 ~13 ~ ~22 cobbled_deepslate_wall
fill ~-13 ~ ~-22 ~-8 ~ ~-22 cobbled_deepslate_wall
fill ~9 ~ ~-22 ~13 ~ ~-22 cobbled_deepslate_wall
fill ~-18 ~ ~14 ~-18 ~ ~18 cobbled_deepslate_wall
fill ~18 ~ ~15 ~18 ~ ~18 cobbled_deepslate_wall
fill ~-18 ~ ~-18 ~-18 ~ ~-15 cobbled_deepslate_wall
fill ~18 ~ ~-18 ~18 ~ ~-14 cobbled_deepslate_wall
fill ~-17 ~ ~18 ~-14 ~ ~18 cobbled_deepslate_wall
fill ~14 ~ ~18 ~16 ~ ~18 cobbled_deepslate_wall
fill ~-16 ~ ~-18 ~-14 ~ ~-18 cobbled_deepslate_wall
fill ~14 ~ ~-18 ~17 ~ ~-18 cobbled_deepslate_wall
fill ~-22 ~ ~8 ~-22 ~ ~13 cobbled_deepslate_wall
fill ~22 ~ ~7 ~22 ~ ~12 cobbled_deepslate_wall
fill ~-22 ~ ~-13 ~-22 ~ ~-7 cobbled_deepslate_wall
fill ~22 ~ ~-12 ~22 ~ ~-8 cobbled_deepslate_wall
fill ~-11 ~ ~11 ~-11 ~2 ~11 deepslate_brick_wall
fill ~11 ~ ~11 ~11 ~2 ~11 deepslate_brick_wall
fill ~-11 ~ ~-11 ~-11 ~2 ~-11 deepslate_brick_wall
fill ~11 ~ ~-11 ~11 ~2 ~-11 deepslate_brick_wall
setblock ~-11 ~3 ~11 lantern
setblock ~11 ~3 ~11 lantern
setblock ~-11 ~3 ~-11 lantern
setblock ~11 ~3 ~-11 lantern
fill ~-5 ~ ~20 ~-4 ~5 ~21 deepslate_bricks
fill ~4 ~ ~20 ~5 ~3 ~21 deepslate_bricks
fill ~-3 ~5 ~20 ~-1 ~5 ~21 deepslate_tiles
setblock ~-1 ~5 ~21 deepslate_tile_slab[type=top]
setblock ~-4 ~6 ~20 deepslate_brick_wall
setblock ~5 ~4 ~21 deepslate_brick_slab
setblock ~4 ~3 ~20 cracked_deepslate_bricks
setblock ~-3 ~4 ~20 lantern[hanging=true]
setblock ~3 ~ ~19 cracked_deepslate_bricks
setblock ~6 ~ ~19 deepslate_brick_slab

# Steps down from the gate. They only fill air, so they stop where they meet the ground.
fill ~-2 ~ ~23 ~2 ~3 ~25 air
fill ~-2 ~-1 ~23 ~2 ~-1 ~23 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-2 ~23 ~2 ~-4 ~23 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-2 ~24 ~2 ~-2 ~24 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-3 ~24 ~2 ~-5 ~24 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-3 ~25 ~2 ~-3 ~25 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-4 ~25 ~2 ~-6 ~25 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-4 ~26 ~2 ~-4 ~26 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-5 ~26 ~2 ~-7 ~26 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-5 ~27 ~2 ~-5 ~27 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-6 ~27 ~2 ~-8 ~27 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-6 ~28 ~2 ~-6 ~28 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-7 ~28 ~2 ~-9 ~28 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-7 ~29 ~2 ~-7 ~29 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-8 ~29 ~2 ~-10 ~29 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-8 ~30 ~2 ~-8 ~30 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-9 ~30 ~2 ~-11 ~30 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-9 ~31 ~2 ~-9 ~31 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-10 ~31 ~2 ~-12 ~31 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-10 ~32 ~2 ~-10 ~32 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-11 ~32 ~2 ~-13 ~32 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-11 ~33 ~2 ~-11 ~33 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-12 ~33 ~2 ~-14 ~33 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-12 ~34 ~2 ~-12 ~34 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-13 ~34 ~2 ~-15 ~34 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-13 ~35 ~2 ~-13 ~35 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-14 ~35 ~2 ~-16 ~35 tuff_bricks replace #minecraft:replaceable
fill ~-2 ~-14 ~36 ~2 ~-14 ~36 stone_brick_stairs[facing=north] replace #minecraft:replaceable
fill ~-2 ~-15 ~36 ~2 ~-17 ~36 tuff_bricks replace #minecraft:replaceable

# --- Liaisons. Fixed UUIDs, so rebuilding replaces them instead of adding a second set ---
easy_npc preset import data easy_npc:preset/humanoid/commander_vance.npc.snbt ~-15 ~ ~ ba5710e0-0000-4000-8000-000000000001
easy_npc preset import data easy_npc:preset/humanoid_slim/archivist_lyra.npc.snbt ~15 ~0.07 ~ ba5710e0-0000-4000-8000-000000000002
easy_npc preset import data easy_npc:preset/humanoid/warden_kael.npc.snbt ~ ~1 ~3 ba5710e0-0000-4000-8000-000000000003
easy_npc preset import data easy_npc:preset/humanoid/dr_aris_solis.npc.snbt ~ ~ ~-15 ba5710e0-0000-4000-8000-000000000004

# Flowers and saplings that popped off while clearing
kill @e[type=item,distance=..64,nbt={Age:0s}]
