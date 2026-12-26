# Utility / QoL — considered, chosen, dropped

Target is whatever Minecraft + NeoForge are in [`pack/pack.toml`](../../pack/pack.toml). Re-check store pages before a file bump.

**Status:** Jade + JEI, maps/compasses, FTB extras, advancement/tooltip QoL. Remaining 1.20.1 leftovers: [deferred.md](deferred.md).

## Side (packwiz)

| `side` | Meaning |
|---|---|
| `client` | Prism / player instance only. |
| `both` | Must run in singleplayer and on the dedicated server. |

## Chosen

| Mod | Pinned file | `side` | Why |
|---|---|---|---|
| Jade | `Jade-1.21.1-NeoForge-15.10.6.jar` | both | Block/entity tooltip. WTHIT not added. |
| Jade Addons (Neo/Forge) | `JadeAddons-1.21.1-NeoForge-6.1.1.jar` | both | Extra Jade integrations (Create, etc.). ARR. |
| Just Enough Items (JEI) | `jei-1.21.1-neoforge-19.57.0.449.jar` | both | Recipe viewer. Replaces EMI + TMRV. File 19.57 satisfies Polymorph and Sophisticated. Server side is what lets Move Items fill a crafting grid. |
| MezzConfig | `mezz_config-1.21.1-neoforge-0.6.3.jar` | both | Required by current JEI on both sides. |
| AE2 JEI Integration | `ae2jeiintegration-1.2.1.jar` | client | Extra AE2 JEI pages. |
| Refined Storage - JEI Integration | `refinedstorage-jei-integration-neoforge-1.0.0.jar` | client | RS recipe transfer. Pinned 1.0.0; 2.0.x is Minecraft 26.1.2. |
| JEIOptimizer | `jeioptimizer-1.21.1-1.2.0-19.56.jar` | client | Dropped. Faster JEI ingredient filter on world join, but built against JEI 19.56 and replaced by Just Enough Threads, which then broke on JEI 19.57. ARR. |
| Just Enough Threads | `justenoughthreads-0.14.9-1.21.1.jar` | client | Bumped 2026-11-13 to 0.14.9 (Tonywww2/JEI-Optimize#12). Restores budgeted ingredient filter, native bulk builder, startup render guard, anvil/grindstone recipes, and Mekanism Nutritional Liquifier compaction on JEI 19.57. Escape hatch: `config/justenoughthreads-client.toml` `enabled = false`. ARR, client-only (server smoke does not load it). |
| Sophisticated JEI Index | `sophisticated_jei_index-1.2.3+1.21.1.jar` | client | Backpack recipe transfer. |
| Smithing Template Viewer | `smithingtemplateviewer-1.0.4.jar` | client | Armor trim preview in JEI. 1.1.0 is 26.1.2-only. |
| Create JEI Compat | `createjeicompat-1.0.3.jar` | client | Paginated sequenced-assembly recipes with 7+ steps. |
| JEI Stuff | `jeistuff-1.21.1-1.2.1.jar` | both | Extra JEI helpers. Required network channel. |
| JEI QuickCraft | `jei-quickcraft-1.21.1-neoforge-1.0.jar` | both | Craft from JEI using inventory. ARR. Required network channel. |
| SpectrumJEI | `SpectrumJEI-21.1.11.1+neoforge.jar` | client | Spectrum recipe pages in JEI. |
| FTB JEI Extras | `ftb-jei-extras-21.1.7.jar` | client | FTB quest/filter pages in JEI. |
| MekaGenJei | `mekagenjei-1.2.jar` | client | Mekanism Generators JEI pages. |
| Just Enough Mekanism Multiblocks | `JustEnoughMekanismMultiblocks-1.21.1-7.21.jar` | client | Multiblock overlays in JEI. |
| Mekanism: Ponders | `mekanism_ponders-1.0.3-1.21.1.jar` | client | Create ponder scenes for Mekanism. |
| Just Enough TaCZ | `just_enough_tacz-1.2.0.jar` | client | TaCZ recipes in JEI. Berezka's library required. |
| Just Enough Resources (JER) | `JustEnoughResources-NeoForge-1.21.1-1.6.0.17.jar` | client | Ore gen and mob drops in JEI. Pinned 1.21.1 NeoForge; later files are Fabric 26.x. |
| Patchouli | `Patchouli-1.21.1-93-NEOFORGE.jar` | both | Guidebooks. Required by Mekanism Elements. |
| MekaJadeUpgrades | `mekajadeupgrade-1.3.jar` | both | Mekanism upgrade info on Jade. |
| TACZ / Jade Compatibility | `tacz-jade-1.21.1-neoforge-1.0.0.jar` | client | Gun info on Jade. |
| Spice of Life: Carrot Edition | `solcarrot-1.21.1-1.16.6.jar` | both | Food diversity. |
| DarkSleep - RPG Sleep Percentage | ported to `lead-leylines-load-fixes` | both | Sets `playersSleepingPercentage` to 50 on world load. Mod removed 2026-10-03; the mod is ARR so **no data was copied** — the gamerule is reimplemented as `lead_leylines:sleep_rules` in a `#minecraft:load` function. |
| Xaero's Minimap | `xaerominimap-neoforge-1.21.1-26.5.0.jar` | client | Minimap. |
| Xaero's World Map | `xaeroworldmap-neoforge-1.21.1-1.46.0.jar` | client | Full world map. |
| Icon Xaero's | `Icon Xaero's 1.22.zip` | client | Map icons for Xaero's. CurseForge metadata. Force-enabled by Global Packs. |
| Enhanced Boss Bars | `[1.6] Enhanced Boss Bars.zip` | client | Boss bar textures. Resource pack format 34. Force-enabled by Global Packs. |
| Fresh Animations | `FreshAnimations_v1.10.4.zip` | client | Animated mobs. EMF + ETF. Beta 1.10.4. Force-enabled by Global Packs. |
| Fresh Animations: Extensions | `FA+All_Extensions-v1.8.1.zip` | client | Official Fresh Animations extension bundle. Force-enabled above the base pack. |
| Darkest Ages Mobs | `Darkest_Ages_Mobs-1.21.1_1.2.1.zip` | client | Medieval mob look. EMF + ETF. Force-enabled by Global Packs. |
| Darkest Ages Mobs + Fresh Animations | `Darkest_Ages_Mobs+FA-1.21.1_1.2.1.zip` | client | Lets both mob packs apply together. Force-enabled last among the mob packs. |
| Nature's Compass | `NaturesCompass-1.21.1-3.4.0-neoforge.jar` | both | Locate biomes. |
| Explorer's Compass | `ExplorersCompass-1.21.1-3.4.0-neoforge.jar` | both | Locate structures. |
| Waystones | `waystones-neoforge-1.21.1-21.1.46.jar` | both | Teleport stones. World data. Balm. |
| AppleSkin | `appleskin-neoforge-mc1.21-3.0.9.jar` | both | Hunger/saturation HUD. |
| Mouse Tweaks | `MouseTweaks-neoforge-mc1.21-2.26.1.jar` | client | Inventory drag-transfer. |
| Crafting Tweaks | `craftingtweaks-neoforge-1.21.1-21.1.11.jar` | both | Crafting grid buttons. Balm. |
| Controlling | `Controlling-neoforge-1.21.1-19.0.5.jar` | client | Keybind search. Searchables. |
| Harvest with ease | `harvest-with-ease-neoforge-1.21-9.4.0.jar` | both | Right-click harvest. Cobweb. |
| Clean Swing Through Grass | `cleanswing-1.10-1.21.jar` | both | Swing through plants. |
| Cosmetic Armor Reworked | `cosmeticarmorreworked-1.21.1-v1-neoforge.jar` | both | Cosmetic armor slots. |
| Elytra Slot | `elytraslot-neoforge-9.0.2+1.21.1.jar` | both | Elytra in Curios. Caelus. |
| Durability Tooltip | `durabilitytooltip-1.2.0-neoforge-mc1.21.jar` | client | Durability numbers. |
| Equipment Compare | `EquipmentCompare-1.21.1-neoforge-1.3.13.jar` | client | Shift-compare gear. Iceberg. Tooltip Overhaul's own compare key is unbound so the two do not stack. |
| Item Borders | `ItemBorders-1.21-neoforge-1.2.5.jar` | client | Rarity item borders. Iceberg + Prism. |
| Tooltip Overhaul | `tooltipoverhaul-neoforge-1.21.1-2.0.6.jar` | client | Only item-tooltip skin. Frames by type, then mod namespace, then rarity. GPL-3.0-only; CurseForge metadata. |
| Tag Tooltips | `tagtooltips-neoforge-1.21.1-1.2.0.jar` | client | Hold semicolon to list tags inside the Tooltip Overhaul frame. CC-BY-SA-4.0; modpack use allowed. |
| Colorful Hearts | `colorfulhearts-neoforge-1.21.1-10.5.9.jar` | client | Colored heart rows. |
| Better Advancements | `BetterAdvancements-NeoForge-1.21.1-0.4.3.21.jar` | client | Advancement GUI. |
| Clickable advancements | `clickadv-1.21-3.8.jar` | both | Click toast to open advancement. |
| Toast Control | `ToastControl-1.21.1-9.0.1.jar` | client | Toast spam filter. Placebo. |
| Default Options | `defaultoptions-neoforge-1.21.1-21.1.8.jar` | client | Pack default options. Balm. |
| Login Protection | `logprot-1.21.1-3.6.jar` | both | Invulnerability after join. |
| Too Fast | `toofast-1.21.0-0.4.3.6.jar` | both | Movement packet speed (singleplayer too). Its vehicle-constant patch is a `require = 0` no-op since SKY ACES owns that mixin. |
| Accelerated Decay | `accelerated-decay-neoforge-21.0.0.jar` | both | Faster leaf decay. |
| WITS | `wits-neoforge-1.3.1.jar` | both | Structure name overlay. |
| Lootr | `lootr-neoforge-1.21.1-1.11.38.127.jar` | both | Per-player loot chests. World data. |
| Polymorph | `polymorph-neoforge-1.2.0+1.21.1.jar` | both | Duplicate recipe picker. |
| Almost Unified | `almostunified-neoforge-1.21.1-1.4.2.jar` | both | Ore unification. |
| TrashSlot | `trashslot-neoforge-1.21.1-21.1.11.jar` | both | Inventory trash slot. Balm. |
| FTB Chunks | `ftb-chunks-neoforge-2101.1.22.jar` | both | Chunk claims. World data. ARR. |
| FTB Essentials | `ftb-essentials-neoforge-2101.1.10.jar` | both | `/home` and related commands. ARR. |
| FTB Ultimine | `ftb-ultimine-neoforge-2101.1.15.jar` | both | Vein mine. ARR. |
| FTB Filter System | `ftb-filter-system-neoforge-21.1.4.jar` | both | Item filters. ARR. |
| FTB XMod Compat | `ftb-xmod-compat-neoforge-21.1.12.jar` | both | FTB cross-mod hooks. ARR. |
| NeoAuth | `NeoAuth-1.21.1-1.0.1.jar` | client | Microsoft auth helper. |
| Better Compatibility Checker | `better-compatability-checker-neoforge-21.1.8.jar` | both | Join-time modlist check. |
| Crash Utilities | `crashutilities-9.0.4.jar` | both | Extra crash helpers. |
| Check Engine | `checkengine-neoforge-1.21.1-0.18.1.jar` | both | Pre-launch diagnosis. No gameplay change unless a repair button is used. |
| ETF | `entity_texture_features-7.2.4-1.21-neoforge.jar` | client | Entity texture variants. |
| EMF | `entity_model_features-3.3.9-1.21-neoforge.jar` | client | Entity model variants. |
| Athena | `athena-neoforge-1.21.1-4.0.6.jar` | both | Connected textures. Chipped. |
| Enchantment Descriptions | `enchdesc-neoforge-1.21.1-21.1.11.jar` | client | Enchantment tooltip lines. Bookshelf + Prickle. Apothic inlined descriptions are on. |
| Beautiful Enchanted Books | `BEB-NeoForge-1.21-6.0.0.jar` | client | Enchanted book textures. |
| Enchant Icons | `enchant icons 1.21 v1.3.zip` | client | Resource pack. Enchantment name icons. Global Packs required. |
| Loot Journal (NeoForge) | `loot_journal-7.0.0-1.21.1-neoforge.jar` | both | Pickup notifier; registers non-optional Fragmentum play payloads so the server needs it too. Fragmentum. |
| BetterF3 | `BetterF3-11.0.3-NeoForge-1.21.1.jar` | client | Debug HUD. Cloth Config. |
| Colourful Everywhere | `colourfuleverywhere-1.21-1.3.6.jar` | client | Shader GUI recolor. NeoForge stand-in for Colourful Containers + OptiGUI. |
| Fast Item Frames | `FastItemFrames-v21.1.6-1.21.1-NeoForge.jar` | both | Faster item frames. World data. Puzzles Lib. |
| Visual Workbench | `VisualWorkbench-v21.1.2-1.21.1-NeoForge.jar` | both | Items stay in crafting tables. World data. Puzzles Lib. FastWorkbench 9.1.3 stays; the crafting-menu crash was fixed in Visual Workbench 21.0.2. |
| Better Modlist | `better_modlist-21.1.1.jar` | client | Mods screen. |
| Bridging Mod | `BridgingMod-2.6.2+1.21.1.neoforge-release.jar` | client | Bridge assist. YACL. |
| Client Tweaks | `clienttweaks-neoforge-1.21.1-21.1.15.jar` | both | Client annoyance toggles. Required on the server. ARR. Balm. |
| AttributeFix | `attributefix-neoforge-1.21.1-21.1.3.jar` | both | Attribute id fixes. Bookshelf + Prickle. |
| Akashic Tome | `AkashicTome-1.8-30.jar` | both | Holds other guide books. |
| CreativeCore | `CreativeCore_NEOFORGE_v2.13.49_mc1.21.1.jar` | both | Required by AmbientSounds. |
| AmbientSounds 6 | `AmbientSounds_NEOFORGE_v6.3.8_mc1.21.1.jar` | both | Ambient audio. |
| Bad Wither No Cookie - Reloaded | `bwncr-neoforge-1.21.1-3.20.4.jar` | client | Mutes wither/dragon/raid music. |
| SeasonHud | `seasonhud-neoforge-1.21.1-2.0.10.jar` | client | Season text on the HUD / Xaero map. Works with Ecliptic Seasons. |
tlin for Forge. AGPL-3.0-or-later. |
| More Mouse Tweaks | `moremousetweaks-neoforge-1.1.1+1.21.1.jar` | client | Extra mouse moves beside Mouse Tweaks. |
| Extreme Sound Muffler | `ExtremeSoundMuffler-3.56_NeoForge-1.21.jar` | client | Per-sound muffler. AmbientSounds stays. |
| Sounds | `sounds-2.4.22+lts+1.21.1-neoforge.jar` | client | Extra sound effects. MRU (ARR) and YACL. Fabric API was listed and not installed. |
| Sound Physics Remastered | `sound-physics-remastered-neoforge-1.21.1-1.5.1.jar` | client | Reverb and occlusion. Alpha file. |
| Measurements | `Measurements-neoforge-1.21.1-3.0.3.jar` | both | Tape measure. |
| Not Enough Recipe Book | `Not Enough Recipe Book-NEOFORGE-0.4.3+1.21.jar` | both | Removes the vanilla recipe book. OctoLib. JEI stays. |
| Observable | `observable-5.4.4.jar` | both | In-game lag profiler. Kotlin for Forge and Architectury. |
| Load My F***ing Tags | `lmft-1.1.1+1.21.9-neoforge.jar` | both | A bad tag entry does not wipe the tag. |
| KubeJS | `kubejs-neoforge-2101.7.2-build.381.jar` | both | Scripting (`pack/kubejs/` registers `kubejs:deployable_airbase`). Rhino + Better Advanced Tooltips required. All 7 KubeJS addons removed 2026-11-14 until a script needs them — see Held/Dropped table below for re-add reference. |
| Better Advanced Tooltips | `better-advanced-tooltips-2101.1.0-build.5.jar` | client | Required by KubeJS 377+. Stacks with Tooltip Overhaul. |
| Inventory Essentials | `inventoryessentials-neoforge-1.21.1-21.1.20.jar` | client | Kept for unique hotbar broken-tool and depleted-stack auto-refill (`enableToolRefill`, `enableStackRefill`) plus `Space+Click` armor-set swap; `pack/config/inventoryessentials-common.toml` and `defaultoptions/keybindings.txt` disable its colliding `Shift+Drag`, `Shift+Ctrl+Click`, and `Middle-Click` sort binds so Mouse Tweaks, More Mouse Tweaks, and Sophisticated Inventory Interactions own container clicks cleanly. Balm. |
| OpenBlocks Elevator | `elevatorid-neoforge-1.21.1-1.11.4.jar` | both | Elevator blocks. World data. |
| FancyMenu | `fancymenu_neoforge_3.11.2_MC_1.21.1.jar` | client | 2026-12-26. Title screen, menu backgrounds, and world-loading pictures from layout files in `pack/config/fancymenu/`. Replaced Simple Menu, which could only swap one background image: the redesign needs a logo, moved buttons, and loading screens. `modpack_mode` keeps the editor off for players; turn it off in a local copy to edit. Ice and Fire `customMainMenu` and Aquamirae `themed_main_menu` stay off so nothing else takes the title screen. Known open issue: [#1938](https://github.com/Keksuccino/FancyMenu/issues/1938), blank textures on some machines with this exact NeoForge build. Konkrete, Melody. |
| Drippy Loading Screen | `drippyloadingscreen_neoforge_3.2.1_MC_1.21.1.jar` | client | 2026-12-26. Start-up picture and progress bar, laid out in `pack/config/fancymenu/customization/game_start.txt`. The separate Early Loading Module is left out: it asks for an OpenGL 3.2 context, which turns off Epic Fight's compute skinning. FancyMenu, Konkrete. |
| Konkrete | `konkrete_neoforge_1.9.9_MC_1.21.jar` | client | Library for FancyMenu and Drippy Loading Screen. Nothing else uses it. |
| Melody | `melody_neoforge_1.0.10_MC_1.21.jar` | client | Audio library FancyMenu requires. The pack plays no custom menu music. |
| Another Config Manager | `another_config_manager-1.0.0.0.0-neoforge-1.21.1.jar` | client | 2026-10-25. In-game browser and editor for every mod config — the pack ships ~600 mods, most with configs nobody can find. No dependencies. It writes config files directly, so the edited file, not the game, is the source of truth; a pack sync overwrites it again. |
| Magnum Torch | `MagnumTorch-v21.1.1-1.21.1-NeoForge.jar` | both | 2026-10-25. Blocks mob spawns over a large radius so bases stop needing torch spam. Puzzles Lib already in. Deliberately suppresses spawns in its area, so no mob farms inside the radius. |
| Pipe Connector | `pipe_connector-neoforge-0.5.28.jar` | both | 2026-10-25. Lays pipe runs automatically along a selected route. Works on the `c:pipes` tag, so it covers Modern Dynamics, XNet, and Mekanism pipes. No dependencies. |
| Tool Belt | `ToolBelt-1.21.1-2.2.10.jar` | both | 2026-10-25. Extra belt for tools and weapons. No required deps; optional Sewing Kit is not installed. Item, so it must be `both` — a client-only copy would not exist on the server. |
| Graveless | `graveless-neoforge-1.21.1-1.3.7.jar` | both | 2026-10-25. Replaced Epitaphs: a ghost holds the dropped items at the death site and one click restores them. One death handler only — do not run both. Grave blocks from Epitaphs in existing worlds are orphaned by the swap. |

## Considered / held / dropped

| Mod | Status | Why |
|---|---|---|
| EMI / EMI Ores / EMI Enchanting / EMI QoL Tweaks | Dropped | Replaced by JEI so Create and Sophisticated plugins get a real JEI version. |
| Continuity | Held | Needs Connector and Forgified Fabric API, and it targets Sodium 0.6. Fusion is the connected-texture mod. |
| TooManyRecipeViewers | Dropped | Incompatible with real JEI; its stub reported JEI 19.27.0.343. |
| JEI | Chosen | Installed as `238222` / `8946440` (`jei-1.21.1-neoforge-19.57.0.449.jar`). |
| JEI++ (JEI Plus) | Dropped | Rechecked 2026-10-26: `1.0.8a` (`1645653` / `9332332`) still references `mezz.jei.gui.input.IMouseOverable`, moved to `mezz.jei.common.input` in JEI 19.70. Do not re-add until that mixin matches. |
| WTHIT | Dropped | Overlaps Jade. |
| Simple Menu | Dropped | 2026-12-26. Replaced by FancyMenu: one background image was no longer enough. Collective went with it, since nothing else used it. |
| Inventory Management Deluxe | Dropped | Fabric-only; no 1.21.1 NeoForge file. |
| No trampling on farmland | Held | Last CurseForge file is 1.20.1. |
| Fresh Moves / Fresh Animations: Player Extension | Held | Both replace the player model. Epic Fight already owns player combat animation. |
| The Rename Compat Project | Dropped | Latest zip is resource pack format 42 (1.21.2). 1.21.1 only accepts format 34 unless the pack declares a range that includes 34. |
| Legendary Tooltips, Simply Tooltips | Dropped | Tooltip Overhaul stays the frame skin. Better Advanced Tooltips is in only because KubeJS 377 requires it. Tag Tooltips shows tags while its key is held. |
| KubeJS Create (`kubejs-create`, CF `429371`), KubeJS Mekanism (`kubejs-mekanism`, CF `418651`), KubeJS Botany Pots (`kubejs-botany-pots`, CF `832870`) | Held (removed 2026-11-14) | Zero-tick-cost JSON recipe-schema wrappers (`38 KB`, `58 KB`, `14 KB`; `createoreexcavation` registers its own fallback `ProcessingOutputJS` when `kubejs_create` is absent). Safe to re-add if a KubeJS progression script ever wants shorthand `event.recipes.create.*` / `mekanism.*` / `botanypots.*` builders instead of datapack JSON or `event.custom`. |
| KubeJS Iron's Spells (`kubejs-irons-spells`, CF `980834`), LootJS (`lootjs`, CF `570630`), KubeJS Additions (`kubejs-additions`, CF `594387`), PonderJS (`ponder`, CF `622888`) | Held / Dropped (removed 2026-11-14) | Unused with active runtime overhead: `irons_spells_js` mixins `PathfinderMob` globally (adding 2 `SynchedEntityData` IDs, `MagicData`, `"usedSpecial"` NBT, and overwriting `lookControl` on every mob); `lootjs` runs 19 mixins and allocates `LootBucket` on every loot roll (pack uses declarative loot JSON); `kubejsadditions` allocates `EntityEnterChunkEventJS` on every entity chunk crossing; `ponderjs` (`1.57 MB`, client-only) bundled duplicate Ponder/Flywheel JiJ jars. Re-add individual jars only if a script explicitly requires them (`ponderjs` must be `side = "client"` if ever re-added). |
| Nolijium | Dropped | Fog, sky, particle, and darkness toggles overlap Sodium / Iris. Last 1.21.1 file is 2025-03 and optional Embeddium. |
| Ixeris | Dropped | Off-thread input. Already skipped. |
