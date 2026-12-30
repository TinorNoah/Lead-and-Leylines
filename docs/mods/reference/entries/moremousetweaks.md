+++
path = "mods/moremousetweaks.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# More Mouse Tweaks

More Mouse Tweaks (`moremousetweaks`, `moremousetweaks-neoforge-1.1.1+1.21.1.jar`, `client` side, Apache-2.0 license, author `NotRyken`, credits `Siphalor (Mouse Wheelie)`) extends Mouse Tweaks with additional mouse scrolling, quick-craft, quick-trade, and matching-slot inventory actions. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `moremousetweaks-neoforge-1.1.1+1.21.1.jar` (`side = "client"`, `pack/mods/moremousetweaks.pw.toml`).
- **Existing docs:** Matches `docs/mods/utility.md:110`, `docs/mods/configs.md:26`, and `docs/mods/rules.md:70`.
- **Pack overrides:** None under `pack/config/`. Coordinated with [inventory-essentials](inventory-essentials.md), which sets `enableBulkTransfer = false` to avoid colliding with More Mouse Tweaks' `Shift+Ctrl+LMB`.
- **Client runtime config (`moremousetweaks.json`):** `interactionIntervalMp = 5`, `interactionIntervalSp = 1`, `hotbarScope = "HOTBAR"`, `extraSlotScope = "EXTRA"`, `alwaysMatchByType = false`, `typeMatchTags = ["enchantable/weapon", "enchantable/mining", "enchantable/armor"]`, `scrollCreativeTabs = true`, `scrollRecipeBookTabs = true`, `scrollRecipeBookPages = true`, `useQuickCrafting = true`, `qcSingleCraftMode = "CURSOR_INVENTORY"`, `useQuickTrading = true`, `dropKey = 342` (Left Alt), `matchingSlotsKey = 341` (Left Ctrl).

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.22,)`, `minecraft` `[1.21.1,1.21.2)`, `mousetweaks` `[2.26,)` ([mouse-tweaks](mouse-tweaks.md)). Optional: `cloth-config` `[15,)` ([cloth-config](cloth-config.md)). Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`JAVA_21`, `defaultRequire = 1`, refmap `moremousetweaks.refmap.json`):**
  - `moremousetweaks.mixins.json`: `0` common, `0` server, `20` client (`event.ClientPacketListenerMixin`, `event.LocalPlayerMixin`, `inject.CreativeSlotMixin`, `inject.SlotMixin`, `mousetweaks.GuiContainerHandlerMixin`, `mousetweaks.IMTModGuiContainer3ExHandlerMixin`, `mousetweaks.MainMixin`, `quick.craft.RecipeBookComponentMixin`, `quick.craft.helper.OverlayRecipeComponentMixin`, `quick.craft.helper.RecipeBookPageMixin`, `quick.trade.TradeOfferButtonMixin`, `quick.trade.helper.AbstractWidgetMixin`, `quick.trade.inject.MerchantMenuMixin`, `quick.trade.inject.MerchantScreenMixin`, `scroll.MouseHandlerMixin`, `scroll.inject.AbstractFurnaceScreenMixin`, `scroll.inject.CraftingScreenMixin`, `scroll.inject.CreativeModeInventoryScreenMixin`, `scroll.inject.InventoryScreenMixin`, `scroll.inject.RecipeBookComponentMixin`).
  - `moremousetweaks.neoforge.mixins.json`: empty (`0` mixins).

## Integrations

- **Required dependency:** [mouse-tweaks](mouse-tweaks.md).
- **Optional config UI:** [cloth-config](cloth-config.md).
- **Coordinated with:** [inventory-essentials](inventory-essentials.md).

## Evidence

- `pack/mods/moremousetweaks.pw.toml` (`moremousetweaks-neoforge-1.1.1+1.21.1.jar`, sha1 `ab687b106106d9d41e05625ca3776a7760fcb75c`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `moremousetweaks.mixins.json`, `moremousetweaks.neoforge.mixins.json`, `META-INF/accesstransformer.cfg`.
- Client runtime config `moremousetweaks.json`.
- `docs/mods/configs.md:26`, `docs/mods/rules.md:70`, `docs/mods/utility.md:110`.
