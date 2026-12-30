+++
path = "mods/not-enough-patterns.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Not Enough Patterns

Not Enough Patterns (`nep`, `nep-1.21.1-0.9.0.jar`, `both` sides, ARR, author `Rylex`) adds [applied-energistics-2](applied-energistics-2.md) pattern encoding and automation compatibility for modded machines, single-block matrices, controllers, and a Machine Hub multiblock aggregator. It registers **44** runtime items (`24` empty-obtain rows: all 24 are encoded pattern items created at AE2's Pattern Encoding Terminal, 17 of which belong to uninstalled optional mods).

Required dependency: `ae2` `[19.2.0,20)`. Active optional deps in pack: `create`, `create_new_age`, `apothic_enchanting`, `ars_nouveau`, `arseng`, `oritech`, `jei`, `jade`, `ae2wtlib`, `advanced_ae`, `extendedae`, `megacells`. Absent optional deps: `actuallyadditions`, `compactcrafting`, `draconicevolution`, `mysticalagriculture`, `malum`, `occultism`, `pneumaticcraft`, `oritechthings`, `sable`, `emi`, `expandedae`, `ae2lt`, `gmrecipes`.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Stale doc note:** `docs/mods/storage.md:52` still lists `nep-1.21.1-0.5.1.jar` instead of `0.9.0`.
- **Server config (`.cache/mod-reference/server-config/nep-server.toml`, all defaults; client-only `nep-client.toml` also generated):**
  - **Active modules:** `create` (Filling, Deploying + log stripping, Mechanical Crafter with `allowRegularCrafting = true`, Sequenced Assembly Controller & Matrix with `guaranteedResults = false`), `apothic_enchanting` (`experiencePerBottle = 70`, `preferExperienceFluid = true`), `ars_nouveau` (Apparatus, Imbuement, Arcane Lectern, Ritual Conductor, Arcane Enchanting Matrix with `meNetworkSource = true`), `oritech` (Particle Collision Controller & Matrix).
  - `[patterns]`: `processingPatternConversion = true` (converts NEP patterns back to plain processing patterns, excluding tool-keeping patterns).
  - `[machines]`: `manualCrafting = true`. `[machineHub]`: `enabled = true`, `linkRange = 16`, `maximumLinks = 24`, `scanBudget = 128`, `casingDepth = 3`, `meNetworkChannels = 11` + `1` per link.
  - `[patternDecoder]`: **`requireDecoder = false`** (modules not required to encode patterns), `meNetworkChannels = 1`, `idleMeNetworkDrain = 5`.
  - `[provider]`: `importCardGrace = 200` ticks. `[debug]`: `verbose_logging = false`.
- **In-game guide:** Ships 58 AE2 GuideME pages under `assets/nep/ae2guide/`.

## Technical behaviour

- **Core mixins (`nep.mixins.json`):** `14` common + `7` client (`0` server):
  - Common: `AEBaseMenuMixin`, `AEBaseMenuQuickMoveClaimMixin`, `CraftingCpuLogicMixin`, `GridNodeMixin`, `HopperBlockEntityMixin`, `PathingCalculationMixin`, `PathingServiceMixin`, `PatternEncodingLogicMixin`, `PatternEncodingTermMenuMixin`, `PatternProviderLogicHostMixin`, `PatternProviderLogicMixin`, `PatternProviderMenuMixin`, `UpgradeCardItemMixin`, `UpgradesMixin`.
  - Client: `AEBaseScreenMixin`, `EncodingHelperMixin`, `GuideBuilderMixin`, `PatternProviderScreenMixin`, `ScreenStyleAccessor`, `SlotAccessor`, `WidgetContainerAccessor`.
- **Plugin-gated optional mixin configs (10):** `nep.advancedae`, `nep.ae2lt`, `nep.ars`, `nep.create`, `nep.draconic`, `nep.emi`, `nep.malum`, `nep.occultism`, `nep.provider`, `nep.thunderbolt` (each dynamically loads mixins via its `*MixinPlugin` extending `ModGatedMixinPlugin`).
- **Lang:** 1,720 keys (`397` tooltip/description/message/advancement keys).

## Items and gear

### Core devices, tools, and intermediates (6)

| Name | ID | Notes |
| --- | --- | --- |
| Machine Hub | `nep:machine_hub` | Aggregates up to `24` linked hatches/inventories within `16` blocks (`11` base channels + `1` per link). |
| Pattern Decoder | `nep:pattern_decoder` | Unused by default (`patternDecoder.requireDecoder = false`). `1` channel, `5` AE/t idle. |
| Import Card | `nep:import_card` | Collects returning craft outputs; `importCardGrace = 200` ticks after job cancellation. |
| Linker | `nep:linker` | Links controllers and Machine Hubs to remote stations/hatches. |
| Matrix Circuitry | `nep:matrix_circuitry` | recipe crafting_shaped×1 [nep:matrix_circuitry] |
| Hardened Obsidian Plate | `nep:hardened_obsidian_plate` | Create sequenced assembly intermediate for `sequenced_assembly_matrix`. |

### Active integration machines & matrices (6)

| Name | ID | Notes |
| --- | --- | --- |
| Sequenced Assembly Controller | `nep:sequenced_assembly_controller` | Automates physical Create sequenced assembly lines (`linkRange = 16`, `7` channels, `64,000` mB tank). |
| Assembly Matrix | `nep:sequenced_assembly_matrix` | Single-block Create sequenced assembly (`guaranteedResults = false`, `15` channels, `500` AE/t crafting, `8,192`–`294,912` SU). |
| Arcane Lectern | `nep:arcane_lectern` | Exposes ME stock to Ars Nouveau blocks (`maximumItemTypes = 1024`, `scribesTableRange = 8`). |
| Ritual Conductor | `nep:ritual_conductor` | Auto-arms nearby Ritual Braziers (`brazierRange = 4`, `collectionRadius = 4`). |
| Arcane Enchanting Matrix | `nep:arcane_enchanting_matrix` | Single-block Enchanting Apparatus & Imbuement Chamber (`meNetworkSource = true` via Ars Énergistique, `15` channels, `500` AE/t crafting). |
| Particle Collision Controller | `nep:particle_collision_controller` | Automates physical Oritech Particle Accelerator rings (`linkRange = 64`, `collisionTimeout = 1200`, `7` channels). |

### Oritech matrix & intermediates (4)

| Name | ID | Notes |
| --- | --- | --- |
| Particle Collision Core | `nep:particle_collision_core` | recipe crafting_shaped×1 [nep:particle_collision_core] |
| Particle Collision Matrix | `nep:particle_collision_matrix` | Single-block Oritech Particle Collision Matrix (`15` channels, `500` AE/t crafting). |
| Incomplete Hardened Obsidian Plate | `nep:incomplete_hardened_obsidian_plate` | Sequenced assembly transitional item. |
| Incomplete Assembly Matrix | `nep:incomplete_sequenced_assembly_matrix` | Sequenced assembly transitional item. |

### Encoding modules (4 — active mods only)

| Name | ID | Notes |
| --- | --- | --- |
| Apothic Enchanting Encoding Module | `nep:apothic_enchanting_encoding_module` | Encoding module (`nep:decoder_shaped`); only required if `patternDecoder.requireDecoder = true`. |
| Ars Nouveau Encoding Module | `nep:ars_nouveau_encoding_module` | Encoding module (`nep:decoder_shaped`); only required if `patternDecoder.requireDecoder = true`. |
| Create Encoding Module | `nep:create_encoding_module` | Encoding module (`nep:decoder_shaped`); only required if `patternDecoder.requireDecoder = true`. |
| Oritech Encoding Module | `nep:oritech_encoding_module` | Encoding module (`nep:decoder_shaped`); only required if `patternDecoder.requireDecoder = true`. |

### Encoded pattern items — active modules (7)

| Name | ID | Notes |
| --- | --- | --- |
| Andesite Crafting Pattern | `nep:andesite_crafting_pattern` | **Empty TSV obtain:** encoded in-game at an AE2 Pattern Encoding Terminal. |
| Apparatus Pattern | `nep:apparatus_pattern` | **Empty TSV obtain:** encoded in-game at an AE2 Pattern Encoding Terminal. |
| Enchanting Pattern | `nep:enchanting_pattern` | **Empty TSV obtain:** encoded in-game at an AE2 Pattern Encoding Terminal. |
| Imbuement Pattern | `nep:imbuement_pattern` | **Empty TSV obtain:** encoded in-game at an AE2 Pattern Encoding Terminal. |
| Mechanical Crafting Pattern | `nep:mechanical_crafting_pattern` | **Empty TSV obtain:** encoded in-game at an AE2 Pattern Encoding Terminal. |
| Particle Collision Pattern | `nep:particle_collision_pattern` | **Empty TSV obtain:** encoded in-game at an AE2 Pattern Encoding Terminal. |
| Sequenced Assembly Pattern | `nep:sequenced_assembly_pattern` | **Empty TSV obtain:** encoded in-game at an AE2 Pattern Encoding Terminal. |

### Encoded pattern items — inactive/absent modules (17)

| Name | ID | Notes |
| --- | --- | --- |
| Amadron Pattern | `nep:amadron_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Assembly Line Pattern | `nep:assembly_line_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Atomic Reconstruction Pattern | `nep:atomic_reconstruction_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Awakening Pattern | `nep:awakening_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Empowering Pattern | `nep:empowering_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Etching Pattern | `nep:etching_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Fluid Mixing Pattern | `nep:fluid_mixing_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Fusion Crafting Pattern | `nep:fusion_crafting_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Infusion Pattern | `nep:infusion_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Miniaturization Pattern | `nep:miniaturization_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Pressure Chamber Pattern | `nep:pressure_chamber_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Refining Pattern | `nep:refining_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Ritual Pattern | `nep:ritual_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Runeworking Pattern | `nep:runeworking_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Spirit Focusing Pattern | `nep:spirit_focusing_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Spirit Infusion Pattern | `nep:spirit_infusion_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |
| Thermopneumatic Pattern | `nep:thermopneumatic_pattern` | **Empty TSV obtain (absent mod):** encoded pattern item for an optional mod not installed in this pack. |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Active optional integrations:** [create](create.md), [create-new-age](create-new-age.md), [apothic-enchanting](apothic-enchanting.md), [ars-nouveau](ars-nouveau.md), [ars-energistique](ars-energistique.md), [oritech](oritech.md), [advancedae](advancedae.md), [ex-pattern-provider](ex-pattern-provider.md), [mega-cells](mega-cells.md), [applied-energistics-2-wireless-terminals](applied-energistics-2-wireless-terminals.md), [jei](jei.md), [jade](jade.md).

## Needs a runtime test

- Check interaction between NEP's `CraftingCpuLogicMixin` / `PathingServiceMixin` and [applied-enhancements](applied-enhancements.md), [crazyae](crazyae.md), and [raishxcore](raishxcore.md).
- Update stale jar version `0.5.1` → `0.9.0` in `docs/mods/storage.md:52`.

## Evidence

- Jar metadata & data: `nep-1.21.1-0.9.0.jar` (`META-INF/neoforge.mods.toml`, `nep*.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/not-enough-patterns/main/dev/rylex/nep/` (mixin plugins).
- Config: `.cache/mod-reference/server-config/nep-server.toml`.
- Runtime data: `docs/mods/reference/data/not-enough-patterns.tsv` (44 rows).
