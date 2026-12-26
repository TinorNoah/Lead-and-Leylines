# Deferred and not-yet-ported mods

Not an install list. Each row still needs a fresh 1.21.1 NeoForge research pass and explicit file approval. Minecraft / loader: [`pack/pack.toml`](../../pack/pack.toml). What is already in the pack: [manifest.md](manifest.md). History of the old pack: branch `forge-1.20.1`.

This file lists **only mods that are not in `pack/mods/`**.

## Held — file exists but not a fit yet

| Named as | Why not |
|---|---|
| sodium lights + Sodium Options API + Options Mod Compat | Matching jars are from 2025-01 / 2025-04, before Sodium 0.8. Extra 0.9.4 does not need Options API. Wait for 0.8-era files. |
| Particle Core | Incompatible with AsyncParticles. |
| Redirected | 1.21.1 files exist (2025-02). Stale vs current NeoForge; enum intern is a tiny gain. |
| ServerCore 1.5.19 | Entity Activation Range is a distant-entity freezer. Pack policy: do not add those. |
| Gnetum | HUD-over-frames. Overlaps ImmediatelyFast. |
| LightSpeedRe | Launch shortcut. Overlaps ModernFix. |
| Put A Plug In it! (PAPI) | Same leak-patch niche as AllTheLeaks. |
| Fast Noise | 1.21.1 NF file exists. Exclusive Tectonic smoke 7.62 CPS vs 7.73 Tectonic-only baseline. No CPS gain. |
| TaCZ / Sophisticated Backpacks ammo | 1.21.1 NeoForge file requires modid `tacz-1-21-1`. Unofficial port 1353462 registers as `tacz`. |
| TaCZ: Immersive Ballistic (+ TaCZ Tweaks) | Alpha. Duplicate VertexFormatElement registration with Iris on boot. |
| ScalableLux | 1.21.1 NF file exists. Exclusive Tectonic smoke 4.89 CPS vs 7.73; BlockState lighting errors. Combo with Fast Noise 6.33. |
| AdventureZ | Project 390991's 1.21.1 file is Fabric only. |
| ANARCHY Minibosses | Requires Spell Engine, Spell Power, AzureLib, and Accessories beside Curios. |
| Myths of the Sea | Requires GeckoLib 4.7.4. The pack is on 4.9.3. |
| Somake Spells | Apothic Attributes is in. Still requires Cataclysm. |
| Weapons of Legendary Monsters | Forge 1.20.1 only. Project 1169738. |
| Legendary Monsters (+ Box of Structures: Legendary Monsters) | Removed 2026-09-27. Living entities never get default attributes on NeoForge 1.21.1 (`has no attributes`; bosses missing /summon fails — upstream #6). Rechecked 2026-10-26: 2.2.4 (CurseForge 944035 / 9301784, 2026-10-23) still has the same `RegisterAttributes` listener as the June source, its changelog does not mention attributes or spawning, and issue #6 is still open. Box of Structures has no file newer than 2026-09-24. Do not re-add until a build actually makes `/summon` and arena bosses work. |
| Eternal Hunts | Requires Cataclysm, Mowzie's Mobs, and Born in Chaos. Cataclysm is not in the pack. |
| Chunk Pregenerator (+ Carbon Config) | Removed 2026-09-26. Hang on dedicated-server stop (`Pregen Chunk Task Queue`). Operator pregen is `/neoforge generate`. Do not re-add without fixing that shutdown hang. |
| JEI / REI / EMI WorldGen | Removed 2026-09-26. Worldgen pages in JEI. Do not re-add; JER stays for mob/dungeon loot. |
| Quark (+ Zeta, Integrated BOMD, Integrated Mowzie's, Integrated API, Integrated Patches) | Removed 2026-09-26. BOMD and Mowzie's base mods stay. Do not re-add Quark without those Integrated addons or an explicit structure redesign. |
| Alex's Caves Continued (+ Delight, Spellbooks) | Removed 2026-09-26. Codxlib stays for Alex's Mobs Continued. Do not re-add unofficial Alex's Caves / Citadel. |
| Apothic Category Compat | Removed 2026-09-27. Its loot-category data map hard-referenced absent Alex's Caves / Cataclysm / Undergarden items (boot DataMapLoader ERROR). Pack datapack `lead-leylines-load-fixes` keeps the in-pack bow overrides (Alex's Mobs blasters, Born in Chaos pumpkin gun, Twilight Forest block-and-chain / cube). Affix-blacklist config from that jar is gone; use Apotheosis datapacks if needed. |
| StructureOverlapless (`1451998`) | Held 2026-10-01 after research. Wraps `ChunkGenerator#tryGenerateStructure` with a MixinExtras `@WrapOperation`; Structurify 2.0.42 already wraps the same method with `@WrapMethod`, and both use `defaultRequire: 1`, so a lost injection point is a boot crash. Project is 0-star with no README, the 1.21.1 NeoForge file (`7722759`, not the Fabric `7722840`) had 0 downloads, and its in-memory structure index is cleared on every `LevelEvent.Save`, so on a live server the guarantee only holds within a session. Structurify spacing 2.0 already halves density. Revisit with a smoke test that boots the server with both mixins and a worldgen bench. |
| Ice and Fire CE × Epic Fight Armor Compat (`1634414`) | Removed 2026-11-14. Only 1.21.1 NeoForge file is `1.0.0` (`8552314`), which requires `iceandfire` `[2.1-beta.1, 2.2)` while the pack is on CE **2.2**. Check CurseForge again around **2026-11-21** for a build that accepts `2.2`; do not re-add until then. |
| Player System - Leveling, Skills, Gates & Tower (`1774060`) | Deferred 2026-12-21 for a future addition. Progression/leveling/gates/tower system; needs a balance and FTB Quests integration pass before adding. |

## Overlaps something already in the pack

| Named as | Why not |
|---|---|
| (Sodium) Chloride | Same Extra job (leaves, fog, FPS overlay, entity distance). ARR. Extra is the license we want. |
| Sodium Extras (Txni) | Third Extra. Last 1.21.1 file 2025-04; needs old Options API. Official Extra 0.9.4 covers this. |
| Sodium Leaf Culling | Extra / Chloride already do leaves. 2025-04 Sodium-era file. |
| OptiLeaves | Same leaf-culling niche. ARR. |
| Despawn Tweaks | Let Me Despawn already covers this. |
| NoisiumForked 2.7.0 | Do not stack on ByePregen. Noisium itself was removed as incompatible. |
| Idle Boost | Dynamic FPS already lowers unfocused FPS. 2024-09 file. |
| Better Block Entities | Same draw-cost space as Flerovium. Pick one. |
| Performance Tweaks | Same project as Adaptive Performance Tweaks (listed twice in the original doc). |
| Better Sparse Structures | Same structure-spacing job as Structurify. Do not stack. |
| Structure Compass | Same structure-finding job as Explorer's Compass. Dropped 2026-09-24. Do not re-add. |
| Enchanting Infuser (`551151`) | Skipped 2026-12-21. Overlaps Apothic Enchanting. |
| Diagonal Fences (`458048`), Diagonal Windows (`891328`), Diagonal Walls (`969422`) | Skipped 2026-12-21. High blockstate/chunk-mesh overhead across 645+ mods. |

## Needs a parent mod we have not ported

| Named as | Missing parent / file |
|---|---|
| Vanillin (`flw-vanillin`) | Shader-incompatible with Iris. |
| TwilightForest Thread Safety Addon | No 1.21.1 NeoForge file. |

## Wrong renderer, missing file, or not a single pack mod

| Named as | Why not |
|---|---|
| Bocchium | No 1.21.1 NeoForge project found. Old Embeddium/Rubidium bedrock-face cull. |
| DarkTimer - RPG Clear Entity Lag | No 1.21.1 NeoForge file. Entity-delete lag clear. ARR. |
| Delightful | No 1.21.1 NeoForge file (last 1.20.1). |
| Refined Polymorphism | No 1.21.1 NeoForge file. |
| Polymorphic Energistics | July 2024 `0.4.1` vs current AE2 19.2.17 / RS 2.0.9. |
| RS Addons | Replaced by Quartz Arsenal on 1.21.1; no 1.21.1 file. |
| C2ME OpenCL | 1.21.1 NeoForge file exists (`1563823` / `8896938`) but is Java 25 (class file 69). Pack stays on Java 21. Author also lists TerraBlender biome-placement failure; Apple OpenCL unsupported. |
| Continuity | `3.0.0+1.21.neoforge` (531351 / 5981335) requires Connector and Forgified Fabric API, and it was built for Sodium 0.6. Pack is Sodium 0.8.13. Do not re-add. |

## Gameplay-changing, crashy, or too much library for the gain

| Named as | Correction |
|---|---|
| DoesPotatoTick? | Distant-entity freeze. Do not add on top of Fluidium/Duplicationless. |
| Immersive Optimization | Same entity-scheduler idea. Skip. |
| Adaptive Performance Tweaks | Auto-cuts view distance / spawns / items. Skip. |
| TCT ClearLag | Deletes entities. ARR + TCT Core. Skip. |
| Dimensional Threading Reforked | One world per thread. Skip. |
| Ixeris | Moves input off-thread. Skip. Asked again 2026-09-26. Still skip. |
| Nolijium | Fog, sky, particles, and darkness overlap Sodium / Iris. Last 1.21.1 file is 2025-03. Optional Embeddium. Skip. |
| Recipe Essentials (`recipe-essentials-forge-fabric`, CF `907856`) | Removed 2026-11-14. `PatchedDataComponentMap$onInit` forced eager `DataComponentMap.hashCode()` on every `ItemStack` init (+32.7 s JEI Farmer's Delight stall), `ReloadableServerResourcesMixin` was immediately overwritten by FastSuite, `RecipeManagerMixin` lost to ModernFix, and Not Enough Recipe Book already strips the vanilla recipe book. |
| FastBoot (`fastboot`, CF `1030285`), MemGuard (`memorymod`, CF `1468440`), AI Improvements (`ai-improvements`, CF `233019`), Structure Essentials (`structure-essentials-forge-fabric`, CF `832882`) | Removed 2026-11-14 after bytecode audit: FastBoot's `neoforge.mods.toml` failed to register its `LOGGER.info`-only mixins; MemGuard only logged heap ticks (AllTheLeaks covers memory); AI Improvements had all goal removals off while allocating `HashSet`s per mob join and a 256 KB `atan2` LUT; Structure Essentials was bypassed by BiomeSpy, mutated `/locate` timeout `+30s` per call, masked C2ME RNG checks, and contended on `ConcurrentHashMap` per feature placement. (`In Control!` was re-added on 2026-11-29 for Phase 9 progression-tiered spawn rules.) |
| Pretty X Smart Pipez, Pretty X Smart Pipez Mekanism Edition | Resource packs, not mods. `allowModDistribution` is false, so they cannot ship. Skip. |
| Create: Copper & Zinc | Skipped 2026-09-26; Create: Alloyed is the metal addon. |
| Modern Industrialization Extentended Integrations | Dropped 2026-09-26. Crashes MI 2.5.8: `Machine casing model "modern_industrialization:iv" does not exist` in `miei` stress hatches. Do not re-add until a build matches current MI casings. |
| Krypton Reno | Real project is `krypton-fnp` (`krypton_fnp-neoforge-1.21.1-0.2.28.1`). File exists. Still hold: network mixins next to Lithium / NeoForge. |
| BetterGrassify | Required Forgified Fabric API. Skip. |
| Roxy | Translation layer for Fabric Voxy `0.2.16-beta` (1.21.11 jar). Voxy is out. Skip. |
| Ecliptic Seasons : Fabricated | Fabric rewrite. Bundles listed it as a required dep; packwiz skipped it on NeoForge. Skip. |
| Serene Seasons | Replaced by Ecliptic Seasons + Serene Seasons API Stub. Do not stack. |
| voxy-forged | Dropped. ARR; no GitHub release jars. Do not build it into Prism. |
| Voxy Server Side, Forgified Fabric API | Dropped with Voxy on 2026-09-24. Forgified Fabric API had no other user in the pack. |
| Ecliptic Seasons : Voxy Compact | Dropped. Crashes without Voxy. Do not re-add. |
| Voxy - Make it compatible | Dropped. Voxy client companion. Do not re-add. |
| EpicFight-Nightfall (+ Invincible Lib) | Dedicated server crash: `EffekUnits.VFXENABLE` reads client config before load (e.g. Sophisticated Backpacks spawn potions). Do not re-add without a proven dedicated-server fix. AAA Particles stays in the pack. |
| Vic's Point Blank - Interaction | Dropped 2026-09-24. `InteractionManager` is marked client-only and crashes a dedicated server during config load. Do not re-add. |
| Mekanism Covers | Client join crash vs Sodium 0.8.13 (`SodiumBlockRendererMixin.putTranslucentVertexColor`, 0 targets). Latest 1.21.1 file is still 1.3-BETA (2025-01-10). Do not re-add until a Sodium 0.8-compatible build ships. |
| JEI Rewired (`1742967`) | Requested 2026-12-24, not added. 1.3.4 (file 9613476) requires JEI `[19.70.0.469,19.71)`; the pack has 19.76. Overlaps Just Enough Threads and needs Quantified API. Revisit only as a replacement for Just Enough Threads, once its range covers the installed JEI. |
| JEI Gateways (`1556744`) | Requested 2026-12-24, removed the same day. 1.3 crashes the client when the Create World screen opens: with no integrated server it lists loot tables from the client's resource packs, and Infernal Expansion 0.3.22 throws on the tables missing there. Revisit when a newer 1.21.1 build stops reading client resources for datapack files. |
| All of V (`allofv` 1.0.0, CurseForge file 10479665) | Removed 2026-12-25 on request, for its forced race and class picker on first join. The Vesperia dimension, its bosses, spells, and machines went with it. World data: its blocks and items are gone from existing worlds. |
| ISS: Create Additions (`904982`) | Removed 2026-12-24 for Arcane Kinetics. Both redirect the same Iron's Spells projectile impact call (`ProjectileHeatMixin` vs `SpellDeviceProjectileMixin`), which stops the boot. Arcane Kinetics has 23 blocks, 14 spells, and 49 recipes; this had 6 blocks, 13 spells, and 4 recipes. |
| MoreChem (`1379682`) | Requested 2026-12-24. Only a 1.12.2 Forge build exists. |
| Chemek (`1691288`) | Requested 2026-12-24. Only a 1.20.1 Forge build exists. |
| Industrial Foregoing: Extra Upgrades (`1161049`) | Removed the same day it was tried, 2026-10-26. `ifeu.mixins.json` is required, and `MixinStasisChamberTile` misses `Mob.heal` on the current NeoForge build, which stops Industrial Foregoing from registering. Latest file is still 3.3.008 (2026-07-14). Do not re-add until that mixin is optional or retargeted. |
| Loading Backgrounds | Cosmetic + Architectury + ARR. Skip. |
| City Loading Screens (`1100725`) | Resource pack (`classId: 12`, `16.7 MB`, `allowModDistribution = false`) requiring the uninstalled `Loading Backgrounds` mod (`6786359`). Skip unless `Loading Backgrounds` is added and distribution is resolved. |
| Japanese City [Castle Edo] (`1353640`), Acropolis of Athens (`1186393`), Water City (`1344340`), Aetherfall: The Forgotten City (`1553456`) | All four are static Minecraft World save zips (`classId: 17`, `35–130 MB`; `1186393` and `1553456` also have `allowModDistribution = false`), not procedural NeoForge structure mods. Cannot be installed via packwiz into `pack/mods/`. |
| Enchant Icons (`861241`) | Already installed as `pack/resourcepacks/enchant-icons-countxd.pw.toml` (`file-id = 5424546`) and enabled in `global_packs.toml`. |
| Fresh Animations: Details (`1346132`), Fresh Animations: Emissive (`1346083`) | 100% of files (`295/295` and `62/62`) are already bundled inside the installed `Fresh Animations: Extensions` pack (`FA-All_Extensions-v1.10.2.zip`). Updated stale filename in `global_packs.toml` so both activate without duplicate packs. |
| Beautiful Enchanted Books RP (`969926`) | OptiFine / CIT Resewn resource pack (`optifine/cit/`); no CIT mod exists in this 1.21.1 NeoForge pack, and the native mod edition (`1083202`, `BEB-NeoForge-1.21-6.0.0.jar`) is already installed. |
| Dramatic Skys (`231821`) | Uses OptiFine / FabricSkyBoxes / Celestial sky paths that do not render under Sodium + Iris shaders; also `allowModDistribution = false` (`13.3 MiB` demo). |
| Shrimp's Immersive Interfaces (`1087342`), Immersive Interfaces - Mod Support Unofficial (`1292547`) | Ships `#version 460` core shaders (`rendertype_text.vsh`) that fail GLSL compilation on macOS OpenGL 4.1 (max `#version 410`) and conflicts with `Colourful Everywhere` (`OptiGUI` is excluded). |
| Too Many Entities | Client limiter + Architectury + Cloth. Skip. |
| GPUTape | ToadLib. Modest vs Sodium/Iris/ImmediatelyFast. Skip. |
| Mixin Helper (`1492883`) | Asked 2026-10-26 as a way to fix the pinned-mod breaks. 1.1.2 only changes mixin priority and blacklists. It contains no Apotheosis, Modern Industrialization, Tesseract, or Building Gadgets fix. Author warning: wrong settings crash and can corrupt a world. Skip. |
| Golden Tweaks (`1697081`) | Asked 2026-10-26 as a compatibility fixer. 4.7.5 is another pack's mixin and datapack pile (Thaumcraft, Bakeries, Mekanism slot limits, Apotheosis salvage, FTB quest auto-complete). It does not fix the pinned version mismatches. License is PolyForm-Noncommercial-1.0.0. Skip. |

## 1.20.1 Forge pack — not on 1.21.1 NeoForge yet

Source: `pack/mods/*.pw.toml` on branch `forge-1.20.1`. Do not dump-install. Replaced names that must not come back as-is: Embeddium, Oculus, Radium, Rubidium Extra.

### Create

Slice & Dice; Alex's Caves Compat. Central Kitchen and Applied Kinetics are installed.

### Applied Energistics 2

Polymorphic Energistics.

### Refined Storage

Refined Polymorphism.

### Combat / guns / movement

Simply Swords; Simply More. Remaining TaCZ content not in the pack: Labs, Gucci & Vuitton. Daffa's Arsenal and CS+ are in `pack/tacz/`. Warzone 1.1.8B is dropped (encrypted `taczpack.dat`; this port never unpacks the textures). MCS2Gun-addon `1285238` stays out (1.20.1 encrypted Forge jar; Pack Upgrader does not register it). The MCS2 gun pack zip is in [content.md](content.md). Epic Fight, ParCool, Ice and Fire CE, the unofficial 1.21.1 TaCZ port, and Vic's Point Blank are in [content.md](content.md). Point Blank: Recipe stays out (no 1.21.1 NeoForge CurseForge file; declined). Do not add Pointblank: Jelly beside official Point Blank. Official Doom, Destiny, and Blue Archive packs are not in.

### Worldgen / structures / dimensions

Stalwart Dungeons; Bygone Nether; Awesome Dungeon Nether.

### Farmer's Delight cluster

Delightful.

### Maps / compasses / QoL

Inventory Tweaks ReFoxed; No trampling on farmland (no 1.21.1 NF); NetherPortalFix; Model Gap Fix; Perfect Graves; Dyenamics; Dyenamics and Friends. Construction Sticks, Tempad, Inventory Essentials, and Observable are installed. MmmMmmMmmMmm is installed (see [manifest.md](manifest.md)). Fusion and its connected-glass pack are in [content.md](content.md).

### UI / loading / shaders

Drippy Early Loading Module: skipped, see Drippy Loading Screen in [utility.md](utility.md). FancyMenu, Drippy Loading Screen, Konkrete, and Melody are installed.

### Libraries (only with a consumer)

Resourceful Lib (already in for Variants&Ventures, Chipped, and Handcrafted); BCLib Forge (old); WunderLib Forge (old). New Dawn BCLib/WunderLib, Ice and Fire Jupiter/Uranus, and Patchouli are in [manifest.md](manifest.md).

### Other Forge leftovers

Chunky. Any other slug on `forge-1.20.1` `pack/mods/` not named above and not in [manifest.md](manifest.md) is still not ported.
