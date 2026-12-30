+++
path = "mods/create-diesel-generators.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Diesel Generators

Create: Diesel Generators (`createdieselgenerators`, `createdieselgenerators-1.21.1-1.3.16.jar`, `both` sides, MIT license, author `George VI`) adds diesel engines, oil extraction/distillation, ethanol/biodiesel/gasoline fuels, concrete/cement fluids, chemical sprayers, and industrial canisters (`102` TSV rows: `42` blocks, `1` misc entity, `59` items; `22` empty-obtain fluid buckets).

## In this pack

- **Build:** `createdieselgenerators-1.21.1-1.3.16.jar` (`side = "both"`, `pack/mods/create-diesel-generators.pw.toml`).
- **Pack loot override:** `pack/global_packs/required_data/lead-leylines-orphan-loot/data/createdieselgenerators/loot_table/blocks/andesite_girder_strut.json` (`docs/mods/load-fixes-inventory.md:368`).
- **Runtime configs:**
  - `createdieselgenerators-common.toml`: `Capacity of Tools requiring Fluids = 200` (`+100` per Capacity enchantment level), `Capacity of Canisters = 4000` (`+1000` per level).
  - `createdieselgenerators-server.toml`: `Oil chunk threshold = 4000000`, high threshold `10000000`, `Disable normal oil chunks = false`.
  - `createdieselgenerators-client.toml`: `Fuel tooltips = true`, `Diesel Engines emit sounds on trains = true`.

## Resources, machines and logistics

### Misc entities (`1` `entity-other` row)

| Name | ID | Notes |
| --- | --- | --- |
| Chemical Sprayer Projectile | `createdieselgenerators:chemical_sprayer_projectile` | misc projectile |

### Fluids and blocks without standalone item rows (`42` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Andesite Girder Encased Shaft | `createdieselgenerators:andesite_girder_encased_shaft` | hardness 3 |
| Biodiesel | `createdieselgenerators:biodiesel` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/biodiesel] |
| Black Cement | `createdieselgenerators:black_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/black_concrete] |
| Black Concrete Encased Fluid Pipe | `createdieselgenerators:black_concrete_encased_fluid_pipe` | hardness 0 |
| Blue Cement | `createdieselgenerators:blue_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/blue_concrete] |
| Blue Concrete Encased Fluid Pipe | `createdieselgenerators:blue_concrete_encased_fluid_pipe` | hardness 0 |
| Brown Cement | `createdieselgenerators:brown_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/brown_concrete] |
| Brown Concrete Encased Fluid Pipe | `createdieselgenerators:brown_concrete_encased_fluid_pipe` | hardness 0 |
| Crude Oil | `createdieselgenerators:crude_oil` | hardness 100 |
| Cyan Cement | `createdieselgenerators:cyan_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/cyan_concrete] |
| Cyan Concrete Encased Fluid Pipe | `createdieselgenerators:cyan_concrete_encased_fluid_pipe` | hardness 0 |
| Diesel | `createdieselgenerators:diesel` | hardness 100; recipe createdieselgenerators:distillation×2 [createdieselgenerators:distillation/crude_oil (+1)] |
| Distillation Tank | `createdieselgenerators:distillation_tank` | hardness 3 |
| Ethanol | `createdieselgenerators:ethanol` | hardness 100; recipe createdieselgenerators:basin_fermenting×2, createdieselgenerators:bulk_fermenting×1 [creatediese... |
| Gasoline | `createdieselgenerators:gasoline` | hardness 100; recipe createdieselgenerators:distillation×2 [createdieselgenerators:distillation/crude_oil (+1)] |
| Gray Cement | `createdieselgenerators:gray_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/gray_concrete] |
| Gray Concrete Encased Fluid Pipe | `createdieselgenerators:gray_concrete_encased_fluid_pipe` | hardness 0 |
| Green Cement | `createdieselgenerators:green_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/green_concrete] |
| Green Concrete Encased Fluid Pipe | `createdieselgenerators:green_concrete_encased_fluid_pipe` | hardness 0 |
| Light Blue Cement | `createdieselgenerators:light_blue_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/light_blue_concrete] |
| Light Blue Concrete Encased Fluid Pipe | `createdieselgenerators:light_blue_concrete_encased_fluid_pipe` | hardness 0 |
| Light Gray Cement | `createdieselgenerators:light_gray_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/light_gray_concrete] |
| Light Gray Concrete Encased Fluid Pipe | `createdieselgenerators:light_gray_concrete_encased_fluid_pipe` | hardness 0 |
| Lime Cement | `createdieselgenerators:lime_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/lime_concrete] |
| Lime Concrete Encased Fluid Pipe | `createdieselgenerators:lime_concrete_encased_fluid_pipe` | hardness 0 |
| Magenta Cement | `createdieselgenerators:magenta_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/magenta_concrete] |
| Magenta Concrete Encased Fluid Pipe | `createdieselgenerators:magenta_concrete_encased_fluid_pipe` | hardness 0 |
| Orange Cement | `createdieselgenerators:orange_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/orange_concrete] |
| Orange Concrete Encased Fluid Pipe | `createdieselgenerators:orange_concrete_encased_fluid_pipe` | hardness 0 |
| Pink Cement | `createdieselgenerators:pink_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/pink_concrete] |
| Pink Concrete Encased Fluid Pipe | `createdieselgenerators:pink_concrete_encased_fluid_pipe` | hardness 0 |
| Plant Oil | `createdieselgenerators:plant_oil` | hardness 100; recipe create:compacting×1 [createdieselgenerators:compacting/plant_oil] |
| Powered Engine Shaft | `createdieselgenerators:powered_engine_shaft` | hardness 1.5 |
| Pumpjack Bearing B | `createdieselgenerators:pumpjack_bearing_b` | hardness 3 |
| Purple Cement | `createdieselgenerators:purple_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/purple_concrete] |
| Purple Concrete Encased Fluid Pipe | `createdieselgenerators:purple_concrete_encased_fluid_pipe` | hardness 0 |
| Red Cement | `createdieselgenerators:red_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/red_concrete] |
| Red Concrete Encased Fluid Pipe | `createdieselgenerators:red_concrete_encased_fluid_pipe` | hardness 0 |
| White Cement | `createdieselgenerators:white_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/white_concrete] |
| White Concrete Encased Fluid Pipe | `createdieselgenerators:white_concrete_encased_fluid_pipe` | hardness 0 |
| Yellow Cement | `createdieselgenerators:yellow_cement` | hardness 100; recipe create:mixing×1 [createdieselgenerators:mixing/yellow_concrete] |
| Yellow Concrete Encased Fluid Pipe | `createdieselgenerators:yellow_concrete_encased_fluid_pipe` | hardness 0 |

### Engines, tools, parts, and buckets (`59` `item` rows)

All **`22` empty-obtain items** are fluid buckets (`biodiesel`, `crude_oil`, `diesel`, `ethanol`, `gasoline`, `plant_oil`, and `16` `*_cement` buckets).

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Andesite Girder | `createdieselgenerators:andesite_girder` | recipe crafting_shaped×1 [createdieselgenerators:crafting/andesite_girder]; mined createdieselgenerators:andesite_gir... |
| Asphalt Block | `createdieselgenerators:asphalt_block` | recipe crafting_shaped×1, create:mixing×1 [createdieselgenerators:crafting/asphalt_block (+1)]; mined createdieselgen... |
| Asphalt Slab | `createdieselgenerators:asphalt_slab` | recipe crafting_shaped×1, stonecutting×1 [createdieselgenerators:crafting/asphalt_slab (+1)]; mined createdieselgener... |
| Asphalt Stairs | `createdieselgenerators:asphalt_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdieselgenerators:crafting/asphalt_stairs (+1)]; mined createdieselgen... |
| Basin Lid | `createdieselgenerators:basin_lid` | recipe crafting_shaped×1 [createdieselgenerators:crafting/basin_lid]; mined createdieselgenerators:basin_lid |
| Biodiesel Bucket | `createdieselgenerators:biodiesel_bucket` | — |
| Black Cement Bucket | `createdieselgenerators:black_cement_bucket` | — |
| Blue Cement Bucket | `createdieselgenerators:blue_cement_bucket` | — |
| Brown Cement Bucket | `createdieselgenerators:brown_cement_bucket` | — |
| Bulk Fermenter | `createdieselgenerators:bulk_fermenter` | recipe crafting_shaped×1 [createdieselgenerators:crafting/bulk_fermenter]; mined createdieselgenerators:bulk_fermenter |
| Burner | `createdieselgenerators:burner` | recipe crafting_shaped×1 [createdieselgenerators:crafting/burner]; mined createdieselgenerators:burner |
| Canister | `createdieselgenerators:canister` | recipe crafting_shaped×1 [createdieselgenerators:crafting/canister]; mined createdieselgenerators:canister |
| Chemical Sprayer | `createdieselgenerators:chemical_sprayer` | recipe create:mechanical_crafting×1 [createdieselgenerators:mechanical_crafting/chemical_sprayer] |
| Chemical Sprayer With Lighter | `createdieselgenerators:chemical_sprayer_lighter` | recipe create:deploying×1 [createdieselgenerators:deploying/chemical_sprayer_lighter] |
| Chemical Turret | `createdieselgenerators:chemical_turret` | recipe crafting_shaped×2 [createdieselgenerators:crafting/chemical_turret (+1)]; mined createdieselgenerators:chemica... |
| Chip Wood Beam | `createdieselgenerators:chip_wood_beam` | recipe crafting_shaped×1 [createdieselgenerators:crafting/chip_wood_beam]; mined createdieselgenerators:chip_wood_beam |
| Chip Wood Block | `createdieselgenerators:chip_wood_block` | recipe crafting_shaped×1 [createdieselgenerators:crafting/chip_wood_block]; mined createdieselgenerators:chip_wood_block |
| Chip Wood Slab | `createdieselgenerators:chip_wood_slab` | recipe crafting_shaped×1 [createdieselgenerators:crafting/chip_wood_slab]; mined createdieselgenerators:chip_wood_slab |
| Chip Wood Stairs | `createdieselgenerators:chip_wood_stairs` | recipe crafting_shaped×1 [createdieselgenerators:crafting/chip_wood_stairs]; mined createdieselgenerators:chip_wood_s... |
| Crude Oil Bucket | `createdieselgenerators:crude_oil_bucket` | — |
| Cyan Cement Bucket | `createdieselgenerators:cyan_cement_bucket` | — |
| Diesel Bucket | `createdieselgenerators:diesel_bucket` | — |
| Diesel Engine | `createdieselgenerators:diesel_engine` | recipe crafting_shaped×1 [createdieselgenerators:crafting/diesel_engine]; mined createdieselgenerators:diesel_engine |
| Distillation Controller | `createdieselgenerators:distillation_controller` | recipe crafting_shaped×1 [createdieselgenerators:crafting/distillation_controller]; mined createdieselgenerators:dist... |
| Engine Piston | `createdieselgenerators:engine_piston` | recipe crafting_shaped×1 [createdieselgenerators:crafting/engine_piston] |
| Engine Silencer | `createdieselgenerators:engine_silencer` | recipe crafting_shaped×1 [createdieselgenerators:crafting/engine_silencer] |
| Engine Turbocharger | `createdieselgenerators:engine_turbocharger` | recipe crafting_shaped×1 [createdieselgenerators:crafting/engine_turbocharger] |
| Entity Filter | `createdieselgenerators:entity_filter` | recipe crafting_shaped×1 [createdieselgenerators:crafting/entity_filter] |
| Ethanol Bucket | `createdieselgenerators:ethanol_bucket` | — |
| Gasoline Bucket | `createdieselgenerators:gasoline_bucket` | — |
| Gray Cement Bucket | `createdieselgenerators:gray_cement_bucket` | — |
| Green Cement Bucket | `createdieselgenerators:green_cement_bucket` | — |
| Hammer | `createdieselgenerators:hammer` | durability 128, attack_damage +8 mainhand, attack_speed -3.1 mainhand, epicfight:stamina -3 mainhand, epicfight_poise... |
| Huge Diesel Engine | `createdieselgenerators:huge_diesel_engine` | recipe crafting_shaped×1 [createdieselgenerators:crafting/huge_diesel_engine]; mined createdieselgenerators:huge_dies... |
| Kelp Handle | `createdieselgenerators:kelp_handle` | recipe crafting_shaped×1 [createdieselgenerators:crafting/kelp_handle] |
| Modular Diesel Engine | `createdieselgenerators:large_diesel_engine` | recipe crafting_shaped×1 [createdieselgenerators:crafting/large_diesel_engine]; mined createdieselgenerators:large_di... |
| Light Blue Cement Bucket | `createdieselgenerators:light_blue_cement_bucket` | — |
| Light Gray Cement Bucket | `createdieselgenerators:light_gray_cement_bucket` | — |
| Lighter | `createdieselgenerators:lighter` | recipe crafting_shaped×1 [createdieselgenerators:crafting/lighter] |
| Lime Cement Bucket | `createdieselgenerators:lime_cement_bucket` | — |
| Magenta Cement Bucket | `createdieselgenerators:magenta_cement_bucket` | — |
| Mold | `createdieselgenerators:mold` | recipe create:cutting×4 [createdieselgenerators:cutting/bar_mold (+3)] |
| Oil Barrel | `createdieselgenerators:oil_barrel` | recipe crafting_shaped×1 [createdieselgenerators:crafting/oil_barrel]; mined createdieselgenerators:oil_barrel |
| Oil Scanner | `createdieselgenerators:oil_scanner` | recipe crafting_shaped×1 [createdieselgenerators:crafting/oil_scanner] |
| Orange Cement Bucket | `createdieselgenerators:orange_cement_bucket` | — |
| Pink Cement Bucket | `createdieselgenerators:pink_cement_bucket` | — |
| Plant Oil Bucket | `createdieselgenerators:plant_oil_bucket` | — |
| Pumpjack Bearing | `createdieselgenerators:pumpjack_bearing` | recipe crafting_shaped×1 [createdieselgenerators:crafting/pumpjack_bearing]; mined createdieselgenerators:pumpjack_be... |
| Pumpjack Crank | `createdieselgenerators:pumpjack_crank` | recipe create:mechanical_crafting×1 [createdieselgenerators:mechanical_crafting/pumpjack_crank]; mined createdieselge... |
| Pumpjack Head | `createdieselgenerators:pumpjack_head` | recipe crafting_shaped×1 [createdieselgenerators:crafting/pumpjack_head]; mined createdieselgenerators:pumpjack_head |
| Pumpjack Hole | `createdieselgenerators:pumpjack_hole` | recipe crafting_shaped×1 [createdieselgenerators:crafting/pumpjack_hole]; mined createdieselgenerators:pumpjack_hole |
| Purple Cement Bucket | `createdieselgenerators:purple_cement_bucket` | — |
| Red Cement Bucket | `createdieselgenerators:red_cement_bucket` | — |
| Sheet Metal Panel | `createdieselgenerators:sheet_metal_panel` | recipe createdieselgenerators:compression_molding×1 [createdieselgenerators:compression_molding/sheet_metal_panel]; m... |
| Track Layer's Bag | `createdieselgenerators:track_layers_bag` | recipe crafting_shaped×1 [createdieselgenerators:crafting/track_layers_bag] |
| White Cement Bucket | `createdieselgenerators:white_cement_bucket` | — |
| Wire Cutters | `createdieselgenerators:wire_cutters` | durability 32; recipe crafting_shaped×1 [createdieselgenerators:crafting/wire_cutters] |
| Wood Chip | `createdieselgenerators:wood_chip` | recipe create:crushing×22, create:cutting×1 [createdieselgenerators:crushing/wood_chip_barrels (+22)] |
| Yellow Cement Bucket | `createdieselgenerators:yellow_cement_bucket` | — |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.174,)`, `minecraft` `[1.21.1]`, `create` `[6.0.7,6.1.0)` ([create](create.md)). Optional: `struts` `[1.3.0,)`.
- **Bundled library:** Embeds `META-INF/jarjar/sable-companion-common-1.21.1-1.6.0.jar`. No access transformer.
- **Mixins (`createdieselgenerators.mixins.json`, `JAVA_17`):** `12` common (`BasinRecipeMixin`, `ContraptionMixin`, `CopycatBlockMixin`, `CreeperMixin`, `EntityMixin`, `LootItemAccessor`, `LootPoolAccessor`, `LootTableAccessor`, `MechanicalPressBlockEntityMixin`, `ShaftBlockMixin`, `UseOnContextInvoker`, `SableAssemblyMixin`), `3` client (`AgeableListModelAccessor`, `BasinRendererMixin`, `ModelPartAccessor`), `0` server.

## Integrations

- **Required dependency:** [create](create.md).

## Evidence

- `pack/mods/create-diesel-generators.pw.toml` (`createdieselgenerators-1.21.1-1.3.16.jar`, sha1 `93e12d7febbe8b032b8609a5994db90a928cf556`, `side = "both"`).
- `pack/global_packs/required_data/lead-leylines-orphan-loot/data/createdieselgenerators/loot_table/blocks/andesite_girder_strut.json`.
- `META-INF/neoforge.mods.toml`, `createdieselgenerators.mixins.json`, `META-INF/jarjar/sable-companion-common-1.21.1-1.6.0.jar`.
- Runtime configs: `createdieselgenerators-{common,server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/create-diesel-generators.tsv` (`42` blocks, `1` `entity-other`, `59` items; `22` empty-obtain buckets).
- `docs/mods/load-fixes-inventory.md:368`.
