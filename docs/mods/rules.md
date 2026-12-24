# Pack mod rules

Hard rules for adding, removing, updating, or configuring mods. Read before any mod change (`minecraft-modding` skill). Rationale and history live in the other `docs/mods/` files; this page is the short list. Recheck a rule against the current jars before relying on it — remove a line when its reason is gone.

## Chosen paths (do not add a second one)

| Role | In the pack | Keep out |
|---|---|---|
| Renderer | Sodium / Iris / Lithium (official) | Embeddium, Oculus, Radium, Nolijium |
| Create + shaders | Colorwheel + Colorwheel Patcher | Iris Flywheel Compat |
| Connected textures | Fusion (+ Fusion packs) | Continuity (needs Sinytra / Forgified Fabric API) |
| GUI restyle | Colourful Everywhere | OptiGUI, Colourful Containers |
| Recipe viewer | JEI + MezzConfig | EMI, TMRV, JEI / REI / EMI WorldGen, extra JEI addons unless requested (JEI++, JEI Structures, and JEI Gateways were requested 2026-12-24) |
| JEI startup | Just Enough Threads 0.15.0 (`client`) | JEIOptimizer, JEI Rewired (1.3.4 needs JEI 19.70, same job) |
| Loot in JEI | JEI Stuff (`both`) + Just Enough Resources | Advanced Loot Info |
| Network fixes | Connectivity (+ Cupboard) | Packet Fixer, Disconnect Packet Fix |
| Seasons | Ecliptic Seasons (+ Serene Seasons API stub) | Serene Seasons |
| Item tooltips | Tooltip Overhaul (Tag Tooltips OK; Better Advanced Tooltips only as a KubeJS dep) | Legendary Tooltips, Simply Tooltips (so no Simply Swords) |
| Structure / biome finder | Explorer's Compass / Nature's Compass | Structure Compass |
| Trinkets | Curios | Accessories (and Spell Engine stacks needing it) |
| Logistics | Modern Dynamics, XNet (+ McJtyLib / RFTools Base), Simple Conveyor Belts, Modular Routers | Pipez, Pipez Lag Fix |
| Storage | AE2 (+ Flux Networks beside Applied Flux) | Refined Storage |
| Pregen | `/neoforge generate` + Bye?Pregen! | Chunk Pregenerator, Carbon Config, Noisium / NoisiumForked |
| Melee / movement | Epic Fight + ParCool | Better Combat, Epic Fight Nightfall (+ Invincible Lib), Fresh Moves, Fresh Animations Player Extension |
| Guns | Official 1.21.1 TaCZ (CF 1028108) + Vic's Point Blank | Warzone pack (encrypted), TaCZ Blueprints Reforged, TaCZ Gunslights / lights, Immersive Ballistic, TaCZ Tweaks, Point Blank: Recipe / Jelly / Interaction |
| Dragons | Ice and Fire Community Edition | original Ice and Fire |
| Alex's mobs | Alex's Mobs Continued (Codxlib) | Alex's Caves Continued (+ Delight / Spellbooks), unofficial Alex's ports, Citadel |
| End | BetterEnd: New Dawn (+ Farmer's Cutting: BetterEnd), Nullscape, Unusual End | BetterEnd Remastered |
| Mob loot | DarkLoot datapack in `pack/global_packs/required_data/darkloot/` | DarkLoot mod |
| Affix tuning | Apotheosis Balance Configurator | Apothic Nerf |
| Create alloys | Create: Alloyed | Create: Copper & Zinc |
| Blocks | Chipped + Rechiseled (+ bridges) | — |
| Worldgen shape | TerraBlender region size 6 + large-climate datapack | Tectonic, Large Biomes world type |

## Other mods kept out

- Optimizer stacking: Recipe Essentials, FastBoot, MemGuard, AI Improvements, Structure Essentials, distant-entity freezers, Ixeris. C2ME OpenCL module (needs Java 25).
- ISS: Create Additions (`iss_create_additions`) beside Arcane Kinetics: both `@Redirect` the same `AbstractMagicProjectile` impact call and the pack fails to boot. Arcane Kinetics is the one kept.
- Mixin Helper (no fixes, wrong priority can corrupt worlds), Golden Tweaks (PolyForm-Noncommercial mixin pile).
- Quark / Zeta, Integrated BOMD / Mowzie's / API / Patches, Gambling Craft.
- Voxy and every Voxy port/compat (client jar is ARR).
- Mekanism Covers while Sodium 0.8.x is in (mixin hard-fail).
- Legendary Monsters (+ Box of Structures: Legendary Monsters) until a NeoForge build registers default entity attributes.
- Create Aeronautics, Sable, and Aeronautics addons without a fresh research pass. Create trains + Create: Threaded Trains stay.
- Nautec 2, or any mod whose `assets/minecraft/atlases/blocks.json` adds a bare `"source": "entity"` directory — the blocks atlas is already at the GPU ceiling. Check a new content mod's atlas json first.
- No new mods shipping block/item textures `>=1024px` without running an atlas projection first (`python3 scripts/mod_inventory.py --audit`) — `blocks.png-atlas` is already at Apple Silicon / OpenGL 4.1 `16384×16384` `GL_MAX_TEXTURE_SIZE`.
- KubeJS addons: none installed; add one through normal research and approval when a script needs it. In Control! (`incontrol`, `pack/config/incontrol/spawn.json`) is installed for spawn caps and dragon/tier distance rules.

## Pins and holds

- Berezka's library on the 1.2.9.5 fix, not the beta.
- Apotheosis 8.9.0 travels with Apokinetics 1.0.12, Compats 0.2.6, irons_apothic 2.2.8.
- Tesseract API 1.12.24 + MI 2.5.14 + EI 1.16.5 + BK's Armaments `6.1.1-neoforge`: exact-pinned by `leylines_patches` (`0.2.18`). It also exact-pins Create 6.0.10, Just Dire Things 1.5.7, Replication 1.2.8, Kryzenth 2.0.1, Singulo Arsenal 0.4.2, and TaCZ Pack Upgrader 2.1.3.
- Building Gadgets 21.1.1 with Logistics Networks 1.18.0.
- Projects with `allowModDistribution = false` (Simply More, Overgeared: Universal Compatibility, Farmer's Spell 'n Spell Book, Fresh Animations Extensions, Create Style Sophisticated Backpacks, Easy NPC, Mekanism: Atomic Additions, TACZ Bullet Proof Enchant, Cataclysm of Chaos, Simply Swords: Cataclysm, Cataclysm: SpellBosses, Applied Singulo, Singulo Arsenal, Industrial Foregoing: Additional, All of V, The Rename Compat Project, Compat Ice and Fire/CE + Epic Fight + WOM, Subterrous, Marvel Legacy, Create: Cola Factory - Flavor Workshop, Create: Sky Village from 0.0.41, Eclipse Arcana, Resonant Arcana) use a direct CurseForge CDN `[download] url`, not `metadata:curseforge`, or `packwiz-installer` aborts.
- Kept out: Infinity Cave (`minecraft = [1.21,1.21.1)` excludes 1.21.1 + overrides Overworld `dimension_type` / `noise_settings`), *Create Nuclear & Mekanism: Radiation* (`1.0` crashes `DEDICATED_SERVER` via `RuntimeDistCleaner` on `Screen` inside `CnmRadiationMod`; note `Create Nuclear` 2.0.2 `createnuclear` is a separate mod and **is** installed), Cataclysmic Arsenal (deferred — 82.6 MB + 5 SLM/shader libs).

## Sides that matter

- `both`: JEI, MezzConfig, JEI QuickCraft, JEI Stuff, Connectivity, `leylines_patches`, KubeJS, server-logic optimizers, Another Config Manager (required on servers by Iskandert's Library / Replication AE2 Bridge), Loot Journal (`7.0.0` registers non-optional Fragmentum play payloads).
- `client`: JEI++, JEI Gateways, Epic Fight × Curios Compat (loads client classes on servers), Inventory Essentials, Just Enough Threads, AmbientSounds, CreativeCore.

## Configs to keep

- MoreCulling: `leavesCullingMode = "DEFAULT"` (FAST hides Ecliptic Seasons snowy leaves), `useCustomItemFrameRenderer = true`.
- BadOptimizations `enable_sky_color_caching: false`; FTBQuestsOptimizer `consume.aggregate: false`; Leaky full 10-key `leaky.json` with thresholds `1000000`.
- EMF `modelsNamesDisabled` lists every mob Epic Fight animates (Darkest Ages + Fresh Animations otherwise break them).
- Ice and Fire `dragon.generate.skeletons` off; fire dragons and pixie villages generate in the Nether.
- SKY ACES `generateAirbase = false` (first-join stall); `kubejs:deployable_airbase` deploys it on demand.
- Inventory Essentials shift-drag, bulk transfer, and sort disabled (Mouse Tweaks family owns container clicks).
- Structurify spacing 2.0. BetterX / WorldWeaver welcome skipped, BetterX world type not forced.
- Content-mod first-join guidebooks off; the Welcome quest's Akashic Tome comes pre-filled with them. When a new mod hands out a guide on join, turn it off and add it to both tomes, Welcome and Lost Your Tome? (`pack/config/ftbquests/quests/chapters/getting_started.snbt`). Armageddon's and Alshanex's guides have no recipe, so the tome is their only source.
- Before the Iron Colossus, iron tools and armor do not work but iron ore can be mined (Armageddon skips its iron block lock when Mekanism is loaded). `iceandfire:copper_pickaxe` is the untagged early tool that mines redstone and zinc: do not add it to `forge:iron_tools`.
- `pack/config/defaultoptions/keybindings.txt` only applies to a fresh `options.txt`.
- `config/justenoughthreads-client.toml` `enabled = false` is the JET escape hatch.

## Pack datapacks and resource packs

Under `pack/global_packs/`. Edit these instead of adding a mod or a KubeJS script for the same job.

- `lead-leylines-starting-kit`: the pack's only first-join give (one iron backpack per world), plus empty overrides for four mods' guide-grant loot tables.
- `lead-leylines-load-fixes`: broken-data repairs (see `docs/mods/load-fixes-inventory.md`).
- `lead-leylines-orphan-loot`, `-nether-fire-dragons`, `-nether-pixies`, `-no-vanilla-stone` (not ore dedup; Almost Unified does recipes/tags only), `-large-climate`, `-compat-recipes`, `-oritech-create-compat`, `-ru-in-structure`.
- Resource packs `lead-leylines-armageddon-models` and `lead-leylines-item-atlas-fixes`.

## Not overlap

- Create Ultimine is an FTB Ultimine addon, not a second vein miner.
- Epic Fight × Punchy Neo hides Punchy arms in Epic Fight mode. AAA Particles stays for Effekseer.
