+++
path = "mods/replicatemekanism.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# ReplicateMekanism

ReplicateMekanism (`replicatemekanism`, `replicatemekanism-neoforge-1.21.1-1.5.6.jar`, `both` sides, MIT License, author `mochisora7054`) bridges [Mekanism](mekanism.md) and [Replication](replication.md) with matter chemicals, Replica-powered machines (Imaginator, Reality Collapser, Forensic Chamber), and the Replica Upgrade (`27` data IDs, `50` data files, `128` asset files, `126` lang keys, `58` decompiled source files).

## In this pack

- **Build:** `replicatemekanism-neoforge-1.21.1-1.5.6.jar` (`sha1:0553c222ff4a6c326175cdf56a1633f0b19fce4b`, CurseForge `1562720` / file `9625473`, `side = "both"`, `pack/mods/replicatemekanism.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "replicatemekanism"`, `version = "1.5.6"`.
- **Dependencies:** Declares `minecraft` (`[1.21.1]`), `neoforge` (`[21.1.230,)`), `mekanism` (`[10.7.19,)`), and `replication` (`[1.21.1-1.2.7,)`) using legacy Forge `mandatory = true` syntax.
- **Mixins (`replicatemekanism.mixins.json`, `defaultRequire = 1`):** `20` common mixins, `0` client, `0` server (including `TileComponentUpgradeMixin`, `UpgradeUtilsMixin`, `CachedRecipeMixin`, `RecipeCacheLookupMonitorMixin`, `BasicInventorySlotMixin`, `BasicFluidTankMixin`, `BasicChemicalTankMixin`, `UpgradeInventorySlotMixin`, `TileEntityDigitalMinerMixin`, `UpgradeMixin`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/replicatemekanism-common.toml`):** `replicaUpgradeMaxStack = 1`, `replicaUpgradeExponential = false` (linear scaling), `restrictReplicaUpgradeToModMachines = true`, `matterTankCapacityMultiplier = 1.0` (base capacities: Standard `16,000` mB, Basic `32,000` mB, Advanced `64,000` mB, Elite `128,000` mB, Ultimate `256,000` mB).

## Resources, machines and logistics

### Matter chemicals (9)

| Name | ID | Notes |
|---|---|---|
| Earth Matter | `replicatemekanism:earth_matter` | Obtain: registry mekanism:chemical |
| Ender Matter | `replicatemekanism:ender_matter` | Obtain: registry mekanism:chemical |
| Living Matter | `replicatemekanism:living_matter` | Obtain: registry mekanism:chemical |
| Metallic Matter | `replicatemekanism:metallic_matter` | Obtain: registry mekanism:chemical |
| Nether Matter | `replicatemekanism:nether_matter` | Obtain: registry mekanism:chemical |
| Organic Matter | `replicatemekanism:organic_matter` | Obtain: registry mekanism:chemical |
| Precious Matter | `replicatemekanism:precious_matter` | Obtain: registry mekanism:chemical |
| Quantum Matter | `replicatemekanism:quantum_matter` | Obtain: registry mekanism:chemical |
| Replica | `replicatemekanism:replica` | Obtain: registry mekanism:chemical |

### Machines, upgrades, and items (18)

| Name | ID | Notes |
|---|---|---|
| Reality Collapser | `replicatemekanism:collapser` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/collapser/collapser_recipe]; mined replicatemekanism:collapser; Used in: 1: replicatemekanism:crafting/collapser/basic_collapser_recipe |
| Advanced Reality Collapser | `replicatemekanism:collapser_advanced` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/collapser/advanced_collapser_recipe]; mined replicatemekanism:collapser_advanced; Used in: 1: replicatemekanism:crafting/collapser/elite_collapser_recipe |
| Basic Reality Collapser | `replicatemekanism:collapser_basic` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/collapser/basic_collapser_recipe]; mined replicatemekanism:collapser_basic; Used in: 1: replicatemekanism:crafting/collapser/advanced_collapser_recipe |
| Elite Reality Collapser | `replicatemekanism:collapser_elite` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/collapser/elite_collapser_recipe]; mined replicatemekanism:collapser_elite; Used in: 1: replicatemekanism:crafting/collapser/ultimate_collapser_recipe |
| Ultimate Reality Collapser | `replicatemekanism:collapser_ultimate` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/collapser/ultimate_collapser_recipe]; mined replicatemekanism:collapser_ultimate |
| Enriched Replica | `replicatemekanism:enriched_replica` | Obtain: recipe mekanism:enriching×1 [replicatemekanism:enriching/enriched/enriched_replica_recipe]; Used in: 1: replicatemekanism:chemical_conversion/replica_from_enriched |
| Forensic Chamber | `replicatemekanism:forensic_chamber` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/forensic_chamber_recipe]; mined replicatemekanism:forensic_chamber |
| Imaginator | `replicatemekanism:imaginator` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/imaginator/imaginator_recipe]; mined replicatemekanism:imaginator; Used in: 1: replicatemekanism:crafting/imaginator/basic_imaginator_recipe |
| Advanced Imaginator | `replicatemekanism:imaginator_advanced` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/imaginator/advanced_imaginator_recipe]; mined replicatemekanism:imaginator_advanced; Used in: 1: replicatemekanism:crafting/imaginator/elite_imaginator_recipe |
| Basic Imaginator | `replicatemekanism:imaginator_basic` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/imaginator/basic_imaginator_recipe]; mined replicatemekanism:imaginator_basic; Used in: 1: replicatemekanism:crafting/imaginator/advanced_imaginator_recipe |
| Elite Imaginator | `replicatemekanism:imaginator_elite` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/imaginator/elite_imaginator_recipe]; mined replicatemekanism:imaginator_elite; Used in: 1: replicatemekanism:crafting/imaginator/ultimate_imaginator_recipe |
| Ultimate Imaginator | `replicatemekanism:imaginator_ultimate` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/imaginator/ultimate_imaginator_recipe]; mined replicatemekanism:imaginator_ultimate |
| Replica Alloy | `replicatemekanism:replica_alloy` | Obtain: recipe mekanism:metallurgic_infusing×1 [replicatemekanism:metallurgic_infusing/replica_alloy]; Used in: 6: replicatemekanism:crafting/collapser/collapser_recipe, replicatemekanism:crafting/forensic_chamber_recipe (+4) |
| Replica Control Circuit | `replicatemekanism:replica_control_circuit` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/replica_control_circuit_recipe]; Used in: 4: replicatemekanism:crafting/collapser/collapser_recipe, replicatemekanism:crafting/forensic_chamber_recipe (+2) |
| Replica Dust | `replicatemekanism:replica_dust` | Obtain: recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:enriching×1 [ars_unification:crush/replicatemekanism/crushing/dust/replica_dust_from_ingot_recipe (+2)]; Used in: 2: replicatemekanism:chemical_conversion/replica_from_dust, replicatemekanism:enriching/enriched/enriched_replica_recipe |
| Replica Incomplete Control Circuit | `replicatemekanism:replica_incomplete_control_circuit` | Obtain: recipe mekanism:metallurgic_infusing×1 [replicatemekanism:metallurgic_infusing/replica_incomplete_control_circuit]; Used in: 1: replicatemekanism:crafting/replica_control_circuit_recipe |
| Replica Tier Installer | `replicatemekanism:replica_tier_installer` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/replica_tier_installer_recipe] |
| Replica Upgrade | `replicatemekanism:replica_upgrade` | Obtain: recipe crafting_shaped×1 [replicatemekanism:crafting/replica_upgrade_recipe] |

## Technical behaviour

- Because `restrictReplicaUpgradeToModMachines = true` and `replicaUpgradeMaxStack = 1`, Replica Upgrades only work in ReplicateMekanism machines (Imaginator, Reality Collapser, Forensic Chamber) at one upgrade per machine by default.

## Integrations

- **Required:** [Mekanism](mekanism.md), [Replication](replication.md).

## Evidence

- `pack/mods/replicatemekanism.pw.toml` (`replicatemekanism-neoforge-1.21.1-1.5.6.jar`, sha1 `0553c222ff4a6c326175cdf56a1633f0b19fce4b`, CurseForge `1562720` / `9625473`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `replicatemekanism.mixins.json`, and runtime `.cache/mod-reference/server-config/replicatemekanism-common.toml`.
- `docs/mods/reference/data/replicatemekanism.tsv` (`27` rows).
