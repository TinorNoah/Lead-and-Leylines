+++
path = "mods/apotheosis-no-flight.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Apotheosis No Flight

Apotheosis No Flight (`apotheosisnoflight` `1.0.0`) disables [Apotheosis](apotheosis.md) / `apothic_attributes` flying brewing mixes, flying potion charms, the `neoforge:creative_flight` affix, creative-tab flying potion stacks, and flying potions in loot. It adds no items, blocks, entities, or lang keys, and all five config toggles are `true` by default in this pack.

## In this pack

- **No pack overrides shipped:** `pack/config/apotheosisnoflight-common.toml` is not committed under `pack/config/`, and no files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `apotheosisnoflight` or `apothic_attributes:{flying,long_flying,extra_long_flying}`.
- **Runtime config values (all `true`):** Identical in `.cache/mod-reference/server-config/apotheosisnoflight-common.toml` and Prism `config/apotheosisnoflight-common.toml`:
  - `disableFlyingPotions = true`
  - `disableFlyingCharm = true`
  - `disableCreativeFlightAffix = true`
  - `hideFlyingItems = true`
  - `removeFlyingLoot = true`
- **What is removed in this pack:**
  - **Brewing mixes (3):** `apothic_attributes:flying_from_levitation` (`apothic_attributes:levitation` + `minecraft:popped_chorus_fruit` → `apothic_attributes:flying`, 9,600 ticks / 8:00), `apothic_attributes:long_flying_from_flying` (`+ minecraft:redstone` → `apothic_attributes:long_flying`, 18,000 ticks / 15:00), and `apothic_attributes:extra_long_flying_from_long_flying` (`+ minecraft:redstone` → `apothic_attributes:extra_long_flying`, 36,000 ticks / 30:00).
  - **Loot drops:** Strips `apothic_attributes:extra_long_flying` (and any other `POTION_CONTENTS` stack of the three flying potions) from all loot tables, including Apotheosis's `data/apotheosis/loot_table/chests/chest_valuable.json` and `data/apotheosis/loot_table/entity/treasure_goblin.json`.
  - **Charm crafting & infusion:** Blocks `apotheosis:potion_charm` crafting (`PotionCharmRecipe`), enchanting infusion (`CharmInfusionRecipe`), creative tab listing, client handling, and JEI entries for any potion carrying `apothic_attributes:flying`.
  - **Creative-flight affix:** Blocks `apotheosis:armor/attribute/unbound` (mythic chestplate stat affix, Pinnacle world tier, weight `1`, quality `0.2`, `neoforge:creative_flight` `+1.0`, exclusive with `apotheosis:armor/attribute/winged`). Existing items with the affix also have their modifier suppressed.
- **What is NOT blocked:**
  - `apotheosis:armor/attribute/winged` (`apothic_attributes:elytra_flight` on epic/mythic chestplates) remains enabled.
  - The `apothic_attributes:flying` `MobEffect` itself (`FlyingEffect`, adding `+1.0` `neoforge:creative_flight`) is still registered and functional if granted by `/effect` or another mod.

### Problems found

- **Flight Ring from Celestial Artifacts remains enabled:** As also noted in [celestial-artifacts](celestial-artifacts.md), `celestial_artifacts-common.toml` leaves `flight_ring = true` even though this mod removes Apotheosis flight potions, charms, and affixes.
- **Store/description drift:** The mod's description says "Disables Apotheosis's Flying effect, potions, charms", but no code unregisters or cancels the `apothic_attributes:flying` `MobEffect` itself.

## Technical behaviour

- **Registration (`ApotheosisNoFlight`, `Config`, `FlyingItems`):**
  - Registers `apotheosisnoflight-common.toml` (`ModConfig.Type.COMMON`, section `[general]`), registers global loot modifier serializer `apotheosisnoflight:remove_flying_potions` (`RemoveFlyingLootModifier.CODEC`), and registers `CreativeTabHandler::onBuildTabContents` on the mod bus.
  - `Config.read(...)` returns `!SPEC.isLoaded() || value.get()`, so toggles default to enabled even before the config spec finishes loading.
  - `FlyingItems` matches `Potions.FLYING`, `Potions.LONG_FLYING`, and `Potions.EXTRA_LONG_FLYING` by object identity (`isFlyingPotion`), `MobEffects.FLYING` by identity (`isFlyingEffect`), and any `ItemStack` whose `DataComponents.POTION_CONTENTS` potion matches `isFlyingPotion` (`isFlying`).
- **Mixins (`apotheosisnoflight.mixins.json`, common-only, `defaultRequire = 1`):**
  - `MixRegistryMixin` → `dev.shadowsoffire.placebo.systems.mixes.MixRegistry.onReload` (`@At("HEAD")`): when `disableFlyingPotions()` is `true`, calls `getValues().removeIf(...)` to drop any `JsonMix<?>` whose `mix().to()` matches `FlyingItems.isFlyingPotion`. In [Placebo](placebo.md) `9.9.4`, `onReload` runs while `DynamicRegistry.registry` is still mutable and immediately before `addAll(brewing)` pushes mixes into `PotionBrewing` and `super.onReload()` freezes the map via `Maps.unmodifiableBiMap`.
  - `PotionCharmItemMixin` → `dev.shadowsoffire.apotheosis.item.PotionCharmItem.isValidPotion` (`@At("HEAD")`): returns `false` when `disableFlyingCharm()` is `true` and any effect on the potion matches `FlyingItems.isFlyingEffect`. In Apotheosis `8.9.1`, `PotionCharmRecipe`, `CharmInfusionRecipe`, `PotionCharmItem`, `AdventureModuleClient`, `CharmInfusionExtension`, and `PotionCharmExtension` all gate on `isValidPotion`.
  - `AttributeAffixMixin` → `dev.shadowsoffire.apotheosis.affix.AttributeAffix.{canApplyTo, addModifiers}` (`@At("HEAD")`): cancels and returns `false` / no-op whenever `disableCreativeFlightAffix()` is `true` and `this.attribute.value() == NeoForgeMod.CREATIVE_FLIGHT.value()`. Although the config comment mentions "chestplates", the check blocks `neoforge:creative_flight` affixes on all item categories.
- **Creative tabs (`CreativeTabHandler`):** On `BuildCreativeModeTabContentsEvent`, if `hideFlyingItems()` is `true`, scans `getParentEntries()` and `getSearchEntries()` and removes every stack matching `FlyingItems.isFlying` with `TabVisibility.PARENT_AND_SEARCH_TABS` (covering potions, splash/lingering variants, tipped arrows, and flying potion charms). Note: the config comment claims this hides flying potions from "the creative menu and JEI", though the handler itself only modifies creative tabs (JEI hiding for charms occurs via `PotionCharmItemMixin`; potion/arrow visibility in JEI depends on whether JEI omits items removed from creative tabs).
- **Global loot modifier (`RemoveFlyingLootModifier`):** Registered in `data/neoforge/loot_modifiers/global_loot_modifiers.json` (`replace: false`) and defined in `data/apotheosisnoflight/loot_modifiers/remove_flying_potions.json` with empty `"conditions": []`. When `removeFlyingLoot()` is `true`, runs `loot.removeIf(FlyingItems::isFlying)` on every loot table roll.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Widens `public net.minecraft.world.item.alchemy.PotionBrewing$Mix` (comment notes Placebo already widens it at runtime; duplicated here for compile-time access).

## Integrations

- **Required dependencies (`META-INF/neoforge.mods.toml`):** `neoforge` `[21.1,)`, `minecraft` `[1.21.1,1.21.2)`, [Apotheosis](apotheosis.md) `[8.5.4,)` (installed `8.9.1`), `apothic_attributes` `[2.7.0,)` (installed `2.11.0`), [Placebo](placebo.md) `[9.9.1,)` (installed `9.9.4`).
- **Coexistence with `apotheosis-balance-configurator`:** Both mods have an `AttributeAffixMixin`, targeting disjoint Apotheosis methods (`canApplyTo`/`addModifiers` here vs `AttributeAffix$ModifierInst.build` in `apotheosis_balance`), so they do not conflict.
- **Other flight sources:** Does not affect `celestial_artifacts:flight_ring` (see [celestial-artifacts](celestial-artifacts.md)) or `apothic_attributes:elytra_flight` (`apotheosis:armor/attribute/winged`).

## Needs a runtime test

- Confirm in JEI whether flying potions, splash/lingering potions, and tipped arrows are hidden when removed only via `BuildCreativeModeTabContentsEvent` (no JEI plugin is bundled).
- Confirm on a live server reload (`/reload`) that `MixRegistryMixin` cleanly keeps all three flying brewing mixes absent from brewing stands without leaving stale entries in `PotionBrewing`.

## Evidence

- Packwiz entry: `pack/mods/apotheosis-no-flight.pw.toml` (`apotheosisnoflight-1.21.1-1.0.0.jar`, `sha1:83da80f669cf048a3e8125648e3c210346f5d16c`, `side = "both"`, CurseForge project `1612036` / file `8529729`).
- Jar metadata, AT, mixins, and data inspected from `.cache/mod-files/83da80f669cf048a3e8125648e3c210346f5d16c`: `META-INF/neoforge.mods.toml` (author `Texbio`, license `MIT`), `META-INF/accesstransformer.cfg`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `apotheosisnoflight.mixins.json`, `data/apotheosisnoflight/loot_modifiers/remove_flying_potions.json`, `data/neoforge/loot_modifiers/global_loot_modifiers.json` (no lang keys, no `assets/` content besides `apothnoflight.png`).
- Decompiled source inspected under `.cache/mod-reference/src/apotheosis-no-flight/main/`: all 8 `.java` files (`ApotheosisNoFlight`, `Config`, `CreativeTabHandler`, `FlyingItems`, `RemoveFlyingLootModifier`, `AttributeAffixMixin`, `MixRegistryMixin`, `PotionCharmItemMixin`).
- Cross-checked target jars/sources: `Placebo-1.21.1-9.9.4.jar` (`MixRegistry.java`, `DynamicRegistry.java`), `ApothicAttributes-1.21.1-2.11.0.jar` (`ALObjects.java`, `FlyingEffect.java`, and all 3 `data/apothic_attributes/brewing_mixes/*flying*.json`), and `Apotheosis-1.21.1-8.9.1.jar` (`data/apotheosis/affixes/armor/attribute/unbound.json`, `AffixProvider.java`, `ApothLootProvider.java`, `PotionCharmItem.isValidPotion` callers, and loot table references to `flying`).
- Runtime configs inspected: `.cache/mod-reference/server-config/apotheosisnoflight-common.toml` and Prism `config/apotheosisnoflight-common.toml`.
- Pack override search: `rg` across `pack/kubejs/`, `pack/global_packs/`, and `pack/config/` returned zero matches.
