+++
path = "mods/revelationary.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# Revelationary

Data-driven and API-based block and item cloaking library required by [Spectrum](spectrum.md). It hides blocks, items, display names, and loot behind Minecraft advancements, syncs cloaking definitions from server to client, and exposes three advancement criterion triggers and an admin `/revelationary advancement` command.

Registers no blocks, items, entities, recipes, or worldgen (`0` TSV IDs).

## In this pack

- Installed on `both` sides as a required dependency of [Spectrum](spectrum.md) (`spectrum-1.13.1-1.21.1-neo.jar` requires `revelationary` `[1.5.2+1.21.1,)`).
- No files in `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` configure or reference `revelationary`.
- Runtime `config/Revelationary.json` (identical in `.cache/mod-reference/server-config/` and the local Prism instance) keeps all upstream defaults:
  - `PreventMiningOfUnrevealedBlocks`: `false`
  - `UseTargetBlockOrItemNameInsteadOfScatter`: `false`
  - `NameForUnrevealedBlocks`: `""`
  - `NameForUnrevealedItems`: `""`
  - `HideCloakedEntriesFromRecipeViewers`: `false`
- **Sodium chunk-rebuild mode:** Because `sodium-neoforge-0.8.15-mc1.21.1.jar` is installed, `Revelationary.isCursedChunkRebuildingActive()` returns `true` on client boot, logging `"Sodium/Rubidium detected. Chunk rebuilding will be done in cursed mode."` and marking chunk sections dirty across the full render-distance box on reveal/conceal updates.
- Spectrum supplies one data-driven revelation file (`data/spectrum/revelations/colored_grass.json`, gating `spectrum:red_grass_block`, `spectrum:red_short_grass`, and `spectrum:red_tall_grass` behind `spectrum:milestones/reveal_colored_grass`) and also registers cloaked content directly through `RevelationAware` and queries `AdvancementHelper`.
- Stale doc reference: `docs/mods/content.md:57` still lists `spectrum-1.12.7-1.21.1-neo.jar` (the pack ships `spectrum-1.13.1-1.21.1-neo.jar`).

### Problems found

- **Dead config option:** `HideCloakedEntriesFromRecipeViewers` in `config/Revelationary.json` is never read anywhere in `revelationary`, `spectrum`, or `spectrumjei` source, so setting it to `true` has no effect.
- **Missing WTHIT plugin class:** `wthit_plugins.json` declares `de.dafuqs.revelationary.compat.wthit.RevelationaryWthitPlugin`, which does not exist in the jar (no `compat/wthit/` package is shipped). No crash occurs in this pack because WTHIT is not installed.
- **Jade plugin gap for data-only cloaks:** `RevelationaryJadePlugin` only intercepts blocks implementing `RevelationAware` (`instanceof RevelationAware`); it does not consult `RevelationRegistry` for blocks cloaked solely via `data/*/revelations/*.json` (untested for `colored_grass.json` because `ColoredShortGrassBlock` also implements `RevelationAware`).
- **Mismatched lang keys:** `assets/revelationary/lang/en_us.json` defines `text.autoconfig.Revelationary.option.NameForCloakedBlocks` and `NameForCloakedItems`, whereas `RevelationaryConfig.Config` defines `NameForUnrevealedBlocks` and `NameForUnrevealedItems`. No AutoConfig screen is shipped in this NeoForge build.

## Technical behaviour

- **Cloaking registry & datapack loader:** `RevelationDataLoader` extends `SimpleJsonResourceReloadListener` for directory `revelations` (`data/*/revelations/*.json`), parsing `advancement`, `block_states`, `items`, `block_name_replacements`, and `item_name_replacements` into `RevelationRegistry`. Code-registered `RevelationAware` entries (including helper classes `CloakedBlock`, `CloakedBlockItem`, and `CloakedItem`) are populated on `AddReloadListenerEvent` and `ServerStartedEvent`.
- **Network sync:** `RevelationaryNetworking` registers the `playToClient` payload `revelationary:revelation_sync` (protocol `"1"`), sent in `PlayerLoggedInEvent` (priority `HIGHEST`) and `PlayerList.placeNewPlayer` (`MixinPlayerManager`). On receipt, `ClientPayloadHandler` replaces client registry maps, re-runs `addRevelationAwares()`, and calls `ClientRevelationHolder.cloakAll()` until advancement packets arrive.
- **Client rendering & names:**
  - `ClientAdvancementManagerMixin` hooks `ClientAdvancements.update` to uncloak newly completed advancements and re-cloak removed ones in `ClientRevelationHolder`, triggering `WorldRendererMixin` (priority `900`) to rebuild chunks (`LevelRenderer.setSectionDirty` under Sodium/Rubidium, or `RenderSection.setDirty` + `allChanged()` otherwise).
  - `MinecraftClientMixin` resets `ClientAdvancements.receivedFirstAdvancementPacket` on `Minecraft.disconnect`.
  - `BlockModelsMixin` (`BlockModelShaper.getBlockModel`) and `ItemModelsMixin` (`ItemModelShaper.getItemModel`) substitute the cloak block state or item model while cloaked.
  - `BlockClientMixin` (`Block.getName`) and `ItemMixin` (`Item.getName`) resolve cloaked display names in order: explicit per-entry replacement → `NameForUnrevealedBlocks` / `NameForUnrevealedItems` → cloak target name when `UseTargetBlockOrItemNameInsteadOfScatter` is `true` → obfuscated `§k` source name.
- **Server loot & mining protection:**
  - `AbstractBlockMixin` redirects `BlockBehaviour.getLootTable` inside `getDrops`, returning the cloak block's loot table when the looting player lacks the gating advancement.
  - `BlockUnbreakingMixin` returns `0.0F` from `BlockBehaviour.getDestroyProgress` for unrevealed blocks; `de.dafuqs.revelationary.mixin.Plugin` applies it only when `PreventMiningOfUnrevealedBlocks` is `true` (disabled in this pack).
- **Advancement criterion triggers (`AdvancementCriteria`):**
  - `revelationary:advancement_gotten` — matches a single `advancement_identifier`.
  - `revelationary:advancement_count` — counts completed entries in `advancement_identifiers` against `count` (`MinMaxBounds.Ints`).
  - `revelationary:had_revelation` — matches a revealed block/item `revelation_identifier` (empty path matches any).
  - `PlayerAdvancementTrackerMixin` fires all three on `PlayerAdvancements.award` when an advancement finishes (`had_revelation` fires for each block in `RevelationRegistry.getBlockEntries(advancement.id())`).
- **Admin command (`Commands.java`, permission level `4`):**
  - `/revelationary advancement revoke <targets> [<namespace> [<path>]]`
  - `/revelationary advancement grant <targets> [<namespace> [<path>]]`
  - `/revelationary advancement sync <source> <targets> [<namespace> [<path> [<deleteOld>]]]`
  - `namespace` and `path` default to `"all"`; `path` matches by prefix (`startsWith`).
- **API helpers:** `AdvancementHelper` (server, `FakePlayer`, and client advancement checks), `AdvancementUtils` (grant, revoke, sync, and `reprocessUnlocks`), `ClientAdvancementPacketCallback`, and `RevealingCallback`.
- **Config loading:** `RevelationaryConfig` reads/writes `config/Revelationary.json` with Gson directly (`FMLPaths.CONFIGDIR`); it does not depend on Cloth Config or AutoConfig.

## Integrations

- **Required by:** [Spectrum](spectrum.md) (`spectrum-1.13.1-1.21.1-neo.jar`, `revelationary` `[1.5.2+1.21.1,)`).
- **Used by:** [SpectrumJEI](spectrumjei.md) (calls `AdvancementHelper.hasAdvancementClient` to gate JEI recipes and transfers).
- **Tooltip integration:** [Jade](jade.md) via `RevelationaryJadePlugin` (`@WailaPlugin`, client raytrace callback swapping `RevelationAware` block states for players not in Creative or Spectator).
- **Renderer compatibility:** Detects `sodium` (`sodium-neoforge-0.8.15-mc1.21.1.jar`) and switches chunk rebuilding to `WorldRendererMixinAccessor.invokeSetSectionDirty`.
- **Absent optional integrations:** WTHIT (referenced by `wthit_plugins.json`, missing class, mod not installed), Rubidium (not installed).

## Needs a runtime test

- Verify Sodium "cursed mode" chunk rebuilding visibly updates cloaked Spectrum blocks without stale chunk artifacts or severe frame hitches when earning a revelation advancement.
- Verify Jade displays cloaked names/icons for any Spectrum block cloaked exclusively via datapack (if added later) versus `RevelationAware` blocks.
- Dedicated-server smoke tests do not load the client mixins (`BlockModelsMixin`, `ItemModelsMixin`, `BlockClientMixin`, `ItemMixin`, `ClientAdvancementManagerMixin`, `MinecraftClientMixin`, `WorldRendererMixin`, `WorldRendererMixinAccessor`) or `RevelationaryJadePlugin`.

## Evidence

- Packwiz entry: `pack/mods/revelationary.pw.toml` (`revelationary-neoforge-1.5.2+1.21.1.jar`, side `both`, `sha1:b4a77518afdb87106b435c0a8c80874f7db60f95`, CurseForge project `656526` / file `8824216`).
- Archive verified on disk (152,358 bytes, 67 zip entries, SHA-1 confirmed): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `revelationary.mixins.json`, `wthit_plugins.json`, `assets/revelationary/lang/en_us.json`. No `pack.mcmeta`, `META-INF/accesstransformer.cfg`, or `META-INF/jarjar/metadata.json`.
- Decompiled source inspected under `.cache/mod-reference/src/revelationary/main/` (37 files), including `Revelationary.java`, `RevelationDataLoader.java`, `RevelationRegistry.java`, `RevelationaryNetworking.java`, `ClientAdvancements.java`, `ClientPayloadHandler.java`, `ClientRevelationHolder.java`, `Commands.java`, `RevelationaryConfig.java`, `AdvancementCriteria.java`, `AdvancementHelper.java`, `AdvancementUtils.java`, `RevelationAware.java`, `CloakedBlock.java`, `CloakedBlockItem.java`, `CloakedItem.java`, `RevelationaryJadePlugin.java`, all three advancement criteria, and all mixin classes including `Plugin.java`.
- Runtime configs inspected: `.cache/mod-reference/server-config/Revelationary.json` and Prism `.minecraft/config/Revelationary.json`.
- Cross-checked `pack/mods/spectrum.pw.toml`, `pack/mods/sodium.pw.toml`, `pack/mods/jade.pw.toml`, `data/spectrum/revelations/colored_grass.json`, `ColoredShortGrassBlock.java`, and `docs/mods/content.md:57`.
