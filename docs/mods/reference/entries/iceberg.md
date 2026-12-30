+++
path = "mods/iceberg.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Iceberg [Neo/Forge]

Iceberg (`iceberg`, `Iceberg-1.21.1-neoforge-1.3.3.jar`, `both` sides, `CC BY-NC-ND 4.0`, author `Grend`) is a shared event, rendering, and utility library used by Grend's UI mods (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `78` decompiled source files).

## In this pack

- **Build:** `Iceberg-1.21.1-neoforge-1.3.3.jar` (`sha1:684ec83e3b13191d0b759d62135ade3e4deea99b`, CurseForge `520110` / file `10170717`, `side = "both"`, `pack/mods/iceberg.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "iceberg"`, `version = "1.3.3"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.1.54,)`, `BOTH`) and `minecraft` (`[1.21.1]`, `BOTH`). Optional (`BEFORE`, `BOTH`): `equipmentcompare` (`[1.3.13,)`), `itemborders` (`[1.2.4,)`), `advancementplaques` (`[1.6.3,)`), `legendarytooltips` (`[1.5.2,)`), `merchantmarkers` (`[1.3.4,)`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Exposes `Minecraft.itemColors`, `AbstractContainerScreen.hoveredSlot`, `GuiGraphics` constructor, `ItemRenderer` (`blockEntityRenderer`, `hasAnimatedTexture`, `renderModelLists`), `TooltipRenderUtil` color constants, `MinecartItem.type`, `UseOnContext` constructors, and `ClientTextTooltip.text`.
- **Mixins (`2` common, `20` client, `0` server across `2` configs, `JAVA_17`, `defaultRequire = 1`):**
  - `iceberg.mixins.json` (plugin `com.anthonyhilyard.iceberg.mixin.MixinConfig`): `2` common (`PlayerAdvancementsMixin`, `ItemMixin`), `18` client (`azurelib.AzArmorModelMixin`, `azurelib.GeoArmorRendererMixin`, `azurelib.HumanoidArmorLayerMixin`, `azurelib.ItemArmorGeoLayerMixin`, `azurelibarmor.AzArmorModelMixin`, `azurelibarmor.GeoArmorRendererMixin`, `azurelibarmor.HumanoidArmorLayerMixin`, `azurelibarmor.ItemArmorGeoLayerMixin`, `geckolib.GeoArmorRendererMixin`, `ScreenMixin`, `ClientPacketListenerMixin`, `ClientTextTooltipMixin`, `TextColorMixin`, `MinecraftMixin`, `TooltipRenderUtilMixin`, `GuiMixin`, `GuiGraphicsInvoker`, `GuiGraphicsMixin`).
  - `iceberg.neoforge.mixins.json`: `2` client (`TooltipRenderUtilMixin`, `ClientHooksMixin`).
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- **Renderer pin note (`docs/mods/performance.md:19`):** `sodium` is pinned at `0.8.14-beta.2` specifically before `0.8.14-beta.3`'s `iceberg` / `simplebedrockmodel` incompatibility blocks.
- Declares a `configuredProviders` entry (`IcebergConfigProvider`) under `[modproperties.iceberg]`.

## Integrations

- **Used by:** [Equipment Compare](equipment-compare.md), [Item Borders](item-borders.md).
- **Optional conditional mixins:** `azurelib`, `azurelibarmor`, and `geckolib` armor renderers.

## Evidence

- `pack/mods/iceberg.pw.toml` (`Iceberg-1.21.1-neoforge-1.3.3.jar`, sha1 `684ec83e3b13191d0b759d62135ade3e4deea99b`, CurseForge `520110` / `10170717`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, `iceberg.mixins.json`, and `iceberg.neoforge.mixins.json`.
