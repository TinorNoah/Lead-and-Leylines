+++
path = "mods/mowzies-cataclysm.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-26
gaps = []
+++

# Mowzie's Cataclysm

Adds four reusable locator eyes. Each one points to the nearest lair of one [Mowzie's Mobs](mowzies-mobs.md) boss, in the way the eyes of [L_Ender's Cataclysm](lendercataclysm.md) point to its dungeons. That is the whole mod: four items, four recipes, four structure tags, one creative tab.

## In this pack

- All four eyes are craftable. No loot table, trade, quest, or advancement gives or asks for them, and nothing uses them as an ingredient.
- Nothing under `pack/` overrides the mod, and it has no config.
- The store text promises "new and missing content" that connects the two mods, and our catalog blurb says "cross-mod integration". This build has no such content: no boss, drop, fusion recipe, or balance link between the two mods. It only borrows Cataclysm's flying-eye entity and Mowzie's structures.
- Without it, the four lairs have to be found by exploring or with another locator. The bosses themselves do not depend on it.
- [Eternal Hunts](eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.md) carries tags and a config switch (`enableMowzieEyes = false`) for the same four eyes, but registers no such items. These are the only ones.

## Items and gear

| Name | ID | Points to | Boss there | Recipe (each around one Eye of Ender) |
|---|---|---|---|---|
| Eye of Wrought | `mowzies_cataclysm:wrought_eye` | `mowziesmobs:wrought_chamber` | Ferrous Wroughtnaut | 4 iron ingots, 3 stone bricks, 1 redstone |
| Eye of Sunbird | `mowzies_cataclysm:sun_eye` | `mowziesmobs:umvuthana_grove` | Umvuthi | 3 gold ingots, 2 feathers, 3 acacia planks |
| Eye of Frost | `mowzies_cataclysm:frostmaw_eye` | `mowziesmobs:frostmaw_spawn` | Frostmaw | 4 snow blocks, 4 packed ice |
| Eye of Sculptor | `mowzies_cataclysm:tongbi_eye` | `mowziesmobs:monastery` | Tongbi, the Sculptor | 1 emerald, 2 feathers, 3 dark oak planks, 2 red terracotta |

The names follow Mowzie's own titles: "Tongbi, the Sculptor" and "Umvuthi, the Sunbird". Every recipe makes one eye. The Eye of Ender is the only gate, so in practice an eye needs an ender pearl and blaze powder, or one of the pack's other Eye of Ender sources.

How an eye works:

- Right-click throws a copy. The item is **not consumed** and has no durability, so one eye serves a whole group forever. Cooldown is 3 seconds (60 ticks). The item is fireproof.
- The flying copy heads up to 12 blocks toward the target, lives 4 seconds, then vanishes. It never drops as an item.
- The target is the corner of the structure's start chunk at Y 0. Within 12 blocks of that corner the eye sinks instead of rising (thrown from below Y 0 it rises). That means "here", but it gives no depth. This matters for the Wrought Chamber, which is underground: it is cut into a cave wall within about 16 blocks of the middle of that chunk, with its floor between Y 20 and 50.
- It searches only the current dimension. If nothing is found, nothing happens and no message appears.
- It ignores whether a lair was visited. After the boss is dead the eye keeps pointing to the same lair until the player has moved far enough for the search to reach another one first.
- The lair it picks is not always the closest. The search walks outward through the structure grid one ring of cells at a time and stops at the first lair it finds. The player's own cell comes first, then each ring from west to east, and from north to south within that. So a lair to the west can win over a nearer one to the east. A cell is 800 blocks wide (480 for the Wrought Chamber), so the detour can be long.
- What waits there differs. Tongbi does not attack first: right-clicking him offers a timed climbing test for one Bluff Rod. Umvuthi attacks any player who is not wearing an Umvuthana mask, and trades with those who do. See [Mowzie's Mobs](mowzies-mobs.md).

What each eye is looking for, from the final structure sets and `mowziesmobs-common.toml`:

- **Wrought**: one try per 30 chunks (480 blocks). A cave wall between Y 20 and 50, in any allowed biome that is not ocean.
- **Sunbird**: one try per 50 chunks (800 blocks). Any of the 14 biomes tagged `c:is_savanna` (3 vanilla, the rest from Terralith, Regions Unexplored, and Oh The Biomes We've Gone), ground at Y 50 to 100, at least 7 chunks from villages.
- **Frost**: one try per 50 chunks. Snowy biomes that are not forest, taiga, beach, river, or ocean (snowy plains, ice spikes, snowy slopes, and modded ones), ground at Y 50 to 100, at least 7 chunks from villages.
- **Sculptor**: one try per 50 chunks. Any of the 12 biomes tagged `c:is_mountain/peak` (jagged, frozen, and stony peaks, plus 9 modded), ground at Y 120 to 200, at least 10 chunks from pillager outposts.

"One try per" is the grid size, not the real distance between lairs. A try fails when biome, height, or water is wrong, so savanna, snow, and peak lairs are much further apart. The grid is twice the size in Mowzie's own structure sets (25 and 15 chunks; the matching `generation_distance` config keys are marked no longer used) because [Structurify](structurify.md) doubles all structure spacing in this pack (`pack/config/structurify.json`).

## Integrations

| Mod | What is shared |
|---|---|
| [Mowzie's Mobs](mowzies-mobs.md) | Hard dependency (1.6.4 or newer). Owns the four structures and bosses. |
| [L_Ender's Cataclysm](lendercataclysm.md) | Hard dependency (2.13 or newer). The thrown eye is Cataclysm's `cataclysm:eye_of_dungeon` entity. |
| [Cataclysm's Rise](cataclysms-rise.md) | Same author name and the same code pattern, with five more eyes for other bosses |
| [Structurify](structurify.md) | Doubles the spacing of the target structures |
| [BiomeSpy](biomespy.md) | Replaces the structure search these eyes call with a faster biome check. The search order stays the same. |
| [Compat Structure](compat-structure.md) | Adds four more places built around Mowzie's creatures (`camp`, `garden`, `naga_nest`, `peace`). They are not in the eyes' tags, so no eye finds them. |

Side effect on Cataclysm: on the client this mod registers a plain thrown-item renderer for `cataclysm:eye_of_dungeon`. It runs after Cataclysm registers its own renderer, so it replaces it for every dungeon eye. Cataclysm's renderer draws the coloured trail behind the eye. The plain one does not, so the trail colours set in all these items (dark red for Wrought, gold for Sunbird, blue for Frost, brown for Sculptor) should never show. Cataclysm's Rise does the same thing, so removing only one of the two mods would not bring the trail back.

## Needs a runtime test

- Whether dungeon eyes really fly without their coloured trail in this pack.
- Whether an eye stalls the server when its structure is far away. The search is synchronous and covers up to 100 grid steps in every direction (80,000 blocks for the three 50-chunk structures, 48,000 for the Wrought Chamber).

## Evidence

- Jar `mowzies_cataclysm-1.2.2.jar`. `WroughtEyeItem`, `SunEyeItem`, `FrostmawEyeItem`, and `TongbiEyeItem` are the same class apart from the tag and trail colour: `use` calls `findNearestMapStructure(tag, pos, 100, false)`.
- Tags: `data/mowzies_cataclysm/tags/worldgen/structure/{eye_of_wrought,sun_eye,frostmaw_eye,sculptor_eye}_located.json`, one structure each.
- Recipes: runtime recipes. Iron, gold, and emerald accept the `c:` tags after unification.
- Eye flight: Cataclysm `Eye_Of_Dungeon_Entity.signalTo` and `tick`. Target corner: vanilla `StructurePlacement.getLocatePos`. Search order: BiomeSpy `ChunkGeneratorMixin.getNearestGeneratedStructure`, which returns the first match in a ring, and `StructureChecker`.
- Renderer order: `MowziesCataclysm.ClientModEvents.onClientSetup` (`FMLClientSetupEvent`) against Cataclysm `ClientSetup.registerEntityRenderers` (`RegisterRenderers`, which NeoForge posts earlier, in `ClientHooks.initClientHooks`).
- Lair rules: Mowzie's `MowzieStructure.checkLocation`, `WroughtnautChamberStructure.tryWroughtChamber`, runtime `structure_sets.json`, `mowziesmobs-common.toml`, `structurify.json` (`global_spacing_and_separation_modifier = 2.0`).
- Bosses in the lairs: entity IDs in `frostmaw_spawn.nbt`, `wroughtnaut_chamber.nbt`, `monastery_center.nbt`, and `UmvuthanaGrovePieces`. First contact: `EntitySculptor.registerGoals` and `mobInteract`, `EntityUmvuthi.registerGoals`.
- Biome counts: runtime `tags_biome.json` limited to `mowziesmobs:has_structure/has_mowzie_structure`.
