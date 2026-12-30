+++
path = "mods/jade.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Jade

Jade (`jade`, `Jade-1.21.1-NeoForge-15.11.0.jar`, `both` sides, `CC-BY-NC-SA-4.0`, author `Snownee`, credits `TehNut, ProfMobius, kalkafox`) is the pack's Hwyla-fork HUD overlay displaying targeted block and entity information (`0` TSV rows, `0` data files, `21` asset files, `413` lang keys including `55` tooltip/description/message/advancement keys).

## In this pack

- **Build:** `Jade-1.21.1-NeoForge-15.11.0.jar` (`sha1:10a85359f85e38b8e6fcbff4717c5c2a7c9494bf`, CurseForge `324717` / file `10124526`, `side = "both"`, `pack/mods/jade.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "jade"`, `Implementation-Version = 15.11.0+neoforge`, `pack_format = 31` (`"Jade Resources"`).
- **Dependencies:** Requires `neoforge` (`[21.0.143,)`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens vanilla/client internals including brewing stands, furnaces, campfires, trial spawners, chiseled bookshelves, entity cooldowns/attributes, loot-table structures, fog/light-texture helpers, fonts, and GUI rendering helpers.
- **Mixins (`jade.mixins.json`, `defaultRequire = 1`, also declared in `MANIFEST.MF` `MixinConfigs`, `3` common, `3` client, `0` server):**
  - Common: `AbstractFurnaceBlockEntityAccess`, `CanItemPerformAbilityAccess`, `EntityAccess`.
  - Client: `FontMixin`, `SessionSearchTreesMixin`, `StringRenderOutputMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime configs (`config/jade/`):**
  - `jade.json`: `displayMode = "TOGGLE"`, `fluidMode = "ANY"`, `bossBarOverlapMode = "PUSH_DOWN"`, `activeTheme = "jade:dark"`, `itemModNameTooltip = true`, `overlayScale = 1.0`, `alpha = 0.7`.
  - `plugins.json`: `65` mod namespaces and `207` plugin entries registered in this pack.
  - `server-plugin-overrides.json`: `{}`.
  - `hide-blocks.json`: `["barrier"]`.
  - `hide-entities.json`: `["area_effect_cloud", "firework_rocket", "interaction", "text_display", "lightning_bolt"]`.
  - `sort-order.json`: generated runtime ordering.

## Technical behaviour

- **Pack role (`docs/mods/worldgen.md:81`):** Sole block/entity HUD overlay mod in the pack (WTHIT dropped).
- **Doc drift (`docs/mods/utility.md:18`):** Still lists `Jade-1.21.1-NeoForge-15.10.6.jar`; the pack installs `15.11.0`.

## Integrations

- **Companion addons:** [Jade Addons (Neo/Forge)](jade-addons.md), plus installed pack compat mods `born-in-chaos-jade-compat`, `mekajade-upgrades-fixed`, `sophisticated-backpacks-jade-compatibility`, and `tacz-jade-compatibility-timeless-and-classics-zero`.

## Evidence

- `pack/mods/jade.pw.toml` (`Jade-1.21.1-NeoForge-15.11.0.jar`, sha1 `10a85359f85e38b8e6fcbff4717c5c2a7c9494bf`, CurseForge `324717` / `10124526`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, and `jade.mixins.json`.
- Runtime configs: `config/jade/jade.json`, `plugins.json`, `server-plugin-overrides.json`, `hide-blocks.json`, `hide-entities.json`, and `sort-order.json`.
