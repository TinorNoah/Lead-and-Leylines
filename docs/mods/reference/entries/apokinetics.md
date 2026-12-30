+++
path = "mods/apokinetics.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "pack-override", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Create: Apokinetics

Adds Apotheosis-style socketable machine gems (up to 4 sockets per compatible Create machine), a Rotation charging system via the Apokinetic Table, an enchantment-energy Kinetic Pylon, factory diagnostic/tracking tools, and two gem-gated processing recipe types (`apokinetics:frostwork` and `apokinetics:momentum`).

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Apokinetic Shard | `apokinetics:apokinetic_shard` | Crafting material used by all 12 machine gems and every mod item/block. Bootstrap shaped recipe: 4× `apotheosis:gem_dust` + 4× `create:powdered_obsidian` + 1× `minecraft:amethyst_shard` → 1 shard. Momentum upgrade recipe (Lv 1, 64 RPM): 1 of each ingredient → 2 shards. |
| Apokinetic Table | `apokinetics:apokinetic_table` | Kinetic block powered by a shaft from below (`Axis.Y`, `Direction.DOWN`). Holds 1 gem that can receive Rotation; every 20 ticks adds rounded absolute RPM as persistent `apokinetics:rotation` data. Outputs comparator signal 1–15 scaled by Rotation level. Base stress impact 16 SU/RPM, scaling by `1.037039421527765^(level - 1)` up to 150,000 SU (`rotation.tableMaxStressUnits`). Shaped recipe: `apotheosis:gem_dust` + 2× `create:shaft` + `create:brass_casing` + `apokinetics:apokinetic_shard`. |
| Apokinetic Wrench | `apokinetics:apokinetic_wrench` | Extends Create's `WrenchItem` and is tagged `c:tools/wrench`. Active mode (default, glint on) right-clicks compatible Create machines to open the socket GUI; sneak-right-click empty air toggles Passive mode (`apokinetics:wrench_passive`), which uses normal Create Wrench behaviour; sneak-use on blocks always performs normal Wrench pickup. Shaped recipe: `apokinetics:apokinetic_shard` + `create:wrench` + `minecraft:redstone` + `minecraft:amethyst_shard`. |
| Factory Locator | `apokinetics:factory_locator` | Right-click a Belt, Basin, Depot, Chute, container, or loose moving item stack to attach/toggle a colored highlight trace (32-block default visibility via `factoryLocator.highlightRange`). Shift-right-click opens the color wheel screen. Shaped recipe: 4× `create:andesite_alloy` + `minecraft:redstone` + 2× `create:brass_sheet` + `minecraft:compass` + `apokinetics:apokinetic_shard`. |
| Factory Scanner | `apokinetics:factory_scanner` | Right-click to scan loaded Create kinetic networks within 128 blocks (`factoryScanner.scanRadius`, capped at 65,000 block entities, 10-tick cooldown). Reports network status (stable/idle/overstressed), machine counts, average RPM, stress/capacity including Pylon buffs, process diagnosis, inventory/fluid/heat/redstone details, local renaming/search, and 15-second block highlights. Shaped recipe: 2× `create:electron_tube` + `minecraft:spyglass` + 2× `create:precision_mechanism` + `apokinetics:factory_locator` + 2× `create:brass_sheet` + `apokinetics:apokinetic_shard`. |
| Kinetic Pylon | `apokinetics:kinetic_pylon` | Scans a 24-block spherical radius (`kineticPylon.radius`) every 80 ticks (4,096 blocks/tick budget) for Eterna, Arcana, and Quanta sources (automatic via Apothic Enchanting stats plus fallback lists; default `eternaSources` includes `minecraft:bookshelf` and `#minecraft:enchantment_power_provider`). Each stat accumulates independently up to 100, scaling up to 60% stress reduction (Eterna) and 60% capacity bonus (Arcana) on any linked Create kinetic network, and up to 60% temporary stat boost (Quanta) on bound non-machine Apotheosis gems used by nearby players (including Curios). Overlapping Pylons never stack; each channel uses the strongest single Pylon. Shaped recipe: 2× `apotheosis:gem_dust` + `minecraft:bookshelf` + 2× `create:brass_sheet` + `create:brass_casing` + 2× `apokinetics:apokinetic_shard` + `create:precision_mechanism`. |

## Abilities and progression

Machine gems are registered as Apotheosis gems (`type: "apotheosis:gem"`, bonus codec `apokinetics:machine`, gem class `apokinetics:machine`). Their `apokinetics:machine` loot category predicate always returns `false`, so they cannot be socketed into regular gear. Actual runtime strengths come from `apokinetics-server.toml` (`[gems.<name>.values]`), not the numbers written in the bundled gem JSONs (see Problems found). Base values below list `cracked` → `perfect` from `apokinetics-server.toml`:

| Name | ID | Notes |
| --- | --- | --- |
| Gem of Conveyance | `apokinetics:conveyance` | +12.5% → +37.5% item logistics speed (Belts, Chutes, Funnels, Arms, Packagers, Repackagers, Chain Conveyors, Weighted Ejectors). Recipe: Momentum Lv 2, 80 RPM (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:hopper`, `minecraft:minecart`, `minecraft:dried_kelp_block`, `create:andesite_alloy`). |
| Gem of Equilibrium | `apokinetics:equilibrium` | -9% → -27% stress impact on that machine (additive stacking). Recipe: Frostwork Lv 5 (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:lodestone`, `minecraft:quartz_block`, `minecraft:amethyst_shard`, `minecraft:echo_shard`). |
| Gem of Extension | `apokinetics:extension` | +5.33 → +16 blocks reach/extension/launch range (Fans, Arms, Ejectors, Pistons, Rope Pulleys, Elevator Pulleys); also +1% accumulator capacity per point on `createaddition:modular_accumulator` (capped at +100%). Recipe: Momentum Lv 3, 96 RPM (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:sticky_piston`, `minecraft:chain`, `minecraft:ender_pearl`, `create:precision_mechanism`). |
| Gem of Flowing | `apokinetics:flowing` | +11.7% → +35% fluid handling speed/motion (Pumps, Hose Pulleys, Spouts, Item Drains) and Water Wheel/Large Water Wheel generated RPM; also boosts `createaddition:modular_accumulator` port I/O (capped at +100%). Recipe: Frostwork Lv 4 (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:heart_of_the_sea`, `minecraft:prismarine_crystals`, `minecraft:kelp`, `minecraft:water_bucket`). |
| Gem of Frostwork | `apokinetics:frostwork` | Base Level 1 → 6 (strongest socketed whole effective level gates `apokinetics:frostwork` recipes on Encased Fans with a cold source). Also applies Slowness I (25 ticks) and +3 freeze ticks/tick to living entities in airflow. Recipe: Momentum Lv 2, 80 RPM (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:blue_ice`, `minecraft:packed_ice`, `minecraft:snow_block`, `minecraft:powder_snow_bucket`). |
| Gem of Ignition | `apokinetics:ignition` | +12.5% → +37.5% heated/fluid/fan cycle speed, Blaze Burner fuel duration, and Steam Engine generated RPM. Uses descending socket weights (`1.0`, `0.8`, `0.6`, `0.4`, then `0.4 * 0.5^(i-3)`). Recipe: Frostwork Lv 3 (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:blaze_rod`, `minecraft:magma_block`, `minecraft:fire_charge`, `minecraft:coal_block`). |
| Gem of Impact | `apokinetics:impact` | +25% → +75% Encased Fan air speed and Mechanical Piston force/range/contraption push. Recipe: Momentum Lv 3, 96 RPM (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:iron_block`, `minecraft:piston`, `minecraft:anvil`, `create:precision_mechanism`). |
| Gem of Momentum | `apokinetics:momentum` | Base Level 1 → 6. On Belts, strongest whole effective level gates `apokinetics:momentum` recipes (checked on ejection from the belt chain). On generators (Windmill Bearings, Water Wheels, Hand Cranks, Valve Handles, Steam Engines, Create Additions motors), levels stack additively at +8% generated RPM per level (`processing.momentum.generatorBonusPerLevel`). Bootstrap shapeless recipe: `apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:clock`, `minecraft:redstone_block`, `minecraft:gold_block`, `minecraft:wind_charge`. |
| Gem of Precision | `apokinetics:precision` | +10% → +30% chance to preserve consumed items/fluids (diminishing stacking capped at 90% via `gems.precision.maximumCombinedEffect`; excludes items with crafting remainders or durability). Recipe: Frostwork Lv 4 (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:calibrated_sculk_sensor`, `minecraft:comparator`, `minecraft:copper_block`, `minecraft:amethyst_shard`). |
| Gem of Rupture | `apokinetics:rupture` | +25% → +75% breaking speed, Crushing Wheel processing speed, and contact damage (`baseContactDamage * (1 + bonus)`, default base 1.0, checked every 5 ticks, 20-tick per-entity cooldown). Recipe: Momentum Lv 5, 160 RPM (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:obsidian`, `minecraft:tnt`, `minecraft:netherite_scrap`, `minecraft:diamond_pickaxe`). |
| Gem of Velocity | `apokinetics:velocity` | +11.7% → +35% effective machine speed on non-source machines; on Encased Fans shortens the real item-processing timer. Does not increase stress unless `socketSystem.velocityAddsStress` is enabled (default `false`). Recipe: Momentum Lv 4, 128 RPM (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:redstone_block`, `minecraft:echo_shard`, `create:precision_mechanism`, `create:electron_tube`). |
| Gem of Yielding | `apokinetics:yielding` | +0.133 → +0.40 expected bonus output copies (additive stacking; integer part guaranteed, remainder rolls per item). By default skips non-stackable outputs (`yieldingStackableOutputsOnly = true`) and skips broken/placeable block items on drills. Not accepted by Spouts or Item Drains. Recipe: Frostwork Lv 4 (`apokinetics:apokinetic_shard`, `apotheosis:gem_dust`, `minecraft:emerald_block`, `minecraft:lapis_block`, `minecraft:diamond`, `minecraft:golden_carrot`). |

Rotation leveling applies to both Apokinetics machine gems and non-Apokinetics Apotheosis gems (`rotation.affectApokineticsGems = true`, `rotation.affectApotheosisGems = true`). Default thresholds span 100 levels starting at 1,116 Rotation (+536 per level; 2,764,800 total, 3 hours at 256 RPM), granting +1% per level (`rotation.bonusPerLevel = 0.01`). For Frostwork and Momentum, Rotation multiplies the base purity level before flooring.

## Resources, machines and logistics

- **Cold sources (`apokinetics:cold_sources` block tag & `frostwork.coldSourceBlocks` config):** `minecraft:ice`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:snow_block`, `minecraft:powder_snow`.
- **Frostwork processing (`apokinetics:frostwork`):** Requires an Encased Fan with Frostwork socketed blowing across a cold source. Multi-input recipes match loose item entities within 1.65 blocks (up to 64 crafts per completion). Applies Precision and Yielding. Built-in non-gem recipes:
  - Lv 1 (80 ticks): `minecraft:snowball` → `minecraft:snow`
  - Lv 2 (80 ticks): `minecraft:slime_ball` → `minecraft:snowball`
  - Lv 3 (100 ticks): `minecraft:ice` → `minecraft:packed_ice`
  - Lv 4 (120 ticks): `minecraft:water_bucket` → `minecraft:powder_snow_bucket`
- **Momentum processing (`apokinetics:momentum`):** Requires a Belt chain with Momentum socketed running at `>= max(32.0, recipe.required_rpm)` RPM. Only triggers after items exit the belt chain; ejected items retain captured RPM and level for 80 ticks (`momentum.processingTicks`), matching other momentum-ejected stacks within 1.65 blocks (up to 64 crafts/tick). Does **not** apply Precision or Yielding. Built-in non-gem recipes:
  - Lv 1 (80 ticks, 64 RPM): `apotheosis:gem_dust` + `create:powdered_obsidian` + `minecraft:amethyst_shard` → 2× `apokinetics:apokinetic_shard`
  - Lv 2 (80 ticks): `minecraft:cobblestone` → `minecraft:gravel`
  - Lv 2 (80 ticks): `minecraft:andesite` → `minecraft:polished_andesite`
  - Lv 3 (80 ticks): `minecraft:gravel` → `minecraft:sand`
  - Lv 4 (80 ticks): `minecraft:sandstone` → 4× `minecraft:sand`
- **Shared sockets:** Belt segments redirect to the belt chain controller; Water Wheel structural blocks redirect to the master; connected Crushing Wheel pairs share a single socket inventory. Breaking a socketed machine embeds its gems in the dropped block item (`DataComponents.BLOCK_ENTITY_DATA` under `neoforge:attachments`), dropping loose gems only if no matching block item drops.
- **Create item filter attribute:** `apokinetics:rotation_level` matches exact or minimum (`>=`) gem Rotation levels for Apotheosis gems in Create filters.

## In this pack

- **KubeJS override:** `pack/kubejs/client_scripts/hide_apokinetics_prompt.js` (documented in [kubejs-scripts.md](../pack/kubejs-scripts.md)) unregisters `com.fishguy129.apokinetics.client.DonationPromptClient` from `NeoForge.EVENT_BUS` on `ClientEvents.loggedIn` so the per-world join donation chat prompt is suppressed globally.
- **Configs:** No committed overrides under `pack/config/`. Runtime defaults were inspected from `.cache/mod-reference/server-config/apokinetics-server.toml` and the Prism instance's `apokinetics-client.toml` (`integrations.jade.enabled = true`, `integrations.jei.enabled = true`). The Prism `apokinetics-server.toml` matches the server-config copy except for key ordering under `[processing]`.
- **Quests / recipes / tags:** No KubeJS, datapack, or FTB Quests files reference `apokinetics`.

### Problems found

- **Bundled gem JSON values disagree with runtime server config:** `MachineGemBonus` ignores the numeric `values` map inside `data/apokinetics/gems/*.json` (using the JSON map only for `supports(purity)`) and reads `apokinetics-server.toml` via `MachineGemEffects.configuredValue(...)`. Six of the twelve gem JSONs advertise higher values than actually apply in game: `velocity` (JSON `0.20–0.60` vs config `0.117–0.35`), `flowing` (`0.20–0.60` vs `0.117–0.35`), `impact` (`0.375–1.125` vs `0.25–0.75`), `precision` (`0.15–0.45` vs `0.10–0.30`), `rupture` (`0.375–1.125` vs `0.25–0.75`), and `yielding` (`0.20–0.60` vs `0.133–0.40`).
- **Two Apokinetic Table config options are never read:** `rotation.tableChargeIntervalTicks` (default `20`) and `rotation.tableRotationGainScale` (default `1.0`) are exposed in `apokinetics-server.toml`, but `ApokineticTableBlockEntity.tick()` hardcodes a 20-tick counter and `Math.round(Math.abs(this.getSpeed()))` gain.
- **Allowlist item tags are unused in code:** `data/apokinetics/tags/item/precision_preservation_allowlist.json` (`minecraft:bucket`, `minecraft:glass_bottle`) and `data/apokinetics/tags/item/yielding_bonus_allowlist.json` (`#minecraft:coals`, `#c:ingots`, `#c:gems`) ship in the jar, and `AKTags.YIELDING_BONUS_ALLOWLIST` is declared, but neither tag is checked by `MachineGemRuntime`. Precision uses `isPreservableInput` (rejecting items with crafting remainders or durability) and Yielding checks only `antiDuplication.yieldingStackableOutputsOnly`.

## Technical behaviour

- **Registries:** 2 blocks (`apokinetic_table`, `kinetic_pylon`), 6 items, 2 block entities, 3 menus (`machine_socket`, `apokinetic_table`, `kinetic_pylon`), 2 data components (`apokinetics:rotation`, `apokinetics:wrench_passive`), 1 attachment (`apokinetics:machine_sockets`), 1 loot category (`apokinetics:machine`), 2 recipe types/serializers (`frostwork`, `momentum`), 1 Create fan processing type (`apokinetics:frostwork`), 1 Create item filter attribute type (`apokinetics:rotation_level`), 1 creative tab (`apokinetics:main`, removes its machine gems from other tabs except Search).
- **Network payloads (channel version `"1"`):** `ClientboundFactoryLocatorTrackingPacket`, `ClientboundFactoryScannerPacket`, `ServerboundFactoryLocatorColorPacket`, `ServerboundFactoryLocatorTrackingPacket`, `ServerboundFactoryScannerRefreshPacket`.
- **Mixins (`apokinetics.mixins.json`, `defaultRequire: 0`):** 102 common mixins (Create kinetics/contraptions/processing, Apotheosis `GemInstance`/`GemCaseTile`/bonus classes, and optional addon compat) and 13 client mixins (Create goggle/radial wrench/Ponder/arm/ejector handlers, socket tooltip renderer, donation prompt click, cyber goggles).
- **Capabilities:** Registers `ItemHandler.BLOCK` on `ApokineticTableBlockEntity` (up = insert, down = extract, sides = full inventory).
- **Block loot & mining:** Both `apokinetic_table` and `kinetic_pylon` require a pickaxe (`minecraft:mineable/pickaxe`) and drop themselves with `minecraft:survives_explosion`.
- **Legacy config keys:** `kineticPylon.stackingMode` (only `"highest"` accepted) and `kineticPylon.stackingCapPercent` are retained for config compatibility and ignored because overlapping Pylons no longer stack.

## Integrations

- **Installed and hooked:**
  - [create.md](create.md) (`[6.0.10,6.1)`, required) — core kinetic sockets, Fan Processing Type, item filter attribute, Ponder plugin (`AKPonderPlugin`), Wrench base class.
  - [apotheosis.md](apotheosis.md) (`[8.9.0,)`, required) — `apokinetics:machine` gem bonus codec, Gem Case Rotation preservation/highest-Rotation extraction (`GemCaseTileMixin`), Rotation & Quanta scaling across Apotheosis gem bonuses.
  - [apothic-enchanting.md](apothic-enchanting.md) (optional) — `OptionalEnchantingStats` reads block Eterna/Arcana/Quanta from `EnchantingStatRegistry` for Kinetic Pylons.
  - [createaddition.md](createaddition.md) (optional, mixins active) — sockets for `electric_motor`, `modular_accumulator` (Extension capacity / Flowing transfer), `alternator`, `rolling_mill`, `servo_motor`, `electric_pump`, `liquid_blaze_burner`, `tesla_coil`.
  - [create-enchantment-industry.md](create-enchantment-industry.md) (optional, mixins active) — sockets for `printer`, `infuser`, `gem_cutter`, `affix_augmentor`, `blaze_composer`, `blaze_enchanter`, `blaze_forger`, `classic_blaze_enchanter`, `mechanical_grindstone`, `grindstone_drain`.
  - [curios.md](curios.md) (optional) — `KineticPylonCuriosCompat` tracks equipped Curios and refreshes their transient attributes when Quanta changes.
  - [jade.md](jade.md) (optional) — `ApokineticsJadePlugin` provides `machine_sockets`, `apokinetic_table`, `kinetic_pylon`, and `kinetic_pylon_player` tooltips.
  - [jei.md](jei.md) (optional) — `ApokineticsJeiPlugin` registers Frostwork and Momentum recipe categories, catalysts (Encased Fan, Snow Block, Frostwork gem; Belt, Speedometer, Momentum gem), and Apokinetic Wrench info page.
- **Not installed in this pack (guarded/optional mixins present):** `aeronautics` (propellers, mounted potato cannon, adjustable burner, steam vent), `offroad` (wheel mount, borehead bearing), `simulated` (portable engines, rope winch, auger shaft/cog, swivel bearing, torsion spring, steering wheel).

## Needs a runtime test

- Confirm `pack/kubejs/client_scripts/hide_apokinetics_prompt.js` actually suppresses `DonationPromptClient` on login in singleplayer and multiplayer (client script event fires on `ClientEvents.loggedIn`).
- Verify `MachineGem` bonuses on `createaddition` and `create_enchantment_industry` machines do not conflict with `leylines_patches` or Create 6.0.10 updates.
- Visually verify client mixins (`SocketTooltipRendererMixin`, `KineticPylon*Goggle*Mixin`, `PonderUIMixin`, `FactoryLocatorClient` highlight rendering, `FactoryScannerScreen`).
- Confirm `GemCaseTileMixin` correctly preserves `apokinetics:rotation` across deposit/upgrade/extract in the Apotheosis Gem Case.

## Evidence

- `pack/mods/apokinetics.pw.toml` — `apokinetics-1.0.12.jar`, `sha1:83ea21c6c75b719303feccaad5d286ced48cfd3a`, CurseForge project `1606442` / file `9391726`, `side = "both"`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `apokinetics.mixins.json`, `assets/apokinetics/lang/en_us.json` (314 keys).
- Data files inspected inside jar: all 12 `data/apokinetics/gems/*.json`, all 30 `data/apokinetics/recipe/**/*.json`, both `data/apokinetics/loot_table/blocks/*.json`, and all tags (`cold_sources`, `precision_preservation_allowlist`, `yielding_bonus_allowlist`, `c:tools/wrench`, `minecraft:mineable/pickaxe`).
- Decompiled source under `.cache/mod-reference/src/apokinetics/main/`: `Apokinetics.java`, `AKRegistries.java`, `AKConfig.java`, `AKTags.java`, `AKFanProcessingTypes.java`, `AKItemAttributeTypes.java`, `AKNetwork.java`, `MachineGem.java`, `MachineGemBonus.java`, `ApotheosisGemCompat.java`, `MachineGemEffects.java`, `MachineGemRuntime.java`, `MachineCompatibility.java`, `MachineSocketTarget.java`, `MachineSocketEvents.java`, `MachineSocketItemData.java`, `MachineGemGameplayEvents.java`, `AccumulatorGemEffects.java`, `GemChanceMath.java`, `FrostworkFanProcessingType.java`, `MomentumProcessing.java`, `AKProcessingRecipe.java`, `ApokineticWrenchItem.java`, `FactoryLocatorItem.java`, `FactoryScannerItem.java`, `ApokineticTableBlock.java`, `ApokineticTableBlockEntity.java`, `GemRotation.java`, `GemBonusIds.java`, `RotationLevelAttribute.java`, `KineticPylonBlock.java`, `KineticPylonBlockEntity.java`, `KineticPylonEffect.java`, `KineticPylonManager.java`, `KineticPylonGemHooks.java`, `KineticPylonCuriosCompat.java`, `OptionalEnchantingStats.java`, `ApokineticsJeiPlugin.java`, `ApokineticsJadePlugin.java`, `DonationPromptClient.java`, `GemInstanceMixin.java`, `GemCaseTileMixin.java`, and compat mixin `@Mixin` targets.
- Pack override & runtime configs: `pack/kubejs/client_scripts/hide_apokinetics_prompt.js`, `.cache/mod-reference/server-config/apokinetics-server.toml`, Prism instance `apokinetics-server.toml` and `apokinetics-client.toml`.
- Inventory TSV: `docs/mods/reference/data/apokinetics.tsv` (12 gems, 6 items). `python3 scripts/mod_reference.py show apokinetics` confirmed 0 recipe/tag/loot overrides.
