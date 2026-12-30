+++
path = "mods/mekanism-more-machine.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Mekanism:More Machine

Mekanism:More Machine (`mekmm`, `mekmm-1.21.1-1.4.2.jar`, `both` sides, MIT License, author `Lost Myself`) expands [Mekanism](mekanism.md) with extra standalone machines, large multiblock/singleblock machines, additional factory tiers, silver ore-processing items, and chemical replication (`121` runtime data IDs, `723` data files, `1016` asset files).

## In this pack

- **Build:** `mekmm-1.21.1-1.4.2.jar` (`sha1:7f5ad79707022186dfc5ffd0120150cabd3d333e`, CurseForge `1275257` / file `9393169`, `side = "both"`, `pack/mods/mekanism-more-machine.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "mekmm"`, `version = "1.4.2"`, `3`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Requires `neoforge` (`[21.1,)`, `BOTH`), `minecraft` (`[1.21, 1.21.1]`, `BOTH`), and `mekanism` (`[10.7.19,)`, `AFTER`, `BOTH`). Optional: `evolvedmekanism` (`AFTER`, `BOTH`, not installed).
- **Mixins (`mekmm.mixins.json`, `defaultRequire = 1`, `15` common, `3` client, `0` server):**
  - Common: `MixinItemConfigurator`, `MixinMekanismBlocks`, `client.recipe_viewer.MixinMekanismEmi`, `recipe.MixinMekanismRecipeType`, `recipe.lookup.monitor.MixinRecipeCacheLookupMonitor`, `resource.ore.MixinOreType`, and `9` tile mixins (`ChemicalCrystallizer`, `ChemicalDissolutionChamber`, `ChemicalOxidizer`, `ChemicalWasher`, `IsotopicCentrifuge`, `NutritionalLiquifier`, `PaintingMachine`, `PigmentExtractor`, `PressurizedReactionChamber`).
  - Client: `client.MixinRecipeViewerRecipeType`, `client.recipe_viewer.type.MixinRotaryRVRecipeType`, `client.render.MixinRenderTickHandler`.
- **Pack overrides:** None under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.

### Problems found

- **Doc drift (`docs/mods/load-fixes-inventory.md`, `docs/mods/phase2-followups.md`):** Both note `mekmm` as JarJar'd inside [Mekanism Extras](mekanism-extras.md), whereas `mekmm-1.21.1-1.4.2.jar` is installed standalone and `mekanism_extras-1.21.1-1.4.2.jar` has no `META-INF/jarjar/`.
- **Side placement quirk:** `client.recipe_viewer.MixinMekanismEmi` is listed under `"mixins"` (common) instead of `"client"` inside `mekmm.mixins.json`.

## Resources, machines and logistics

### Chemicals (6)

| Name | ID | Notes |
|---|---|---|
| Clean Silver Slurry | `mekmm:clean_silver` | Obtain: registry mekanism:chemical |
| Dirty Silver Slurry | `mekmm:dirty_silver` | Obtain: registry mekanism:chemical |
| Nutrient Solution | `mekmm:nutrient_solution` | Obtain: registry mekanism:chemical |
| Nutritional Paste | `mekmm:nutritional_paste` | Obtain: registry mekanism:chemical |
| Unstable Dimensional Gas | `mekmm:unstable_dimensional_gas` | Obtain: registry mekanism:chemical |
| UU Matter | `mekmm:uu_matter` | Obtain: registry mekanism:chemical |

### Standalone machines, large units, and chemical tanks (31)

| Name | ID | Notes |
|---|---|---|
| Advanced Max Chemical Tank | `mekmm:advanced_max_chemical_tank` | Obtain: recipe mekanism:mek_data×2 [mekmm:max_chemical_tank/advanced (+1)]; mined mekmm:advanced_max_chemical_tank; Used in: 1: mekmm:max_chemical_tank/elite |
| Advanced Mid Chemical Tank | `mekmm:advanced_mid_chemical_tank` | Obtain: recipe mekanism:mek_data×2 [mekmm:mid_chemical_tank/advanced (+1)]; mined mekmm:advanced_mid_chemical_tank; Used in: 2: mekmm:max_chemical_tank/use_tank/advanced, mekmm:mid_chemical_tank/elite |
| Ambient Gas Collector | `mekmm:ambient_gas_collector` | Obtain: recipe crafting_shaped×1 [mekmm:ambient_gas_collector]; mined mekmm:ambient_gas_collector |
| LostMyself | `mekmm:author_doll` | Obtain: recipe mekanism:compressing×1 [mekmm:compressing/author_doll]; mined mekmm:author_doll |
| Basic Max Chemical Tank | `mekmm:basic_max_chemical_tank` | Obtain: recipe mekanism:mek_data×1 [mekmm:max_chemical_tank/use_tank/basic]; mined mekmm:basic_max_chemical_tank; Used in: 1: mekmm:max_chemical_tank/advanced |
| Basic Mid Chemical Tank | `mekmm:basic_mid_chemical_tank` | Obtain: recipe mekanism:mek_data×1 [mekmm:mid_chemical_tank/use_tank/basic]; mined mekmm:basic_mid_chemical_tank; Used in: 2: mekmm:max_chemical_tank/use_tank/basic, mekmm:mid_chemical_tank/advanced |
| Chemical Replicator | `mekmm:chemical_replicator` | Obtain: recipe mekanism:mek_data×1 [mekmm:chemical_replicator]; mined mekmm:chemical_replicator |
| CNC Lathe | `mekmm:cnc_lathe` | Obtain: recipe mekanism:mek_data×1 [mekmm:cnc_lathe]; mined mekmm:cnc_lathe; Used in: 1: mekmm:factory/basic/lathing |
| CNC Rolling Mill | `mekmm:cnc_rolling_mill` | Obtain: recipe mekanism:mek_data×1 [mekmm:cnc_rolling_mill]; mined mekmm:cnc_rolling_mill; Used in: 1: mekmm:factory/basic/rolling_mill |
| CNC Stamper | `mekmm:cnc_stamper` | Obtain: recipe mekanism:mek_data×1 [mekmm:cnc_stamper]; mined mekmm:cnc_stamper; Used in: 2: mekmm:factory/basic/stamping, mekmm:presser |
| Connector | `mekmm:connector` | Obtain: recipe crafting_shaped×1 [mekmm:connector] |
| Elite Max Chemical Tank | `mekmm:elite_max_chemical_tank` | Obtain: recipe mekanism:mek_data×2 [mekmm:max_chemical_tank/elite (+1)]; mined mekmm:elite_max_chemical_tank; Used in: 1: mekmm:max_chemical_tank/ultimate |
| Elite Mid Chemical Tank | `mekmm:elite_mid_chemical_tank` | Obtain: recipe mekanism:mek_data×2 [mekmm:mid_chemical_tank/elite (+1)]; mined mekmm:elite_mid_chemical_tank; Used in: 2: mekmm:max_chemical_tank/use_tank/elite, mekmm:mid_chemical_tank/ultimate |
| Fluid Replicator | `mekmm:fluid_replicator` | Obtain: recipe mekanism:mek_data×1 [mekmm:fluid_replicator]; mined mekmm:fluid_replicator |
| Large Antiprotonic Nucleosynthesizer | `mekmm:large_antiprotonic_nucleosynthesizer` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_antiprotonic_nucleosynthesizer]; mined mekmm:large_antiprotonic_nucleosynthesizer |
| Large C. Infuser | `mekmm:large_chemical_infuser` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_chemical_infuser]; mined mekmm:large_chemical_infuser |
| Large Electrolytic Separator | `mekmm:large_electrolytic_separator` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_electrolytic_separator]; mined mekmm:large_electrolytic_separator |
| Large Gas-Burning Generator | `mekmm:large_gas_burning_generator` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_gas_burning_generator]; mined mekmm:large_gas_burning_generator |
| Large Heat Generator | `mekmm:large_heat_generator` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_heat_generator]; mined mekmm:large_heat_generator |
| Large Pigment Mixer | `mekmm:large_pigment_mixer` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_pigment_mixer]; mined mekmm:large_pigment_mixer |
| Large Rotary Condensentrator | `mekmm:large_rotary_condensentrator` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_rotary_condensentrator]; mined mekmm:large_rotary_condensentrator |
| Large Solar Neutron Activator | `mekmm:large_solar_neutron_activator` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_solar_neutron_activator]; mined mekmm:large_solar_neutron_activator |
| Large Wind Generator | `mekmm:large_wind_generator` | Obtain: recipe mekanism:mek_data×1 [mekmm:large_wind_generator]; mined mekmm:large_wind_generator |
| Planting Station | `mekmm:planting_station` | Obtain: recipe mekanism:mek_data×1 [mekmm:planting_station]; mined mekmm:planting_station; Used in: 1: mekmm:factory/basic/planting |
| Recycler | `mekmm:recycler` | Obtain: recipe mekanism:mek_data×1 [mekmm:recycler]; mined mekmm:recycler; Used in: 1: mekmm:factory/basic/recycling |
| Replicator | `mekmm:replicator` | Obtain: recipe mekanism:mek_data×1 [mekmm:replicator]; mined mekmm:replicator; Used in: 1: mekmm:factory/basic/replicating |
| Solar Heat Generator | `mekmm:solar_heat_generator` | Obtain: mined mekmm:solar_heat_generator |
| Ultimate Max Chemical Tank | `mekmm:ultimate_max_chemical_tank` | Obtain: recipe mekanism:mek_data×2 [mekmm:max_chemical_tank/ultimate (+1)]; mined mekmm:ultimate_max_chemical_tank; Used in: 7: mekmm:large_antiprotonic_nucleosynthesizer, mekmm:large_chemical_infuser (+5) |
| Ultimate Mid Chemical Tank | `mekmm:ultimate_mid_chemical_tank` | Obtain: recipe mekanism:mek_data×2 [mekmm:mid_chemical_tank/ultimate (+1)]; mined mekmm:ultimate_mid_chemical_tank; Used in: 1: mekmm:max_chemical_tank/use_tank/ultimate |
| Wireless Charging Station | `mekmm:wireless_charging_station` | Obtain: recipe crafting_shaped×1 [mekmm:wireless_charging_station]; mined mekmm:wireless_charging_station |
| Wireless Transmission Station | `mekmm:wireless_transmission_station` | Obtain: recipe crafting_shaped×1 [mekmm:wireless_transmission_station]; mined mekmm:wireless_transmission_station |

### Factory tiers (64)

Adds Basic, Advanced, Elite, and Ultimate factory variants for Mekanism's extra processing machines (centrifuging, crystallizing, liquefying, oxidizing, painting, pigment extracting, pressing, recycling, stamping, lathing, rolling, planting, washing, dissolving, and more).

| Name | ID | Notes |
|---|---|---|
| Advanced Centrifuging Factory | `mekmm:advanced_centrifuging_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/centrifuging]; mined mekmm:advanced_centrifuging_factory; Used in: 1: mekmm:factory/elite/centrifuging |
| Advanced Crystallizing Factory | `mekmm:advanced_crystallizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/crystallizing]; mined mekmm:advanced_crystallizing_factory; Used in: 1: mekmm:factory/elite/crystallizing |
| Advanced Dissolving Factory | `mekmm:advanced_dissolving_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/dissolving]; mined mekmm:advanced_dissolving_factory; Used in: 1: mekmm:factory/elite/dissolving |
| Advanced Lathe Factory | `mekmm:advanced_lathing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/lathing]; mined mekmm:advanced_lathing_factory; Used in: 1: mekmm:factory/elite/lathing |
| Advanced Liquifying Factory | `mekmm:advanced_liquifying_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/liquifying]; mined mekmm:advanced_liquifying_factory; Used in: 1: mekmm:factory/elite/liquifying |
| Advanced Oxidizing Factory | `mekmm:advanced_oxidizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/oxidizing]; mined mekmm:advanced_oxidizing_factory; Used in: 1: mekmm:factory/elite/oxidizing |
| Advanced Painting Factory | `mekmm:advanced_painting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/painting]; mined mekmm:advanced_painting_factory; Used in: 1: mekmm:factory/elite/painting |
| Advanced Pigment Extracting Factory | `mekmm:advanced_pigment_extracting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/pigment_extracting]; mined mekmm:advanced_pigment_extracting_factory; Used in: 1: mekmm:factory/elite/pigment_extracting |
| Advanced Planting Factory | `mekmm:advanced_planting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/planting]; mined mekmm:advanced_planting_factory; Used in: 1: mekmm:factory/elite/planting |
| Advanced Pressing Factory | `mekmm:advanced_pressing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/pressing]; mined mekmm:advanced_pressing_factory; Used in: 1: mekmm:factory/elite/pressing |
| Advanced Pressurised Reacting Factory | `mekmm:advanced_pressurised_reacting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/pressurised_reacting]; mined mekmm:advanced_pressurised_reacting_factory; Used in: 1: mekmm:factory/elite/pressurised_reacting |
| Advanced Recycling Factory | `mekmm:advanced_recycling_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/recycling]; mined mekmm:advanced_recycling_factory; Used in: 1: mekmm:factory/elite/recycling |
| Advanced Replicating Factory | `mekmm:advanced_replicating_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/replicating]; mined mekmm:advanced_replicating_factory; Used in: 1: mekmm:factory/elite/replicating |
| Advanced Rolling Mill Factory | `mekmm:advanced_rolling_mill_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/rolling_mill]; mined mekmm:advanced_rolling_mill_factory; Used in: 1: mekmm:factory/elite/rolling_mill |
| Advanced Stamping Factory | `mekmm:advanced_stamping_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/stamping]; mined mekmm:advanced_stamping_factory; Used in: 1: mekmm:factory/elite/stamping |
| Advanced Washing Factory | `mekmm:advanced_washing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/advanced/washing]; mined mekmm:advanced_washing_factory; Used in: 1: mekmm:factory/elite/washing |
| Basic Centrifuging Factory | `mekmm:basic_centrifuging_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/centrifuging]; mined mekmm:basic_centrifuging_factory; Used in: 1: mekmm:factory/advanced/centrifuging |
| Basic Crystallizing Factory | `mekmm:basic_crystallizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/crystallizing]; mined mekmm:basic_crystallizing_factory; Used in: 1: mekmm:factory/advanced/crystallizing |
| Basic Dissolving Factory | `mekmm:basic_dissolving_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/dissolving]; mined mekmm:basic_dissolving_factory; Used in: 1: mekmm:factory/advanced/dissolving |
| Basic Lathe Factory | `mekmm:basic_lathing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/lathing]; mined mekmm:basic_lathing_factory; Used in: 1: mekmm:factory/advanced/lathing |
| Basic Liquifying Factory | `mekmm:basic_liquifying_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/liquifying]; mined mekmm:basic_liquifying_factory; Used in: 1: mekmm:factory/advanced/liquifying |
| Basic Oxidizing Factory | `mekmm:basic_oxidizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/oxidizing]; mined mekmm:basic_oxidizing_factory; Used in: 1: mekmm:factory/advanced/oxidizing |
| Basic Painting Factory | `mekmm:basic_painting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/painting]; mined mekmm:basic_painting_factory; Used in: 1: mekmm:factory/advanced/painting |
| Basic Pigment Extracting Factory | `mekmm:basic_pigment_extracting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/pigment_extracting]; mined mekmm:basic_pigment_extracting_factory; Used in: 1: mekmm:factory/advanced/pigment_extracting |
| Basic Planting Factory | `mekmm:basic_planting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/planting]; mined mekmm:basic_planting_factory; Used in: 1: mekmm:factory/advanced/planting |
| Basic Pressing Factory | `mekmm:basic_pressing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/pressing]; mined mekmm:basic_pressing_factory; Used in: 1: mekmm:factory/advanced/pressing |
| Basic Pressurised Reacting Factory | `mekmm:basic_pressurised_reacting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/pressurised_reacting]; mined mekmm:basic_pressurised_reacting_factory; Used in: 1: mekmm:factory/advanced/pressurised_reacting |
| Basic Recycling Factory | `mekmm:basic_recycling_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/recycling]; mined mekmm:basic_recycling_factory; Used in: 1: mekmm:factory/advanced/recycling |
| Basic Replicating Factory | `mekmm:basic_replicating_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/replicating]; mined mekmm:basic_replicating_factory; Used in: 1: mekmm:factory/advanced/replicating |
| Basic Rolling Mill Factory | `mekmm:basic_rolling_mill_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/rolling_mill]; mined mekmm:basic_rolling_mill_factory; Used in: 1: mekmm:factory/advanced/rolling_mill |
| Basic Stamping Factory | `mekmm:basic_stamping_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/stamping]; mined mekmm:basic_stamping_factory; Used in: 1: mekmm:factory/advanced/stamping |
| Basic Washing Factory | `mekmm:basic_washing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/basic/washing]; mined mekmm:basic_washing_factory; Used in: 1: mekmm:factory/advanced/washing |
| Elite Centrifuging Factory | `mekmm:elite_centrifuging_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/centrifuging]; mined mekmm:elite_centrifuging_factory; Used in: 1: mekmm:factory/ultimate/centrifuging |
| Elite Crystallizing Factory | `mekmm:elite_crystallizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/crystallizing]; mined mekmm:elite_crystallizing_factory; Used in: 1: mekmm:factory/ultimate/crystallizing |
| Elite Dissolving Factory | `mekmm:elite_dissolving_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/dissolving]; mined mekmm:elite_dissolving_factory; Used in: 1: mekmm:factory/ultimate/dissolving |
| Elite Lathe Factory | `mekmm:elite_lathing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/lathing]; mined mekmm:elite_lathing_factory; Used in: 1: mekmm:factory/ultimate/lathing |
| Elite Liquifying Factory | `mekmm:elite_liquifying_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/liquifying]; mined mekmm:elite_liquifying_factory; Used in: 1: mekmm:factory/ultimate/liquifying |
| Elite Oxidizing Factory | `mekmm:elite_oxidizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/oxidizing]; mined mekmm:elite_oxidizing_factory; Used in: 1: mekmm:factory/ultimate/oxidizing |
| Elite Painting Factory | `mekmm:elite_painting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/painting]; mined mekmm:elite_painting_factory; Used in: 1: mekmm:factory/ultimate/painting |
| Elite Pigment Extracting Factory | `mekmm:elite_pigment_extracting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/pigment_extracting]; mined mekmm:elite_pigment_extracting_factory; Used in: 1: mekmm:factory/ultimate/pigment_extracting |
| Elite Planting Factory | `mekmm:elite_planting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/planting]; mined mekmm:elite_planting_factory; Used in: 1: mekmm:factory/ultimate/planting |
| Elite Pressing Factory | `mekmm:elite_pressing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/pressing]; mined mekmm:elite_pressing_factory; Used in: 1: mekmm:factory/ultimate/pressing |
| Elite Pressurised Reacting Factory | `mekmm:elite_pressurised_reacting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/pressurised_reacting]; mined mekmm:elite_pressurised_reacting_factory; Used in: 1: mekmm:factory/ultimate/pressurised_reacting |
| Elite Recycling Factory | `mekmm:elite_recycling_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/recycling]; mined mekmm:elite_recycling_factory; Used in: 1: mekmm:factory/ultimate/recycling |
| Elite Replicating Factory | `mekmm:elite_replicating_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/replicating]; mined mekmm:elite_replicating_factory; Used in: 1: mekmm:factory/ultimate/replicating |
| Elite Rolling Mill Factory | `mekmm:elite_rolling_mill_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/rolling_mill]; mined mekmm:elite_rolling_mill_factory; Used in: 1: mekmm:factory/ultimate/rolling_mill |
| Elite Stamping Factory | `mekmm:elite_stamping_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/stamping]; mined mekmm:elite_stamping_factory; Used in: 1: mekmm:factory/ultimate/stamping |
| Elite Washing Factory | `mekmm:elite_washing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/elite/washing]; mined mekmm:elite_washing_factory; Used in: 1: mekmm:factory/ultimate/washing |
| Ultimate Centrifuging Factory | `mekmm:ultimate_centrifuging_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/centrifuging]; mined mekmm:ultimate_centrifuging_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/centrifuging |
| Ultimate Crystallizing Factory | `mekmm:ultimate_crystallizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/crystallizing]; mined mekmm:ultimate_crystallizing_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/crystallizing |
| Ultimate Dissolving Factory | `mekmm:ultimate_dissolving_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/dissolving]; mined mekmm:ultimate_dissolving_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/dissolving |
| Ultimate Lathe Factory | `mekmm:ultimate_lathing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/lathing]; mined mekmm:ultimate_lathing_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/lathing |
| Ultimate Liquifying Factory | `mekmm:ultimate_liquifying_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/liquifying]; mined mekmm:ultimate_liquifying_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/liquifying |
| Ultimate Oxidizing Factory | `mekmm:ultimate_oxidizing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/oxidizing]; mined mekmm:ultimate_oxidizing_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/oxidizing |
| Ultimate Painting Factory | `mekmm:ultimate_painting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/painting]; mined mekmm:ultimate_painting_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/painting |
| Ultimate Pigment Extracting Factory | `mekmm:ultimate_pigment_extracting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/pigment_extracting]; mined mekmm:ultimate_pigment_extracting_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/pigment_extracting |
| Ultimate Planting Factory | `mekmm:ultimate_planting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/planting]; mined mekmm:ultimate_planting_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/planting |
| Ultimate Pressing Factory | `mekmm:ultimate_pressing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/pressing]; mined mekmm:ultimate_pressing_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/pressing |
| Ultimate Pressurised Reacting Factory | `mekmm:ultimate_pressurised_reacting_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/pressurised_reacting]; mined mekmm:ultimate_pressurised_reacting_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/pressurised_reacting |
| Ultimate Recycling Factory | `mekmm:ultimate_recycling_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/recycling]; mined mekmm:ultimate_recycling_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/recycling |
| Ultimate Replicating Factory | `mekmm:ultimate_replicating_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/replicating]; mined mekmm:ultimate_replicating_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/replicating |
| Ultimate Rolling Mill Factory | `mekmm:ultimate_rolling_mill_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/rolling_mill]; mined mekmm:ultimate_rolling_mill_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/rolling_mill |
| Ultimate Stamping Factory | `mekmm:ultimate_stamping_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/stamping]; mined mekmm:ultimate_stamping_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/stamping |
| Ultimate Washing Factory | `mekmm:ultimate_washing_factory` | Obtain: recipe mekanism:mek_data×1 [mekmm:factory/ultimate/washing]; mined mekmm:ultimate_washing_factory; Used in: 1: mekanism_extras:compat/mekmm/factory/absolute/washing |

## Items and gear

### Silver processing, ores, and components (20)

| Name | ID | Notes |
|---|---|---|
| Advanced Electrolysis Core | `mekmm:advanced_electrolysis_core` | Obtain: recipe mekanism:mek_data×1 [mekmm:advanced_electrolysis_core]; Used in: 2: mekmm:large_electrolytic_separator, mekmm:large_gas_burning_generator |
| Block of Raw Silver | `mekmm:block_raw_silver` | Used in: 13: alltheores:processing/silver/clump/from_raw_block, alltheores:processing/silver/shard/from_raw_block (+11) |
| Block of Silver | `mekmm:block_silver` | Used in: 13: alchemistry:dissolver/storage_blocks/silver, createmetalwork:bigcannons/melting/silver_block_from_alltheores (+11) |
| Silver Clump | `mekmm:clump_silver` | Obtain: recipe mekanism:purifying×4 [mekmm:processing/silver/clump/from_ore (+3)]; Used in: 3: alltheores:processing/silver/dirty_dust/from_clump, ars_unification:crush/alltheores/processing/silver/dirty_dust/from_clump (+1) |
| Silver Crystal | `mekmm:crystal_silver` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekmm/crystal_silver/activate (+1)]; Used in: 6: alltheores:processing/silver/shard/from_crystal, atomicadditions:activated_crystal_rhenium (+4) |
| Deepslate Silver Ore | `mekmm:deepslate_silver_ore` | Used in: 18: alchemistry:dissolver/ores/silver, alltheores:crafting/hammer/silver/dust_from_ore (+16) |
| Dirty Silver Dust | `mekmm:dirty_dust_silver` | Obtain: recipe mekanism:crushing×1 [mekmm:processing/silver/dirty_dust/from_clump]; Used in: 7: createmetalwork:splashing/silver_dust_from_dirty_from_alltheores, createmetalwork:tfmg/arc_furnace/silver_from_alltheores (+5) |
| Silver Dust | `mekmm:dust_silver` | Used in: 23: alchemistry:dissolver/dusts/silver, alltheores:crafting/electrum/alloy_blending_from_dust (+21) |
| Empty Crystal | `mekmm:empty_crystal` | Obtain: recipe mekanism:reaction×1 [mekmm:reaction/empty_crystal]; Used in: 1: mekmm:nucleosynthesizing/uu_matter |
| Enriched Silver | `mekmm:enriched_silver` | Obtain: recipe mekanism:enriching×1 [mekmm:enriching/enriched/carbon] |
| Silver Ingot | `mekmm:ingot_silver` | Used in: 57: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+55) |
| TedXenon | `mekmm:modeler_doll` | Obtain: recipe mekanism:compressing×1 [mekmm:compressing/modeler_doll]; mined mekmm:modeler_doll |
| Silver Nugget | `mekmm:nugget_silver` | Used in: 14: ae2:matter_cannon/nuggets/silver, alchemistry:dissolver/nuggets/silver (+12) |
| Presser | `mekmm:presser` | Obtain: recipe mekanism:mek_data×1 [mekmm:presser]; mined mekmm:presser; Used in: 1: mekmm:factory/basic/pressing |
| Raw Silver | `mekmm:raw_silver` | Used in: 26: alltheores:crafting/hammer/silver/dust_from_raw, alltheores:processing/silver/clump/from_raw (+24) |
| Reflector | `mekmm:reflector` | durability 250; Obtain: recipe mekmm:pressing×1 [mekmm:presser/reflector] |
| Scrap | `mekmm:scrap` | Obtain: recipe mekmm:recycler×3 [mekmm:recycler/from_dirt (+2)]; Used in: 1: mekmm:compressing/scrap_box |
| Scrap Box | `mekmm:scrap_box` | Obtain: recipe mekanism:compressing×1 [mekmm:compressing/scrap_box]; Used in: 1: mekmm:reaction/empty_crystal |
| Silver Shard | `mekmm:shard_silver` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×2, atomicadditions:activated_crystal_rhenium×2, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/alltheores/silver_crystal/hydrogen_chloride (+7)]; Used in: 2: alltheores:processing/silver/clump/from_shard, mekmm:processing/silver/clump/from_shard |
| Silver Ore | `mekmm:silver_ore` | Used in: 18: alchemistry:dissolver/ores/silver, alltheores:crafting/hammer/silver/dust_from_ore (+16) |

## Technical behaviour

- Extends Mekanism's block/recipe/ore registries with silver slurry/ore processing, CNC metalworking (`cnc_lathe`, `cnc_rolling_mill`, `cnc_stamper`), wireless/large single-block upgrades, UU-matter/chemical/fluid replication, and mid/max chemical tanks.
- `mekmm` rows without an `obtain` column in TSV (such as `block_silver`, `dust_silver`, `ingot_silver`, `deepslate_silver_ore`) come from worldgen, ore tags/unification, or smelting/storage conversions not flagged in the single-item recipe summary.

## Integrations

- **Required:** [Mekanism](mekanism.md) (`[10.7.19,)`).
- **Optional:** `evolvedmekanism` (not installed).
- **Cross-mod recipes:** TSV shows `atomicadditions:activated_crystal` feeding `mekmm:crystal_silver`.

## Evidence

- `pack/mods/mekanism-more-machine.pw.toml` (`mekmm-1.21.1-1.4.2.jar`, sha1 `7f5ad79707022186dfc5ffd0120150cabd3d333e`, CurseForge `1275257` / `9393169`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, and `mekmm.mixins.json`.
- `docs/mods/reference/data/mekanism-more-machine.tsv` (`122` TSV lines covering `121` data IDs).
