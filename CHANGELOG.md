# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Git tags are `vX.Y.Z`. Headers here are `## [X.Y.Z]` with no `v`.

Minecraft 1.20.1 Forge history lives on branch `forge-1.20.1` (tag `archive/forge-1.20.1`). Do not reuse tags `v0.0.1`–`v0.0.9`. The first 1.21.1 NeoForge GitHub/store ship is `v0.1.0`.

## [Unreleased]

### Added

- **The Night Ferry** follows a signal through Bastion Zero, the Iron Colossus and the Goblin Lord. On new worlds, look for the bell at Intake and follow the gold line to two more instruments. On older saves, reread Vance’s datapad after each victory.
- **Off the Chart** adds nine optional surveys. Find a second Colossus, cross the Styx, dive below Titan’s ice and bring Ilse a view from orbit.
- Four more people live at Bastion Zero: **Maren Tull**, **Pell**, **Oren Vash**, and **Ilse Varn**. All eight have their own look and proper conversations, where you choose what to ask.
- Over 40 new building blocks made for the base, such as animated consoles, specimen tanks, hull plating, and crates.

### Changed

- New title screen, set at Bastion Zero at dusk: something enormous has walked up to the wall and stopped. It has its own logo and steel buttons, and the start-up and world-loading screens match and show real progress. Buttons in every other menu now share the same look. On new installs, the first loading window is dark instead of bright red. **FancyMenu** and **Drippy Loading Screen** replace **Simple Menu**.
- The small shortcut buttons that **Create**, **Supplementaries**, **Dungeon Config**, **Colourful Everywhere**, and **Check Engine** added to the title screen are gone. You can still open mod settings from the Mods button. If you had changed client settings for the first four, check them after updating, as they may go back to defaults.
- The first watch now teaches the Forge Hammer between the two Keepers. Spare brass is optional. Later chapters explain the six Keystones and how to divide twelve Seals between the Crown and Ark.
- Defeating the Bringer of Doom’s second form now starts Hardmode. The Ender Dragon leaves time for the rest of the repair.
- Fewer early enemies carry guns. Ordinary gun drops are off and the first two Keepers can no longer drink Combat Draft. Difficulty grows more slowly and pauses while you are away.
- Spirit Ward starts within 20 blocks of your ghost and lasts up to ten seconds.
- Meteor showers are smaller and no longer supply diamonds, emeralds or netherite. Failed containment still threatens the crew but leaves the building standing.
- The minimap is now round, sits in the top right corner, and shows the current biome's name underneath. This applies to new installs; existing ones keep their own minimap settings.
- **Theoretical Sciences** labs, wrecks, and ruins generate half as often in newly explored chunks.
- **Bastion Zero** has been rebuilt from scratch as a full research base: an arrival hall, a four-storey archive, a map hall, a laboratory, a workshop, a kitchen and bunks, an infirmary, gardens, and something underneath. New worlds only.
- The people there no longer explain the story to you. They are as lost as you are, and what they tell you changes as things happen.
- Datapads, tablets, sealed portals, and world events now hint at the story instead of spelling it out.

### Fixed

- New arrivals land on the Intake floor. Keeper messages, lore recordings and finale drops now trigger the correct part of the story.
- The ward warns you before a Keeper summon or Gate Pearl can be wasted near the Anchor. Head at least 100 blocks past the south gate.
- Each finale pearl now takes one completed core or Crown. Reusable Keeper relics and the Omniversal Core only need one slot per recipe. The campaign waits for both Bringer phases, and the Nether and Elvenite milestones come before tasks that need their materials.
- Slow joins get up to five minutes before the game gives up with "Timed Out". The old, shorter limit was still in effect despite earlier attempts to raise it.
- Bastion Zero is now safe. Hostile mobs cannot spawn in or walk into the base, and wild ones no longer spawn close to it.
- Fixed six **Reinhardt's HBM** loot chests, including the standard, reinforced and unbreakable vault safes, that were always empty.
- The server list can now warn you when your pack version differs from the server's.

### Removed

- The Apokinetics donation message no longer appears in chat every time you join a world.

## [0.3.9] - 2026-12-25

### Added

- **Bastion Zero**: new worlds now start in a hub built around the Shattered Rift Anchor, with an armory, an observatory, a containment lab, and a pedestal for each of the six Reality Keystones. Existing worlds are left alone.
- Four people to talk to there: **Commander Vance**, **Archivist Lyra**, **Warden Kael**, and **Dr. Aris Solis**. What they tell you changes as you progress.
- Every Keystone, Fracture Seal, Crown, Ark part, and lore item has its own artwork instead of a borrowed vanilla icon.
- New magic for Iron's Spells: **Eclipse Arcana** (nine schools with bosses and structures), **Resonant Arcana** (over 170 spells), **Apex Arcana** (landscape-sized ultimates), and **Twilight Arcana** (spells dropped by Twilight Forest bosses).
- **Arcane Kinetics**: mechanical spells, scroll automation, and a black-hole reactor for Create.
- **Ars Arcane Matrix**: Source-powered machines, ore processing, storage, and logistics for Ars Nouveau.
- **Immersive Gateways**: ancient gateways in the wild that link distant places.
- **More Gateways**: 46 more craftable gateways for Gateways to Eternity.
- JEI now shows structure loot and mobs (**JEI Structures**) and recipe trees with collapsible item groups (**JEI++**). The first start after updating takes about half a minute longer while structures are indexed.

### Fixed

- Fixed a server freeze that could happen when chunks holding AE2 or ExtendedAE machines unloaded.
- Fixed a rare crash when an entity sat exactly on the centre of a moving Create contraption block.
- **Just Dire Things**: machines with changed settings and Creature Catchers no longer duplicate items or mobs, sensors follow item filters, and Clickers can use sword sweeps.
- Ars Nouveau machines can draw from and fill the **ME Source Jar**.
- Machines can use tools locked behind Armageddon bosses. Players still have to beat the boss.
- Fixed a crash when a machine hurt a villager or iron golem, and an occasional startup crash from Better End and Better Nether.
- Kryzenth mob pages show up in JEI again.
- TaCZ no longer warns about working gun packs every time you join a world.

### Removed

- **All of V**, so you no longer have to pick a race and class when you first join. Its Vesperia dimension, bosses, spells, and machines are gone too, including from existing worlds.
- **ISS: Create Additions**. It cannot run beside Arcane Kinetics, which covers the same Create and Iron's Spells ground with more to build. Its blocks and spells are gone from existing worlds.

## [0.3.8] - 2026-12-24

### Added

- Rebuilt **Getting Started** into a 12-quest chapter for the first hour: backpack, copper pickaxe, bed, first ores, and the Iron Remote for the first boss, plus side quests on what is locked, useful keys, and graves.
- Added a full **Create** quest chapter (24 quests), from andesite alloy to steam power, package logistics, and trains, including how to make brass and find quartz before the Nether opens.
- Added an **Applied Energistics** quest chapter (23 quests), from the first meteorite through Create-made circuits (this pack has no Inscriber recipe) to autocrafting, the Tier 4 ME Controller, and the quantum computer. Create and AE2 quests now roll parts from their own mod as rewards.

### Changed

- New players no longer start with a pile of mod guides. The **Welcome** quest now gives one Akashic Tome that already holds all ten. Lose it, and a repeatable quest sells a replacement for 10 experience levels.
- The Heirloom Necklace and Catastrophe Scroll moved from the starting inventory to an optional quest, because the scroll is a curse you cannot take off.
- Split the old **Create, Storage & Travel** chapter into the two chapters above. Finished quests stay finished. The AdvancedAE Quantum Core moved from the ME Controller quest to its own later quest.

### Fixed

- The first Act I quest no longer sends players to a safe zone and characters that are not in the world yet.
- Fixed the **Iron Remote**, **Emerald Totem**, **Marvel Suit Table**, **Superb Warfare Vehicle Assembling Table**, and the Iron and Gold **Fracture Seals** asking for one mod's brass or steel that could no longer be crafted. They accept any matching brass or steel, so the first boss can be summoned again.
- Fixed two quests that could not be finished by crafting: **Brass & Kinetic Salvage** (Act I) and **Bronze Ingots** (Steam Age) asked for Create and Modern Industrialization ingots, but recipes now make the AllTheOres versions. Both accept any matching ingot.

## [0.3.7] - 2026-12-23

### Added

- Added **Titam Library** (`1.0.4`, `both`), required core library for **Hephaestus Forge** and **Hephaestus Tools** `1.1.0`.
- Added **Subterrous** (`1.0.2`, with **NexusLib** `1.2.3` and **Biolith** `3.0.14`), **Integrated Superheroes** (`1.4.8`, with **Marvel Legacy** `1.1.1-alpha`, **Infinity Gauntlet Core** `1.5.1.1`, and **Anthology: Time & Space API** `1.2.1`), and **Patako's Bosses** (`1.3.24`), **Patako's Legendary** (`1.0.4`), and **Patako's Enchantments** (`1.3.4`, with **Patako's Material** `1.0.8`).
- Added **Kryzenth: Myths & Meteors** (`2.0.1`), **Theoretical Sciences** (`1.4.3`), and **Create: Cola Factory - Flavor Workshop** (`1.3.1`).
- Added **Modular Golems** (`3.2.3`) with **Golem Magicka** (`1.1.2`) and **L2 Library** (`3.0.11`), **Create TFMG x SBW** (`1.0.0`), **Destiny X TaCZ** (`1.1.0`), **All of V** (`1.0.0`), **Chestwright** (`0.6.1`), **Village Standing** (`1.10.1`), **WorldLedger** (`1.9.1`), **Sea Life** (`21.1.0`), **Open Together** (`21.1.2`), **Let Me Sleep** (`21.1.0`), **Key Atlas** (`1.7.1`, `client`), and **Locked In Slots** (`21.1.0`, `client`).
- Added TaCZ gun packs **[TaCZ] Weapons and Tactics** (`WaT-Fifth-Gate.zip`), **[TaCZ] Destiny Gun Pack for Minecraft** (`v1.6.0`), and **[TACZ] classics reborn** (`CCRP 1.1.7 hotfix4`).
- Added resource pack **The Rename Compat Project** (`The-RCP.zip`, force-enabled in `global_packs.toml`) and datapack **Compat Ice and Fire/Community Edition + Epic Fight + Weapons of Miracles** (`IceAndFire_fight.zip`).
- Added first-launch `pack/config/defaultoptions/options.txt` (`renderDistance: 12`, `simulationDistance: 8`, `mipmapLevels: 4`, `maxFps: 120`, VSync on).
- Added **spark** (`1.10.124`, `both`) for CPU, tick, and heap profiling alongside **Observable**.
- Added first-launch **JEI** client default (`tooltipSearchMode = REQUIRE_PREFIX`) under `pack/config/defaultoptions/extra/config/jei/client/default/jei-client.ini`.
- Added first-launch client rendering and culling defaults under `pack/config/defaultoptions/extra/config/` for **Sodium**, **EntityCulling**, and **MoreCulling** (existing player configs are preserved).

### Changed

- Updated 26 mods, including **ModernFix** (`5.29.0`), **Singulo** (`0.30.1`) with **Applied Singulo** (`0.2.8`), **SKY ACES** (`1.69.0`), **FTB Ultimine** (`2101.1.17`), **Moonlight Lib** (`3.9.7`), **Collective** (`9.7`), **Easy NPC** Core and Config UI (`7.24.0`), **Create Deco** (`2.2.0`), **Create: Sky Village** (`0.0.41`), **Beautiful Enchanted Books** (`7.0.0`), **Chestwright** (`0.7.0`), and **Apotheosis Modern Ragnarok: Zero** (`8.1.1` hotfix).
- Moved **Born in Chaos Jade compat** (`infected_ore_info`) to `client`-only so dedicated servers no longer load it.
- Updated **Lead and Leylines Patches** to `0.2.16`, absorbing **Applied Construction Sticks** (AE2 wireless-linked construction sticks, now checking the held stick before raycasting, clearing stale highlight state on disconnect, and scoping Shift tooltips strictly to construction sticks) and **Fluidium** (distant fluid-tick throttling with FTB Chunks claim checks using event-based player tracking).
- Bumped **NeoForge** from `21.1.267` to `21.1.268` (required by **Agritech: Evolved** `1.1.0.9`).
- Unpinned and updated **Sodium** (`0.8.15`) and **Sodium Extra** (`0.9.7`) after **Iceberg** (`1.3.3`) and **TaCZ** (`1.2.0-hotfix2`, bundled `SimpleBedrockModel` `2.6.4`) resolved the `0.8.14-beta.3` incompatibility checks.
- Updated 139 non-pinned mods, 2 resource packs (`FA-All_Extensions-v1.10.3.zip`, `AmbientSound6_R17.zip`, mirrored in `global_packs.toml`), and `[TACZ Addons] Daffa's Arsenal` (`4.0.0`), including **Just Enough Threads** (`0.15.0`), **GeckolibBetterFPS** (`1.1.0`), **Create Better FPS** (`1.1.6`), **AsyncParticles** (`21.1.5.1-alpha.2`), **Fast Async World Save** (`2.7`), **Reinhardt's HBM** (`R26122001`, adds `hasChunkAt` guard to `FluidTankClimbing`), **BK's Armaments** (`6.1.1`), **Singulo** (`0.30.0`) with **Applied Singulo** (`0.2.7`) and **Singulo Arsenal** (`0.4.2`), **Mekanism** (`10.7.20.86`), **Almost Unified** (`1.5.0`), and **Apotheosis** (`8.9.1`).
- Updated direct-URL and unpinned **Easy NPC** triplet to `7.23.0`, **Entity Culling** (`1.12.3`), **Subtle Effects** (`1.15.3`), **Not Enough Patterns** (`0.9.0`), **Player Animation Library** (`1.1.7`), **Epic Fight × Twilight Forest Compat** (`1.1.9.Fix.1.R.1`), and **Cyberpunk 2077 Guns** (`1.20.5`).
- Updated **Client Tweaks** packwiz side to `client` and disabled NeoForge startup `versionCheck` background update checks in `fml.toml`.
- Updated `pack/user_jvm_args.txt` to Java 21 G1GC tuning (`MaxGCPauseMillis=50`, `G1HeapRegionSize=32M`, `G1NewSizePercent=20`, `G1ReservePercent=20`), trimmed 5 absent mod IDs from **Just Enough Threads** `mainThreadPlugins`, enabled `parallelVanillaRecipes = true`, and enabled **ModernFix** `mixin.perf.deduplicate_location=true` and `mixin.perf.dynamic_entity_renderers=true`.
- Updated the client memory recommendation in [`README.md`](README.md) to `10 GB` (`10240 MB`) for singleplayer on 673 mods (`8 GB` / `8192 MB` minimum for multiplayer on `16 GB` systems).
- Added `c:tiny_dusts/{material}` unification to **Almost Unified**, unifying `#c:tiny_dusts/steel`.

### Fixed

- Guarded **Singulo Arsenal** `0.4.2`'s JEI plugin (`ArsenalJeiPlugin.makesRailgun`) in **Lead and Leylines Patches** `0.2.16` against null `Recipe.getResultItem(...)` returns, fixing a client tick crash after world join.
- Updated **Lead and Leylines Patches** to `0.2.14`: deferred **MoreCulling**'s eager reload-time blockstate shape cache init until first face-culling query (`BlockStateModelLoader` warnings `2,131 → 0`, title-screen boot `230.4 s → 202.3 s`), fixed **Patako's Bosses** `1.3.24` rewriting `patakos_bosses.toml` every ~2 s (`botin.fijo` → `[botin]` / `fijo`), guarded **TaCZ Tactical Breaching** `1.0.7`'s unloaded weapon-heat config tick and per-gunshot `LOGGER.info` spam, and skipped **Iris**'s `blocks.png-atlas` specular PBR atlas (`~682 MiB` VRAM savings with shaders on; override with `-Dleylines.skipBlocksSpecularAtlas=false`).
- Updated **Lead and Leylines Patches** to `0.2.13`: lowered the default client `blocks.png-atlas` frame cap to `128px` with a narrow-strip guard (`min(w, h) <= 32px` preserved so fluid/blade strips stay sharp), keeping all `673` mods inside `16384×8192` (`2,006` sprites downscaled, `~280.7M` frame pixels saved), and fixed two **Kryzenth** `2.0.1` crashes (dedicated-server `LocalPlayer` ref in `RoyalArmorItem.appendHoverText` and client hardcoded `f_115291_` SRG field lookup in `BackArmorCapeLayer`).
- Fixed five **Kryzenth** `2.0.1` dimension/worldgen JSON files (`abyss`, `golden_maple`, `pale_tree_big`, `pale_tree_thin`, `red_maple`) in `lead-leylines-load-fixes` to use valid `1.21.1` `minecraft:uniform` fields.
- Updated **Lead and Leylines Patches** to `0.2.12` (fixing `0.2.11` being bypassed by **Replication AE2 Bridge**'s `loadAndStitch` override) to cap oversized client `blocks.png-atlas` sprite frames to `<= 256px` inside `SpriteLoader.stitch()` (`-Dleylines.maxBlockAtlasSpriteSize` to override, `<= 0` to disable), halving the stitched block/item atlas from `16384×16384` to `16384×8192` (`468` sprites downscaled, `~172.8M` frame pixels saved) while keeping **CelesTech** and all other mods intact.
- Updated **Lead and Leylines Patches** to `0.2.10` to merge legacy `recipes/` folders into existing native `1.21.1` `recipe/` folders in **TaCZ Pack Upgrader** (`2.1.3`), preventing a startup crash with dual-format gun packs such as **[TaCZ] Weapons and Tactics** (`WaT-Fifth-Gate.zip`).
- Updated **Lead and Leylines Patches** to `0.2.9`: bumped the exact **BK's Armaments** pin to `6.1.1-neoforge` and retired the **CelesTech** Holotableta wiki null-result guard (`celestech 0.1.14-alpha` fixes it upstream) and **Point Blank × OmniSequence: Transfinite** hotbar `@Redirect` bridge (`omnisequence-transfinite 21.3.1.3` switched to `@WrapOperation`).
- Updated **Lead and Leylines Patches** to `0.2.8` to stop **Applied Construction Sticks** (`1.2.1`) from running a synchronous `player.pick()` raycast on every server tick before checking the held item, preventing chunk-boundary freezes during flight and exploration.

### Removed

- Removed **[TaCZ] Runtime Compat** (`taczruntimecompat`) after confirming its TaCZ mixins were inactive on TaCZ `1.2.0` while its path sanitizer rewrote `#tag` lookups (`#c:...` → `_c:...`).
- Removed standalone **Applied Construction Sticks** (`appliedsticks`), **Fluidium** (`fluidium`), and **Duplicationless** (`duplicationless`, Fluidium's sole-dependent library) after absorbing Applied Construction Sticks and Fluidium into **Lead and Leylines Patches** `0.2.15`.
## [0.3.6] - 2026-12-06

### Fixed

- Fixed **Point Blank** official gun packs (Half-Life, Gun Gale, Extended Edition) and **`[TaCZ]` MCS2** in CurseForge `.zip` exports so launchers place them into `pointblank/` and `tacz/` instead of missing those registries when joining a server.

## [0.3.5] - 2026-12-06

### Added

- Added **Simply Bows** (`0.1.4`) and **Simply Entity Equipment** (`0.1.0-1.21.1`) for unique bows and custom Simply-series mob equipment.
- Added resource packs **True Dovah** (Ice and Fire dragon/item/block textures), **Create Style Sophisticated Backpacks** (`CreateSophBackpacks.zip`, layered before BSBU so BSBU upgrade icons remain active), and **AmbientSound6 Sounds Pack** (`AmbientSound6_R16.zip`).

### Fixed

- Shipped **Loot Journal** on both client and server so players can join servers without a missing-channel mismatch.
- Fixed **[TaCZ] CS+** in CurseForge `.zip` and `.mrpack` exports so it installs into `tacz/` as a `.zip` instead of attempting to install a 1.20.1 Forge `.jar` into `mods/` or hitting a 403 CDN URL.
- Updated stale filenames in `global_packs.toml` (`FA-All_Extensions-v1.10.2.zip`, `Icon-Xaero-s-1.23.zip`) so Fresh Animations extensions (Details + Emissive) and Xaero icons force-enable properly.

## [0.3.4] - 2026-12-06

### Added

- Added **Big Lost City - Apocalyptic Structures!** (`42` abandoned modern/apocalyptic structures in the Overworld), widened its buildings to modded plains biomes, and set new world spawn beside a Big Lost City landmark.

### Changed

- Unpinned and updated **Modern Industrialization** (`2.5.14`), **Tesseract API** (`1.12.24`), **Sophisticated Tactical Backpacks** (`2.2.0`, native TaCZ `1.2.0` compatibility; retired patch in `leylines_patches` `0.2.7`), **Ars Elemental** (`0.7.12.1`, upstream Sauce fix), and **JEI** (`19.76.1.484`).
- Updated **Blueprint** (`8.2.1`), **Colorwheel** (`1.3.3`), **Construction Sticks** (`1.5.1`), **Epic Structures: Dungeons** (`1.2.8`), **SKY ACES / Fighter Jets Overhaul** (`1.47.0`), **Industrialization Overdrive** (`1.15.3`), **Knight Lib** (`2.1.1`), **LDLib2** (`2.2.49`), **Moog's Mineshafts Reimagined** (`1.2.0`), and **Reinhardt's HBM** (`R26120201` build `10068358`).

### Fixed

- Fixed a client startup `@Redirect` conflict on hotbar selection (`Minecraft.handleKeybinds` `Inventory.selected`) between **Vic's Point Blank** (`2.2.0`) and **OmniSequence: Transfinite** (`21.3.0.8`) via `leylines_patches` `0.2.6`.
- Updated **SpectrumJEI** (`21.1.12` → `21.1.12.1`) to fix a malformed JEI dependency `versionRange` (`[19.54)`) in its `neoforge.mods.toml` that broke client pre-loading.

## [0.3.3] - 2026-12-06

### Fixed

- Pinned **Sodium** to `0.8.14-beta.2` (with **Sodium Extra** `0.9.6-beta.1`) so clients load cleanly alongside **Iceberg** `1.3.2` and **TaCZ**'s bundled **SimpleBedrockModel** `2.6.3`, while keeping **Flerovium** `1.2.1` and `leylines_patches`'s `VertexBufferWriter` bridge.

## [0.3.2] - 2026-12-06

### Changed

- Moved **AmbientSounds** and **CreativeCore** to client-only (`side = "client"`), reducing dedicated-server footprint by ~82 MB.
- Externalized CurseForge mod references in exported `.mrpack` files into `modrinth.index.json` (shrinking `.mrpack` from >2 GB to ~101 MB) and added automatic multi-part splitting for large server packs.

## [0.3.1] - 2026-12-06

### Added

- Added 47 new content, combat, magic, and tech integrations (plus 13 required libraries): **Zelda: Hyrule Terrors**, **Mythic Upgrades**, **Celestial Artifacts**, **Celestial Enchantments**, **Excessive Utilities**, **Deeper Additional Structures**, **Hazen 'N Stuff**, **Kaelo's Gems**, **Mana Unifier**, **Ars Conflux** boss glyph bridges (**BOMD**, **Aquamirae**, **Mowzie**, **Cataclysm**), **L_Ender's Cataclysm** crossovers (**Cataclysm of Chaos**, **Mowzie's Cataclysm**, **Cataclysm's Rise**, **Simply Swords: Cataclysm**, **Apothic Cataclysm**, **Eternal Hunts**, **Cataclysm: SpellBosses**, **Cataclysm epicfight stun compat**, **Apothic Category Compat**), **TaCZ** addons (**Tijōn's Epic Arsenal**, **ArcaneMag**, **Bullet Proof Enchant**), **Mekanism** expansions (**Additions**, **Atomic Additions**, **Robit Workforce**, **Mek Energistics**, **TFMG Compat**, **ReplicateMekanism**, **Create Mek Heat**, **More Thermal Evaporation**, **XNet Gases**, **Mekanism:Utilities**, **MekaJade Upgrades Fixed**), **AE2** & **Singulo** expansions (**BloodMagic AE2 Addition**, **Replication AE2 Bridge**, **Applied Create**, **MI AE2 Pattern Provider**, **OmniSequence: Transfinite**, **UFO FUTURE**, **Forever Production Monitor**, **Crazy AE**, **Applied Singulo**, **Singulo Arsenal**), **Modern Industrialization Extended Integrations**, and **Industrial Foregoing: Additional**.

### Changed

- Updated non-pinned mods to their latest 1.21.1 NeoForge releases while holding **Modern Industrialization** (`2.5.13`), **Tesseract API** (`1.12.21`), and **Sophisticated Tactical Backpacks** (`2.1.0`) alongside **JEI**, **Ars Elemental**, and **Berezka's library** for compatibility.

### Removed

- Removed **The Lost Cities** (`LC²H`, `Quantified API`, `lostcities:lostcity` dimension, and Overworld `rarecities` worldgen), **Refined Storage** and all 9 of its addons/integrations (leaving **Applied Energistics 2** as the digital storage system), all **Macaw's** decor mods, **FramedBlocks**, **MekaJadeUpgrades** (replaced by **MekaJade Upgrades Fixed**), and **Epic Fight × TaCZ First Person Compat** (replaced by **Tijōn's Epic Arsenal**).

## [0.3.0] - 2026-11-30

### Added

- Added the **Deeper and Darker** (`The Otherside` dimension) and **Eternal Starlight** (`Starlight` dimension) realms, **L_Ender's Cataclysm** (+ Lionfish API) boss dungeons, **Towns and Towers** (+ Cristel Lib) and **Medieval Buildings** settlements, **Easy NPC** (+ Core & Config UI) for hub NPCs, **Marvel Superheroes** craftable hero suits and abilities, and **In Control!** for progression-based spawn tuning.
- Added the **Fractured Realities** core progression infrastructure: Almost Unified ore/material config, Armageddon tier-tag gating across modded tools/armor, 29 custom KubeJS progression & collectible lore items, cross-mod & Tri-Act endgame recipes (Keystones, 12 Fracture Seals, Sovereign's Crown, Chronos-Singularity Ark, and Post-Game Creative unlocks), bypass-proof dimension locks with live Reality Collision alerts, three Gateways to Eternity finale events, and Overworld/Nether spawn tuning rules.
- Added the full **Fractured Realities** FTB Quests campaign (9 chapter groups, 15 new main/side/lore chapters with progressive hidden reveals for Act II: Dominion, Act III: The Ark, and Live Reality Collisions, plus 2 balanced reward tables) and configured **The Lost Cities** `rarecities` Overworld profile alongside `lostcities:lostcity`.
- Gated **Apotheosis** World Tiers (`Frontier`, `Ascent`, `Summit`, `Pinnacle`) behind Armageddon Keeper milestones, extended anti-bypass gates to Just Dire Things' `Time Wand`, AE2/Refined Storage interdimensional wireless boosters, and `Infinity Storage` drives, and added collectible Lore Datapad & Tablet bonus drops to structure chests across the Overworld, Nether, Deep Dark, and End.
- Added the **Useful Mods** FTB Quests chapter under Getting Started, introducing the pack's small utility, travel, building, storage, power, farming, and quality-of-life mods in a categorized constellation with a Useful Supplies reward table.

### Changed

- Updated 60 mods to their latest CurseForge releases (respecting existing JEI, Ars Elemental, and Berezka's library pins).

### Fixed

- Updated `[TaCZ] Refit` to `v0.06.1-HOTFIX` to fix a client crash when rendering TaCZ gun attachments on TaCZ 1.2.0.
- Fixed the Target Dummy (`dummmmmmy:target_dummy`) item texture showing missing purple-black squares due to TaCZ Runtime Compat's `dummy` ResourceLocation filter.
- Updated Lead and Leylines Patches to 0.2.5: retires the obsolete Singulo JEI null-result patch (fixed upstream in Singulo 0.23.2) so the pack loads cleanly with Singulo 0.23.2, guards CelesTech's Holotableta wiki against recipes with null results, and bridges Sodium 0.8.14-beta.2's `VertexBufferWriter.push` → `sodium$push` rename for GeckolibBetterFPS, Create Better FPS, and Iceberg.
- Fixed broken block tag references in `minecraft:needs_stone_tool` (from Industrial Foregoing Extra) and `smartstock:farmer_harvestable` (`#c:crops`) so tool-tier tags load cleanly without Load My F***ing Tags warnings.

## [0.2.10] - 2026-11-27

### Added

- Added Twilight Endgame (Ruler of the Land boss at the Twilight Forest Final Castle).

### Changed

- Updated Singulo from 0.20.0 to 0.21.1 (Jade/WTHIT on machines, factory monitor, portable android printers, manual Precision Assembler, and related content; JEI no longer aborts Singulo recipe registration on a null third-party recipe result).

## [0.2.9] - 2026-11-21

### Fixed

- Joining a server no longer fails with "Network Protocol Error" on the first try. Modern Industrialization machines show Jade tooltips again, Singulo recipes appear in JEI, and rejoining a server no longer drops Create Connected's settings (Lead and Leylines Patches 0.2.4).
- Gems socketed into staffs now always get Iron's Apothic's bonus. Before, Inferno, Guardian, Lunar, Solar, Ballast and Lightning gems picked between Iron's Apothic and Fallen Gems & Affixes at random each time the game loaded, and the tooltip could differ from what the server applied. The Brawler's gem keeps its intended gun bonuses instead of sometimes switching to a leftover flat-damage bonus.
- Fixed blank icons and empty recipe pages in the Animal Pens, BetterNether, Industrial Foregoing, Iron's Spells and Twilight Delight guide books.

## [0.2.8] - 2026-11-20

### Added

- CelesTech (alpha), a tech tree powered by stars: shoot stars down for energy, send mining rockets to asteroids, and fit implants. It adds ilmenite, pentlandite, and spodumene ores to the Overworld.

### Changed

- Updated mods to their latest 1.21.1 NeoForge builds and moved the loader to NeoForge 21.1.267. Modern Industrialization is on 2.5.13 with Tesseract API 1.12.21, BK's Armaments, Poise & Stance, and Weapon Skills are on their new major versions, Lead and Leylines Patches 0.2.3 keeps servers starting with that Armaments build, and Agritech: Evolved is on 1.1.0.6. JEI and Berezka's library stay pinned, and Ars Elemental stays on 0.7.10.4 because 0.7.11.2 stops dedicated servers from starting.

### Fixed

- The game no longer crashes while loading because of Sophisticated Tactical Backpacks' TaCZ gun HUD hook.

### Removed

## [0.2.7] - 2026-11-14

### Added

- Player Animation Library 1.1.6 so Hephaestus Tools 1.0.12 can load (separate from playerAnimator).

### Changed

### Fixed

### Removed

- Ice and Fire CE × Epic Fight Armor Compat, which only accepts Ice and Fire CE below 2.2 while the pack is on 2.2.

## [0.2.6] - 2026-11-14

### Added

- Deployable Military Airbase (`kubejs:deployable_airbase`), crafted in SKY ACES's Aircraft Assembly station to deploy a full military airbase (runway, hangars, radar, Patriot, and CIWS defenses) where you face in the Overworld.

### Changed

- Migrated Timeless and Classics Zero from the unofficial 1.21.1 port (`1.1.8`) to the official 1.21.1 NeoForge `1.2.0` release, and updated 71 installed mods across combat, tech, magic, storage, rendering, and worldgen (including SKY ACES `1.32.0`, Ice and Fire CE `2.2`, Reinhardt's HBM `R26110801`, Singulo `0.18.0`, Supplementaries `4.1.0`, Ars Nouveau `5.13.5`, Sophisticated Backpacks/Storage/Core, Bye?Pregen! `1.2.0.0`, LC²H `4.3.0`, Colorwheel `1.3.2`, AllTheLeaks `1.1.16`, GunsmithLib `7.1.1`, Apotheosis Modern Ragnarok `8.0.0`, TaCZ Turrets `4.3.0`, and TaCZ Addon `1.2.0`).
- Just Enough Threads 0.14.9, which restores JEI 19.57 startup optimizations that earlier builds had to leave off (faster recipe-viewer indexing, less freeze after joining), plus main-thread routing for four JEI plugins so hidden items filter cleanly.
- SKY ACES no longer auto-generates a free military airbase at spawn on first world join, eliminating a ~3-minute initial world-join server freeze; craft the Deployable Military Airbase instead.
- Leaky keeps glowing item-pile lag warnings and `/leaky` diagnostics without automatically deleting dropped player or farm items.
- Inventory Essentials keeps automatic hotbar tool/block refill and armor-set swap, while disabling its conflicting Shift-drag, Shift+Ctrl-click, and middle-click sort bindings beside Mouse Tweaks, More Mouse Tweaks, and Sophisticated Inventory Interactions.

### Fixed

- Epic Fight's `FakeLevel` biome-manager startup error caused by BadOptimizations sky-color caching.
- Fresh Animations Extensions failing to auto-enable on clean installs due to an older filename in Global Packs.
- FTB Quests Optimizer skipping sequential-task order checks on item-consuming quest tasks.

### Removed

- Gambling Craft (forced laptop/guide handouts, End death gate until a huge casino balance, and a periodic Rage Fit that kills players who do not open a case in time).
- Pruned 13 redundant, broken, or unused technical jars with no gameplay loss: Recipe Essentials (caused a 33-second JEI recipe stall), FastBoot, MemGuard, AI Improvements, Structure Essentials, In Control!, and seven unused KubeJS scripting addons (KubeJS Create, Mekanism, Iron's Spells, Botany Pots, Additions, LootJS, and PonderJS).

## [0.2.5] - 2026-11-05

### Added

- A Modern Industrialization Electric Age quest chapter. It unlocks after the Steam Age Analog Circuit, and each step still pays a small stack and some experience.
- A Modern Industrialization Oil Age quest chapter. It unlocks after the Electric Age wiremill and walks drills, the oil rig, distillery, chemical reactor, diesel, and the LV diesel generator.
- A Getting Started quest chapter. The Welcome quest pays an Akashic Tome so guidebooks can live in one item; more tip quests will land here later.

### Changed

- New players no longer get a pile of mod guidebooks on join. The quest book and the starting iron backpack still arrive; craft the guides when you want them.
- Modern Industrialization quest rewards now roll a random MI material from a shared loot table instead of a fixed stack, and still pay experience.
- Updated about sixty mods and the Fresh Animations Extensions pack. JEI stays on 19.57.
- Apotheosis moved to 8.9 with Create: Apokinetics 1.0.12 and matching Apothic Compats / Iron's Apothic builds.
- Building Gadgets moved to 21.1.1 with Logistics Network 1.18 so the two stay compatible.
- Modern Industrialization moved to 2.5.12 with Extended Industrialization 1.16.5, Tesseract API 1.12.20, and Lead and Leylines Patches 0.2.1.

### Fixed

### Removed

## [0.2.4] - 2026-10-30

### Fixed

- The game no longer crashes on startup. Just Enough Items is back on 19.57.0.450, because 19.69 and 19.70 break Reinhardt's HBM's fluid tooltip hook, which takes the recipe viewer and the quest book down with it.

## [0.2.3] - 2026-10-27

### Added

- A Modern Industrialization Steam Age quest chapter. Each step pays a small stack of materials and some experience.

## [0.2.2] - 2026-10-26

### Added

- Check Engine. It explains a crash, a missing mod, or a broken recipe before the game finishes loading.
- Industrial Foregoing, its Souls and Extra addons, plus Soulplied Energistics and Applied Soul so those souls move through Applied Energistics.
- Epic Fight: BK's Armaments, with the poise system and weapon skills it needs.
- Alshanex's Familiars and Mana Sub Zero for Iron's Spells.
- Ryzer Gen, a separate fission reactor.
- Gambling Craft, a laptop of loot cases.

### Changed

- Updated mods to their latest 1.21.1 NeoForge builds. Apotheosis, Apothic Compats, irons_apothic, Modern Industrialization, and Extended Industrialization stay pinned. Berezka's library stays on the 1.2.9.5 fix instead of the 1.2.9.7 beta. Tesseract API stays on 1.12.18 because 1.12.19 requires Modern Industrialization 2.5.11. Building Gadgets stays on 1.3.9 because Logistics Networks only accepts 1.3.x.

### Fixed

- The pack icon shows when the pack is imported, not only in Prism.

## [0.2.1] - 2026-10-25

### Removed

- Endfield Industry. Machines already placed from it will be missing in existing worlds.

## [0.2.0] - 2026-10-25

### Added

- New mods: Animal Pens, Magnum Torch, Another Config Manager, Tool Belt, Pipe Connector, Growth Accelerator Tiers, Hephaestus Forge + Hephaestus Tools, Laser Bridges & Doors, Replication, and Neo Vitae (blood magic and its demon dungeon return).
- Every player now gets one iron backpack when they start a world, granted by the hidden `lead-leylines-starting-kit` advancement.
- More mods: Superb Warfare (guns, cannons, ground vehicles), SKY ACES (jets, warbirds, warships, submarines), Endfield Industry, HBM's Nuclear Tech, Voltex, Singulo, Grim Pipe/Soul/Storage Industries, and Smartstock.
- New title screen: a leyline night painting (glowing causeway, arcane ruins, half-buried rifles) behind the menu buttons, drawn by Simple Menu. The Ice and Fire and Aquamirae themed main menus are off so the pack's own art shows.

### Changed

- Death handling is Graveless instead of Epitaphs: a ghost waits at your death site holding everything and restores it in one click.

### Fixed

- The game no longer crashes on startup with the new mods: two item sprites overflowed the item atlas (a 2048×2048 Superb Warfare texture and a leftover Simply Swords strip), so a small resource pack downscales the first and blanks the second.

### Removed

- Cerulean and TxniLib. TxniLib shipped a bundled Fabric compatibility layer whose data-attachment handshake could not be encoded on NeoForge, so starting or creating a world dropped the connection.
- I'm Fast. It patched the same vehicle-move limit SKY ACES now patches, and its required mixin ran first, which crashed the game during load. Too Fast stays and covers the player-movement half.
- Nautec 2, added the same day. Its atlas file pulled every mod's entity textures into the block atlas, which overflowed once the new vehicle mods arrived and crashed the game at startup.

## [0.1.27] - 2026-10-24

### Changed

- Updated mods to their latest 1.21.1 NeoForge builds and moved the loader to NeoForge 21.1.264. Apotheosis, Apothic Compats, irons_apothic, Modern Industrialization and Extended Industrialization stay pinned at their held versions (Apokinetics and the `leylines_patches` fix still target those exact builds).

## [0.1.26] - 2026-10-10

### Added

### Changed

- Switched the Java 21 garbage collector from ZGC to G1GC, using All the Mods 10's server tuning block. ZGC's extra native memory kept getting the dedicated server OOM-killed (exit 137) on tight boxes, and a return trip into fresh terrain chunk generation was enough to trigger it. Heap size rules are unchanged in the launcher; the dedicated server now reserves 2 GB below its container limit instead of 1.5 GB.

### Fixed

- Silenced the boot-time tag errors (`minecraft:rabbit_food`, `farmersdelight:pies`, `apothic_pointblank:gun/small_arms` and their `c:animal_foods` / `create:brittle` cascades, plus `blueprint:generates_overrides`) with pack tag snapshots that drop the unregistered entries, an empty stub for NetherExp's missing `soul_has_feature/ecto_soul_sand` biome tag, and a disabled stand-in for Tempad's missing loot-modifier file.
- Repaired three unloadable advancements (Dungeons Arise fishing hut / thornborn towers reparented to the mod root; Jaden's `big_brain_time` repointed at the real `brain_food`) and stubbed three missing registry tags (`netherexp:fossil_ore_convertible`, Forbidden Arcanus `soulbound_incompatible`, Iron's Jewelry `nether_findable`).

### Removed

## [0.1.25] - 2026-10-09

### Added

- Neapolitan, a food mod of flavored ice creams, milkshakes, and cakes, each flavor with its own effect, plus the strawberry fields biome and chimpanzees and plantain spiders that live in it.
- Twilight's Flavors & Delight now has all of its food. Aurora, glacier, phytochemical, and torchberry cake slices, and the ice creams and milkshakes built on them, were missing because that mod only creates them when Neapolitan is installed. They are craftable now, and the flavored cakes drop their slices again.

### Changed

- Shaders now have a fixed starting configuration instead of whatever your launcher happens to write on first run. They are still off until you turn them on, and you still pick which pack to use from the four included.
- The readme now says how much memory to give the game, and explains where that number comes from.
- Model and texture loading now happens off the main thread while the game starts, so entering the world is less likely to stutter on this pack's resource packs. Every other performance setting stays on its mod default; this only pins the ones that were already tuned, so a mod update can no longer quietly change them.

### Fixed

- Three of the seven broken tags behind the "some tags are a bit cooked" startup error are fixed. Twilight's Flavors & Delight was shipping recipes and tag entries for foods it only registers when Neapolitan is installed, so `farmersdelight:snacks`, `farmersdelight:sweets`, and `diet:sugars` never resolved. The warning still names four other tags, all upstream bugs in other mods, so the chat error can still appear on join until those are handled separately.
- Global Packs no longer loads the `resourcepacks/` folder as a data pack. Those are client resource pack zips, so the entry did nothing except make Global Packs re-resolve the whole client pack folder on every data sync.
- Dropped two dead `alexsmobs` entries from the Apotheosis bow loot-category overrides. Alex's Mobs is not in the pack, so each one logged a data-map ERROR on every boot.

### Removed

- Inventory Profiles Next, and its helper library. Slot sorting, locked slots and saved gear sets are gone from the inventory screen.
- Smooth Chunk Save. Timed against the rest of the save stack it made chunk saves slower rather than faster, and did nothing to reduce lag spikes, so it was costing a little performance for no benefit.
- Pattern Converter. Its Integrated Dynamics converter style pointed at `integrateddynamics` textures the pack does not have, which logged missing-texture warnings on every resource reload.
- Modern Industrialization Extended Integrations. It added MI-style hatches to Mekanism, PneumaticCraft and Create machines, but shipped 23 block loot tables for hatch items that Modern Industrialization does not register, so every boot logged a loot-table parse error and those hatch blocks dropped nothing when broken.

## [0.1.24] - 2026-10-03

### Added

- Oritech, a new tech tree with animated factory multiblocks, ore processing, item and fluid pipes, drones, nuclear reactors, and particle accelerators. It runs on the same Forge Energy as Mekanism and Modern Industrialization, so you can power it from generators you already have.
- Applied Oritech, so Oritech machines can sit on an ME network: an ME Dock, a pattern provider, and an interface for handing Oritech items to Applied Energistics.
- Oritech Things, the main Oritech addon: tiered Speed, Processing, Capacitor, and Acceptor addons that push machines further, plus particle-accelerator controls, a frame placer, and Amethyst Fish that swim out of infested geodes.
- Eighteen new Create recipes for working with Oritech materials: crushing hay, packed wheat, and other plant matter into biomass, crushing uranium crystals, splashing crushed nickel, platinum, and uranium, mixing the high-tier metals, and blasting or smelting crushed nickel and platinum straight into Oritech ingots.

### Changed

- Seven fewer mods to install and keep up to date. The Farmer's Delight cutting-board recipes for BetterNether, Twilight Forest, BetterEnd, Oh The Biomes We've Gone and Regions Unexplored, plus Create crushing recipes for Regions Unexplored, now ship inside the pack as ordinary data instead of as separate mods. All 567 recipes are unchanged, so nothing about crafting differs.
- Two more mods gone, same idea. Create's milling recipes for Oh The Biomes We've Gone blocks and for Sophisticated Backpacks upgrades are now part of the pack, so those two addons no longer need installing. All 143 recipes are unchanged. As a bonus this clears a packaging problem: CurseForge marks both projects as not available for automatic download, so a fresh install could previously have refused them.
- The sleep rule is now the pack's own. Half your players still need to be in bed to skip the night, exactly as before.

### Fixed

- Diamond armor is craftable again. Overgeared was overwriting 44 vanilla recipes with placeholder versions, and the ones for all nine pieces of diamond armor were failing to load entirely, which left them with no recipe at all.
- Gold, iron, and stone tools and armor, buckets, cauldrons, shears, flint and steel, and arrows all have their normal recipes again. Netherite ingots are unaffected either way, since Create: Alloyed supplies its own recipe for those.

### Removed

- Overgeared and its five addons, temporarily. This is the tool and armor forging overhaul, so tool and armor upgrading is back to the pack's other sources until it returns. Simply Swords and Ice and Fire stay; they only lose their Overgeared variants.

## [0.1.23] - 2026-10-01

### Added

- Just Enough Threads 0.14.2, which moves JEI's startup indexing off the main thread so joining a world stops freezing. The previous 0.14.1 build was pulled because it broke JEI entirely on JEI 19.57; 0.14.2 skips that mixin when the JEI constructor it targets is absent.
- Connectivity 7.7, which fixes login timeouts, oversized payloads, decoder errors, and ghostblocks.
- NeoForge 21.1.252 (was 21.1.250).
- Awesome Dungeon gets two more editions: ocean dungeons in the Overworld oceans, and a dungeon set in the End.
- Epic Structures: Dungeons and Igloo, joining the Villages, Jungle Temples, and Witch Huts already in the pack.
- Yggdrasils, a pack of very large Norse dungeon structures, with a Loot Integrations addon so those chests roll modded loot.
- Simply Swords 1.70.2 (katanas, spears, glaives, rapiers, and more), Simply More for extra weapon types, and Simply Swords Create Lines for Create production lines. Simply Swords needs Simply Tooltips from 1.63.0 onward, so that is installed too; it only draws its own tooltips over Simply Swords weapons and leaves every other item's tooltip to Tooltip Overhaul.
- Overgeared, which rebuilds tool and armor crafting around forging, and Overgeared JEI Compat so its items show up in the recipe viewer.
- Just Enough Professions (JEP): profession workstations and skills in JEI. Client-side.
- Steve's Carts (plus its PolyLib library) for customizable minecart automation, and Logistics Network for item, fluid, and energy routing.
- Applied Industrialization (AE2 blocks for Modern Industrialization), Industrialization Overdrive (extra MI machines), Modern Industrialization Extended Integrations (MI hatches that draw on Create stress), and AE2 Network Analyser for inspecting ME networks.
- Ars Polymorphia (Polymorph support for Ars storage lecterns) and Ars Unification (Ars Nouveau can craft from other mods' recipes).
- Creeper Overhaul, Enderman Overhaul, and AI Improvements for mob behaviour.
- Structure Essentials for faster structure locating and a nearby-structure command.
- In Control! for deciding what spawns where.
- Gravitational Modulating Additional Unit, extra Mekanism-side features.
- A batch of server/client fixes and optimizers: I'm Fast (stops movement desync kicks and log spam), Connectivity's neighbours Chunk Sending, Fast Async World Save and Structure Essentials, Leaky (cleans item piles and broken farms), Invasive Optimizations, Better Fps - Render Distance, and fix GPU memory leak.
- Macaw's Paths and Pavings, joining the other Macaw's decoration mods.
- Overgeared's companion addons: Overgearium (broad cross-mod compatibility), OvergearedXSimplySwords, Overgeared x Ice and Fire, and Overgeared: Universal Compatibility for per-metal tool heads.
- ATi Structures, an overworld structure pack, with a Loot Integrations addon for its chests. ATi also authors the Epic Structures mods already in the pack.
- Gateways to Eternity: giant portals, monster hordes, and large rewards.
- Loot Integrations addons for Awesome Dungeon, Born in Chaos, Ice and Fire, vanilla chests, and YUNG's structures, so those chests roll modded loot.
- Macaw's Lights and Lamps, and Macaw's Stairs (stairs, handrails, and balconies).
- FTB Ranks, so server ranks and permissions sit next to FTB Teams.
- Additional Lights (lantern, torch, and lamp variants) and FramedBlocks (picture frames for any block).
- Iris & Oculus Search, a search bar for Iris shader settings.
- Fuel Goes Here, so fuel goes to the fuel slot even when it is also smeltable.
- Get It Together, Drops! for merging dropped stacks, and Hey Berry! SHUT UP so villagers stop dying to berry bushes.
- Client comfort: KeyBind Bundles, KeybindsPurger, Borderless Window, and FlickerFix for night vision flicker.
- MmmMmmMmmMmm target dummies, so you can place one, equip it with armor, and read the damage numbers off it.
- More Overlays Updated: F7 shows a light-level and mob-spawn overlay, F9 draws chunk borders, and a double-click in the JEI search field greys out everything that does not match.
- Refined Storage - Curios Integration, so Refined Storage network items can be worn in Curios slots.
- No Chat Reports, so your chat cannot be reported to Mojang.

### Changed

- NeoForge moved from 21.1.250 to 21.1.252.
- Packet Fixer and Disconnect Packet Fix are gone: Connectivity covers the same oversized-packet and login-timeout problems, and all three patched the same networking internals.

### Fixed

### Removed

- Packet Fixer and Disconnect Packet Fix, replaced by Connectivity.

## [0.1.22] - 2026-09-30

### Added

- Sophisticated Storage 1.6.0: linked storage. Link barrels, chests, and shulker boxes with an Ender Linker to share one inventory across several blocks.
- Colorwheel 1.3.0 final, with a new `indirect` backend that skips geometry hidden behind other blocks. Create-heavy scenes can gain roughly 30% more FPS.

### Changed

- Updated 29 mods to their latest 1.21.1 NeoForge builds, including Applied Energistics 2, Ars Nouveau and Ars Elemental, Spectrum, the four Sophisticated mods, and Create: Metalwork 3.0.0.
- Apothic Attributes now caps Protection Shred at 90% instead of 100%.
- Applied Energistics 2 crafting CPUs list storage amounts more readably.

### Fixed

- Fixed an Applied Energistics 2 item duplication bug that could trigger when a large extract operation was split up.
- Fixed Sophisticated Backpacks losing their contents after a chunk reload, and rendering white after a chunk load.
- Fixed Ars Nouveau deleting waystones and iron doors with its Break spell instead of treating them as breakable.
- Fixed a crash when Moog's Structure Lib structures were wrapped by another mod such as Lithostitched.
- Fixed Infernal Expansion's Lashing, Leaping, Disarming, and Illuminating spells being unobtainable, and its Blindsight Tongue Whip wrongly accepting Sharpness and Looting.
- Fixed items in Spectrum's fluid-logged blocks not floating to the surface, and several Spectrum items being unobtainable outside DD biomes.
- Fixed non-stackable items stuck in Ars Nouveau lecterns when read through a repository.
- Fixed Moog's Structure Lib leaving floating lumps of ground above structures with deep tunnels.

### Removed

## [0.1.21] - 2026-09-30

### Changed

- JEI may take noticeably longer to finish loading its recipe list after entering a world, now that its startup work runs on the main thread again.

### Fixed

- Fixed a crash when searching Creative Search for Modern Industrialization and Extended Industrialization electric tools on a multiplayer server.
- Fixed the recipe viewer (JEI) failing to open. Just Enough Threads was patching a JEI search class whose constructor changed in JEI 19.57, which stopped JEI from starting at all.

### Removed

- Removed Just Enough Threads, which was breaking JEI. Its startup optimization can come back in a build that supports the current JEI.

## [0.1.20] - 2026-09-30

### Added

- A project-owned compatibility patch for the Weapons of Miracles × Modern Industrialization drill enchantment crash.

### Changed

- Updated Just Enough Items (JEI) to the latest compatible 1.21.1 NeoForge beta.

### Fixed

### Removed

- Create Aeronautics and its Sable physics library, plus every addon that existed only to teach another mod about them: Climbable Ropes, Curios API Compat, Mekanism Compatibility, the Sable Xaero's map overlay, Jade Sable Compat, TACZ, Point Blank, and Iron's Spells compat. Create trains and Create: Threaded Trains are unchanged. Existing vehicles in a world stay in the save and must be removed by hand.

## [0.1.19] - 2026-09-28

### Changed

- Login timeout increased from 30 s to 150 s (5×) via `-Dfml.loginTimeout=150 -Dfml.readTimeout=150` in `user_jvm_args.txt` — prevents "Timed Out" kicks during registry sync on join for players on slow connections or lower-end hardware.

## [0.1.18] - 2026-09-28

### Added

- Just Enough Threads: moves JEI's startup indexing off the main thread so joining a world is less likely to freeze.

### Fixed

### Removed

- JEIOptimizer: replaced by Just Enough Threads (same role; both mods target the same JEI routines).

## [0.1.17] - 2026-09-27

### Fixed

- Mod list site: search updates as you type, pages stop waiting on store APIs, and the card grid loads in chunks so browsing stays responsive.

### Removed

- Alex's Mobs Continued, Alex's Mobs: Tweaks, Alex's Mobs Continued Delight, and Codxlib. Old worlds may have leftover entity data from those creatures.

## [0.1.16] - 2026-09-27

### Fixed

- Cleared boot recipe and loot parse spam from soft-deps and broken bridges (empty orphan loot for Create Connected Dye Depot catalysts, Create Encased slicers, Ars Delight / Twilight Delight cake blocks, and related tables; disabled the matching bad recipes; fixed Agritech Evolved BWG pale pumpkin and Japanese orchid planter typos).
- Removed Apothic Category Compat (data map pointed at Alex's Caves / Cataclysm / Undergarden items we do not ship); kept the in-pack Apotheosis bow loot-category overrides in the load-fixes datapack.

## [0.1.15] - 2026-09-27

### Removed

- Legendary Monsters and Box of Structures: Legendary Monsters (bosses never registered default attributes on NeoForge, so arenas and summons were broken). Old worlds may keep missing LM blocks or structures.

## [0.1.14] - 2026-09-27

### Fixed

- Spawn Clams no longer try to natural-spawn (constructor crash with Spectrum and Forbidden Arcanus was spamming the server and contributing to join timeouts). Other Spawn mobs stay.

## [0.1.13] - 2026-09-27

### Changed

- Updated Archaion to 1.4.4 (Ancient Keep structure fixes) plus 32 other mods to their latest 1.21.1 NeoForge builds, including Ecliptic Seasons 0.15.2.1, JEI 19.57.0.449, Structurify 2.0.41, and Moonlight 3.7.0.

## [0.1.12] - 2026-09-27

### Removed

- Quark (and Zeta), plus Integrated Bosses of Mass Destruction, Integrated Mowzie's Mobs, Integrated API, and Integrated Patches. BOMD and Mowzie's base mods stay. Old worlds may keep missing Quark or Integrated structure pieces.
- Alex's Caves Continued (and its Delight cooking recipes and Iron's Spells cave spellbooks). Codxlib stays for Alex's Mobs Continued. Old cave chunks may keep missing blocks.

## [0.1.11] - 2026-09-26

### Removed

- JEI / REI / EMI WorldGen. Worldgen pages are gone from JEI; Just Enough Resources still covers mob and dungeon loot.
- Chunk Pregenerator (and Carbon Config). Operator pregen uses NeoForge `/neoforge generate` instead. Existing worlds keep their chunks.
- Neo Vitae blood magic (and its Applied Energistics blood automation addon). Existing Neo Vitae items or the demon dungeon in old worlds will not load cleanly.

## [0.1.10] - 2026-09-26

### Added

- Sort inventories, lock slots, save gear sets, and move items with more mouse gestures.
- Mute chosen sounds, add more sound effects, and hear reverb through blocks.
- More glass, a tape measure, laser mining gadgets, elevators, and one-click multiblock building.
- Programmable routers, including Mekanism parts and Modern Industrialization energy.
- Modern Industrialization and Just Dire Things, as extra automation beside Create and Mekanism.
- Request stock in Applied Energistics, and wear a portable QIO on a Curios slot.
- Iron's jewelry, more Ars Nouveau glyphs, and Neo Vitae blood magic.
- Compact redstone, and modded loot in When Dungeons Arise chests.
- The vanilla recipe book is gone. JEI stays.
- KubeJS can script recipes and loot. No scripts ship with this yet.
- Modern Dynamics pipes, XNet channels, and simple conveyor belts for logistics.
- Rechiseled (with Chipped, Create, and Applied Energistics bridges) beside Chipped.
- A large Create factory wave: Enchantment Industry, Central Kitchen, New Age, Big Cannons, TFMG, Alloyed, Diesel Generators, Ore Excavation, and related addons.
- Extended and Solar Industrialization, Flux Networks, DimStorage, Construction Sticks, Tempad, Mob Grinding Utils, Agritech, and BuffMobs.
- Inventory Essentials beside Inventory Profiles Next.
- Better Advanced Tooltips so the latest KubeJS can load.

### Changed

- KubeJS is on build 377 (needs Better Advanced Tooltips).

### Fixed

- Dropped Modern Industrialization Extentended Integrations: it crashes MI 2.5.8 looking for casing `modern_industrialization:iv`.

### Removed

- Pipez and Pipez Lag Fix. Use Modern Dynamics, XNet, and conveyors instead.

## [0.1.9] - 2026-09-26

### Added

- Chipped block variants, Handcrafted and Macaw's furniture, and Macaw's doors, windows, and fences.
- Glass connects, and many items use 3D models.
- Enchantment tooltips say what each enchantment does.
- Items stay visible on crafting tables.
- Twilight Forest boss respawns, villages, and dungeons.
- BetterEnd: New Dawn (with Farmer's Cutting), beside Nullscape and Unusual End.
- YUNG rebuilt dungeons, strongholds, desert temples, ocean monuments, and the End island; Luki's ancient cities and woodland mansions.
- Particle rain, subtle ambient effects, Colourful Everywhere GUI recolor, BetterF3, loot pickup toasts, prettier enchanted books, and enchantment icons.
- Cross-dimension Refined Storage wireless, Fast Item Frames, and DarkLoot mob loot (editable datapack).

### Changed

### Fixed

### Removed

- Gun lights and gun blueprints are gone from Timeless and Classics Zero.

## [0.1.8] - 2026-09-25

### Added

- The leyline emblem is the pack icon.

### Changed

### Fixed

- The loading screen no longer crashes while Armageddon models load.

### Removed

## [0.1.7] - 2026-09-25

### Added

- New mobs and bosses: a desert illager arena, Qliphoth Awakening, Bosses of Mass Destruction (including integrated structures), Spawn, Critters and Companions, Companions, Armageddon, and Born in Chaos.
- Alex's Mobs Continued, with tweaks and cooking recipes. Alex's Caves animals can be cooked too.
- Iron's Spells, with Twilight Forest spells, Create spell tools, Farmer's Delight spells, Alex's Caves spells, and teleport spells that still work on Aeronautics ships.
- Quark's small vanilla tweaks. Armageddon tools show their tier, and Jade names Born in Chaos infected diamond ore as diamond ore.
- Apotheosis affixes and gems, including enchanting, movable spawners, Iron's Spells gear, Point Blank and TaCZ guns, and Create machines. Flight potions and charms are off. Affix numbers can be changed in the balance config. Affix tooltips are shorter.
- More bosses and places: Mutant Monsters, Illager Invasion, Mowzie's Mobs, Myths & Legends, Legendary Monsters, an expanded End, Forbidden and Arcanus, and extra dungeons.
- Pam's HarvestCraft foods, crops, and fruit trees, beside Farmer's Delight.

### Changed

- The installed-mod browser uses a leyline restyle with clearer filters, card and list views, and a mod detail drawer.

### Fixed

### Removed

## [0.1.6] - 2026-09-24

### Added

- AE2 extras: crafting tree, schematic cannon link, mega disks, pattern-provider compat, infinite water/lava/cobblestone drives, machine pulling, an AE2/Refined Storage pattern converter, and one universal processor press.
- Create extras: electric motor and alternator, decoration blocks, encased parts, climbable Aeronautics ropes, aviator goggles in a Curios slot, and Aeronautics vehicles drawn on Xaero's maps.
- Ars extras: spell control, dual-element gear, Create glyphs and tools, Ars foods, and refreshed item textures.
- Crystalix colored glass, Artifacts curios, player graves, sleeping bags and hammocks, Building Gadgets, Autochef's Delight, and Barbeque's Delight.
- Ambient sounds, a book that holds other books, attribute fixes, bridge assist, a clearer mods screen, and client annoyance toggles.
- Backpack upgrade icons, and new models for the ender dragon, wither, warden, and elder guardian.

### Removed

- Vic's Point Blank Interaction. Holding a Point Blank gun no longer opens or uses the block or mob you are looking at.
- Structure Compass. Explorer's Compass still finds structures.

## [0.1.5] - 2026-09-24

### Fixed

- Vic's Point Blank Interaction no longer stops multiplayer from starting. Using blocks and mobs while holding a Point Blank gun still works.
- Point Blank no longer writes a log line for every normal block and mob interaction.
- Distant TaCZ gunshot echoes stay on. The per-shot debug trace is off.
- Bastion hoglin-stable and treasure chests include My Nether's Delight loot again.
- Terralith caves, gravel deserts, and savannas use Ecliptic Seasons' current rain tags.
- Ocelots in Regions Unexplored forests count as creatures, and sand snappers in Lost Caves count as monsters.
- Nether Expansion recipes for items that are not in this version no longer fail to load.

### Removed

- Call of Duty Warzone guns. Their models and textures do not load on this version, so those items were missing-texture blocks.
- Distant terrain LOD. Voxy, Voxy Server Side, and Forgified Fabric API are gone.

## [0.1.4] - 2026-09-23

### Changed

- Structures that use normal structure spacing are about twice as far apart.
- Fire dragons live in the Nether. Dragon skeletons no longer generate on their own; a dragon you kill still leaves a corpse.

### Fixed

- Boot no longer warns about Terralith's disabled andesite, diorite, and granite blobs. Those stones still generate from Terralith.
- You can join with Vic's Point Blank Interaction installed. The server now has the `pointblank_passthrough:interaction` channel.
- JEI's Move Items button can fill a crafting grid in multiplayer. JEI and MezzConfig ship on both sides.
- Skeletons and the other Epic Fight mobs render as Epic Fight models again. Fresh Animations and Darkest Ages no longer replace those mobs.

## [0.1.3] - 2026-09-23

### Added

- Archaion (the Ancient Keep) and Olympus! (Greek artifacts, mobs, and structures).
- Fresh Animations with its extensions, Darkest Ages mob looks, restyled boss bars, and Xaero's map icons.
- Hold the tag key (semicolon, rebindable) to list an item's tags inside its tooltip.
- Vic's Point Blank, with Extended Edition, Gun Gale, Half-Life, and Cyberpunk 2077 guns. You can use blocks while holding one, and the shots hit Aeronautics vehicles.
- MCS2 guns for Timeless and Classics Zero.
- Daffa's Arsenal, CS+, and Call of Duty Warzone guns for Timeless and Classics Zero.

### Changed

- Item tooltips are framed by item type, and untagged items from each major mod get that mod's frame.
- Parkour, Epic Fight, and both gun mods no longer share keys. M opens Xaero's world map only. Reload stays R. Epic Fight mode is the tilde key, dodge is C, and lock-on is T. ParCool dodges are left Alt, TaCZ zoom is middle mouse, and prone is Z. Shader reload and the shader toggle are unbound. Ultimine is Tab.

### Fixed

- Epic Fight combat no longer leaves the normal first-person hand floating. Punchy hides its arms while Epic Fight mode is on.

### Removed

- Legendary Tooltips, Simply Tooltips, and Better Advanced Tooltips. Fzzy Config left with Simply Tooltips.

## [0.1.2] - 2026-09-23

### Fixed

- Epic Fight × Curios Compat is client-only again, so dedicated servers no longer crash loading `ClientCuriosCompat`.
- Empty-override datapack clears orphan Mekanism More Machine / Extras / ExtendedAE loot tables that pointed at unregistered items (boot parse spam).
- JEI QuickCraft and JEI Stuff ship on both sides so their required network channels exist on dedicated servers.
- JEI WorldGen ships on both sides, so world-gen pages can load when you join instead of asking for the mod on the server.

### Removed

- JEI++ (client crash on join: its bookmark mixin still calls JEI's old `mezz.jei.gui.input.IUserInputHandler`, which JEI 19.57 moved).
- Ecliptic Seasons : Voxy Compact and Voxy - Make it compatible (client crash applying mixins when unofficial Voxy is not installed; Voxy cannot ship in the pack).
- Epic Fight Nightfall and Invincible Lib (Nightfall reads client VFX config on dedicated servers and crashes when mobs gain effects). AAA Particles stays.
- Mekanism Covers (beta Sodium mixin fails on join with Sodium 0.8.13; no newer 1.21.1 build).

## [0.1.1] - 2026-09-23

### Added

- Just Enough Items (JEI) 19.57, with MezzConfig, as the recipe viewer.
- JEI companions: JEI++, AE2 JEI Integration, Refined Storage JEI Integration, JEIOptimizer, Sophisticated JEI Index, Smithing Template Viewer, Create JEI Compat, JEI Stuff, JEI QuickCraft, and SpectrumJEI. JEI WorldGen was already in.
- Create Aeronautics 1.3.2 (planes, airships, vehicles) with Sable 2.0.5. Shaders may look wrong on those contraptions.
- Mekanism extras: generator/multiblock JEI pages, Jade upgrades, covers (beta), Extras, Elements, Refined Storage chemicals, Aeronautics compat, Create ponders, and chemical tanks in Sophisticated backpacks.
- Sophisticated backpacks/storage companions: Ars Nouveau, Create recipes, tactical backpacks (beta), item actions, inventory helpers, Yukami tab, chest renderer (NeoForge pin), Jade, Refined Storage quick-deposit, and Demagnetizer (beta, NeoForge pin).
- Patchouli (guidebooks; required by Mekanism Elements).
- Timeless and Classics Zero (unofficial 1.21.1 port) with Pack Upgrader, gun packs, ammo, turrets, armed mobs, Aeronautics/Create/AE2 bridges, and JEI/Jade helpers. Guns Lights is 2.8.2 (2.9.0 is 1.20.x).
- Create crushing/compat for Regions Unexplored and Oh The Biomes We've Gone, plus Block Variants for OTBWG.
- Just Enough Resources (ore/mob pages in JEI), YUNG's Cave Biomes, and Variants & Ventures.
- Nether extras: Jaden's Nether Expansion (and Delight), BetterNether: New Dawn, Eternal Nether, Nether Remastered, Just-In Nether, Nether Villager Trader, and Netherite Tweaks. Farmer's Cutting for BetterNether is in; Cutting for RU and OTBWG was already in.
- Epic Fight with ParCool, Nightfall (AAA Particles), Twilight Forest / TaCZ / Curios / Ice and Fire compat, Bosses' Rise, and related helpers. Ice and Fire: Community Edition is in so that armor compat works.
- Alex's Caves Continued (Codxlib, not Citadel), Compat Structure, and Bad Wither No Cookie Reloaded (quiets boss-fight music).
- Ecliptic Seasons (solar-term weather, snow, and crops) with SeasonHUD, crop bundles, multimod patches, and a Serene Seasons API bridge. Do not add Serene Seasons itself.
- Distant terrain LOD streaming (Voxy Server Side) and Voxy compatibility patches. The Voxy renderer jar is All Rights Reserved and is not redistributed; build the unofficial NeoForge port locally.

### Changed

- Updated sixteen other 1.21.1 NeoForge mods, including Chunk Pregenerator, Entity Culling, Create Better FPS, ExtendedAE, Aquamirae, and Lithostitched.
- Overworld, Nether, and End biome regions are as large as TerraBlender allows, so Terralith, Oh The Biomes We've Gone, Regions Unexplored, and vanilla sit in big continents instead of mixed patches. Individual biomes inside those continents use Large Biomes climate scale, with a bit less speckle at the edges. Alex's Caves biomes are larger and farther apart. New world required. Do not pick the Large Biomes world type.
- Ice and Fire pixie villages generate in the Nether instead of overworld forests. New Nether chunks required.
- BetterNether / WorldWeaver no longer opens the BetterX welcome setup screen on launch.

### Fixed

- Create, Sophisticated, and Polymorph recipe pages load under real JEI instead of TooManyRecipeViewers' fake 19.27 stub.

### Removed

- TaCZ: Immersive Ballistic and TaCZ Tweaks (alpha; Iris vertex-format conflict on load).
- TaCZ / Sophisticated Backpacks ammo addon (it requires a different TaCZ mod id than the unofficial 1.21.1 port).
- EMI, EMI Ores, EMI Enchanting, EMI QoL Tweaks, and TooManyRecipeViewers.
- Iris Flywheel Compat (mixin conflict with Colorwheel; Colorwheel stays for Create + shaders).
- Tectonic. New chunks use vanilla-height terrain plus the remaining biome and structure mods; already-generated Tectonic land stays until those chunks are regenerated.

## [0.1.0] - 2026-09-18

### Changed

- The pack is rebuilt for Minecraft 1.21.1 NeoForge. New world required.
- Discontinued Modrinth as a publishing target; CurseForge is now the sole public store listing.

### Added

- First performance and smoothness stack: Sodium and Iris (replacing Embeddium and Oculus), Lithium, FerriteCore, ModernFix, ImmediatelyFast, FastWorkbench / FastFurnace / FastSuite, and related leak, crash, and entity helpers.
- Extra renderer and smoothness mods: Sodium Extra, Flerovium, AsyncParticles, More Culling, Structure Layout Optimizer, Ksyxis, Disconnect Packet Fix, quick pack, CrashExploitFixer, Async Logger, ResourcePackCached, and Chunk Pregenerator.
- Create (with Iris Flywheel Compat, Create Better FPS, and Threaded Trains), FTB Quests (Library, Teams, Optimizer), and Pipez.
- Pipez Lag Fix, Cerulean (with TxniLib), Bye?Pregen!, The Twilight Forest, The Lost Cities, and Tectonic (with Lithostitched).
- Regions Unexplored and Oh The Biomes We've Gone, with TerraBlender, GeckoLib, CorgiLib, and Oh The Trees You'll Grow. A pack datapack drops Regions Unexplored's Lithostitched structure checks so world generation does not freeze.
- Jade, EMI (with QoL Tweaks and WorldGen pages), Terralith, GeckolibBetterFPS, Nullscape, Structurify, When Dungeons Arise, YUNG's caves/fortresses/bridges, Moog's mineshafts, Epic Structures, Amplified Nether, Infernal Expansion Redux, Terrain Slabs, Awesome Dungeon, and Aquamirae.
- Feature Recycler, so Terralith and Oh The Biomes We've Gone can generate in the same world.
- FastBoot (faster client load), Fluidium (distant fluids tick less), LC²H (multithreaded Lost Cities), BiomeSpy (faster `/locate`), DarkSleep (half the players can skip the night), and MemGuard (heap monitor next to AllTheLeaks).
- Maps, storage, and QoL: Xaero's maps, compasses, Waystones, Sophisticated Backpacks/Storage, Functional Storage, Botany Pots/Trees, FTB Chunks/Essentials/Ultimine, Lootr, Supplementaries, and Better Advanced Tooltips (F3+H item tags).
- Applied Energistics 2 (including AE2 Things), Refined Storage (with Quartz Arsenal and Cable Tiers), Mekanism, Ars Nouveau (including Ars Énergistique), Farmer's Delight, Spectrum, Complementary/BSL shaders with Euphoria Patches, and C2ME. The C2ME OpenCL module is not included: it requires Java 25.

### Fixed

- New worlds no longer crash during generation when Terralith biomes share decoration order with Oh The Biomes We've Gone.

### Removed

- Noisium (incompatible with Bye?Pregen!) and Achievements Optimizer (replaced by Cerulean).
