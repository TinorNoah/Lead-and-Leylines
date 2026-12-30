+++
path = "mods/create-connected.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Connected

Create: Connected (`create_connected`, `create_connected-1.3.4-mc1.21.1.jar`, `both` sides, GNU Affero General Public License v3.0, author `Lysine`) adds quality-of-life Create kinetics, logistics, fluid vessels, silos, copycat parts, fan catalysts, and kinetic batteries (`104` TSV rows: `20` blocks + `84` items, `3` empty-obtain).

## In this pack

- **Build:** `create_connected-1.3.4-mc1.21.1.jar` (`side = "both"`, `pack/mods/create-connected.pw.toml`).
- **Pack loot overrides (`pack/global_packs/required_data/lead-leylines-orphan-loot/data/create_connected/loot_table/blocks/`):** Ships `16` loot tables for `dye_depot_*_fan_dyeing_catalyst.json` to silence orphan loot warnings for Dye Depot catalysts.
- **Runtime configs:**
  - `create_connected-common.toml`: `migrateCopycatsOnBlockUpdate = true`, `migrateCopycatsOnInitialize = true`, and all `35` `[features]` toggles `true` (all `[feature_categories]` enabled).
  - `create_connected-server.toml`: `schematicsNestingDepth = 5`, `applicationRemainingItemFix = true`.

## Resources, machines and logistics

### Blocks without standalone item rows (`20` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Kinetic Bridge | `create_connected:kinetic_bridge_destination` | hardness 1.5 |
| Linked Acacia Button | `create_connected:linked_acacia_button` | hardness 0.5 |
| Linked Analog Lever | `create_connected:linked_analog_lever` | hardness 0.5 |
| Linked Bamboo Button | `create_connected:linked_bamboo_button` | hardness 0.5 |
| Linked Birch Button | `create_connected:linked_birch_button` | hardness 0.5 |
| Linked Cherry Button | `create_connected:linked_cherry_button` | hardness 0.5 |
| Linked Crimson Button | `create_connected:linked_crimson_button` | hardness 0.5 |
| Linked Dark Oak Button | `create_connected:linked_dark_oak_button` | hardness 0.5 |
| Linked Jungle Button | `create_connected:linked_jungle_button` | hardness 0.5 |
| Linked Lever | `create_connected:linked_lever` | hardness 0.5 |
| Linked Mangrove Button | `create_connected:linked_mangrove_button` | hardness 0.5 |
| Linked Oak Button | `create_connected:linked_oak_button` | hardness 0.5 |
| Linked Polished Blackstone Button | `create_connected:linked_polished_blackstone_button` | hardness 0.5 |
| Linked Spruce Button | `create_connected:linked_spruce_button` | hardness 0.5 |
| Linked Stone Button | `create_connected:linked_stone_button` | hardness 0.5 |
| Linked Warped Button | `create_connected:linked_warped_button` | hardness 0.5 |
| Wrapped Copycat Fence | `create_connected:wrapped_copycat_fence` | hardness 2 |
| Wrapped Copycat Fence Gate | `create_connected:wrapped_copycat_fence_gate` | hardness 2 |
| Wrapped Copycat Stairs | `create_connected:wrapped_copycat_stairs` | hardness 1.5 |
| Wrapped Copycat Wall | `create_connected:wrapped_copycat_wall` | hardness 2 |

### Kinetics, logistics, copycats, and catalysts (`84` `item` rows)

The `3` empty-obtain items are in-world/state variants: `create_connected:andesite_encased_cross_connector` and `brass_encased_cross_connector` (applied in-world with casings), and `charged_kinetic_battery` (charged kinetic battery state).

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Andesite Encased Cross Connector | `create_connected:andesite_encased_cross_connector` | — |
| Black Fan Dyeing Catalyst | `create_connected:black_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/black_fan_dyeing_catalyst_dragons_plus (... |
| Blue Fan Dyeing Catalyst | `create_connected:blue_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/blue_fan_dyeing_catalyst_dragons_plus (+... |
| Brake | `create_connected:brake` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/brake]; mined create_connected:brake |
| Brass Chute | `create_connected:brass_chute` | recipe crafting_shaped×1 [create_connected:crafting/kinetics/brass_chute]; mined create_connected:brass_chute |
| Brass Encased Cross Connector | `create_connected:brass_encased_cross_connector` | — |
| Brass Gearbox | `create_connected:brass_gearbox` | recipe crafting_shaped×1, crafting_shapeless×1 [create_connected:crafting/kinetics/brass_gearbox (+1)]; mined create_... |
| Brown Fan Dyeing Catalyst | `create_connected:brown_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/brown_fan_dyeing_catalyst_dragons_plus (... |
| Centrifugal Clutch | `create_connected:centrifugal_clutch` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/centrifugal_clutch]; mined create_connected:centrifug... |
| Charged Kinetic Battery | `create_connected:charged_kinetic_battery` | — |
| Control Chip | `create_connected:control_chip` | recipe create:sequenced_assembly×1 [create_connected:sequenced_assembly/control_chip] |
| Copycat Beam | `create_connected:copycat_beam` | recipe stonecutting×1 [create_connected:crafting/palettes/copycat_beam]; mined create_connected:copycat_beam |
| Copycat Block | `create_connected:copycat_block` | recipe crafting_shaped×1, stonecutting×1 [create_connected:crafting/palettes/copycat_block (+1)]; mined create_connec... |
| Copycat Board | `create_connected:copycat_board` | recipe stonecutting×1 [create_connected:crafting/palettes/copycat_board]; mined create_connected:copycat_board |
| Copycat Box | `create_connected:copycat_box` | recipe crafting_shaped×1 [create_connected:crafting/palettes/copycat_box] |
| Copycat Catwalk | `create_connected:copycat_catwalk` | recipe crafting_shaped×1 [create_connected:crafting/palettes/copycat_catwalk] |
| Copycat Fence | `create_connected:copycat_fence` | recipe stonecutting×1 [create_connected:crafting/palettes/copycat_fence]; mined create_connected:copycat_fence |
| Copycat Fence Gate | `create_connected:copycat_fence_gate` | recipe stonecutting×1 [create_connected:crafting/palettes/copycat_fence_gate]; mined create_connected:copycat_fence_gate |
| Copycat Slab | `create_connected:copycat_slab` | recipe crafting_shaped×3, stonecutting×1 [create_connected:crafting/palettes/copycat_slab (+3)]; mined create_connect... |
| Copycat Stairs | `create_connected:copycat_stairs` | recipe stonecutting×1 [create_connected:crafting/palettes/copycat_stairs]; mined create_connected:copycat_stairs |
| Copycat Vertical Step | `create_connected:copycat_vertical_step` | recipe crafting_shapeless×1, stonecutting×1 [create_connected:crafting/palettes/copycat_vertical_step (+1)]; mined cr... |
| Copycat Wall | `create_connected:copycat_wall` | recipe stonecutting×1 [create_connected:crafting/palettes/copycat_wall]; mined create_connected:copycat_wall |
| Crank Wheel | `create_connected:crank_wheel` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/crank_wheel]; mined create_connected:crank_wheel |
| Creative Fluid Vessel | `create_connected:creative_fluid_vessel` | mined create_connected:creative_fluid_vessel |
| Cross Connector | `create_connected:cross_connector` | recipe crafting_shaped×1 [create_connected:crafting/kinetics/cross_connector]; mined create_connected:andesite_encase... |
| Cyan Fan Dyeing Catalyst | `create_connected:cyan_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/cyan_fan_dyeing_catalyst_dragons_plus (+... |
| Dashboard | `create_connected:dashboard` | recipe crafting_shaped×1 [create_connected:crafting/kinetics/dashboard]; mined create_connected:dashboard |
| Empty Fan Catalyst | `create_connected:empty_fan_catalyst` | recipe crafting_shaped×1, crafting_shapeless×27 [create_connected:crafting/kinetics/empty_fan_catalyst (+27)]; mined ... |
| Encased Chain Cogwheel | `create_connected:encased_chain_cogwheel` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/encased_chain_cogwheel]; mined create_connected:encas... |
| Fan Blasting Catalyst | `create_connected:fan_blasting_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/fan_blasting_catalyst (+1)]; mined creat... |
| Fan Chocolate Coating Catalyst | `create_connected:fan_chocolate_coating_catalyst` | mined create_connected:fan_chocolate_coating_catalyst |
| Fan Ending Catalyst with Dragon Head | `create_connected:fan_ending_catalyst_dragon_head` | recipe create:item_application×1 [create_connected:item_application/ending_catalyst_dragon_head_from_empty]; mined cr... |
| Fan Ending Catalyst with Dragon's Breath | `create_connected:fan_ending_catalyst_dragons_breath` | recipe create:filling×1, create:item_application×1 [create_connected:filling/fan_ending_catalyst_dragons_breath (+1)]... |
| Fan Enriched Catalyst | `create_connected:fan_enriched_catalyst` | recipe create:item_application×1 [create_connected:item_application/enriched_catalyst_from_empty]; mined create_conne... |
| Fan Exploding Catalyst | `create_connected:fan_exploding_catalyst` | mined create_connected:fan_exploding_catalyst |
| Fan Freezing Catalyst | `create_connected:fan_freezing_catalyst` | recipe create:item_application×1 [create_connected:item_application/freezing_catalyst_from_empty]; mined create_conne... |
| Fan Glooming Catalyst | `create_connected:fan_glooming_catalyst` | recipe create:item_application×1 [create_connected:item_application/glooming_catalyst_from_empty]; mined create_conne... |
| Fan Haunting Catalyst | `create_connected:fan_haunting_catalyst` | recipe create:item_application×1 [create_connected:item_application/haunting_catalyst_from_empty]; mined create_conne... |
| Fan Honey Coating Catalyst | `create_connected:fan_honey_coating_catalyst` | mined create_connected:fan_honey_coating_catalyst |
| Fan Purifying Catalyst | `create_connected:fan_purifying_catalyst` | mined create_connected:fan_purifying_catalyst |
| Fan Resonance Catalyst | `create_connected:fan_resonance_catalyst` | mined create_connected:fan_resonance_catalyst |
| Fan Sanding Catalyst | `create_connected:fan_sanding_catalyst` | recipe create:item_application×1 [create_connected:item_application/sanding_catalyst_from_empty]; mined create_connec... |
| Fan Sculking Catalyst | `create_connected:fan_sculking_catalyst` | mined create_connected:fan_sculking_catalyst |
| Fan Seething Catalyst | `create_connected:fan_seething_catalyst` | mined create_connected:fan_seething_catalyst |
| Fan Smoking Catalyst | `create_connected:fan_smoking_catalyst` | recipe create:item_application×1 [create_connected:item_application/smoking_catalyst_from_empty]; mined create_connec... |
| Fan Soul Stripping Catalyst | `create_connected:fan_soul_stripping_catalyst` | mined create_connected:fan_soul_stripping_catalyst |
| Fan Washing Catalyst | `create_connected:fan_splashing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/fan_splashing_catalyst (+1)]; mined crea... |
| Fan Transmutation Catalyst | `create_connected:fan_transmutation_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/fan_transmutation_catalyst (+1)]; mined ... |
| Fan Withering Catalyst | `create_connected:fan_withering_catalyst` | mined create_connected:fan_withering_catalyst |
| Fluid Vessel | `create_connected:fluid_vessel` | recipe crafting_shaped×1, crafting_shapeless×1 [create_connected:crafting/kinetics/fluid_vessel (+1)]; mined create_c... |
| Freewheel Clutch | `create_connected:freewheel_clutch` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/freewheel_clutch]; mined create_connected:freewheel_c... |
| Gray Fan Dyeing Catalyst | `create_connected:gray_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/gray_fan_dyeing_catalyst_dragons_plus (+... |
| Green Fan Dyeing Catalyst | `create_connected:green_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/green_fan_dyeing_catalyst_dragons_plus (... |
| Incomplete Control Chip | `create_connected:incomplete_control_chip` | recipe create:sequenced_assembly×1 [create_connected:sequenced_assembly/control_chip] |
| Inventory Access Port | `create_connected:inventory_access_port` | recipe crafting_shaped×1 [create_connected:crafting/kinetics/inventory_access_port]; mined create_connected:inventory... |
| Inventory Bridge | `create_connected:inventory_bridge` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/inventory_bridge]; mined create_connected:inventory_b... |
| Inverted Clutch | `create_connected:inverted_clutch` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/inverted_clutch_from_conversion]; mined create_connec... |
| Inverted Gearshift | `create_connected:inverted_gearshift` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/inverted_gearshift_from_conversion]; mined create_con... |
| Item Silo | `create_connected:item_silo` | recipe crafting_shaped×1, crafting_shapeless×1 [create_connected:crafting/kinetics/item_silo (+1)]; mined create_conn... |
| Kinetic Battery | `create_connected:kinetic_battery` | recipe crafting_shaped×1, crafting_shapeless×2 [create_connected:crafting/kinetics/kinetic_battery (+2)]; mined creat... |
| Kinetic Bridge | `create_connected:kinetic_bridge` | recipe crafting_shaped×1 [create_connected:crafting/kinetics/kinetic_bridge]; mined create_connected:kinetic_bridge |
| Large Crank Wheel | `create_connected:large_crank_wheel` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/large_crank_wheel]; mined create_connected:large_cran... |
| Light Blue Fan Dyeing Catalyst | `create_connected:light_blue_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/light_blue_fan_dyeing_catalyst_dragons_p... |
| Light Gray Fan Dyeing Catalyst | `create_connected:light_gray_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/light_gray_fan_dyeing_catalyst_dragons_p... |
| Lime Fan Dyeing Catalyst | `create_connected:lime_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/lime_fan_dyeing_catalyst_dragons_plus (+... |
| Linked Transmitter | `create_connected:linked_transmitter` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/linked_transmitter_from_conversion] |
| Magenta Fan Dyeing Catalyst | `create_connected:magenta_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/magenta_fan_dyeing_catalyst_dragons_plus... |
| Music Disc | `create_connected:music_disc_elevator` | loot creeperoverhaul:entities/badlands_creeper, creeperoverhaul:entities/bamboo_creeper, creeperoverhaul:entities/bea... |
| Music Disc | `create_connected:music_disc_interlude` | loot creeperoverhaul:entities/badlands_creeper, creeperoverhaul:entities/bamboo_creeper, creeperoverhaul:entities/bea... |
| Orange Fan Dyeing Catalyst | `create_connected:orange_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/orange_fan_dyeing_catalyst_dragons_plus ... |
| Overstress Clutch | `create_connected:overstress_clutch` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/overstress_clutch]; mined create_connected:overstress... |
| Parallel Gearbox | `create_connected:parallel_gearbox` | recipe crafting_shapeless×2 [create_connected:crafting/kinetics/parallel_gearbox (+1)]; mined create_connected:parall... |
| Pink Fan Dyeing Catalyst | `create_connected:pink_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/pink_fan_dyeing_catalyst_dragons_plus (+... |
| Purple Fan Dyeing Catalyst | `create_connected:purple_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/purple_fan_dyeing_catalyst_dragons_plus ... |
| Red Fan Dyeing Catalyst | `create_connected:red_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/red_fan_dyeing_catalyst_dragons_plus (+1... |
| Redstone Link Wildcard | `create_connected:redstone_link_wildcard` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/redstone_link_wildcard] |
| Sequenced Pulse Generator | `create_connected:sequenced_pulse_generator` | recipe crafting_shaped×1 [create_connected:crafting/kinetics/sequenced_pulse_generator]; mined create_connected:seque... |
| Shear Pin | `create_connected:shear_pin` | recipe create:cutting×1 [create:cutting/shaft]; mined create_connected:shear_pin |
| 6-way Gearbox | `create_connected:six_way_gearbox` | recipe crafting_shaped×1, crafting_shapeless×3 [create_connected:crafting/kinetics/six_way_gearbox (+3)]; mined creat... |
| Vertical Brass Gearbox | `create_connected:vertical_brass_gearbox` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/vertical_brass_gearbox_from_conversion] |
| Vertical Parallel Gearbox | `create_connected:vertical_parallel_gearbox` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/vertical_parallel_gearbox_from_conversion] |
| Vertical 6-way Gearbox | `create_connected:vertical_six_way_gearbox` | recipe crafting_shapeless×1 [create_connected:crafting/kinetics/vertical_six_way_gearbox_from_conversion] |
| White Fan Dyeing Catalyst | `create_connected:white_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/white_fan_dyeing_catalyst_dragons_plus (... |
| Yellow Fan Dyeing Catalyst | `create_connected:yellow_fan_dyeing_catalyst` | recipe create:filling×1, create:item_application×1 [create_connected:filling/yellow_fan_dyeing_catalyst_dragons_plus ... |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.200,)`, `minecraft` `[1.21.1,1.22)`, `create` `[6.0.10,)` ([create](create.md)).
- **Bundled library & AT:** Embeds `META-INF/jarjar/sable-companion-common-1.21.1-1.6.0.jar`. Uses `META-INF/accesstransformer.cfg`.
- **Mixins (`create_connected.mixins.json`, `JAVA_8`):** `51` common + `3` client (`54` total).

## Integrations

- **Required dependency:** [create](create.md).
- **Dyeing / Ending catalysts:** Consumes dye and dragon's breath buckets from [create-dragons-plus](create-dragons-plus.md).

## Evidence

- `pack/mods/create-connected.pw.toml` (`create_connected-1.3.4-mc1.21.1.jar`, sha1 `62d5040bc2411dda50b09187d721388255b285a1`, `side = "both"`).
- `pack/global_packs/required_data/lead-leylines-orphan-loot/data/create_connected/loot_table/blocks/` (`16` files).
- `META-INF/neoforge.mods.toml`, `create_connected.mixins.json`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/sable-companion-common-1.21.1-1.6.0.jar`.
- Runtime configs: `create_connected-{common,server}.toml`.
- Runtime inventory: `docs/mods/reference/data/create-connected.tsv` (`20` blocks, `84` items, `3` empty-obtain).
