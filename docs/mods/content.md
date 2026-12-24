# Content — considered, chosen, dropped

Target is whatever Minecraft + NeoForge are in [`pack/pack.toml`](../../pack/pack.toml). Re-check store pages before a file bump.

**Status:** Create, FTB extras, Twilight Forest, Aquamirae, Supplementaries, AE2, Mekanism, Ars, Farmer's Delight, Spectrum, TaCZ guns, Vic's Point Blank, Epic Fight + ParCool, Ice and Fire CE, Excessive Utilities, Zelda: Hyrule Terrors, Celestial Artifacts/Enchantments. Lost Cities, Refined Storage, Macaw's, and FramedBlocks are out. Remaining Create kitchen addons: [deferred.md](deferred.md).

## Chosen

| Mod | Pinned file | `side` | Why |
|---|---|---|---|
| Create | `create-1.21.1-6.0.10.jar` | both | Contraptions and kinetics. Flywheel is embedded. World data. |
| Architectury API | `architectury-13.0.11-neoforge.jar` | both | Required by FTB. |
| FTB Library | `ftb-library-neoforge-2101.1.36.jar` | both | Required by FTB Quests / Teams. ARR. |
| FTB Teams | `ftb-teams-neoforge-2101.1.11.jar` | both | Shared quest progress. ARR. |
| FTB Quests | `ftb-quests-neoforge-2101.1.36.jar` | both | Quest book. World data. ARR. |
| The Twilight Forest | `twilightforest-1.21.1-4.8.3345-universal.jar` | both | Dimension. World data. Thread-safety addon still 1.20.1-only. Bosses Resurrection, Dungeons & Villages, and Twilight Endgame (Final Castle boss) are in. |
| Twilight Endgame | `TwilightEndgame-1.0.0-1.21.1.jar` | both | Ruler of the Land at the Final Castle plateau. World data. |
| The Lost Cities | — | — | Removed 2026-12-05 on request (alongside LC²H and Quantified API). |
| Aquamirae | `aquamirae-neoforge-1.21.1-7.2.10.jar` | both | Ocean structures, boss, and items. World data. Requires GeckoLib and Fragmentum. Modrinth pin. |
| Supplementaries | `supplementaries-1.21.1-3.9.9-neoforge.jar` | both | Decor and utility blocks. World data. Moonlight. |
| Knight Lib | `knightlib-neoforge-1.21.1-2.0.3.jar` | both | Required by Olympus!. |
| Olympus! | `olympusmythology-neoforge-1.21.1-1.0.9.jar` | both | Greek artifacts, mobs, and structures. World data. Curios + Knight Lib. |
| Archaion: Echoes of the Fallen | `archaion-1.21.1-1.4.4.jar` | both | Ancient Keep, trial spawners, and a boss. World data. AAA Particles. |
| Amendments | `amendments-1.21-2.1.10-neoforge.jar` | both | Vanilla block tweaks. World data. Moonlight. |
| Create Ultimine | `createultimine-1.21.1-neoforge-1.3.2.jar` | both | Create-aware vein mine with FTB Ultimine. |
| Create Crafts & Additions | `createaddition-1.7.1.jar` | both | Electric motor and alternator. World data. Create `[6.0.7,6.1.0)`. |
| Create Deco | `createdeco-2.1.3.jar` | both | Decoration blocks. World data. Create `[6.0.7,6.1.0)`. |
| Create Encased | `Create Encased-1.21.1-1.9.0-ht3.jar` | both | Encased shafts and cogwheels. World data. Create `[6.0.10,)`. |
| Crystalix | `crystalix-3.0.1.jar` | both | Colored glass. World data. Framed Blocks optional, not installed. |
| Chipped | `chipped-neoforge-1.21.1-4.0.2.jar` | both | Block variants. World data. ARR. Resourceful Lib + Athena. Block Variants stays the biome-wood set. |
| Handcrafted | `handcrafted-neoforge-1.21.1-4.0.3.jar` | both | Furniture. World data. Terrarium Licence. Resourceful Lib. |
| Macaw's + FramedBlocks | — | — | Removed 2026-12-05 on request (all 7 Macaw's mods + FramedBlocks). |
| Fusion (Connected Textures) | `fusion-1.3.15b-neoforge-mc1.21.1.jar` | client | Connected textures. ARR. Client only. Fusion 3D Items and Fusion Connected Glass are forced resource packs. Continuity stays out. |
| Artifacts | `artifacts-neoforge-13.2.5.jar` | both | Exploration curios. World data. Curios integration is in the jar. |
| Graveless | `graveless-neoforge-1.21.1-1.3.7.jar` | both | Replaces Epitaphs (2026-10-25). A ghost holds the dropped items at the death site; one click restores them. |
| Neo Vitae | `neovitae-1.21.1-1.1.48.jar` | both | Blood magic, sentient armour, demon dungeon dimension. Re-added 2026-10-25 after the 0.1.11 removal; world data. |
| Nautec 2 | — | — | Removed 2026-10-25, same day it went in. Its `assets/minecraft/atlases/blocks.json` declares a bare `"source": "entity"` directory, so every mod's entity textures (3,960 sprites, 111.5M px) are stitched into the 16384² blocks atlas on top of the 66.9M px of block textures; with the vehicle mods' entity textures the atlas overflowed and the client crashed at resource reload. Every build from 2.0.16 to 2.0.19 has the same file. Re-add only after upstream namespaces the source. |
| [SBW] Superb Warfare | `superbwarfare-0.8.9.2-mc1.21.1-c22d98c2.jar` | both | Guns, cannons, and ground vehicles. A third firearm system beside TaCZ and Vic's Point Blank rather than a replacement; Kotlin for Forge was already in. World data. Required resource pack `lead-leylines-item-atlas-fixes` downscales `item/lod/bocek.png` (2048×2048) to 512 and blanks Simply Swords' unreferenced 32×1920 `bramblethorn_layer_old` leftover; both sprites overflowed the item atlas and crashed the client at startup. |
| SKY ACES | `f22raptor-neoforge-1.21.1-1.32.0.jar` | both | Fighter jets, warbirds, helicopters, warships, submarines, and a campaign. World data. `pack/config/f22raptor-server.toml` sets `generateAirbase = false` (avoids 174 s first-join `Server thread` survey stall and free spawn Patriot/CIWS turrets); `kubejs:deployable_airbase` crafts in `aircraft_assembly` to deploy the airbase on demand. Its aircraft-speed mixin rewrites the vanilla vehicle move limit, which is why I'm Fast left on 2026-10-25 (Too Fast stays for player movement checks). |
| Endfield Industry | — | — | Removed 2026-10-25 on request, same day it went in. World data: machines already placed from it are missing in existing worlds. GeckoLib stays; other mods still need it. |
| Reinhardt's HBM NeoforgePort | `reinhardtshbm-R26102401.jar` | both | Nuclear tech: reactors, radiation, bombs, heavy industry. A young single-author port of a famously large mod, taken on request. World data. |
| Voltex | `Voltex-3.0.4-neoforge-1.21.1.jar` | both | Industrial machines, heat, fluids, logistics, and nanites. Another full tech tree beside Modern Industrialization, Mekanism, Oritech, and Nautec. World data. |
| Singulo | `Singulo-0.21.1-1.21.1N.jar` | both | Thermocouples to rotating black holes: multiblocks, wormholes, gravity tools, factory monitor, portable android printers. World data. |
| Grim Pipe Industries | `grimpipes-1.5.1.jar` | both | Item, fluid, energy, and chemical pipes. Sits beside Modern Dynamics, XNet, and Simple Conveyor Belts instead of replacing them. World data. |
| Grim Soul Industries | `grimsoul-2.1.27.jar` | both | Laser grinders, mob capture, and virtual farms. Apotheosis was already in. World data. |
| Comforts | `comforts-neoforge-9.0.5+1.21.1.jar` | both | Sleeping bags and hammocks. World data. |
| Building Gadgets | `buildinggadgets2-1.3.9.jar` | both | Copy, paste, and build gadgets. World data. Project 298187's 1.21.1 file. |
| Create: Sky Village | `create_sky_village-0.0.38 NeoForge 1.21.1.jar` | both | Create village structure. World data. |
| FTB Chunks | `ftb-chunks-neoforge-2101.1.22.jar` | both | Chunk claims. World data. ARR. |
| FTB Essentials | `ftb-essentials-neoforge-2101.1.10.jar` | both | `/home` and related commands. ARR. |
| FTB Ultimine | `ftb-ultimine-neoforge-2101.1.15.jar` | both | Vein mine. ARR. |
| Farmer's Delight | `FarmersDelight-1.21.1-1.3.4.jar` | both | Kitchen. World data. Corn Delight, My Nether's Delight, Twilight's Flavors, Farmer's Cutting cutting-board recipes (ported to `lead-leylines-compat-recipes`, mods removed), Spice of Life Carrot, Autochef's Delight, Barbeque's Delight. Delightful still has no 1.21.1 NF file. |
| Applied Energistics 2 | `appliedenergistics2-19.2.20.jar` | both | ME network. World data. GuideME, ExtendedAE, AdvancedAE, AE Additions, AE2 Things (beta), MEGA Things, WTLib, Applied Mekanistics, Mek Energistics, AEInfinityBooster, Crafting Tree, Schematic Energistics, Not Enough Patterns, AE2 Utility, Universal Press, Infinity Drives, Ars Énergistique (beta), BloodMagic AE2 Addition, Replication AE2 Bridge, Applied Create, MI AE2 Pattern Provider, OmniSequence: Transfinite, UFO FUTURE, Forever Production Monitor, Crazy AE, Applied Singulo. |
| Refined Storage | — | — | Removed 2026-12-05 on request (all 10 RS mods/addons; EdivadLib stays for DimStorage). |
| Mekanism | `Mekanism-1.21.1-10.7.19.85.jar` | both | Machines. World data. Generators, Tools, Additions, More Machine, Extras, Elements (Patchouli), Atomic Additions, Robit Workforce, More Thermal Evaporation, Mekanism:Utilities, TFMG Compat, ReplicateMekanism, Create Mek Heat, XNet Gases, MekaJade Upgrades Fixed, Mekanistic Routers, Soph backpacks compat. Covers dropped (Sodium 0.8.13 mixin crash). |
| Ars Nouveau | `ars_nouveau-1.21.1-5.13.1.jar` | both | Spellcrafting. World data. Additions, Creo, Elemental, Elemancy, Controle, Technica, Flavors & Delight, Énergistique. Refresh is a forced client texture pack. |
| Spectrum | `spectrum-1.12.7-1.21.1-neo.jar` | both | Progression magic. World data. Revelationary + Modonomicon. |
| Alchemistry | `alchemistry-1.21.1-2.4.5.jar` | both | Chemistry. World data. AlchemyLib + ChemLib. |
| [TaCZ] Timeless and Classics Zero Guns | `tacz-neoforge-1.21.1-1.2.0.jar` | both | Guns. World data. Official 1.21.1 NeoForge release (CF `1028108`, migrated from unofficial `1353462` `1.1.8-hotfix-r7`) + Pack Upgrader. Not compatible with 1.20.1 TaCZ worlds. Addons: addon, Tactical Breaching, Curios/Applied ammo boxes, Elite X, Turrets, Create compat, Bandits, armed pillagers/skeletons/piglins, Applied TaCZ, Refit, LesRaisins. Gun packs in `pack/tacz/` (instance `tacz/`, both sides, upgraded on boot): MCS2 (1113043), Daffa's Arsenal (1254350), and CS+ 1.3.1 (1623678). Those three are 1.20.1 packs, so they stay out of `mods/`. Warzone 1.1.8B is dropped: models and textures are only in `recursion/taczpack.dat`. The MCS2Gun-addon jar (1285238) is not shipped: it is a 1.20.1 Forge mod with an encrypted inner zip, and Pack Upgrader quarantines it without registering the guns. Client: JET, EMF Compat, Punchy, Don't Punch My TACZ (NeoForge pin). Immersive Ballistic + Tweaks dropped (Iris vertex-format conflict). |
| Vic's Point Blank | `pointblank-neoforge-1.21-2.2.0.jar` | both | Second gun system beside TaCZ. World data. GeckoLib 4.9.2+ (pack has 4.9.3). NeoForge range `[21.0,21.3)`. Content packs in `pack/pointblank/` (instance `pointblank/`, both sides): Extended Edition, Gun Gale, Half-Life v0.8, Cyberpunk 2077 1.19. No Vic's Point Blank Interaction (passthrough while holding a gun). No Point Blank: Recipe. No Jelly (that fork replaces this mod). No Epic Fight bridge. TaCZ's first-person compat forces vanilla mode only while a TaCZ gun is held, so it does not cover these guns. Punchy still hides its arms whenever Epic Fight mode is on, including while a Point Blank gun is out. Aim Point Blank guns with Epic Fight mode off. |
| Epic Fight | `epic-fight-21.17.3.1-mc1.21.1-neoforge.jar` | both | Souls-like combat. World data. ParCool bridge, Twilight Forest / TaCZ first-person / Curios, Bosses' Rise, Progressive Difficulty, CompatLink, client tweaks, FPS optimizer, Punchy battle-mode hide. playerAnimator required. Ice and Fire armor compat removed (only accepts CE below 2.2; recheck CurseForge ~2026-11-21 — [deferred.md](deferred.md)). AAA Particles stays (Effekseer). Do not re-add Nightfall (dedicated-server VFX config crash). |
| ParCool! | `ParCool-1.21.1-4.0.0.5.jar` | both | Parkour movement. Compatibility++ addon in. |
| IceAndFire Community Edition | `iceandfire-2.1.3.jar` | both | Dragons. World data. Jupiter + Uranus. Not original Ice and Fire `264231` (1.20.1-only). Pixie villages and fire dragon roosts/caves generate in the Nether. Worldgen dragon skeletons are off; a killed dragon still leaves a corpse. |
| Alex's Caves Continued | — | — | Removed 2026-09-26 (Delight + Spellbooks with it). |
| Alex's Mobs Continued | — | — | Removed 2026-09-27 (Tweaks, Delight recipes, and Codxlib removed with it). |
| Quark (+ Zeta) | — | — | Removed 2026-09-26 with Integrated BOMD / Mowzie / API / Patches. |
| Iron's Spells 'n Spellbooks | `irons_spellbooks-1.21.1-3.16.3.jar` | both | Spellbooks beside Ars Nouveau. World data. Iron's Lib. Addons: Twilight Forest, Create, Farmer's Delight, Epic Fight animations, Apotheosis gear. Ace's Spell Utils and AzureLib (Twilight spellbooks loads AzureLib even though its metadata does not list it). |
| Apotheosis | `Apotheosis-1.21.1-8.8.0.jar` | both | Affixes and gems. World data. Apothic Attributes, Enchanting, and Spawners. Compat for Iron's Spells, Point Blank, TaCZ, and Create. Fallen Gems. Flight potions and charms are off. Balance numbers are in the configurator. Tooltip Cleanup is client-only and does not replace Tooltip Overhaul. |
| Illager Arena, Qliphoth Awakening, Bosses of Mass Destruction, Spawn, Critters and Companions, Companions, Armageddon, Born in Chaos, Mutant Monsters, Illager Invasion, Mowzie's Mobs, Myths & Legends | see manifest | both | Extra mobs and bosses. World data. Integrated BOMD / Mowzie / API / Patches removed with Quark. Born in Chaos has a config mod and a Jade ore label. Armageddon tooltips label tool tiers. Legendary Monsters (+ Box of Structures: LM) removed — NeoForge attribute registration broken. |
| Unusual End, BetterEnd: New Dawn, Forbidden and Arcanus, Pam's HarvestCraft 2, Dungeon Now Loading | see manifest | both | End expansion (Nullscape + Unusual End + BetterEnd New Dawn), magic content, a second kitchen beside Farmer's Delight, and an unofficial dungeon port. World data. The Farmer's Cutting recipes for BetterEnd are ported to `lead-leylines-compat-recipes` (mod removed 2026-10-03). |
| Ecliptic Seasons | `EclipticSeasons-1.21.1-neoforge-0.15.2.1.jar` | both | 24 solar-term seasons, weather, snow, and crops. World data. Bundles + MultiMod Patch + Serene Seasons API stub. Do not add Serene Seasons. |
| Glassential Renewed | `Glassential-renewed-1.21.1-3.4.7.jar` | both | Extra glass. World data. Fusion is already in. FastPipes and Lampicus were not added. |
| Iron's Gems 'n Jewelry | `irons_jewelry-1.21.1-2.0.2.jar` | both | Wearable gems. World data. Curios, Iron's Lib, Atlas API. Apotheosis gems stay. |
| Not Enough Glyphs | `not_enough_glyphs-1.21.1-4.6.2.jar` | both | Extra Ars glyphs. World data. SauceLib is embedded. |
| Neo Vitae | — | — | Removed 2026-09-26 (blood magic / demon dungeon). BMAddon removed with it. |
| Just Dire Things | `justdirethings-1.5.7.jar` | both | Automation tools and blocks beside Create and Mekanism. World data. 1.5.7 is the 1.21.1 file. |
| Modern Industrialization | `Modern-Industrialization-2.5.13.jar` | both | Separate factory tech tree. World data. GuideME. GrandPower is embedded. Router energy upgrades are in. |
| CelesTech | `celestech-0.1.2-hotfix-alpha-1.21.1-neoforge.jar` | both | Added 2026-11-20 on request. Star-powered tech tree: shoot down stars for energy, asteroid mining rockets, implants. Alpha (0.1.0 shipped 2026-11-17), ARR with CurseForge distribution allowed. Needs only GeckoLib; Create / Flywheel optional and already in. Adds overworld ilmenite, pentlandite, and spodumene ores beside other mods' titanium / nickel / lithium (Almost Unified does not unify worldgen). 9 Mixins marked required: client ones touch `LevelRenderer` sky (moon, stars, eclipse) and check for an active shader pack, so a client boot with Iris / Euphoria is the real check. No atlas JSON. World data; not a clean uninstall. |
| Arcane Kinetics | `create-spellbook-1.21.1-neoforge-0.5.1.jar` | both | Added 2026-12-24 on request, replacing ISS: Create Additions (see [deferred.md](deferred.md)). Mechanical spell school, scroll automation, black-hole reactor. Its blocks-atlas JSON only adds paletted permutations. It merges Iron's Spells blood into Create Wizardry blood, which made Mekanism crash the creative inventory with a duplicate tank; `tag_fixes.js` hides the merged fluid. World data. |
| Eclipse Arcana | `eclipse_arcana-1.8.0.jar` | both | Added 2026-12-24 on request. Nine Iron's Spells schools, bosses, 19 structure sets. MIT; direct CDN URL (distribution off). World data; not a clean uninstall. |
| Resonant Arcana | `resonant-arcana-1.4.2-neoforge-1.21.1.jar` | both | Added 2026-12-24 on request. 178 core spells and a `void_exile` dimension. MIT; direct CDN URL (distribution off). World data. |
| Apex Arcana | `grandsigil-1.21.1-neoforge-1.6.2.jar` | both | Added 2026-12-24 on request. Mod id `grandsigil`. World-scale ultimates; balance and claim protection not checked in game. |
| Twilight Arcana | `twilight_arcana-0.0.1.jar` | both | Added 2026-12-24 on request. First release, same day. Overlaps Spellbooks of Twilight in theme; both kept. ARR, distribution allowed. |
| Ars Arcane Matrix | `ars_arcane_matrix-0.5.8.jar` | both | Added 2026-12-24 on request. Ars machines, storage, logistics; also adds a skyblock world type. World data. |
| Immersive Gateways | `immersive_gateways-neoforge-0.0.8.jar` | both | Added 2026-12-24 on request. Linked overworld portals (spacing 32) beside Waystones. World data. |
| More Gateways | `more-gateways-1.0.2.jar` | both | Added 2026-12-24 on request. 46 craftable data-only gateways for Gateways to Eternity. |
| JEI++, JEI Structures | `jei_plus_plus-1.1.2-1.21.1.jar`, `jei_structures-1.21.1-4.6.jar` | client / both | Added 2026-12-24 on request. JEI++ 1.1.2 matches both the old and new `IMouseOverable` packages, which cleared the earlier hold. JEI Structures indexes every structure once on the server thread (about 29 s, then cached in `config/jei_structures/`). HPSlib is the library JEI Structures needs. |
| Modular Routers | `modular-routers-13.2.7+mc1.21.1.jar` | both | Programmable routers beside Modern Dynamics / XNet. World data. Mekanistic Routers adds Mekanism modules. |
| Little Big Redstone | `little-big-redstone-1.9.11-1.21.1.jar` | both | Compact redstone. World data. Tesseract API and GuideME. |
| Mining Gadgets | `mininggadgets-1.18.8.jar` | both | Laser mining. World data. Create Ultimine and FTB Ultimine stay. |
| ME Requester | `merequester-neoforge-1.21.1-1.5.0.jar` | both | AE2 stock requests. World data. |
| Mekanism Curios | `mekanismcurios-1.21.1-1.2.1.jar` | both | Portable QIO on a Curios slot. |
| Multi Builder Tool | `MultiBuilderTool-1.21.1-1.1.29.jar` | both | One-click multiblocks. |
| Loot Integrations: When Dungeons Arise | `lootintegration_wda-1.8.jar` | both | Modded loot in When Dungeons Arise chests. |
| OpenBlocks Elevator | `elevatorid-neoforge-1.21.1-1.11.4.jar` | both | Elevator blocks. World data. |

Create performance companions (Colorwheel, Create Better FPS, Threaded Trains) and FTB Quests Optimizer: [performance.md](performance.md). Modern Dynamics / XNet and Sophisticated/Functional storage: [storage.md](storage.md).

## Considered / held / dropped

| Mod | Status | Why |
|---|---|---|
| Call of Duty Warzone gun pack | Dropped | CurseForge 1196617 file 8811574 (1.1.8B) stores models and textures in encrypted `recursion/taczpack.dat`. The 1.21.1 TaCZ port does not read that archive, so guns and the buy station render as missing textures. Do not re-add until an unencrypted 1.21 pack exists. |
| [TaCZ] Runtime Compat | Dropped | Removed 2026-12-22 for testing: all 4 TaCZ `@Pseudo` mixins target non-existent `com.tacz.timelessandclassics.*` classes on TaCZ `1.2.0` (`com.tacz.guns.*`), while `ResourceLocationSanitizerMixin` emitted 447 `[RL FIX]` rewrites corrupting `#tag` `ResourceLocation.tryParse` lookups (`#c:...` → `_c:...`). `lead-leylines-armageddon-models` stays until a manual client boot confirms Armageddon loads cleanly without it. |
| TaCZ x Guns Lights Addon | Dropped | Removed on request. Do not re-add. 2.9.0 is still 1.20.x; the pack had pinned 2.8.2. |
| TaCZ: Blueprints Reforged | Dropped | Removed on request. Blueprint items already in a world will be missing. Do not re-add. |
| Point Blank: Recipe | Held | User declined. CurseForge 1016608 has no 1.21.1 NeoForge file. The weapon printer plus JEI stays the crafting path. |
| Pointblank: Jelly | Dropped | Fork that replaces Vic's Point Blank. Official 2.2.0 is newer. Do not install both. |
| Continuity | Held | `continuity-3.0.0+1.21.neoforge.jar` needs Sinytra Connector and Forgified Fabric API, and it targets Sodium 0.6. Fusion is the connected-texture mod. Do not re-add those libraries. |
| Slice & Dice and remaining Create kitchen addons | Deferred | Farmer's Delight, Autochef, Barbeque, Create Deco, Encased, Crafts & Additions, Central Kitchen, Applied Kinetics, and Integrated Farming are in. |
| Alex's Caves / Create compat | Dropped | Parent Alex's Caves Continued removed 2026-09-26. |
| AdventureZ | Held | Project 390991's 1.21.1 file is Fabric only. |
| ANARCHY Minibosses | Held | Requires Spell Engine, Spell Power, AzureLib, and Accessories beside Curios. |
| Myths of the Sea | Held | Requires GeckoLib 4.7.4. The pack is on 4.9.3. |
| Somake Spells | Held | Apothic Attributes is in. Still requires Cataclysm. |
| Weapons of Legendary Monsters | Held | Forge 1.20.1 only. |
| Legendary Monsters (+ Box of Structures: LM) | Dropped | Removed 2026-09-27. NeoForge living entities never get default attributes; bosses missing /summon broken. Rechecked 2026-10-26 against 2.2.4: same attribute listener, issue #6 still open. |
| Eternal Hunts | Held | Requires Cataclysm, which is not in the pack. |
| Apothic Nerf | Held | Rewrites the same affixes as Apotheosis Balance Configurator. |
| Alex's Caves unofficial port, Citadel unofficial port | Dropped | Spellbooks listed them as CurseForge relations. Continued is the caves mod. Do not re-add Citadel. |
| Vanillin | Dropped | Shader-incompatible with Iris. |
| Serene Seasons | Dropped | Ecliptic Seasons plus the Serene Seasons API stub covers this. Do not stack. |
| Mekanism Covers | Dropped | Beta Sodium mixin fails on join with Sodium 0.8.13; no newer 1.21.1 build. |
| Farmer's Delight Cutting Compat | Dropped | Its own datapack is pack format 15 with a `recipes/` (1.20.1) layout, so it does not load on 1.21.1, and it only adds flower dyes. **Superseded 2026-10-03:** the point it was rejected for is now met a better way — the five Farmer's Cutting mods were replaced by `lead-leylines-compat-recipes`, which is pack format 48, holds all 567 recipes, and includes BetterNether, which the old datapack omitted entirely. See [datapack-consolidation.md](datapack-consolidation.md). |
| Supplementaries Compat | Dropped | Datapack pack format 15. 1.21.1 datapacks need format 48, so Moonlight jar data in that zip never loads. |
