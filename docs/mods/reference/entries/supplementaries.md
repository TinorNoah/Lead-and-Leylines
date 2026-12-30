+++
path = "mods/supplementaries.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-29
gaps = []
+++

# Supplementaries

Supplementaries (`supplementaries`, `supplementaries-1.21.1-4.1.8-neoforge.jar`, `both` sides, Supplementaries Team License v.1.6, authors `MehVahdJukaar, Plantkillable`) adds **545** runtime-indexed entries (`46` blocks, `2` effects, `3` enchantments, `4` entities, `12` non-mob entities, `476` items including `226` dynamic wood-type compat items generated via Moonlight Lib, and `2` worldgen structures).

## In this pack

- **Build:** `supplementaries-1.21.1-4.1.8-neoforge.jar` (`both` sides; `pack/mods/supplementaries.pw.toml`).
- **Stale doc note:** `docs/mods/content.md:20` still lists `supplementaries-1.21.1-3.9.9-neoforge.jar` instead of `4.1.8`.
- **Pack config (`pack/config/supplementaries-client.toml`):** Sets `[general].configs_button = false` (hides the Supplementaries config button on the main menu; settings stay reachable via the Mods list). No `pack/config/supplementaries-common.toml` override is shipped.
- **Structure spacing drift:** Jar `structure_set` JSONs and generated Cristel Lib `structure_placement_config.json5` define `galleons` at `spacing 31 / separation 19` (`salt 121047156`) and `road_signs` at `spacing 19 / separation 10` (`salt 431041526`), whereas runtime `supplementaries.tsv` records `galleons spacing 62/38` and `road_signs spacing 38/20` (exact 2× scaling from another pack config/mod).

## Creatures and NPCs

### Mobs, merchants, and stands (`4` `entity` rows)

| Name | ID | Runtime obtain / spawn |
| --- | --- | --- |
| Cannonball | `supplementaries:cannonball` | placed in supplementaries:galleon/galleon, supplementaries:galleon/hull_back02, supplementaries:galleon/hull_front02 |
| Hat Stand | `supplementaries:hat_stand` | — |
| Plunderer | `supplementaries:plunderer` | — |
| Red Merchant | `supplementaries:red_merchant` | — |

### Projectiles, contraptions, and misc entities (`12` `entity-other` rows)

| Name | ID | Notes |
| --- | --- | --- |
| entity.supplementaries.bomb | `supplementaries:bomb` | — |
| Brick Projectile | `supplementaries:brick_projectile` | — |
| Cannon Boat | `supplementaries:cannon_boat` | — |
| Minecart with Dispenser | `supplementaries:dispenser_minecart` | — |
| Falling Ash | `supplementaries:falling_ash` | — |
| entity.supplementaries.falling_sack | `supplementaries:falling_sack` | — |
| Falling Urn | `supplementaries:falling_urn` | — |
| entity.supplementaries.pearl_marker | `supplementaries:pearl_marker` | — |
| Pigñata | `supplementaries:pignata` | — |
| Rope Arrow | `supplementaries:rope_arrow` | — |
| Slimeball Projectile | `supplementaries:slimeball_projectile` | — |
| Slingshot Projectile | `supplementaries:slingshot_projectile` | — |

## Dimensions, biomes and structures

### Structures (`2` `structure` rows)

Both structures are toggleable and configurable via Cristel Lib (`cristellib/supplementaries/structure_toggle_config.json5` and `structure_placement_config.json5`, both enabled by default).

- `supplementaries:galleon` — Jar `structure_set`: `supplementaries:random_spread_with_exclusion` (`spacing 31`, `separation 19`, `salt 121047156`, exclusion zones `16` chunks from `minecraft:villages` and `5` from `minecraft:ocean_monuments`). Runtime TSV: `spacing 62/38` across 16 ocean/sea biomes.
- `supplementaries:road_sign` — Jar `structure_set`: `minecraft:random_spread` (`spacing 19`, `separation 10`, `salt 431041526`, exclusion zone `10` chunks from `minecraft:villages`). Runtime TSV: `spacing 38/20` across 297 biomes.

## Abilities and progression

### Status effects (`2` `effect` rows)

| Name | ID | Effect |
| --- | --- | --- |
| Flammable | `supplementaries:flammable` | Increases on-fire duration and spreads fire as you walk. |
| Overencumbered | `supplementaries:overencumbered` | Prevents sprinting; higher levels reduce jump height and walking speed. |

### Enchantments (`3` `enchantment` rows)

| Name | ID | Behaviour |
| --- | --- | --- |
| Carousel | `supplementaries:carousel` | On `#supplementaries:enchantable/selectable_container`: Quivers move to the next arrow after each shot; Lunch Baskets move to the next food when switched to. |
| Stasis | `supplementaries:stasis` | On `#supplementaries:enchantable/stasis`: Slingshot projectiles ignore gravity. |
| Whimsy | `supplementaries:whimsy` | On `#supplementaries:enchantable/selectable_container`: Quivers pick a random arrow after each shot; Lunch Baskets pick a random food when switched to. |

*(Note: lang keys `enchantment.supplementaries.lumisene_fire_aspect` and `lumisene_flame` exist in the jar, but only `carousel`, `stasis`, and `whimsy` ship `data/supplementaries/enchantment/*.json` definitions.)*

## Items and gear

### Core & decorative blocks without standalone item rows (`46` `block` rows)

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Basalt | `supplementaries:ashen_basalt` | — |
| Blaze Rod | `supplementaries:blaze_rod` | — |
| block.supplementaries.block_generator | `supplementaries:block_generator` | — |
| Book Pile | `supplementaries:book_pile` | — |
| Book Pile | `supplementaries:book_pile_horizontal` | — |
| Breeze Rod | `supplementaries:breeze_rod` | — |
| block.supplementaries.bunting_wall_black | `supplementaries:bunting_wall_black` | — |
| block.supplementaries.bunting_wall_blue | `supplementaries:bunting_wall_blue` | — |
| block.supplementaries.bunting_wall_brown | `supplementaries:bunting_wall_brown` | — |
| block.supplementaries.bunting_wall_cyan | `supplementaries:bunting_wall_cyan` | — |
| block.supplementaries.bunting_wall_gray | `supplementaries:bunting_wall_gray` | — |
| block.supplementaries.bunting_wall_green | `supplementaries:bunting_wall_green` | — |
| block.supplementaries.bunting_wall_light_blue | `supplementaries:bunting_wall_light_blue` | — |
| block.supplementaries.bunting_wall_light_gray | `supplementaries:bunting_wall_light_gray` | — |
| block.supplementaries.bunting_wall_lime | `supplementaries:bunting_wall_lime` | — |
| block.supplementaries.bunting_wall_magenta | `supplementaries:bunting_wall_magenta` | — |
| block.supplementaries.bunting_wall_orange | `supplementaries:bunting_wall_orange` | — |
| block.supplementaries.bunting_wall_pink | `supplementaries:bunting_wall_pink` | — |
| block.supplementaries.bunting_wall_purple | `supplementaries:bunting_wall_purple` | — |
| block.supplementaries.bunting_wall_red | `supplementaries:bunting_wall_red` | — |
| block.supplementaries.bunting_wall_white | `supplementaries:bunting_wall_white` | — |
| block.supplementaries.bunting_wall_yellow | `supplementaries:bunting_wall_yellow` | — |
| block.supplementaries.confetti_litter | `supplementaries:confetti_litter` | — |
| Enderman Head | `supplementaries:enderman_wall_head` | — |
| Gunpowder | `supplementaries:gunpowder` | — |
| Lumisene | `supplementaries:lumisene` | recipe create:mixing×1 [supplementaries:integration/lumisene_mixing] |
| block.supplementaries.moving_pulley_block | `supplementaries:moving_pulley_block` | — |
| block.supplementaries.moving_slidy_block | `supplementaries:moving_slidy_block` | — |
| block.supplementaries.moving_slidy_block_source | `supplementaries:moving_slidy_block_source` | — |
| Pigñata Anchor | `supplementaries:pignata_anchor` | — |
| Potted Flax | `supplementaries:potted_flax` | — |
| block.supplementaries.rope_buntings | `supplementaries:rope_buntings` | — |
| Roped Post | `supplementaries:rope_knot` | — |
| block.supplementaries.rope_tomatoes | `supplementaries:rope_tomatoes` | — |
| Sconce | `supplementaries:sconce_wall` | — |
| Glowlight Sconce | `supplementaries:sconce_wall_glow` | — |
| Cupric Sconce | `supplementaries:sconce_wall_green` | — |
| Soul Sconce | `supplementaries:sconce_wall_soul` | — |
| Spider Head | `supplementaries:spider_wall_head` | — |
| Spring Launcher Arm | `supplementaries:spring_launcher_arm` | — |
| Spring Launcher | `supplementaries:spring_launcher_head` | — |
| Stick | `supplementaries:stick` | — |
| block.supplementaries.stick_tomatoes | `supplementaries:stick_tomatoes` | — |
| 0 | `supplementaries:structure_temp` | — |
| Way Sign | `supplementaries:way_sign` | — |
| block.supplementaries.way_sign_wall | `supplementaries:way_sign_wall` | — |

### Plain Supplementaries items (218 rows)

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Altimeter | `supplementaries:altimeter` | recipe crafting_shaped×1 [supplementaries:altimeter] |
| Antique Ink | `supplementaries:antique_ink` | recipe spectrum:titration_barrel×1 [spectrum:mod_integration/supplementaries/titration_barrel/antique_ink]; loot supp... |
| Ash | `supplementaries:ash` | mined supplementaries:ash; loot supplementaries:loot/urn_loot/common, supplementaries:loot/urn_loot/uncommon |
| Ash Brick | `supplementaries:ash_brick` | recipe ars_unification:cut×1, farmersdelight:cutting×1, smelting×2 [ars_unification:cut/supplementaries/integration/a... |
| Ash Bricks | `supplementaries:ash_bricks` | recipe crafting_shaped×1 [supplementaries:ash_bricks]; mined supplementaries:ash_bricks |
| Ash Brick Slab | `supplementaries:ash_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:ash_brick_slab (+1)]; mined supplementaries:ash_bricks_slab |
| Ash Brick Stairs | `supplementaries:ash_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:ash_brick_stairs (+1)]; mined supplementaries:ash_bricks_st... |
| Ash Brick Wall | `supplementaries:ash_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:ash_brick_wall (+1)]; mined supplementaries:ash_bricks_wall |
| Awning | `supplementaries:awning` | recipe crafting_shaped×1 [supplementaries:awnings/awning]; mined supplementaries:awning |
| Black Awning | `supplementaries:awning_black` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_black]; mined supplementaries:awning_black |
| Blue Awning | `supplementaries:awning_blue` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_blue]; mined supplementaries:awning_blue |
| Brown Awning | `supplementaries:awning_brown` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_brown]; mined supplementaries:awning_brown |
| Cyan Awning | `supplementaries:awning_cyan` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_cyan]; mined supplementaries:awning_cyan |
| Gray Awning | `supplementaries:awning_gray` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_gray]; mined supplementaries:awning_gray |
| Green Awning | `supplementaries:awning_green` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_green]; mined supplementaries:awning_green |
| Light Blue Awning | `supplementaries:awning_light_blue` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_light_blue]; mined supplementaries:awning_light_blue |
| Light Gray Awning | `supplementaries:awning_light_gray` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_light_gray]; mined supplementaries:awning_light_gray |
| Lime Awning | `supplementaries:awning_lime` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_lime]; mined supplementaries:awning_lime |
| Magenta Awning | `supplementaries:awning_magenta` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_magenta]; mined supplementaries:awning_magenta |
| Orange Awning | `supplementaries:awning_orange` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_orange]; mined supplementaries:awning_orange |
| Pink Awning | `supplementaries:awning_pink` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_pink]; mined supplementaries:awning_pink |
| Purple Awning | `supplementaries:awning_purple` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_purple]; mined supplementaries:awning_purple |
| Red Awning | `supplementaries:awning_red` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_red]; mined supplementaries:awning_red |
| White Awning | `supplementaries:awning_white` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_white]; mined supplementaries:awning_white |
| Yellow Awning | `supplementaries:awning_yellow` | recipe crafting_shapeless×1 [supplementaries:awnings/awning_yellow]; mined supplementaries:awning_yellow |
| Bamboo Spikes | `supplementaries:bamboo_spikes` | recipe crafting_shaped×1, crafting_shapeless×1, create:splashing×1 [supplementaries:bamboo_spikes (+2)]; loot supplem... |
| item.supplementaries.bamboo_spikes_tipped.effect.poison | `supplementaries:bamboo_spikes_tipped` | loot supplementaries:inject/temple_spikes |
| Barnacles | `supplementaries:barnacles` | mined supplementaries:barnacles |
| Bellows | `supplementaries:bellows` | recipe crafting_shaped×1 [supplementaries:bellows]; mined supplementaries:bellows |
| Blackboard | `supplementaries:blackboard` | recipe crafting_shaped×1, crafting_shapeless×1, create:splashing×1 [create:splashing/supplementaries/blackboard (+2)]... |
| Blackstone Lamp | `supplementaries:blackstone_lamp` | recipe crafting_shaped×1 [supplementaries:blackstone_lamp]; mined supplementaries:blackstone_lamp |
| Blackstone Tiles | `supplementaries:blackstone_tile` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:blackstone_tile (+1)]; mined supplementaries:blackstone_tile |
| Blackstone Tile Slab | `supplementaries:blackstone_tile_slab` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:blackstone_tile_slab (+1)]; mined supplementaries:blackston... |
| Blackstone Tile Stairs | `supplementaries:blackstone_tile_stairs` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:blackstone_tile_stairs (+1)]; mined supplementaries:blackst... |
| Blackstone Tile Wall | `supplementaries:blackstone_tile_wall` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:blackstone_tile_wall (+1)]; mined supplementaries:blackston... |
| Smithing Template | `supplementaries:blast_armor_trim_smithing_template` | recipe crafting_shaped×1 [supplementaries:blast_armor_trim_smithing_template]; loot supplementaries:loot/galleon/safe |
| Bomb | `supplementaries:bomb` | recipe crafting_shaped×1 [supplementaries:bomb]; loot supplementaries:inject/fortress_bomb, supplementaries:inject/mi... |
| Blue Bomb | `supplementaries:bomb_blue` | loot supplementaries:inject/dungeon_blue_bomb, supplementaries:inject/fortress_blue_bomb, supplementaries:inject/mine... |
| Bubble Block | `supplementaries:bubble_block` | — |
| Bubble Blower | `supplementaries:bubble_blower` | recipe crafting_shaped×1, supplementaries:add_charges×1 [supplementaries:bubble_blower (+1)] |
| Black Bunting | `supplementaries:bunting_black` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_black (+1)]; mined supplementaries:b... |
| Blue Bunting | `supplementaries:bunting_blue` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_blue (+1)]; mined supplementaries:bu... |
| Brown Bunting | `supplementaries:bunting_brown` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_brown (+1)]; mined supplementaries:b... |
| Cyan Bunting | `supplementaries:bunting_cyan` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_cyan (+1)]; mined supplementaries:bu... |
| Gray Bunting | `supplementaries:bunting_gray` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_gray (+1)]; mined supplementaries:bu... |
| Green Bunting | `supplementaries:bunting_green` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_green (+1)]; mined supplementaries:b... |
| Light Blue Bunting | `supplementaries:bunting_light_blue` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_light_blue (+1)]; mined supplementar... |
| Light Gray Bunting | `supplementaries:bunting_light_gray` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_light_gray (+1)]; mined supplementar... |
| Lime Bunting | `supplementaries:bunting_lime` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_lime (+1)]; mined supplementaries:bu... |
| Magenta Bunting | `supplementaries:bunting_magenta` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_magenta (+1)]; mined supplementaries... |
| Orange Bunting | `supplementaries:bunting_orange` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_orange (+1)]; mined supplementaries:... |
| Pink Bunting | `supplementaries:bunting_pink` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_pink (+1)]; mined supplementaries:bu... |
| Purple Bunting | `supplementaries:bunting_purple` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_purple (+1)]; mined supplementaries:... |
| Red Bunting | `supplementaries:bunting_red` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_red (+1)]; mined supplementaries:bun... |
| White Bunting | `supplementaries:bunting_white` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_white (+1)]; mined supplementaries:b... |
| Yellow Bunting | `supplementaries:bunting_yellow` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:buntings/bunting_yellow (+1)]; mined supplementaries:... |
| Cage | `supplementaries:cage` | recipe crafting_shaped×1 [supplementaries:cage] |
| Candle Holder | `supplementaries:candle_holder` | recipe crafting_shaped×1 [supplementaries:candle_holders/candle_holder]; mined supplementaries:candle_holder |
| Black Candle Holder | `supplementaries:candle_holder_black` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_black (+1)]; mined suppl... |
| Blue Candle Holder | `supplementaries:candle_holder_blue` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_blue (+1)]; mined supple... |
| Brown Candle Holder | `supplementaries:candle_holder_brown` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_brown (+1)]; mined suppl... |
| Cyan Candle Holder | `supplementaries:candle_holder_cyan` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_cyan (+1)]; mined supple... |
| Gray Candle Holder | `supplementaries:candle_holder_gray` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_gray (+1)]; mined supple... |
| Green Candle Holder | `supplementaries:candle_holder_green` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_green (+1)]; mined suppl... |
| Light Blue Candle Holder | `supplementaries:candle_holder_light_blue` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_light_blue (+1)]; mined ... |
| Light Gray Candle Holder | `supplementaries:candle_holder_light_gray` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_light_gray (+1)]; mined ... |
| Lime Candle Holder | `supplementaries:candle_holder_lime` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_lime (+1)]; mined supple... |
| Magenta Candle Holder | `supplementaries:candle_holder_magenta` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_magenta (+1)]; mined sup... |
| Orange Candle Holder | `supplementaries:candle_holder_orange` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_orange (+1)]; mined supp... |
| Pink Candle Holder | `supplementaries:candle_holder_pink` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_pink (+1)]; mined supple... |
| Purple Candle Holder | `supplementaries:candle_holder_purple` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_purple (+1)]; mined supp... |
| Red Candle Holder | `supplementaries:candle_holder_red` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_red (+1)]; mined supplem... |
| White Candle Holder | `supplementaries:candle_holder_white` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_white (+1)]; mined suppl... |
| Yellow Candle Holder | `supplementaries:candle_holder_yellow` | recipe crafting_shaped×1, crafting_shapeless×1 [supplementaries:candle_holders/candle_holder_yellow (+1)]; mined supp... |
| Candy | `supplementaries:candy` | recipe crafting_shapeless×1 [supplementaries:candy]; loot supplementaries:loot/galleon/chest |
| Cannon | `supplementaries:cannon` | recipe ars_unification:cut×2, crafting_shaped×2, farmersdelight:cutting×2 [ars_unification:cut/supplementaries/integr... |
| item.supplementaries.cannon_boat_acacia | `supplementaries:cannon_boat_acacia` | recipe crafting_shapeless×1 [supplementaries:cannon_boat_acacia] |
| item.supplementaries.cannon_boat_birch | `supplementaries:cannon_boat_birch` | recipe crafting_shapeless×1 [supplementaries:cannon_boat_birch] |
| item.supplementaries.cannon_boat_cherry | `supplementaries:cannon_boat_cherry` | recipe crafting_shapeless×1 [supplementaries:cannon_boat_cherry] |
| item.supplementaries.cannon_boat_dark_oak | `supplementaries:cannon_boat_dark_oak` | recipe crafting_shapeless×1 [supplementaries:cannon_boat_dark_oak/minecraft/dark_oak] |
| item.supplementaries.cannon_boat_jungle | `supplementaries:cannon_boat_jungle` | recipe crafting_shapeless×1 [supplementaries:cannon_boat_jungle] |
| item.supplementaries.cannon_boat_mangrove | `supplementaries:cannon_boat_mangrove` | — |
| item.supplementaries.cannon_boat_oak | `supplementaries:cannon_boat_oak` | recipe crafting_shapeless×1 [supplementaries:cannon_boat_oak] |
| item.supplementaries.cannon_boat_spruce | `supplementaries:cannon_boat_spruce` | recipe crafting_shapeless×1 [supplementaries:cannon_boat_spruce] |
| Bamboo Raft with Cannon | `supplementaries:cannon_raft_bamboo` | recipe crafting_shapeless×1 [supplementaries:cannon_raft_bamboo] |
| Cannonball | `supplementaries:cannonball` | recipe crafting_shaped×1 [supplementaries:cannonball_2]; mined supplementaries:cannonball; loot supplementaries:loot/... |
| Checker Block | `supplementaries:checker_block` | recipe crafting_shaped×1 [supplementaries:checker]; mined supplementaries:checker_block |
| Checker Slab | `supplementaries:checker_slab` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:checker_slab (+1)]; mined supplementaries:checker_slab |
| Clock Block | `supplementaries:clock_block` | recipe crafting_shaped×1 [supplementaries:clock_block]; mined supplementaries:clock_block |
| Cog Block | `supplementaries:cog_block` | recipe crafting_shaped×1 [supplementaries:cog_block]; mined supplementaries:cog_block |
| Confetti Popper | `supplementaries:confetti_popper` | recipe crafting_shaped×1 [supplementaries:confetti_popper] |
| Crank | `supplementaries:crank` | recipe crafting_shaped×1 [supplementaries:crank]; mined supplementaries:crank |
| Crystal Display | `supplementaries:crystal_display` | recipe crafting_shaped×1 [supplementaries:crystal_display]; mined supplementaries:crystal_display |
| Daub | `supplementaries:daub` | recipe crafting_shaped×1 [supplementaries:daub]; mined supplementaries:daub |
| Wattle and Daub Brace | `supplementaries:daub_brace` | recipe crafting_shaped×1 [supplementaries:daub_brace]; mined supplementaries:daub_brace |
| Wattle and Daub Cross Brace | `supplementaries:daub_cross_brace` | recipe crafting_shaped×1 [supplementaries:daub_cross_brace]; mined supplementaries:daub_cross_brace |
| Wattle and Daub Frame | `supplementaries:daub_frame` | recipe crafting_shaped×1 [supplementaries:daub_frame]; mined supplementaries:daub_frame |
| Deepslate Lamp | `supplementaries:deepslate_lamp` | recipe crafting_shaped×1 [supplementaries:deepslate_lamp]; mined supplementaries:deepslate_lamp |
| Minecart with Dispenser | `supplementaries:dispenser_minecart` | recipe crafting_shapeless×1 [supplementaries:dispenser_minecart] |
| Doormat | `supplementaries:doormat` | recipe crafting_shaped×1 [supplementaries:doormat_2]; mined supplementaries:doormat |
| Banner Pattern | `supplementaries:dragon_banner_pattern` | recipe crafting_shapeless×1 [supplementaries:dragon_banner_pattern] |
| End Stone Lamp | `supplementaries:end_stone_lamp` | recipe crafting_shaped×1 [supplementaries:end_stone_lamp]; mined supplementaries:end_stone_lamp |
| Enderman Head | `supplementaries:enderman_head` | mined supplementaries:enderman_head, supplementaries:enderman_wall_head |
| Faucet | `supplementaries:faucet` | recipe crafting_shaped×1 [supplementaries:faucet]; mined supplementaries:faucet |
| Feather Block | `supplementaries:feather_block` | recipe crafting_shaped×1 [supplementaries:feather_block]; mined supplementaries:feather_block |
| Fine Wood | `supplementaries:fine_wood` | recipe crafting_shaped×1 [supplementaries:fine_wood]; mined supplementaries:fine_wood |
| Fine Wood Slab | `supplementaries:fine_wood_slab` | recipe crafting_shaped×1 [supplementaries:fine_wood_slab]; mined supplementaries:fine_wood_slab |
| Fine Wood Stairs | `supplementaries:fine_wood_stairs` | recipe crafting_shaped×1 [supplementaries:fine_wood_stairs]; mined supplementaries:fine_wood_stairs |
| Fire Pit | `supplementaries:fire_pit` | recipe crafting_shaped×1 [supplementaries:fire_pit]; mined supplementaries:fire_pit |
| Black Flag | `supplementaries:flag_black` | recipe crafting_shaped×1 [supplementaries:flags/flag_black]; mined supplementaries:flag_black |
| Blue Flag | `supplementaries:flag_blue` | recipe crafting_shaped×1 [supplementaries:flags/flag_blue]; mined supplementaries:flag_blue |
| Brown Flag | `supplementaries:flag_brown` | recipe crafting_shaped×1 [supplementaries:flags/flag_brown]; mined supplementaries:flag_brown |
| Cyan Flag | `supplementaries:flag_cyan` | recipe crafting_shaped×1 [supplementaries:flags/flag_cyan]; mined supplementaries:flag_cyan |
| Gray Flag | `supplementaries:flag_gray` | recipe crafting_shaped×1 [supplementaries:flags/flag_gray]; mined supplementaries:flag_gray |
| Green Flag | `supplementaries:flag_green` | recipe crafting_shaped×1 [supplementaries:flags/flag_green]; mined supplementaries:flag_green |
| Light Blue Flag | `supplementaries:flag_light_blue` | recipe crafting_shaped×1 [supplementaries:flags/flag_light_blue]; mined supplementaries:flag_light_blue |
| Light Gray Flag | `supplementaries:flag_light_gray` | recipe crafting_shaped×1 [supplementaries:flags/flag_light_gray]; mined supplementaries:flag_light_gray |
| Lime Flag | `supplementaries:flag_lime` | recipe crafting_shaped×1 [supplementaries:flags/flag_lime]; mined supplementaries:flag_lime |
| Magenta Flag | `supplementaries:flag_magenta` | recipe crafting_shaped×1 [supplementaries:flags/flag_magenta]; mined supplementaries:flag_magenta |
| Orange Flag | `supplementaries:flag_orange` | recipe crafting_shaped×1 [supplementaries:flags/flag_orange]; mined supplementaries:flag_orange |
| Pink Flag | `supplementaries:flag_pink` | recipe crafting_shaped×1 [supplementaries:flags/flag_pink]; mined supplementaries:flag_pink |
| Purple Flag | `supplementaries:flag_purple` | recipe crafting_shaped×1 [supplementaries:flags/flag_purple]; mined supplementaries:flag_purple |
| Red Flag | `supplementaries:flag_red` | recipe crafting_shaped×1 [supplementaries:flags/flag_red]; mined supplementaries:flag_red |
| White Flag | `supplementaries:flag_white` | recipe crafting_shaped×1 [supplementaries:flags/flag_white]; mined supplementaries:flag_white |
| Yellow Flag | `supplementaries:flag_yellow` | recipe crafting_shaped×1 [supplementaries:flags/flag_yellow]; mined supplementaries:flag_yellow |
| Flax | `supplementaries:flax` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:supplementaries/crop/flax_seeds (+1)]; mined supplementaries:... |
| Flax Bale | `supplementaries:flax_block` | recipe crafting_shaped×1 [supplementaries:flax_block]; mined supplementaries:flax_block |
| Flax Seeds | `supplementaries:flax_seeds` | recipe create:milling×1 [create:milling/compat/supplementaries/flax]; mined supplementaries:flax, supplementaries:pot... |
| Block of Flint | `supplementaries:flint_block` | recipe crafting_shaped×1 [supplementaries:flint_block]; mined supplementaries:flint_block |
| Flower Box | `supplementaries:flower_box` | recipe crafting_shaped×1 [supplementaries:flower_box]; mined supplementaries:flower_box |
| Flute | `supplementaries:flute` | recipe crafting_shaped×1 [supplementaries:flute] |
| Fodder | `supplementaries:fodder` | recipe crafting_shapeless×1 [supplementaries:fodder]; mined supplementaries:fodder |
| Globe | `supplementaries:globe` | recipe crafting_shapeless×1 [supplementaries:soap/globe_sepia]; mined supplementaries:globe; loot supplementaries:inj... |
| Sepia Globe | `supplementaries:globe_sepia` | recipe crafting_shapeless×1 [supplementaries:globe_sepia]; mined supplementaries:globe_sepia |
| Goblet | `supplementaries:goblet` | recipe crafting_shaped×1 [supplementaries:goblet]; mined supplementaries:goblet |
| Gold Bars | `supplementaries:gold_bars` | recipe crafting_shaped×1 [supplementaries:gold_bars]; mined supplementaries:gold_bars |
| Gold Door | `supplementaries:gold_door` | recipe crafting_shaped×1 [supplementaries:gold_door]; mined supplementaries:gold_door |
| Gold Gate | `supplementaries:gold_gate` | recipe crafting_shaped×1 [supplementaries:gold_gate]; mined supplementaries:gold_gate |
| Gold Trapdoor | `supplementaries:gold_trapdoor` | recipe crafting_shaped×1 [supplementaries:gold_trapdoor]; mined supplementaries:gold_trapdoor |
| Gravel Bricks | `supplementaries:gravel_bricks` | recipe crafting_shaped×1 [supplementaries:gravel_bricks]; mined supplementaries:gravel_bricks |
| Grouper | `supplementaries:grouper` | recipe crafting_shaped×1 [supplementaries:grouper]; mined supplementaries:grouper |
| Hat Stand | `supplementaries:hat_stand` | recipe crafting_shaped×1 [supplementaries:hat_stand] |
| Hourglass | `supplementaries:hourglass` | recipe crafting_shaped×1 [supplementaries:hourglass]; mined supplementaries:hourglass; loot supplementaries:loot/gall... |
| Iron Gate | `supplementaries:iron_gate` | recipe crafting_shaped×1 [supplementaries:iron_gate]; mined supplementaries:iron_gate |
| Item Shelf | `supplementaries:item_shelf` | recipe crafting_shaped×1 [supplementaries:item_shelf]; mined supplementaries:item_shelf |
| Jar | `supplementaries:jar` | recipe crafting_shaped×1 [supplementaries:jar] |
| Boat in a Jar | `supplementaries:jar_boat` | recipe crafting_shapeless×1 [supplementaries:boat_jar]; mined supplementaries:jar_boat |
| Key | `supplementaries:key` | recipe crafting_shaped×1 [supplementaries:key]; loot supplementaries:loot/galleon/key |
| Lapis Bricks | `supplementaries:lapis_bricks` | recipe crafting_shaped×1 [supplementaries:lapis_bricks]; mined supplementaries:lapis_bricks |
| Lapis Brick Slab | `supplementaries:lapis_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:lapis_brick_slab (+1)]; mined supplementaries:lapis_bricks_... |
| Lapis Brick Stairs | `supplementaries:lapis_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:lapis_brick_stairs (+1)]; mined supplementaries:lapis_brick... |
| Lapis Brick Wall | `supplementaries:lapis_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:lapis_brick_wall (+1)]; mined supplementaries:lapis_bricks_... |
| Lock Block | `supplementaries:lock_block` | recipe crafting_shaped×1 [supplementaries:lock_block]; mined supplementaries:lock_block |
| Lumisene Bottle | `supplementaries:lumisene_bottle` | recipe crafting_shapeless×1, create:filling×1 [supplementaries:lumisene_bottle (+1)]; loot supplementaries:loot/galle... |
| Lumisene Bucket | `supplementaries:lumisene_bucket` | recipe crafting_shapeless×1 [supplementaries:lumisene_bucket] |
| Lunch Basket | `supplementaries:lunch_basket` | recipe crafting_shaped×1 [supplementaries:lunch_basket] |
| Music Disc | `supplementaries:music_disc_heave_ho` | loot dungeons_arise:chests/mines_treasure_small, dungeons_arise:chests/mining_system/mining_system_barrels, dungeons_... |
| Netherite Door | `supplementaries:netherite_door` | recipe crafting_shapeless×1 [supplementaries:netherite_door]; mined supplementaries:netherite_door |
| Netherite Trapdoor | `supplementaries:netherite_trapdoor` | recipe crafting_shapeless×1 [supplementaries:netherite_trapdoor]; mined supplementaries:netherite_trapdoor |
| Notice Board | `supplementaries:notice_board` | recipe crafting_shaped×1 [supplementaries:notice_board]; mined supplementaries:notice_board |
| Pancake | `supplementaries:pancake` | recipe crafting_shapeless×1 [supplementaries:integration/pancake_fd] |
| Pedestal | `supplementaries:pedestal` | recipe crafting_shaped×1 [supplementaries:pedestal]; mined supplementaries:pedestal |
| Pigñata | `supplementaries:pignata` | recipe crafting_shaped×1 [supplementaries:pignata] |
| Planter | `supplementaries:planter` | recipe crafting_shaped×1 [supplementaries:integration/planter_rich_fd]; mined supplementaries:planter |
| Plunderer Spawn Egg | `supplementaries:plunderer_spawn_egg` | — |
| Present | `supplementaries:present` | recipe crafting_shaped×2 [supplementaries:present (+1)] |
| Pulley Block | `supplementaries:pulley_block` | recipe crafting_shaped×1 [supplementaries:pulley]; mined supplementaries:pulley_block |
| Quiver | `supplementaries:quiver` | loot supplementaries:inject/dungeon_quiver, supplementaries:inject/mansion_quiver, supplementaries:inject/pillager_qu... |
| Raked Gravel | `supplementaries:raked_gravel` | mined supplementaries:raked_gravel |
| Redstone Illuminator | `supplementaries:redstone_illuminator` | recipe crafting_shaped×1 [supplementaries:redstone_illuminator]; mined supplementaries:redstone_illuminator |
| Redstone Lantern | `supplementaries:redstone_lantern` | recipe crafting_shaped×1 [supplementaries:redstone_lantern]; mined supplementaries:redstone_lantern |
| Relayer | `supplementaries:relayer` | recipe crafting_shaped×1 [supplementaries:relayer]; mined supplementaries:relayer |
| Rope | `supplementaries:rope` | recipe crafting_shaped×1 [supplementaries:rope]; mined supplementaries:rope, supplementaries:rope_knot; loot suppleme... |
| Rope Arrow | `supplementaries:rope_arrow` | recipe supplementaries:add_charges×2 [supplementaries:rope_arrow_add (+1)]; loot dungeons_arise:chests/abandoned_temp... |
| Sack | `supplementaries:sack` | recipe crafting_shaped×2 [supplementaries:sack (+1)]; mined supplementaries:sack |
| Safe | `supplementaries:safe` | mined supplementaries:safe |
| Sconce | `supplementaries:sconce` | recipe crafting_shaped×1 [supplementaries:sconce]; mined supplementaries:sconce |
| Glowlight Sconce | `supplementaries:sconce_glow` | recipe crafting_shaped×1 [supplementaries:sconce_glow] |
| Cupric Sconce | `supplementaries:sconce_green` | mined supplementaries:sconce_green |
| Sconce Lever | `supplementaries:sconce_lever` | recipe crafting_shaped×1 [supplementaries:sconce_lever]; mined supplementaries:sconce_lever |
| Soul Sconce | `supplementaries:sconce_soul` | recipe crafting_shaped×1, create:haunting×1 [supplementaries:integration/sconce_haunting (+1)]; mined supplementaries... |
| Slice Map | `supplementaries:slice_map` | recipe crafting_shapeless×1 [supplementaries:slice_map] |
| Sliding Block | `supplementaries:slidy_block` | recipe crafting_shaped×1 [supplementaries:slidy_block]; mined supplementaries:slidy_block |
| Slingshot | `supplementaries:slingshot` | recipe crafting_shaped×1 [supplementaries:slingshot] |
| Soap | `supplementaries:soap` | recipe crafting_shaped×1, crafting_shapeless×1, spectrum:pedestal_shapeless×1 [spectrum:mod_integration/supplementari... |
| Soap Block | `supplementaries:soap_block` | recipe crafting_shaped×1 [supplementaries:soap_block]; mined supplementaries:soap_block |
| Speaker Block | `supplementaries:speaker_block` | recipe crafting_shaped×1 [supplementaries:speaker_block]; mined supplementaries:speaker_block |
| Spider Head | `supplementaries:spider_head` | mined supplementaries:spider_head, supplementaries:spider_wall_head |
| Spring Launcher | `supplementaries:spring_launcher` | recipe crafting_shaped×1 [supplementaries:spring_launcher]; mined supplementaries:spring_launcher |
| Statue | `supplementaries:statue` | recipe crafting_shaped×1 [supplementaries:statue]; mined supplementaries:statue |
| Stone Lamp | `supplementaries:stone_lamp` | recipe crafting_shaped×1 [supplementaries:stone_lamp]; mined supplementaries:stone_lamp |
| Stone Tiles | `supplementaries:stone_tile` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:stone_tile (+1)]; mined supplementaries:stone_tile |
| Stone Tile Slab | `supplementaries:stone_tile_slab` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:stone_tile_slab (+1)]; mined supplementaries:stone_tile_slab |
| Stone Tile Stairs | `supplementaries:stone_tile_stairs` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:stone_tile_stairs (+1)]; mined supplementaries:stone_tile_s... |
| Stone Tile Wall | `supplementaries:stone_tile_wall` | recipe crafting_shaped×1, stonecutting×1 [supplementaries:stone_tile_wall (+1)]; mined supplementaries:stone_tile_wall |
| Sugar Cube | `supplementaries:sugar_cube` | recipe crafting_shaped×1 [supplementaries:sugar_cube]; mined supplementaries:sugar_cube |
| Suspicious Gravel Bricks | `supplementaries:suspicious_gravel_bricks` | recipe supplementaries:sus_crafting×1 [supplementaries:sus_bricks] |
| Timber Brace | `supplementaries:timber_brace` | recipe crafting_shaped×1 [supplementaries:timber_brace]; mined supplementaries:timber_brace |
| Timber Cross Brace | `supplementaries:timber_cross_brace` | recipe crafting_shaped×1 [supplementaries:timber_cross_brace]; mined supplementaries:timber_cross_brace |
| Timber Frame | `supplementaries:timber_frame` | recipe crafting_shaped×1 [supplementaries:timber_frame]; mined supplementaries:timber_frame |
| Trapped Present | `supplementaries:trapped_present` | recipe crafting_shaped×2 [supplementaries:trapped_present_2 (+1)] |
| Turn Table | `supplementaries:turn_table` | recipe crafting_shaped×1 [supplementaries:turn_table]; mined supplementaries:turn_table |
| Urn | `supplementaries:urn` | mined supplementaries:urn |
| item.supplementaries.way_sign_acacia | `supplementaries:way_sign_acacia` | recipe crafting_shapeless×1 [supplementaries:way_sign_acacia] |
| item.supplementaries.way_sign_bamboo | `supplementaries:way_sign_bamboo` | recipe crafting_shapeless×1 [supplementaries:way_sign_bamboo] |
| item.supplementaries.way_sign_birch | `supplementaries:way_sign_birch` | recipe crafting_shapeless×1 [supplementaries:way_sign_birch] |
| item.supplementaries.way_sign_cherry | `supplementaries:way_sign_cherry` | recipe crafting_shapeless×1 [supplementaries:way_sign_cherry] |
| item.supplementaries.way_sign_crimson | `supplementaries:way_sign_crimson` | recipe crafting_shapeless×1 [supplementaries:way_sign_crimson] |
| item.supplementaries.way_sign_dark_oak | `supplementaries:way_sign_dark_oak` | recipe crafting_shapeless×1 [supplementaries:way_sign_dark_oak/minecraft/dark_oak] |
| item.supplementaries.way_sign_jungle | `supplementaries:way_sign_jungle` | recipe crafting_shapeless×1 [supplementaries:way_sign_jungle] |
| item.supplementaries.way_sign_mangrove | `supplementaries:way_sign_mangrove` | — |
| item.supplementaries.way_sign_oak | `supplementaries:way_sign_oak` | recipe crafting_shapeless×1 [supplementaries:way_sign_oak] |
| item.supplementaries.way_sign_spruce | `supplementaries:way_sign_spruce` | recipe crafting_shapeless×1 [supplementaries:way_sign_spruce] |
| item.supplementaries.way_sign_warped | `supplementaries:way_sign_warped` | recipe crafting_shapeless×1 [supplementaries:way_sign_warped] |
| Wicker Fence | `supplementaries:wicker_fence` | recipe crafting_shaped×1 [supplementaries:wicker_fence]; mined supplementaries:wicker_fence |
| Wild Flax | `supplementaries:wild_flax` | recipe botanypots:crop×1 [botanypots:supplementaries/crop/wild_flax]; mined supplementaries:wild_flax |
| Wind Vane | `supplementaries:wind_vane` | recipe crafting_shaped×1 [supplementaries:wind_vane]; mined supplementaries:wind_vane |
| Wrench | `supplementaries:wrench` | recipe crafting_shaped×1 [supplementaries:wrench] |

### Dyed presents & trapped presents (32 rows)

All 16 dye colors of `present_*` and `trapped_present_*` show empty `obtain` in the final runtime TSV because they are created/recolored by dynamic dye recipes (`data/supplementaries/recipe/present_dye.json` / `trapped_present_dye.json`).

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Black Present | `supplementaries:present_black` | — |
| Blue Present | `supplementaries:present_blue` | — |
| Brown Present | `supplementaries:present_brown` | — |
| Cyan Present | `supplementaries:present_cyan` | — |
| Gray Present | `supplementaries:present_gray` | — |
| Green Present | `supplementaries:present_green` | — |
| Light Blue Present | `supplementaries:present_light_blue` | — |
| Light Gray Present | `supplementaries:present_light_gray` | — |
| Lime Present | `supplementaries:present_lime` | — |
| Magenta Present | `supplementaries:present_magenta` | — |
| Orange Present | `supplementaries:present_orange` | — |
| Pink Present | `supplementaries:present_pink` | — |
| Purple Present | `supplementaries:present_purple` | — |
| Red Present | `supplementaries:present_red` | — |
| White Present | `supplementaries:present_white` | — |
| Yellow Present | `supplementaries:present_yellow` | — |
| Trapped Black Present | `supplementaries:trapped_present_black` | — |
| Trapped Blue Present | `supplementaries:trapped_present_blue` | — |
| Trapped Brown Present | `supplementaries:trapped_present_brown` | — |
| Trapped Cyan Present | `supplementaries:trapped_present_cyan` | — |
| Trapped Gray Present | `supplementaries:trapped_present_gray` | — |
| Trapped Green Present | `supplementaries:trapped_present_green` | — |
| Trapped Light Blue Present | `supplementaries:trapped_present_light_blue` | — |
| Trapped Light Gray Present | `supplementaries:trapped_present_light_gray` | — |
| Trapped Lime Present | `supplementaries:trapped_present_lime` | — |
| Trapped Magenta Present | `supplementaries:trapped_present_magenta` | — |
| Trapped Orange Present | `supplementaries:trapped_present_orange` | — |
| Trapped Pink Present | `supplementaries:trapped_present_pink` | — |
| Trapped Purple Present | `supplementaries:trapped_present_purple` | — |
| Trapped Red Present | `supplementaries:trapped_present_red` | — |
| Trapped White Present | `supplementaries:trapped_present_white` | — |
| Trapped Yellow Present | `supplementaries:trapped_present_yellow` | — |

### Dynamic wood-type compatibility items (226 rows across 24 namespaces)

Generated via Moonlight Lib (`data/supplementaries/moonlight/` has `161` entries) for installed wood/mod families. The `31` `way_sign*` and `9` `cannon_boat*` empty-obtain rows in the TSV reflect dynamic template recipes (`way_sign_mod_template` / Moonlight recipe generators) rather than missing items.

| Source mod namespace | Pattern | Count | Empty-obtain rows | Examples |
| --- | --- | --- | --- | --- |
| `ars_nouveau` | `supplementaries:ars_nouveau/*` | 2 | 0 | `supplementaries:ars_nouveau/cannon_boat_archwood`, `supplementaries:ars_nouveau/way_sign_archwood` |
| `betterend` | `supplementaries:betterend/*` | 20 | 0 | `supplementaries:betterend/cannon_boat_dragon_tree`, `supplementaries:betterend/cannon_boat_end_lotus` |
| `betternether` | `supplementaries:betternether/*` | 22 | 3 | `supplementaries:betternether/cannon_boat_anchor_tree`, `supplementaries:betternether/cannon_boat_gloomwood` |
| `biomeswevegone` | `supplementaries:biomeswevegone/*` | 50 | 14 | `supplementaries:biomeswevegone/cannon_boat_aspen`, `supplementaries:biomeswevegone/cannon_boat_baobab` |
| `born_in_chaos_v1` | `supplementaries:born_in_chaos_v1/*` | 1 | 1 | `supplementaries:born_in_chaos_v1/way_sign_scorched` |
| `cataclysm` | `supplementaries:cataclysm/*` | 1 | 1 | `supplementaries:cataclysm/way_sign_chorus` |
| `createdieselgenerators` | `supplementaries:createdieselgenerators/*` | 1 | 1 | `supplementaries:createdieselgenerators/way_sign_chip_wood` |
| `deeperdarker` | `supplementaries:deeperdarker/*` | 4 | 0 | `supplementaries:deeperdarker/cannon_boat_bloom`, `supplementaries:deeperdarker/cannon_boat_echo` |
| `eternal_starlight` | `supplementaries:eternal_starlight/*` | 14 | 0 | `supplementaries:eternal_starlight/cannon_boat_banyin`, `supplementaries:eternal_starlight/cannon_boat_cradlewood` |
| `forbidden_arcanus` | `supplementaries:forbidden_arcanus/*` | 5 | 3 | `supplementaries:forbidden_arcanus/cannon_boat_aurum`, `supplementaries:forbidden_arcanus/cannon_boat_edelwood` |
| `hazennstuff` | `supplementaries:hazennstuff/*` | 2 | 2 | `supplementaries:hazennstuff/way_sign_frostbite_birch`, `supplementaries:hazennstuff/way_sign_wisewood` |
| `iceandfire` | `supplementaries:iceandfire/*` | 1 | 1 | `supplementaries:iceandfire/way_sign_dreadwood` |
| `infernalexp` | `supplementaries:infernalexp/*` | 1 | 0 | `supplementaries:infernalexp/way_sign_luminous` |
| `kryzenth` | `supplementaries:kryzenth/*` | 5 | 4 | `supplementaries:kryzenth/cannon_boat_pale`, `supplementaries:kryzenth/way_sign_maple` |
| `mynethersdelight` | `supplementaries:mynethersdelight/*` | 1 | 0 | `supplementaries:mynethersdelight/way_sign_powdery` |
| `netherexp` | `supplementaries:netherexp/*` | 1 | 0 | `supplementaries:netherexp/way_sign_claret` |
| `patakos_material` | `supplementaries:patakos_material/*` | 5 | 1 | `supplementaries:patakos_material/way_sign_agarwood`, `supplementaries:patakos_material/way_sign_amaranth` |
| `regions_unexplored` | `supplementaries:regions_unexplored/*` | 39 | 1 | `supplementaries:regions_unexplored/cannon_boat_baobab`, `supplementaries:regions_unexplored/cannon_boat_blackwood` |
| `reinhardtshbm` | `supplementaries:reinhardtshbm/*` | 5 | 5 | `supplementaries:reinhardtshbm/way_sign_frozen`, `supplementaries:reinhardtshbm/way_sign_pink` |
| `spawn` | `supplementaries:spawn/*` | 4 | 0 | `supplementaries:spawn/cannon_boat_date`, `supplementaries:spawn/cannon_boat_rotten` |
| `spectrum` | `supplementaries:spectrum/*` | 21 | 0 | `supplementaries:spectrum/way_sign_black`, `supplementaries:spectrum/way_sign_blue` |
| `subterrous` | `supplementaries:subterrous/*` | 4 | 0 | `supplementaries:subterrous/cannon_boat_rootwood`, `supplementaries:subterrous/cannon_boat_virid` |
| `twilightforest` | `supplementaries:twilightforest/*` | 16 | 0 | `supplementaries:twilightforest/cannon_boat_canopy`, `supplementaries:twilightforest/cannon_boat_dark` |
| `unusualend` | `supplementaries:unusualend/*` | 1 | 1 | `supplementaries:unusualend/way_sign_chorus_nest` |

### Empty-obtain breakdown (`74` item rows total)

- `16` `supplementaries:present_*` and `16` `supplementaries:trapped_present_*` (dyed via dynamic recipes).
- `31` `way_sign*` (`supplementaries:way_sign_mangrove` plus `30` compat wood way signs).
- `9` `cannon_boat*` (`supplementaries:cannon_boat_mangrove`, `1` `betternether`, `7` `biomeswevegone`).
- `2` other: `supplementaries:bubble_block` (bubble blower block) and `supplementaries:plunderer_spawn_egg` (creative/spawn egg).

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.247,)`, `minecraft` `1.21.1`, and `moonlight` `[1.21.1-3.9.0,)` ([selene](selene.md)). Optional: `create` `[6.0.0,)` ([create](create.md)), `amendments` `[1.21-2.0.0,)` ([amendments](amendments.md)), `quark`. Declared incompatibilities: `farmersdelight` `[0,1.3.0)` and `sodium` `[0,0.8.12-beta.1)`.
- **Lithium options:** `META-INF/neoforge.mods.toml` sets `["lithium:options"]` `block.moving_block_shapes = false` (plus `mixin.` and `mixins.` variants).
- **Mixins (`120` total):**
  - `supplementaries-common.mixins.json` (`JAVA_17`): `65` common, `33` client, `0` server (includes `compat.CompatEMFMixin`).
  - `supplementaries.mixins.json`: `15` common, `7` client, `0` server (includes `compat.CompatEmbFluidRendererMixin`, `compat.CompatIFMapAtlasTextureMixin`, `compat.CompatIFMapTextureMixin2`, `compat.CompatSodiumFluidRendererMixin`).
- **Bundled JarJar libraries:** `mixinsquared` (`0.3.9`, `META-INF/jarjar/mixinsquared-forge-0.3.9.jar`) and `sablecompanion` (`1.6.0`, `META-INF/jarjar/sable-companion-common-1.21.1-1.6.0.jar`). Uses `META-INF/accesstransformer.cfg`.
- **Legacy datapack directory:** Ships 3 leftover 1.20.x Inspirations recipes under `data/supplementaries/recipes/inspirations/` (`blackboard_clear.json`, `flag_clear.json`, `flag_dye.json`) alongside the active 1.21.1 `data/supplementaries/recipe/` tree (`339` entries).
- **Data & GLMs:** `5` global loot modifiers (`ash_from_burning_mobs`, `fishing_antique_ink`, `fishing_antique_ink_treasure`, `replace_rope`, `straw_from_flax`), `234` loot tables, `3` NeoForge data maps (`parrot_imitations`, `compostables`, `furnace_fuels`), and Curios `belt` slot integration (`data/curios/tags/item/belt.json`).

## Integrations

- **Required dependency:** [selene](selene.md) (Moonlight Lib).
- **Optional / companion:** [amendments](amendments.md), [create](create.md) (`supplementaries:integration/lumisene_mixing`, Create tags), [cristel-lib](cristel-lib.md) (structure toggle/placement JSON5s), Curios (`belt` slot).
- **Dynamic wood compat:** `24` mod namespaces in the runtime inventory (largest: [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md) `50`, [regions-unexplored](regions-unexplored.md) `39`, `betternether` `22`, `spectrum` `21`, `betterend` `20`, `twilightforest` `16`, `eternal_starlight` `14`).

## Needs a runtime test

- Verify why runtime `galleon` and `road_sign` structure spacing is exactly 2× the jar and Cristel Lib `structure_placement_config.json5` values (`62/38` vs `31/19`, `38/20` vs `19/10`).
- Confirm `present_*`, `trapped_present_*`, `way_sign*`, and `cannon_boat*` dynamic recipes resolve in-game/JEI despite empty `obtain` columns in `supplementaries.tsv`.

## Evidence

- `pack/mods/supplementaries.pw.toml` (`supplementaries-1.21.1-4.1.8-neoforge.jar`, sha1 `3b52d6c563c7a46ba9abb047a12153cf809e848e`, `side = "both"`).
- `pack/config/supplementaries-client.toml`.
- `META-INF/neoforge.mods.toml`, `supplementaries-common.mixins.json`, `supplementaries.mixins.json`, `data/supplementaries/worldgen/structure_set/{galleons,road_signs}.json`, `data/supplementaries/recipes/inspirations/`, `data/supplementaries/loot_modifiers/`.
- Runtime configs: `cristellib/supplementaries/structure_{toggle,placement}_config.json5`.
- Runtime inventory: `docs/mods/reference/data/supplementaries.tsv` (`545` rows, `74` empty-obtain items).
- `docs/mods/content.md:20` (stale version `3.9.9`).
