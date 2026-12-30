+++
path = "mods/mekanism-utilities.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Mekanism:Utilities

Mekanism:Utilities (`mekanism_utilities`, `mekanism_utilities-1.21.1-1.4.10.jar`, `both` sides, MIT License, author `Takenokoshi`) adds compact Mekanism multiblock alternatives, chemical/polymer processing chains, greenhouses, universal storage, smelting factories, ratio splitters, and utility machines (`187` runtime data IDs, `912` data files, `477` asset files, `243` decompiled source files).

## In this pack

- **Build:** `mekanism_utilities-1.21.1-1.4.10.jar` (`sha1:52c7576b5337d2571aaf2adb7bc98c574280a54d`, CurseForge `1547038` / file `8836880`, `side = "both"`, `pack/mods/mekanism-utilities.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "mekanism_utilities"`, `version = "1.21.1-1.4.10"`.
- **Dependencies:** Requires `neoforge` (`[21.1.244,)`, `BOTH`), `minecraft` (`[1.21.1]`, `BOTH`), `mekanism` (`[10.7.19,)`, `BOTH`), `mekanismgenerators` (`[10.7.19,)`, `BOTH`), `mekanismtools` (`[10.7.19,)`, `BOTH`), `mekanismadditions` (`[10.7.19,)`, `BOTH`), and `mek_addon_lib` (`[1.0.8,)`, `BOTH`). Optional: `mwgr` (`[1211-1.1.1,)`), `ae2` (`[19.2.17,)`), `appmek` (`[1.6.3,)`), `advanced_ae` (`[1.6.11-1.21.1,)`), `extendedae` (`[1.21-2.2.32-neoforge,)`).
- **Mixins (`mekanism_utilities.mixins.json`, `defaultRequire = 1`, `3` common, `0` client, `0` server):** `mekanism.DataTypeMixin`, `minecraft.RecipeManagerMixin`, `mwgr.InfiniteFluidHandlerItemMixin`.
- **Pack overrides:** None under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.
- **Runtime config (`config/Mekanism/mekut-general.toml`):** `standardMachinePerformance = 200.0` (range `200.0 ~ 48000.0`).

### Problems found

- **Runtime `NoSuchMethodError` risk via [Mekanism Addon Library](mekanism-addon-library.md):** Six `mekanism_utilities` block entities call `EjectorComponentUtils.setCanChemicalTankEject` (`BEChemicalRatioSplitter`, `BEAbstractCompactFissionReactor`, `BEAbstractPyrolysisMachine`, `BEAbstractCompactFusionReactor`, `BEAbstractSmallDigitalReactionChamber`, and `BEAbstractCompactBoiler`). In `Mekanism-1.21.1-10.7.20.86.jar`, `TileComponentEjector.setCanTankEject(Predicate)` was replaced by `setCanChemicalTankEject(BiPredicate)`, matching the mixin incompatibility documented on [Mekanism Addon Library](mekanism-addon-library.md).
- **Metadata hygiene:** `META-INF/neoforge.mods.toml` retains commented `change.me.*` placeholder URLs.

## Resources, machines and logistics

### Blocks (1)

| Name | ID | Notes |
|---|---|---|
| Xp | `mekanism_utilities:xp` | hardness 100; Obtain: recipe mekanism:chemical_conversion×1, mekanism:rotary×1, mekanism_utilities:small_digital_reaction_chamber×4 [mekanism_utilities:chemical_conversion/xp (+5)] |

### Chemicals (51)

| Name | ID | Notes |
|---|---|---|
| 1,2-Dichloroethane | `mekanism_utilities:1.2-dichloroethane` | Obtain: registry mekanism:chemical |
| Acetylene | `mekanism_utilities:acetylene` | Obtain: registry mekanism:chemical |
| Adipamide | `mekanism_utilities:adipamide` | Obtain: registry mekanism:chemical |
| Adipic Acid | `mekanism_utilities:adipic_acid` | Obtain: registry mekanism:chemical |
| Adiponitrile | `mekanism_utilities:adiponitrile` | Obtain: registry mekanism:chemical |
| Amethyst | `mekanism_utilities:amethyst` | Obtain: registry mekanism:chemical |
| Astral Ether | `mekanism_utilities:astral_ether` | Obtain: registry mekanism:chemical |
| Benzene | `mekanism_utilities:benzene` | Obtain: registry mekanism:chemical |
| Carbon Monoxide | `mekanism_utilities:carbon_monoxide` | Obtain: registry mekanism:chemical |
| Chloroethylene | `mekanism_utilities:chloroethylene` | Obtain: registry mekanism:chemical |
| Clean Amethyst Slurry | `mekanism_utilities:clean_amethyst_slurry` | Obtain: registry mekanism:chemical |
| Clean Certus Quartz Slurry | `mekanism_utilities:clean_certus_quartz_slurry` | Obtain: registry mekanism:chemical |
| Clean Coal Slurry | `mekanism_utilities:clean_coal_slurry` | Obtain: registry mekanism:chemical |
| Clean Diamond Slurry | `mekanism_utilities:clean_diamond_slurry` | Obtain: registry mekanism:chemical |
| Clean Emerald Slurry | `mekanism_utilities:clean_emerald_slurry` | Obtain: registry mekanism:chemical |
| Clean Entro Slurry | `mekanism_utilities:clean_entro_slurry` | Obtain: registry mekanism:chemical |
| Clean Fluorite Slurry | `mekanism_utilities:clean_fluorite_slurry` | Obtain: registry mekanism:chemical |
| Clean Lapis Lazuli Slurry | `mekanism_utilities:clean_lapis_lazuli_slurry` | Obtain: registry mekanism:chemical |
| Clean Netherite Slurry | `mekanism_utilities:clean_netherite_slurry` | Obtain: registry mekanism:chemical |
| Clean Overload Slurry | `mekanism_utilities:clean_overload_slurry` | Obtain: registry mekanism:chemical |
| Clean Quartz Slurry | `mekanism_utilities:clean_quartz_slurry` | Obtain: registry mekanism:chemical |
| Clean Redstone Slurry | `mekanism_utilities:clean_redstone_slurry` | Obtain: registry mekanism:chemical |
| Clean Silicon Slurry | `mekanism_utilities:clean_silicon_slurry` | Obtain: registry mekanism:chemical |
| Cyclohexane | `mekanism_utilities:cyclohexane` | Obtain: registry mekanism:chemical |
| Dirty Amethyst Slurry | `mekanism_utilities:dirty_amethyst_slurry` | Obtain: registry mekanism:chemical |
| Dirty Certus Quartz Slurry | `mekanism_utilities:dirty_certus_quartz_slurry` | Obtain: registry mekanism:chemical |
| Dirty Coal Slurry | `mekanism_utilities:dirty_coal_slurry` | Obtain: registry mekanism:chemical |
| Dirty Diamond Slurry | `mekanism_utilities:dirty_diamond_slurry` | Obtain: registry mekanism:chemical |
| Dirty Emerald Slurry | `mekanism_utilities:dirty_emerald_slurry` | Obtain: registry mekanism:chemical |
| Dirty Entro Slurry | `mekanism_utilities:dirty_entro_slurry` | Obtain: registry mekanism:chemical |
| Dirty Fluorite Slurry | `mekanism_utilities:dirty_fluorite_slurry` | Obtain: registry mekanism:chemical |
| Dirty Lapis Lazuli Slurry | `mekanism_utilities:dirty_lapis_lazuli_slurry` | Obtain: registry mekanism:chemical |
| Dirty Netherite Slurry | `mekanism_utilities:dirty_netherite_slurry` | Obtain: registry mekanism:chemical |
| Dirty Overload Slurry | `mekanism_utilities:dirty_overload_slurry` | Obtain: registry mekanism:chemical |
| Dirty Quartz Slurry | `mekanism_utilities:dirty_quartz_slurry` | Obtain: registry mekanism:chemical |
| Dirty Redstone Slurry | `mekanism_utilities:dirty_redstone_slurry` | Obtain: registry mekanism:chemical |
| Dirty Silicon Slurry | `mekanism_utilities:dirty_silicon_slurry` | Obtain: registry mekanism:chemical |
| Enriched Xp | `mekanism_utilities:enriched_xp` | Obtain: registry mekanism:chemical |
| Glowstone | `mekanism_utilities:glowstone` | Obtain: registry mekanism:chemical |
| Hexamethylene Diamine | `mekanism_utilities:hexamethylene_diamine` | Obtain: registry mekanism:chemical |
| Hydrogen Chloride-Oxigen Mixed Gas | `mekanism_utilities:hydrogen_chloride-oxigen_mixed_gas` | Obtain: registry mekanism:chemical |
| Iridium | `mekanism_utilities:iridium` | Obtain: registry mekanism:chemical |
| KA Oil | `mekanism_utilities:ka_oil` | Obtain: registry mekanism:chemical |
| Methanol | `mekanism_utilities:methanol` | Obtain: registry mekanism:chemical |
| Netherite | `mekanism_utilities:netherite` | Obtain: registry mekanism:chemical |
| Polyamide Fiber | `mekanism_utilities:polyamide_fiber` | Obtain: registry mekanism:chemical |
| Polypropylene | `mekanism_utilities:polypropylene` | Obtain: registry mekanism:chemical |
| Polyvinyl Chloride | `mekanism_utilities:polyvinyl_chloride` | Obtain: registry mekanism:chemical |
| Propylene | `mekanism_utilities:propylene` | Obtain: registry mekanism:chemical |
| Refined Lapis Lazuli | `mekanism_utilities:refined_lapis_lazuli` | Obtain: registry mekanism:chemical |
| Xp | `mekanism_utilities:xp` | Obtain: registry mekanism:chemical |

### Machines, items, ores, and components (136)

| Name | ID | Notes |
|---|---|---|
| Absolute Smelting Factory | `mekanism_utilities:absolute_smelting_factory` | Obtain: mined mekanism_utilities:absolute_smelting_factory |
| Advanced Smelting Factory | `mekanism_utilities:advanced_smelting_factory` | Obtain: mined mekanism_utilities:advanced_smelting_factory |
| Amethyst Clump | `mekanism_utilities:amethyst_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/amethyst/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/amethyst/dust/from_clump, mekanism_utilities:processing/amethyst/dust/from_clump (+1) |
| Amethyst Crystal | `mekanism_utilities:amethyst_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/amethyst_crystal/activate (+1)]; Used in: 4: atomicadditions:generated/activated_crystal/mekanism_utilities/amethyst_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/amethyst_crystal/hydrogen_chloride (+2) |
| Amethyst Dust | `mekanism_utilities:amethyst_dust` | Obtain: recipe ars_nouveau:crush×2, mekanism:crushing×2 [ars_unification:crush/mekanism_utilities/processing/amethyst/dust (+3)]; Used in: 3: irons_spellbooks:filling/arcane_essence, mekanism_utilities:chemical_conversion/amethyst_1 (+1) |
| Amethyst Ore | `mekanism_utilities:amethyst_ore` | Used in: 4: mekanism_utilities:processing/amethyst/clump/from_ore, mekanism_utilities:processing/amethyst/raw_from_ore (+2) |
| Amethyst Shard | `mekanism_utilities:amethyst_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/amethyst_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/amethyst/clump/from_shard |
| Aqua Dye | `mekanism_utilities:aqua_dye` | Obtain: recipe mekanism:combining×2, mekanism:painting×1 [mekanism_utilities:combining/dye/aqua_1 (+2)]; Used in: 2: mekanism_utilities:crafting/hq_concreate/aqua_powder, mekanism_utilities:pigment_extracting/dye/aqua |
| Artificial Bedrock | `mekanism_utilities:artificial_bedrock` | Obtain: recipe mekanism_utilities:small_digital_reaction_chamber×1 [mekanism_utilities:small_digital_reaction_chamber/artificial_bedrock] |
| Artificial Star | `mekanism_utilities:artificial_star` | Obtain: recipe mekanism_utilities:stellar_genesis×2 [mekanism_utilities:stellar_genesis/artificial_star (+1)]; Used in: 7: mekanism_utilities:aae_reaction/quantum_alloy_plate, mekanism_utilities:antiprotonic_nucleosynthesizing/artificial_star/heart_of_the_sea (+5) |
| Augment Control Circuit | `mekanism_utilities:augment_control_circuit` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/augment_control_circuit]; Used in: 6: mekanism_utilities:crafting/machine/lazer_compress_nucleo_synthesizer, mekanism_utilities:crafting/tier_installer/augment_universal_storage (+4) |
| Augment Universal Storage | `mekanism_utilities:augment_universal_storage` | Obtain: mined mekanism_utilities:augment_universal_storage |
| Augment Universal Storage Tier Installer | `mekanism_utilities:augment_universal_storage_tier_installer` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/tier_installer/augment_universal_storage] |
| Basic Smelting Factory | `mekanism_utilities:basic_smelting_factory` | Obtain: mined mekanism_utilities:basic_smelting_factory |
| Calcium Carbide Dust | `mekanism_utilities:calcium_carbide_dust` | Obtain: recipe mekanism:metallurgic_infusing×1 [mekanism_utilities:metallurgic_infusing/calcium_carbide_dust]; Used in: 1: mekanism_utilities:small_digital_reaction_chamber/acetylene |
| Calcium Hydroxide Dust | `mekanism_utilities:calcium_hydroxide_dust` | Obtain: recipe mekanism_utilities:small_digital_reaction_chamber×1 [mekanism_utilities:small_digital_reaction_chamber/acetylene]; Used in: 1: mekanism_utilities:smelting/calcium_oxide_dust |
| Certus Quartz Clump | `mekanism_utilities:certus_quartz_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/certus_quartz/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/certus_quartz/dust/from_clump, mekanism_utilities:processing/certus_quartz/dust/from_clump (+1) |
| Certus Quartz Crystal | `mekanism_utilities:certus_quartz_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/certus_quartz_crystal/activate (+1)]; Used in: 5: atomicadditions:generated/activated_crystal/mekanism_utilities/certus_quartz_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/certus_quartz_crystal/hydrogen_chloride (+3) |
| Certus Quartz Ore | `mekanism_utilities:certus_quartz_ore` | Used in: 4: mekanism_utilities:processing/certus_quartz/clump/from_ore, mekanism_utilities:processing/certus_quartz/raw_from_ore (+2) |
| Certus Quartz Shard | `mekanism_utilities:certus_quartz_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/certus_quartz_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/certus_quartz/clump/from_shard |
| Chemical Cutter | `mekanism_utilities:chemical_cutter` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/chemical_cutter_eae]; mined mekanism_utilities:chemical_cutter |
| Chemical Ratio Splitter | `mekanism_utilities:chemical_ratio_splitter` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/chemical_ratio_splitter]; mined mekanism_utilities:chemical_ratio_splitter |
| Coal Clump | `mekanism_utilities:coal_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/coal/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/coal/dust/from_clump, mekanism_utilities:processing/coal/dust/from_clump (+1) |
| Coal Crystal | `mekanism_utilities:coal_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/coal_crystal/activate (+1)]; Used in: 5: atomicadditions:activated_crystal_rhenium, atomicadditions:generated/activated_crystal/mekanism_utilities/coal_crystal/activate (+3) |
| Coal Shard | `mekanism_utilities:coal_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/coal_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/coal/clump/from_shard |
| Cobblestone Supplier | `mekanism_utilities:cobblestone_supplier` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/cobblestone_supplier] |
| Comet Control Circuit | `mekanism_utilities:comet_control_circuit` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/comet_control_circuit]; Used in: 2: mekanism_utilities:crafting/machine/stellar_genesis_chamber, mekanism_utilities:small_digital_assembler/meteor_collector |
| Compact Boiler | `mekanism_utilities:compact_boiler` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/compact_boiler]; mined mekanism_utilities:compact_boiler |
| Compact Fission Reactor | `mekanism_utilities:compact_fission_reactor` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/compact_fission_reactor]; mined mekanism_utilities:compact_fission_reactor |
| Compact Fusion Reactor | `mekanism_utilities:compact_fusion_reactor` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/compact_fusion_reactor]; mined mekanism_utilities:compact_fusion_reactor; Used in: 1: mekanism_utilities:small_digital_assembler/meteor_collector |
| Compact Industrial Turbine | `mekanism_utilities:compact_industrial_turbine` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/compact_industrial_turbine]; mined mekanism_utilities:compact_industrial_turbine |
| Compact Naquadah Reactor | `mekanism_utilities:compact_naquadah_reactor` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/compact_naquadah_reactor]; mined mekanism_utilities:compact_naquadah_reactor |
| Compact Supercritical Phase Shifter | `mekanism_utilities:compact_supercritical_phase_shifter` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/compact_sps]; mined mekanism_utilities:compact_supercritical_phase_shifter |
| Compact Thermal Evaporation Plant | `mekanism_utilities:compact_thermal_evaporation_plant` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/compact_tep]; mined mekanism_utilities:compact_thermal_evaporation_plant |
| Composite Alloy | `mekanism_utilities:composite_alloy` | Obtain: recipe mekanism:metallurgic_infusing×1 [mekanism_utilities:metallurgic_infusing/composite_alloy]; Used in: 5: mekanism_utilities:crafting/augment_control_circuit, mekanism_utilities:small_digital_assembler/compact_fusion_reactor (+3) |
| Convergent Alloy | `mekanism_utilities:convergent_alloy` | Obtain: recipe mekanism:metallurgic_infusing×1 [mekanism_utilities:metallurgic_infusing/convergent_alloy]; Used in: 3: mekanism_utilities:crafting/standard_control_circuit, mekanism_utilities:metallurgic_infusing/composite_alloy (+1) |
| Cosmic Smelting Factory | `mekanism_utilities:cosmic_smelting_factory` | Obtain: mined mekanism_utilities:cosmic_smelting_factory |
| Dark Red Dye | `mekanism_utilities:dark_red_dye` | Obtain: recipe mekanism:combining×2, mekanism:painting×1 [mekanism_utilities:combining/dye/dark_red_1 (+2)]; Used in: 2: mekanism_utilities:crafting/hq_concreate/dark_red_powder, mekanism_utilities:pigment_extracting/dye/dark_red |
| Diamond Clump | `mekanism_utilities:diamond_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/diamond/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/diamond/dust/from_clump, mekanism_utilities:processing/diamond/dust/from_clump (+1) |
| Diamond Crystal | `mekanism_utilities:diamond_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/diamond_crystal/activate (+1)]; Used in: 6: atomicadditions:activated_crystal_rhenium, atomicadditions:generated/activated_crystal/mekanism_utilities/diamond_crystal/activate (+4) |
| Diamond Shard | `mekanism_utilities:diamond_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/diamond_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/diamond/clump/from_shard |
| Digital Control Circuit | `mekanism_utilities:digital_control_circuit` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/digital_control_circuit]; Used in: 9: mekanism_utilities:crafting/machine/ice_maker_ae2, mekanism_utilities:crafting/machine/pyrolysis_machine (+7) |
| Digital Universal Storage | `mekanism_utilities:digital_universal_storage` | Obtain: mined mekanism_utilities:digital_universal_storage |
| Digital Universal Storage Tier Installer | `mekanism_utilities:digital_universal_storage_tier_installer` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/tier_installer/digital_universal_storage] |
| Elastic Alloy | `mekanism_utilities:elastic_alloy` | Obtain: recipe mekanism:metallurgic_infusing×1 [mekanism_utilities:metallurgic_infusing/elastic_alloy]; Used in: 8: mekanism_utilities:crafting/digital_control_circuit, mekanism_utilities:crafting/machine/chemical_ratio_splitter (+6) |
| Elite Smelting Factory | `mekanism_utilities:elite_smelting_factory` | Obtain: mined mekanism_utilities:elite_smelting_factory |
| Emerald Clump | `mekanism_utilities:emerald_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/emerald/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/emerald/dust/from_clump, mekanism_utilities:processing/emerald/dust/from_clump (+1) |
| Emerald Crystal | `mekanism_utilities:emerald_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/emerald_crystal/activate (+1)]; Used in: 4: atomicadditions:generated/activated_crystal/mekanism_utilities/emerald_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/emerald_crystal/hydrogen_chloride (+2) |
| Emerald Shard | `mekanism_utilities:emerald_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/emerald_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/emerald/clump/from_shard |
| Enriched Amethyst | `mekanism_utilities:enriched_amethyst` | Obtain: recipe mekanism:enriching×1 [mekanism_utilities:enriching/enriched_amethyst]; Used in: 1: mekanism_utilities:chemical_conversion/amethyst_2 |
| Enriched Glowstone | `mekanism_utilities:enriched_glowstone` | Obtain: recipe mekanism:enriching×1 [mekanism_utilities:enriching/enriched_glowstone]; Used in: 1: mekanism_utilities:chemical_conversion/glowstone_2 |
| Enriched Lapis Lazuli | `mekanism_utilities:enriched_lapis_lazuli` | Obtain: recipe mekanism:enriching×1 [mekanism_utilities:enriching/enriched_lapis_lazuli]; Used in: 1: mekanism_utilities:chemical_conversion/refined_lapis_lazuli_2 |
| Entro Clump | `mekanism_utilities:entro_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/entro/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/entro/dust/from_clump, mekanism_utilities:processing/entro/dust/from_clump (+1) |
| Entro Crystal | `mekanism_utilities:entro_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/entro_crystal/activate (+1)]; Used in: 4: atomicadditions:generated/activated_crystal/mekanism_utilities/entro_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/entro_crystal/hydrogen_chloride (+2) |
| Entro Ore | `mekanism_utilities:entro_ore` | Used in: 4: mekanism_utilities:processing/entro/clump/from_ore, mekanism_utilities:processing/entro/raw_from_ore (+2) |
| Entro Shard | `mekanism_utilities:entro_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/entro_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/entro/clump/from_shard |
| Fluid Ratio Splitter | `mekanism_utilities:fluid_ratio_splitter` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/fluid_ratio_splitter]; mined mekanism_utilities:fluid_ratio_splitter |
| Fluorite Clump | `mekanism_utilities:fluorite_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/fluorite/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/fluorite/dust/from_clump, mekanism_utilities:processing/fluorite/dust/from_clump (+1) |
| Fluorite Crystal | `mekanism_utilities:fluorite_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/fluorite_crystal/activate (+1)]; Used in: 5: atomicadditions:activated_crystal_rhenium, atomicadditions:generated/activated_crystal/mekanism_utilities/fluorite_crystal/activate (+3) |
| Fluorite Shard | `mekanism_utilities:fluorite_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/fluorite_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/fluorite/clump/from_shard |
| Golden Redstone | `mekanism_utilities:golden_redstone` | Obtain: recipe mekanism:metallurgic_infusing×1 [mekanism_utilities:metallurgic_infusing/golden_redstone]; Used in: 1: mekanism_utilities:metallurgic_infusing/glowstone_dust |
| Green House | `mekanism_utilities:green_house` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/green_house]; mined mekanism_utilities:green_house |
| Ice Maker | `mekanism_utilities:ice_maker` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/ice_maker_ae2]; mined mekanism_utilities:ice_maker |
| Infinite Smelting Factory | `mekanism_utilities:infinite_smelting_factory` | Obtain: mined mekanism_utilities:infinite_smelting_factory |
| Iridium Dust | `mekanism_utilities:iridium_dust` | Obtain: recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:crystallizing×1 [ars_unification:crush/mekanism_utilities/processing/iridium/dust (+2)]; Used in: 1: mekanism_utilities:processing/iridium/ingot_smelting |
| Iridium Ingot | `mekanism_utilities:iridium_ingot` | Obtain: recipe smelting×1 [mekanism_utilities:processing/iridium/ingot_smelting]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/iridium/dust, mekanism_utilities:processing/iridium/dust (+1) |
| Item Ratio Splitter | `mekanism_utilities:item_ratio_splitter` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/item_ratio_splitter]; mined mekanism_utilities:item_ratio_splitter |
| Lapis Lazuli Clump | `mekanism_utilities:lapis_lazuli_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/lapis_lazuli/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/lapis_lazuli/dust/from_clump, mekanism_utilities:processing/lapis_lazuli/dust/from_clump (+1) |
| Lapis Lazuli Crystal | `mekanism_utilities:lapis_lazuli_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/lapis_lazuli_crystal/activate (+1)]; Used in: 5: atomicadditions:generated/activated_crystal/mekanism_utilities/lapis_lazuli_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/lapis_lazuli_crystal/hydrogen_chloride (+3) |
| Lapis Lazuli Shard | `mekanism_utilities:lapis_lazuli_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/lapis_lazuli_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/lapis_lazuli/clump/from_shard |
| Lazer Compress Nucleo Synthesizer | `mekanism_utilities:lazer_compress_nucleo_synthesizer` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/lazer_compress_nucleo_synthesizer]; mined mekanism_utilities:lazer_compress_nucleo_synthesizer |
| Me Infinity Rainbow Cell | `mekanism_utilities:me_infinity_rainbow_cell` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/me_infinity_rainbow_cell] |
| Meteor Collector | `mekanism_utilities:meteor_collector` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/meteor_collector]; mined mekanism_utilities:meteor_collector |
| Netherite Clump | `mekanism_utilities:netherite_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/netherite/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/netherite/dust/from_clump, mekanism_utilities:processing/netherite/dust/from_clump (+1) |
| Netherite Crystal | `mekanism_utilities:netherite_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/netherite_crystal/activate (+1)]; Used in: 4: atomicadditions:generated/activated_crystal/mekanism_utilities/netherite_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/netherite_crystal/hydrogen_chloride (+2) |
| Netherite Ore | `mekanism_utilities:netherite_ore` | Obtain: recipe mekanism_utilities:meteor_collector×1 [mekanism_utilities:meteor_collector/nether]; Used in: 4: mekanism_utilities:processing/netherite/clump/from_ore, mekanism_utilities:processing/netherite/raw_from_ore (+2) |
| Netherite Shard | `mekanism_utilities:netherite_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/netherite_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/netherite/clump/from_shard |
| Nonwoven Fabric | `mekanism_utilities:nonwoven_fabric` | Obtain: recipe mekanism:crystallizing×1 [mekanism_utilities:chemical_crystallizing/nonwoven_fabric]; Used in: 1: mekanism_utilities:compressing/leather |
| Overload Clump | `mekanism_utilities:overload_clump` | Obtain: recipe mekanism:purifying×3 [mekanism_utilities:processing/overload/clump/from_raw (+2)] |
| Overload Crystal | `mekanism_utilities:overload_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/overload_crystal/activate (+1)]; Used in: 4: atomicadditions:generated/activated_crystal/mekanism_utilities/overload_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/overload_crystal/hydrogen_chloride (+2) |
| Overload Shard | `mekanism_utilities:overload_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×3 [atomicadditions:generated/activated_crystal/mekanism_utilities/overload_crystal/hydrogen_chloride (+4)]; Used in: 1: mekanism_utilities:processing/overload/clump/from_shard |
| Pyrolysis Machine | `mekanism_utilities:pyrolysis_machine` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/pyrolysis_machine]; mined mekanism_utilities:pyrolysis_machine |
| Quartz Clump | `mekanism_utilities:quartz_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/quartz/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/quartz/dust/from_clump, mekanism_utilities:processing/quartz/dust/from_clump (+1) |
| Quartz Crystal | `mekanism_utilities:quartz_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/quartz_crystal/activate (+1)]; Used in: 4: atomicadditions:generated/activated_crystal/mekanism_utilities/quartz_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/quartz_crystal/hydrogen_chloride (+2) |
| Quartz Shard | `mekanism_utilities:quartz_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/quartz_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/quartz/clump/from_shard |
| Raw Amethyst | `mekanism_utilities:raw_amethyst` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/amethyst/raw/from_block (+1)]; Used in: 6: mekanism_utilities:processing/amethyst/clump/from_raw, mekanism_utilities:processing/amethyst/final/from_raw (+4) |
| Raw Amethyst Block | `mekanism_utilities:raw_amethyst_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/amethyst/raw_block/from_raw]; mined mekanism_utilities:raw_amethyst_block; Used in: 5: mekanism_utilities:processing/amethyst/clump/from_raw_block, mekanism_utilities:processing/amethyst/final/from_raw_block (+3) |
| Raw Certus Quartz | `mekanism_utilities:raw_certus_quartz` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/certus_quartz/raw/from_block (+1)]; Used in: 7: mekanism_utilities:processing/certus_quartz/clump/from_raw, mekanism_utilities:processing/certus_quartz/final/from_raw (+5) |
| Raw Certus Quartz Block | `mekanism_utilities:raw_certus_quartz_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/certus_quartz/raw_block/from_raw]; mined mekanism_utilities:raw_certus_quartz_block; Used in: 5: mekanism_utilities:processing/certus_quartz/clump/from_raw_block, mekanism_utilities:processing/certus_quartz/final/from_raw_block (+3) |
| Raw Coal | `mekanism_utilities:raw_coal` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/coal/raw/from_block (+1)]; Used in: 8: mekanism_utilities:processing/coal/clump/from_raw, mekanism_utilities:processing/coal/final/from_raw (+6) |
| Raw Coal Block | `mekanism_utilities:raw_coal_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/coal/raw_block/from_raw]; mined mekanism_utilities:raw_coal_block; Used in: 5: mekanism_utilities:processing/coal/clump/from_raw_block, mekanism_utilities:processing/coal/final/from_raw_block (+3) |
| Raw Diamond | `mekanism_utilities:raw_diamond` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/diamond/raw/from_block (+1)]; Used in: 8: mekanism_utilities:processing/diamond/clump/from_raw, mekanism_utilities:processing/diamond/final/from_raw (+6) |
| Raw Diamond Block | `mekanism_utilities:raw_diamond_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/diamond/raw_block/from_raw]; mined mekanism_utilities:raw_diamond_block; Used in: 5: mekanism_utilities:processing/diamond/clump/from_raw_block, mekanism_utilities:processing/diamond/final/from_raw_block (+3) |
| Raw Emerald | `mekanism_utilities:raw_emerald` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/emerald/raw/from_block (+1)]; Used in: 8: mekanism_utilities:processing/emerald/clump/from_raw, mekanism_utilities:processing/emerald/final/from_raw (+6) |
| Raw Emerald Block | `mekanism_utilities:raw_emerald_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/emerald/raw_block/from_raw]; mined mekanism_utilities:raw_emerald_block; Used in: 5: mekanism_utilities:processing/emerald/clump/from_raw_block, mekanism_utilities:processing/emerald/final/from_raw_block (+3) |
| Raw Entro | `mekanism_utilities:raw_entro` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/entro/raw/from_block (+1)]; Used in: 6: mekanism_utilities:processing/entro/clump/from_raw, mekanism_utilities:processing/entro/final/from_raw (+4) |
| Raw Entro Block | `mekanism_utilities:raw_entro_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/entro/raw_block/from_raw]; mined mekanism_utilities:raw_entro_block; Used in: 5: mekanism_utilities:processing/entro/clump/from_raw_block, mekanism_utilities:processing/entro/final/from_raw_block (+3) |
| Raw Fluorite | `mekanism_utilities:raw_fluorite` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/fluorite/raw/from_block (+1)]; Used in: 8: mekanism_utilities:processing/fluorite/clump/from_raw, mekanism_utilities:processing/fluorite/final/from_raw (+6) |
| Raw Fluorite Block | `mekanism_utilities:raw_fluorite_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/fluorite/raw_block/from_raw]; mined mekanism_utilities:raw_fluorite_block; Used in: 5: mekanism_utilities:processing/fluorite/clump/from_raw_block, mekanism_utilities:processing/fluorite/final/from_raw_block (+3) |
| Raw Lapis Lazuli | `mekanism_utilities:raw_lapis_lazuli` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/lapis_lazuli/raw/from_block (+1)]; Used in: 8: mekanism_utilities:processing/lapis_lazuli/clump/from_raw, mekanism_utilities:processing/lapis_lazuli/final/from_raw (+6) |
| Raw Lapis Lazuli Block | `mekanism_utilities:raw_lapis_lazuli_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/lapis_lazuli/raw_block/from_raw]; mined mekanism_utilities:raw_lapis_lazuli_block; Used in: 5: mekanism_utilities:processing/lapis_lazuli/clump/from_raw_block, mekanism_utilities:processing/lapis_lazuli/final/from_raw_block (+3) |
| Raw Netherite | `mekanism_utilities:raw_netherite` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1, mekanism_utilities:small_digital_reaction_chamber×1 [mekanism_utilities:processing/netherite/raw/from_block (+2)]; Used in: 9: createmetalwork:mixing/melting/molten_netherite_from_raw_from_alltheores, createmetalwork:tfmg/arc_furnace/netherite_from_raw_from_alltheores (+7) |
| Raw Netherite Block | `mekanism_utilities:raw_netherite_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/netherite/raw_block/from_raw]; mined mekanism_utilities:raw_netherite_block; Used in: 5: mekanism_utilities:processing/netherite/clump/from_raw_block, mekanism_utilities:processing/netherite/final/from_raw_block (+3) |
| Raw Overload | `mekanism_utilities:raw_overload` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/overload/raw/from_block]; Used in: 4: mekanism_utilities:processing/overload/clump/from_raw, mekanism_utilities:processing/overload/raw_block/from_raw (+2) |
| Raw Overload Block | `mekanism_utilities:raw_overload_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/overload/raw_block/from_raw]; mined mekanism_utilities:raw_overload_block; Used in: 4: mekanism_utilities:processing/overload/clump/from_raw_block, mekanism_utilities:processing/overload/raw/from_block (+2) |
| Raw Quartz | `mekanism_utilities:raw_quartz` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/quartz/raw/from_block (+1)]; Used in: 8: mekanism_utilities:processing/quartz/clump/from_raw, mekanism_utilities:processing/quartz/final/from_raw (+6) |
| Raw Quartz Block | `mekanism_utilities:raw_quartz_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/quartz/raw_block/from_raw]; mined mekanism_utilities:raw_quartz_block; Used in: 5: mekanism_utilities:processing/quartz/clump/from_raw_block, mekanism_utilities:processing/quartz/final/from_raw_block (+3) |
| Raw Redstone | `mekanism_utilities:raw_redstone` | Obtain: recipe crafting_shapeless×1, mekanism:metallurgic_infusing×1 [mekanism_utilities:processing/redstone/raw/from_block (+1)]; Used in: 8: mekanism_utilities:processing/redstone/clump/from_raw, mekanism_utilities:processing/redstone/final/from_raw (+6) |
| Raw Redstone Block | `mekanism_utilities:raw_redstone_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/redstone/raw_block/from_raw]; mined mekanism_utilities:raw_redstone_block; Used in: 5: mekanism_utilities:processing/redstone/clump/from_raw_block, mekanism_utilities:processing/redstone/final/from_raw_block (+3) |
| Raw Silicon | `mekanism_utilities:raw_silicon` | Obtain: recipe crafting_shapeless×1, mekanism_utilities:small_digital_reaction_chamber×1 [mekanism_utilities:processing/silicon/raw/from_block (+1)]; Used in: 7: createmetalwork:mixing/melting/molten_silicon_from_raw_from_tfmg, mekanism_utilities:processing/silicon/clump/from_raw (+5) |
| Raw Silicon Block | `mekanism_utilities:raw_silicon_block` | Obtain: recipe crafting_shapeless×1 [mekanism_utilities:processing/silicon/raw_block/from_raw]; mined mekanism_utilities:raw_silicon_block; Used in: 5: mekanism_utilities:processing/silicon/clump/from_raw_block, mekanism_utilities:processing/silicon/final/from_raw_block (+3) |
| Redstone Clump | `mekanism_utilities:redstone_clump` | Obtain: recipe mekanism:purifying×4 [mekanism_utilities:processing/redstone/clump/from_ore (+3)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/redstone/dust/from_clump, mekanism_utilities:processing/redstone/dust/from_clump (+1) |
| Redstone Crystal | `mekanism_utilities:redstone_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/redstone_crystal/activate (+1)]; Used in: 6: atomicadditions:activated_crystal_rhenium, atomicadditions:generated/activated_crystal/mekanism_utilities/redstone_crystal/activate (+4) |
| Redstone Shard | `mekanism_utilities:redstone_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×4 [atomicadditions:generated/activated_crystal/mekanism_utilities/redstone_crystal/hydrogen_chloride (+5)]; Used in: 1: mekanism_utilities:processing/redstone/clump/from_shard |
| Refined Lapis Lazuli Dust | `mekanism_utilities:refined_lapis_lazuli_dust` | Obtain: recipe mekanism:metallurgic_infusing×1 [mekanism_utilities:metallurgic_infusing/refined_lapis_lazuli_dust]; Used in: 2: mekanism_utilities:chemical_conversion/refined_lapis_lazuli_1, mekanism_utilities:enriching/enriched_lapis_lazuli |
| Silicon | `mekanism_utilities:silicon` | Obtain: recipe crafting_shapeless×1, mekanism:enriching×3 [mekanism_utilities:processing/silicon/final/from_clump (+3)]; Used in: 24: ae_universal_press:siliconprint, appflux:insulating_resin (+22) |
| Silicon Clump | `mekanism_utilities:silicon_clump` | Obtain: recipe mekanism:purifying×3 [mekanism_utilities:processing/silicon/clump/from_raw (+2)]; Used in: 3: ars_unification:crush/mekanism_utilities/processing/silicon/dust/from_clump, mekanism_utilities:processing/silicon/dust/from_clump (+1) |
| Silicon Crystal | `mekanism_utilities:silicon_crystal` | Obtain: recipe atomicadditions:activated_crystal×1, mekanism:crystallizing×1 [atomicadditions:generated/activated_crystal/mekanism_utilities/silicon_crystal/activate (+1)]; Used in: 5: atomicadditions:generated/activated_crystal/mekanism_utilities/silicon_crystal/activate, atomicadditions:generated/activated_crystal/mekanism_utilities/silicon_crystal/hydrogen_chloride (+3) |
| Silicon Dust | `mekanism_utilities:silicon_dust` | Obtain: recipe ars_nouveau:crush×1, mekanism:crushing×1 [ars_unification:crush/mekanism_utilities/processing/silicon/dust/from_clump (+1)] |
| Silicon Shard | `mekanism_utilities:silicon_shard` | Obtain: recipe atomicadditions:activated_crystal_hydrogen_chloride×1, atomicadditions:activated_crystal_rhenium×1, mekanism:injecting×3 [atomicadditions:generated/activated_crystal/mekanism_utilities/silicon_crystal/hydrogen_chloride (+4)]; Used in: 1: mekanism_utilities:processing/silicon/clump/from_shard |
| Small Digital Assembler | `mekanism_utilities:small_digital_assembler` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/small_digital_assembler_eae]; mined mekanism_utilities:small_digital_assembler |
| Small Digital Reaction Chamber | `mekanism_utilities:small_digital_reaction_chamber` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/small_digital_reaction_chamber_aae]; mined mekanism_utilities:small_digital_reaction_chamber |
| Standard Control Circuit | `mekanism_utilities:standard_control_circuit` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/standard_control_circuit]; Used in: 5: mekanism_utilities:crafting/augment_control_circuit, mekanism_utilities:crafting/machine/chemical_cutter_eae (+3) |
| Standard Universal Storage | `mekanism_utilities:standard_universal_storage` | Obtain: mined mekanism_utilities:standard_universal_storage |
| Standard Universal Storage Tier Installer | `mekanism_utilities:standard_universal_storage_tier_installer` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/tier_installer/standard_universal_storage] |
| Stardust Alloy | `mekanism_utilities:stardust_alloy` | Obtain: recipe mekanism_utilities:small_digital_reaction_chamber×1 [mekanism_utilities:small_digital_reaction_chamber/stardust_alloy]; Used in: 3: mekanism_utilities:crafting/machine/stellar_genesis_chamber, mekanism_utilities:small_digital_assembler/comet_control_circuit (+1) |
| Stellar Genesis Chamber | `mekanism_utilities:stellar_genesis_chamber` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/stellar_genesis_chamber]; mined mekanism_utilities:stellar_genesis_chamber |
| Submaterial Converter | `mekanism_utilities:submaterial_converter` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/submaterial_converter]; mined mekanism_utilities:submaterial_converter |
| Supplier Base | `mekanism_utilities:supplier_base` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/supplier_base]; Used in: 1: mekanism_utilities:small_digital_assembler/cobblestone_supplier |
| Supreme Smelting Factory | `mekanism_utilities:supreme_smelting_factory` | Obtain: mined mekanism_utilities:supreme_smelting_factory |
| Tweaked Energized Smelter | `mekanism_utilities:tweaked_energized_smelter` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/tweaked_energized_smelter]; mined mekanism_utilities:tweaked_energized_smelter |
| Ultimate Smelting Factory | `mekanism_utilities:ultimate_smelting_factory` | Obtain: mined mekanism_utilities:ultimate_smelting_factory |
| Universal Storage | `mekanism_utilities:universal_storage` | Obtain: recipe crafting_shaped×1 [mekanism_utilities:crafting/machine/universal_storage]; mined mekanism_utilities:universal_storage |
| Xp Bucket | `mekanism_utilities:xp_bucket` | Registered in pack data. |
| Xp Crystal | `mekanism_utilities:xp_crystal` | nutrition 12, saturation 9.6; Obtain: recipe mekanism:crystallizing×1 [mekanism_utilities:crystallizing/xp_crystal]; Used in: 1: mekanism_utilities:chemical_conversion/xp |
| Xp Tank | `mekanism_utilities:xp_tank` | Obtain: recipe mekanism_utilities:small_digital_assembler×1 [mekanism_utilities:small_digital_assembler/xp_tank]; mined mekanism_utilities:xp_tank |

## Technical behaviour

- Introduces single-block compact versions of Mekanism multiblocks (fission/fusion reactors, boilers, thermal evaporation plants), digital assembly/reaction chambers, stellar genesis chambers, greenhouses, pyrolysis machines, polymer/chemical intermediates, smelting factory tiers, and ratio splitters.
- `standardMachinePerformance` in `config/Mekanism/mekut-general.toml` sets the speed factor for Standard-tier machines (`200.0` default).

## Integrations

- **Required:** [Mekanism](mekanism.md), [Mekanism Generators](mekanism-generators.md), [Mekanism Tools](mekanism-tools.md), [Mekanism Additions](mekanism-additions.md), [Mekanism Addon Library](mekanism-addon-library.md).
- **Optional:** [Applied Energistics 2](applied-energistics-2.md), [AdvancedAE](advancedae.md), `extendedae`, `appmek`, `mwgr`.

## Needs a runtime test

- Place and configure each of the 6 block entities calling `EjectorComponentUtils.setCanChemicalTankEject` in-world to confirm whether the [Mekanism Addon Library](mekanism-addon-library.md) ejector mismatch triggers a crash against `Mekanism-1.21.1-10.7.20.86.jar`.

## Evidence

- `pack/mods/mekanism-utilities.pw.toml` (`mekanism_utilities-1.21.1-1.4.10.jar`, sha1 `52c7576b5337d2571aaf2adb7bc98c574280a54d`, CurseForge `1547038` / `8836880`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `mekanism_utilities.mixins.json`.
- Call-site grep for `setCanChemicalTankEject` across `.cache/mod-reference/src/mekanism-utilities/main/` (`6` block entities).
- Runtime `.cache/mod-reference/server-config/Mekanism/mekut-general.toml` and `docs/mods/reference/data/mekanism-utilities.tsv` (`188` rows covering `187` data IDs).
