+++
path = "mods/mekajade-upgrades-fixed.pw.toml"
kind = "integration"
status = "verified"
evidence = ["code", "config"]
checked = 2026-12-30
gaps = []
+++

# MekaJade Upgrades Fixed

Jade plugin (`mekajadeupgrades_fixed`) that syncs installed Mekanism machine upgrade counts from the server and displays them as wrapped icon-and-count rows (`x<count>`) in the Jade tooltip. It is a fork of `MekaJadeUpgrades` adding line wrapping and optional support for `mekanism_extras` and `mekanism_empowered` / `mekanism_empowered_unleashed`.

## In this pack

- **Pinned build:** `mekajadeupgrades_fixed-1.0.1.jar` (`side = "both"`, `sha1:a330b035fa13300e3371cd6c1e1e157a40a708d6`, CurseForge `1704421` / `9208844`).
- **Why `side = "both"`:** `JadePlugin` registers both a client tooltip provider (`registerBlockComponent`) and a server NBT data provider (`registerBlockDataProvider`) on `mekanism.common.block.prefab.BlockTile`.
- **Pack overrides:** none found in `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.
- **Runtime config:** `config/mekajadeupgrades_fixed-common.toml` (identical on server and client) keeps `disableMekaJadeUpgrades = true` (default). Because the original `mekajadeupgrade` mod is not installed in this pack, that toggle currently has no effect.
- **Supported upgrades in this pack (10):**
  - Core [Mekanism](mekanism.md) (7): `SPEED`, `ENERGY`, `CHEMICAL`, `ANCHOR`, `FILTER`, `MUFFLING`, `STONE_GENERATOR`.
  - `mekanism_extras` `1.4.2` (3, optional dependency `[1.4.0,)` satisfied): `STACK`, `CREATIVE`, `IONIC_MEMBRANE`.
- **Inactive support (optional mods not installed):** `mekanism_empowered_unleashed` / `mekanism_empowered` (6 upgrades: `AUTO_INSERTER`, `EMPOWERED_ENERGY`, `EMPOWERED_SPEED`, `FAST_ITEM_EJECT`, `FAST_ITEM_INSERT`, `IO_CAPACITY`) and `mekajadeupgrade` (original mod suppressed by `MixinOriginalUpgradeProvider`).

### Problems found

- **Missing icon mappings for installed Mekanism addon upgrades (`UpgradeProvider.java:102-194`):** `appendServerData` iterates all `Upgrade.values()` and sends counts for every installed upgrade, but `getUpgrade(Upgrade)` only maps vanilla Mekanism (7), `mekanism_extras` (3), and uninstalled `mekanism_empowered*` (6). Three other mods installed in this pack mix extra variants into `mekanism.api.Upgrade`:
  - `mekmm` (`mekanism-more-machine`, `MixinUpgrade.java`): `THREAD`.
  - `replicatemekanism` (`UpgradeMixin.java`): `REPLICA`.
  - [Mek Energistics](mek-energistics.md) (`UpgradeMixin.java`): `ME_PATTERN_PROVIDER`, `ME_PASSIVE_CRAFTING`, `ME_OUTPUT_INTERFACE`.
  When any of those five upgrades is installed in a Mekanism machine, `getUpgrade()` returns `null`, `this.getUpgrade(upgrade).get()` throws `NullPointerException`, `warnOnce` logs a single Chinese warning (`升级图标渲染失败，已退回占位图标（只提示这一次）`), and the Jade tooltip displays a `minecraft:barrier` icon next to `x<count>`.
- **Stale doc entry (`docs/mods/utility.md:39`):** still lists `MekaJadeUpgrades` (`mekajadeupgrade-1.3.jar`) instead of `MekaJade Upgrades Fixed` (`mekajadeupgrades_fixed-1.0.1.jar`). `docs/mods/content.md:55` names `MekaJade Upgrades Fixed`, though with an outdated Mekanism jar version (`10.7.19.85` instead of `10.7.20.86`).

## Technical behaviour

- **Jade UID & lang key:** `mekajadeupgrades_fixed:upgrades` (`config.jade.plugin_mekajadeupgrades_fixed.upgrades` = `"MekaJade Upgrades Fixed"`).
- **Server data (`UpgradeProvider.appendServerData`):** checks `accessor.getBlockEntity() instanceof TileEntityMekanism be`, reads `be.getComponent()` (`TileComponentUpgrade`), and writes `data.putInt(upgrade.getSerializedName(), component.getUpgrades(upgrade))` for every `Upgrade` enum entry where `isUpgradeInstalled(upgrade)` is true.
- **Tooltip layout (`UpgradeProvider.appendTooltip`):** measures the widest existing line in the Jade tooltip, falls back to `100.0F` if zero, and caps row width at `100.0F`. For each present `Upgrade` in enum order, pairs a `0.55F`-scaled item icon (`10×10`, offset `(0, -2)`) with `"x" + count` text (offset `(0, -1)`), wrapping to a new row whenever adding a pair would exceed the capped width.
- **Debug property:** setting JVM property `-Dmekajadeupgrades.debug` logs tooltip line count, measured/capped width, and per-row widths.
- **Config (`Config.java`):** single common boolean `disableMekaJadeUpgrades` (default `true`; defaults to `true` if queried before config loads). Comments are bilingual English/Chinese.
- **Mixin (`mekajadeupgrades_fixed.mixins.json`):** `MixinOriginalUpgradeProvider` is a `@Pseudo` mixin targeting `com.devdyna.mekajadeupgrade.client.provider.UpgradeProvider` (`remap = false`, `require = 0`). When `disableMekaJadeUpgrades` is true, it cancels `appendTooltip` and `appendServerData` at `HEAD` and logs once in Chinese. Since `mekajadeupgrade` is absent here, the mixin is a no-op.

## Integrations

- **Required:** [Jade](jade.md) (`jade`, `*`), [Mekanism](mekanism.md) (`mekanism` `[10.7.15,)` — pack has `10.7.20.86`).
- **Optional (present and handled):** `mekanism_extras` (`1.4.2`).
- **Optional (absent from this pack):** `mekanism_empowered_unleashed`, `mekanism_empowered`, `mekajadeupgrade`.
- **Installed mods with unhandled `Upgrade` variants:** `mekmm`, `replicatemekanism`, [Mek Energistics](mek-energistics.md) (see *Problems found*).

## Needs a runtime test

- Confirm `minecraft:barrier` fallback icons appear in Jade when viewing machines fitted with `THREAD`, `REPLICA`, `ME_PATTERN_PROVIDER`, `ME_PASSIVE_CRAFTING`, or `ME_OUTPUT_INTERFACE` upgrades.
- Confirm wrapped icon rows align neatly inside Jade tooltips on machines holding many upgrade types (e.g., `SPEED`, `ENERGY`, `CHEMICAL`, `MUFFLING`, `STACK`, `CREATIVE`).

## Evidence

- `pack/mods/mekajade-upgrades-fixed.pw.toml` — `mekajadeupgrades_fixed-1.0.1.jar`, `sha1:a330b035fa13300e3371cd6c1e1e157a40a708d6`, CurseForge project `1704421` / file `9208844`, `side = "both"`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `mekajadeupgrades_fixed.mixins.json`, `assets/mekajadeupgrades_fixed/lang/en_us.json`.
- Decompiled source (`.cache/mod-reference/src/mekajade-upgrades-fixed/main/`): `Main.java`, `Config.java`, `client/JadePlugin.java`, `client/provider/UpgradeProvider.java`, `mixin/MixinOriginalUpgradeProvider.java`.
- Cross-checked addon `Upgrade` mixins: `mekanism-extras` (`ExtraUpgrade.java`, `MixinUpgrade.java`), `mekanism-more-machine` (`MixinUpgrade.java`), `replicatemekanism` (`UpgradeMixin.java`), `mek-energistics` (`UpgradeMixin.java`).
- Runtime configs: `.cache/mod-reference/server-config/mekajadeupgrades_fixed-common.toml` and Prism instance `config/mekajadeupgrades_fixed-common.toml`.
- Doc leads checked: `docs/mods/utility.md:39`, `docs/mods/content.md:55`.
