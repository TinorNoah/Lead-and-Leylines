+++
path = "mods/ars-energistique.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Énergistique

Adds [Ars Nouveau](ars-nouveau.md) Source as a native [Applied Energistics 2](applied-energistics-2.md) key type (`arseng:source` / `ars_nouveau:source`) with digital and portable Source storage cells, Source-to-AE power conversion, an ME Source Jar, Source and Spell P2P tunnels, and Scribes' Table / Wixie Cauldron / Glyph of Name ME integration.

## Resources, machines and logistics

All 16 registered items/blocks/parts live under the `arseng` namespace. The `source_acceptor` block and `cable_source_acceptor` part share the English display name "ME Source Converter".

`SourceKeyType` sets `amountPerByte = 1000` and `amountPerOperation = 1000`. Standard Source storage cells use `100 * 4^(tier-1)` bytes with 1 upgrade slot (`ae2:void_card` ×1); portable cells use `50 * 4^(tier-1)` bytes with 3 upgrade slots (`ae2:energy_card` ×2, `ae2:void_card` ×1; charge rate `80.0 * (energyCardMultiplier + 1)`). Idle drain comes from AE2 `StorageTier` (`0.5` / `1.0` / `1.5` / `2.0` / `2.5` AE/t for 1k–256k).

| Name | ID | Notes |
| --- | --- | --- |
| ME Source Jar | `arseng:me_source_jar` | Block (waterloggable, pickaxe-mineable, comparator output scaled to 0–10,000 Source, connects on `UP`, `DOWN`, and `BACK`, requires 1 channel). Exposes `CapabilityRegistry.SOURCE_CAPABILITY` directly against the ME network (`poweredInsert` / `poweredExtraction`); renders fill level clamped to 10,000. Enchanting Apparatus: `ars_nouveau:source_jar` reagent + `ars_nouveau:manipulation_essence` + `#ae2:interface`, 0 Source. Drops itself (`arseng:blocks/me_source_jar`). |
| ME Source Converter (block) | `arseng:source_acceptor` | Block (pickaxe-mineable, 0 idle AE/t). Converts incoming Source into AE power (`ae_per_source = 16.0` AE/Source by default; read-only sink, cannot extract Source). Enchanting Apparatus: `ae2:energy_acceptor` reagent + 4× `ars_nouveau:source_gem_block` + 4× `minecraft:gold_block` (runtime recipe resolves to `#c:storage_blocks/gold`), 10,000 Source. Also shapeless from `arseng:cable_source_acceptor`. Drops itself (`arseng:blocks/source_acceptor`). |
| ME Source Converter (part) | `arseng:cable_source_acceptor` | Cable-part equivalent of `arseng:source_acceptor` (0 idle AE/t, `IExternalPowerSink` + `SOURCE_CAPABILITY`). Shapeless 1:1 conversion with `arseng:source_acceptor`. |
| ME Source Cell Housing | `arseng:source_cell_housing` | Crafting material for all 10 Source cells (and `megacells:cells/mega_source_cell_housing`). Enchanting Apparatus: `ae2:item_cell_housing` reagent + 2× `ars_nouveau:manipulation_essence` + 2× `ars_nouveau:source_gem` + 4× `minecraft:gold_ingot` (runtime recipe resolves to `#c:ingots/gold`), 0 Source. |
| 1k ME Source Storage Cell | `arseng:source_storage_cell_1k` | 100 bytes (`100,000` Source), `0.5` AE/t idle, 1 upgrade slot (`ae2:void_card`). Shapeless: `arseng:source_cell_housing` + `ae2:cell_component_1k`. Disassembles when shift-right-clicked empty (`ae2:storage_cell_disassembly`). |
| 4k ME Source Storage Cell | `arseng:source_storage_cell_4k` | 400 bytes (`400,000` Source), `1.0` AE/t idle, 1 upgrade slot (`ae2:void_card`). Shapeless: `arseng:source_cell_housing` + `ae2:cell_component_4k`. Supports `ae2:storage_cell_disassembly`. |
| 16k ME Source Storage Cell | `arseng:source_storage_cell_16k` | 1,600 bytes (`1,600,000` Source), `1.5` AE/t idle, 1 upgrade slot (`ae2:void_card`). Shapeless: `arseng:source_cell_housing` + `ae2:cell_component_16k`. Supports `ae2:storage_cell_disassembly`. |
| 64k ME Source Storage Cell | `arseng:source_storage_cell_64k` | 6,400 bytes (`6,400,000` Source), `2.0` AE/t idle, 1 upgrade slot (`ae2:void_card`). Shapeless: `arseng:source_cell_housing` + `ae2:cell_component_64k`. Supports `ae2:storage_cell_disassembly`. |
| 256k ME Source Storage Cell | `arseng:source_storage_cell_256k` | 25,600 bytes (`25,600,000` Source), `2.5` AE/t idle, 1 upgrade slot (`ae2:void_card`). Shapeless: `arseng:source_cell_housing` + `ae2:cell_component_256k`. Supports `ae2:storage_cell_disassembly`. |
| 1k Portable Source Cell | `arseng:portable_source_cell_1k` | 50 bytes (`50,000` Source), `0.5` AE/t idle, 3 upgrade slots (`ae2:energy_card` ×2, `ae2:void_card` ×1, plus MEGA Greater Energy Card via [MEGA Cells](mega-cells.md)). Shapeless: `ae2:chest` + `ae2:cell_component_1k` + `ae2:energy_cell` + `arseng:source_cell_housing`. Supports `ae2:storage_cell_disassembly`. |
| 4k Portable Source Cell | `arseng:portable_source_cell_4k` | 200 bytes (`200,000` Source), `1.0` AE/t idle, 3 upgrade slots (same upgrades as 1k). Shapeless with `ae2:cell_component_4k`. Supports `ae2:storage_cell_disassembly`. |
| 16k Portable Source Cell | `arseng:portable_source_cell_16k` | 800 bytes (`800,000` Source), `1.5` AE/t idle, 3 upgrade slots (same upgrades as 1k). Shapeless with `ae2:cell_component_16k`. Supports `ae2:storage_cell_disassembly`. |
| 64k Portable Source Cell | `arseng:portable_source_cell_64k` | 3,200 bytes (`3,200,000` Source), `2.0` AE/t idle, 3 upgrade slots (same upgrades as 1k). Shapeless with `ae2:cell_component_64k`. Supports `ae2:storage_cell_disassembly`. |
| 256k Portable Source Cell | `arseng:portable_source_cell_256k` | 12,800 bytes (`12,800,000` Source), `2.5` AE/t idle, 3 upgrade slots (same upgrades as 1k). Shapeless with `ae2:cell_component_256k`. Supports `ae2:storage_cell_disassembly`. |
| ME Source P2P Tunnel | `arseng:source_p2p_tunnel` | Capability P2P tunnel carrying `CapabilityRegistry.SOURCE_CAPABILITY` across an ME network with an output buffer (`output_p2p_buffer = 1000`). No crafting recipe; obtained by AE2 P2P attunement using item tag `#arseng:p2p_attunements/source_p2p_tunnel` (`#c:gems/source`, `#c:storage_blocks/source`, `#c:logs/archwood`, `#ars_nouveau:an_decorative`, `#ars_nouveau:magic_saplings`, `#ars_nouveau:magic_plants`). |
| ME Spell P2P Tunnel | `arseng:spell_p2p_tunnel` | P2P tunnel (`0.5` AE/t drain) redirecting hitting `EntityProjectileSpell` projectiles to a randomly chosen linked output tunnel. No crafting recipe; obtained by AE2 P2P attunement using item tag `#arseng:p2p_attunements/spell_p2p_tunnel` (Ars Nouveau novice/apprentice/archmage/creative spell books, `ars_nouveau:spell_prism`, `ars_nouveau:void_prism`, `ars_nouveau:spell_parchment`, `ars_nouveau:spell_bow`, `ars_nouveau:spell_crossbow`). |

## In this pack

- Installed as `mods/ars-energistique.pw.toml` (`arseng-2.1.1-beta.jar`, `side = "both"`, CurseForge `905641` / file `6203425`).
- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` override or configure `arseng`.
- Both `.cache/mod-reference/server-config/arseng-common.toml` and the local client config keep default values:
  - `ae_per_source = 16.0` (range `0.0` to `Double.MAX_VALUE`)
  - `output_p2p_buffer = 1000` (range `> 0`)
- Runtime recipe data replaces `minecraft:gold_block` in `arseng:source_acceptor` with `#c:storage_blocks/gold` and `minecraft:gold_ingot` in `arseng:source_cell_housing` with `#c:ingots/gold`.
- Static dossier reports `arseng:source_p2p_tunnel` and `arseng:spell_p2p_tunnel` as having no recipe/loot/trade; both are obtainable via AE2 P2P attunement tags registered in `ArsEngItems.initP2PAttunement`.
- Listed in `docs/mods/content.md` as `Ars Énergistique (beta)`.

### Problems found

No pack-level configuration or recipe-lock bugs were found. The following are upstream defects present in `arseng-2.1.1-beta.jar`:

- `SourceP2PTunnelPart.OutputHandler.addSourceRespectingBuffer` mutates `this.bufferSource` even when `simulate == true` and returns `source + this.bufferSource` (total buffered) rather than the amount accepted; `extractSource` subtracts from `this.bufferSource` and returns `0` when `bufferSource >= source` (silently dropping the extracted value); and `InputHandler.receiveSource` deducts AE transport cost for the full input `source` before checking how much outputs accepted.
- `SourceEnergyAdaptor.receiveSource` calls `injectExternalPower` before computing `Math.min(source, getSourceCapacity() - getSource())`, so non-simulated calls return post-injection remaining headroom instead of the Source actually consumed (returning `0` when filling to full).
- `ScribesTileMixin.takeFromInterfaces` sets `hasExtracted = true` on the first `BlockEntity` exposing `AECapabilities.ME_STORAGE` inside the scan box even if `arseng$extract` found no matching item, aborting the rest of the scan.
- `assets/arseng/ae2guide/arseng-index.md` is an unfinished stub containing only `...`.

## Technical behaviour

- **Key & storage registration (`ArsEnergistique.java`, `SourceKey.java`, `SourceKeyType.java`, `ArsEngComponents.java`)**:
  - Registers `SourceKeyType.TYPE` (`arseng:source`) on `Registries.ITEM` registration event; `SourceKey.KEY` uses resource location `ars_nouveau:source`, `MAX_SOURCE = 10000`, `hasComponents() == false`, no world drops.
  - Cell contents persist via data component `arseng:source_amount` (`Codec.LONG`, `ByteBufCodecs.VAR_LONG`).
  - Registers AE2 `StackWorldBehaviors` import, export, and external storage strategies for `SourceKeyType.TYPE`, plus `SourceContainerItemStrategy` for Ars Nouveau `SourceJar` and `CreativeSourceJar` items (reading/writing `DataComponentRegistry.BLOCK_FILL_CONTENTS`, clamped 0–10,000; creative jars always report 10,000 and are unchanged on insert/extract).
  - `GenericSlotCapacities.register(SourceKeyType.TYPE, 10000L)`.
  - `GenericStackSourceStorage.registerCapability` wraps every registered block exposing `AECapabilities.GENERIC_INTERNAL_INV` (e.g. ME Interfaces, Pattern Providers) with `CapabilityRegistry.SOURCE_CAPABILITY`.
- **Portable cells**: `PortableSourceCellItem` opens `MEStorageMenu.PORTABLE_FLUID_CELL_TYPE` with tint `0xB06FDD`.
- **Spell P2P tunnel (`SpellP2PTunnelPart.java`)**: Listens on `NeoForge.EVENT_BUS` for `SpellProjectileHitEvent`. When a projectile hits an input tunnel with ≥1 output, it cancels the event, shuffles outputs, moves the projectile to the chosen output block center, increments `prismRedirect` (triggering `ANCriteriaTriggers.PRISMATIC` for nearby players within 10 blocks at `>= 3`), recalculates velocity from `AugmentAccelerate` / `AugmentDecelerate` (`max(0.1, 0.5 + 0.1 * min(2.0, accel - 0.5 * decel))`), shoots along `output.getSide()`, and updates observers.
- **Mixins (`arseng.mixins.json`, common-only, `defaultRequire: 1`)**:
  - `EffectNameMixin` (`EffectName#onResolveBlock`): Intercepts block lookup so Ars Nouveau's Name glyph writes `AEComponents.EXPORTED_CUSTOM_NAME` via `importSettings(SettingsFrom.MEMORY_CARD, ...)` onto `CableBusBlockEntity` parts or `AEBaseBlockEntity`.
  - `ScribesTileMixin` (`ScribesTile#takeNearby`, `remap = false`): Scans `worldPosition` ±6 X/Z, ±2 Y for `AECapabilities.ME_STORAGE` and extracts 1 matching item (`IActionSource.empty()`), spawning an `EntityFlyingItem`.
  - `WixieCauldronTileMixin` (`WixieCauldronTile#rotateCraft`, `remap = false`): Appends item outputs of encoded patterns stored in nearby AE2 `PatternContainer` block entities to the cauldron's `craftables` list.
- **Config caching**: `ArsEngConfig.AE_PER_SOURCE` and `ArsEngConfig.OUTPUT_P2P_BUFFER` are read once into `static final` fields on `SourceEnergyAdaptor` and `SourceP2PTunnelPart.OutputHandler`, so changes require a game/server restart.
- **Client (`ArsEngClient.java`)**: Registers `SourceRenderer` (draws `ars_nouveau:block/mana_still`), drive cell models (`block/drive/cells/{1k,4k,16k,64k,256k}_source_cell`), `MESourceJarBlockEntityRenderer`, and AE2 item color handlers for cells and portables.

## Integrations

- **Required dependencies**: [Applied Energistics 2](applied-energistics-2.md) (`[19,)`), [Ars Nouveau](ars-nouveau.md) (`[5.2,)`).
- **Data tags added to Ars Nouveau**: `data/ars_nouveau/tags/block/golem/budding.json` (`#c:budding_blocks`), `cluster.json` (`#c:clusters`), and `data/ars_nouveau/tags/item/golem/shard.json` (`#c:gems/certus_quartz`), all `required: false`, allowing Amethyst Golems to interact with Certus Quartz.
- **Downstream pack mods referencing `arseng`**:
  - [MEGA Cells](mega-cells.md) (`ArsEngIntegration`): Reuses `SourceCellItem` / `PortableSourceCellItem` for MEGA Source cells, uses `arseng:source_cell_housing` in `megacells:cells/mega_source_cell_housing`, and registers `MEGAItems.GREATER_ENERGY_CARD` (×2) on `arseng` portable Source cells.
  - [Not Enough Patterns](not-enough-patterns.md) (`ArsEngSource`): Uses `SourceKey.KEY` for the Arcane Enchanting Matrix's ME network Source support.
  - [ExtendedAE](ex-pattern-provider.md) (`ExternalTypes`): Looks up `arseng:source` via `AEKeyTypes.get(...)`.
  - `logistics-network` (`ArsEngCompat`): Optional compat returning `SourceKey.KEY` when `arseng` is loaded.

## Needs a runtime test

- Confirm `SourceP2PTunnelPart` transfer behavior in-world with buffered output extraction (`extractSource` returning `0` when served from buffer) and simulated insertion mutating `bufferSource`.
- Confirm `SourceEnergyAdaptor` filling an ME Energy Cell / grid near capacity (post-injection return value bug) with Ars Nouveau source relays/links.
- Confirm `ScribesTileMixin` when multiple `ME_STORAGE` blocks sit within the ±6/±2 scan box (whether an unrelated/empty storage block stops extraction).
- Confirm `EffectNameMixin`, `WixieCauldronTileMixin`, and `SpellP2PTunnelPart` redirection in-game.
- Confirm `MESourceJarBlockEntityRenderer` and Source key GUI sprite (`ars_nouveau:block/mana_still`) on client (not exercised by headless server smoke test).

## Evidence

- Packwiz manifest: `pack/mods/ars-energistique.pw.toml` (`arseng-2.1.1-beta.jar`, `sha1:e46e7cf5c4fc5f48d1b1ea025eb59c484811b2c6`, CurseForge project `905641` / file `6203425`, `side = "both"`).
- Archive verified at `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/mods/arseng-2.1.1-beta.jar` (187 files, SHA-1 matches packwiz manifest).
- Metadata & assets read from jar: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `arseng.mixins.json`, `assets/arseng/ae2guide/arseng-index.md`, `assets/arseng/lang/en_us.json`, all `data/` recipes, loot tables, and tags.
- Decompiled source read under `.cache/mod-reference/src/ars-energistique/main/` (33 `.java` files), plus cross-mod references in `.cache/mod-reference/src/applied-energistics-2/` (`StorageTier.java`, `P2PTunnelAttunement.java`), `mega-cells/` (`ArsEngIntegration.java`), `not-enough-patterns/` (`ArsEngSource.java`), `ex-pattern-provider/` (`ExternalTypes.java`), and `logistics-network/` (`ArsEngCompat.java`).
- Configs read: `.cache/mod-reference/server-config/arseng-common.toml` and `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/config/arseng-common.toml`.
- Runtime data checked via `python3 scripts/mod_reference.py show` for `arseng:source_p2p_tunnel`, `arseng:spell_p2p_tunnel`, `arseng:me_source_jar`, `arseng:source_acceptor`, `arseng:source_cell_housing`, `arseng:source_storage_cell_1k`, `arseng:source_storage_cell_256k`, `arseng:portable_source_cell_1k`, and `arseng:portable_source_cell_256k`.
