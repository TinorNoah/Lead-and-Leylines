+++
path = "mods/epic-fight-mod.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Epic Fight

Epic Fight (`epicfight`, `epic-fight-21.17.3.1-mc1.21.1-neoforge.jar`, `both` sides) replaces vanilla melee with a Souls-like animated combat system featuring stamina, poise/stun, dodging, parrying, weight penalties, weapon classes/capabilities, 43 combat skills (skill books), and boss combat animations. It registers 90 TSV IDs: 1 block (`fracture_block`), 2 mob effects (`instability`, `stun_immunity`), 3 living entities, 3 `entity-other` helpers, 38 items, and 43 skills.

No required dependencies declared in dossier.

## In this pack

- **Pack compatibility patch (`leylines_patches`):** `EpicFightDefaultItemsPassMixin` wraps `CommonItemCapabilityProvider.addDefaultItems()` with `DefaultItemsPass.enter()/exit()`, letting `DefaultItemsPassAttributeFallbackMixin` and `DefaultItemsPassEnchantmentFallbackMixin` fall back to base modifiers/enchantments if a listener fails during default-item capability setup.
- **BadOptimizations workaround (`pack/config/badoptimizations.txt`):** `enable_sky_color_caching: false` disables `MixinClientWorld`, which otherwise NPEs on Epic Fight's `FakeLevel` (`docs/mods/configs.md:24`).
- **EMF conflict guard (`docs/mods/rules.md:67`):** EMF `modelsNamesDisabled` lists mobs Epic Fight animates so Darkest Ages / Fresh Animations do not break them.
- **Keybinds & tooltips:** `pack/config/defaultoptions/keybindings.txt` and `pack/config/tooltipoverhaul/custom_frames.json` include Epic Fight entries.
- **Key server/common configs:**
  - `.cache/mod-reference/server-config/epicfight-server.toml`: `allow_custom_animations = false`.
  - `.cache/mod-reference/server-config/epicfight-common.toml`: `globalStun = true`, `keepSkills = true`, `hasFallAnimation = true`, `canSwitchPlayerMode = true`, `stiffComboAttacks = true`, `noMobsInBossfight = true`, `initialMode = 1`, `weightPenalty = 100`, `epicDrop = false`, `skillReplaceCooldown = 6000`, `allow_vanilla_melee = true`, `maxPassiveSkills = 3`, `skill_book_mob_drop_chance_modifier = 0`, `skill_book_chest_drop_chance_modifier = 0`.
- **Empty `obtain` items (5 in TSV):** `stray_{hat,pants,robe}` (equipped on Strays in Java via `StrayPatch.java:17`), `uchigatana_sheath` (sheath rendering item), and `bokken` (training sword registered in `EpicFightItems.java:127` with no crafting recipe or loot table in the jar).

### Problems found

- **No Armageddon gear locks:** Epic Fight weapons (daggers, greatswords, longswords, spears, tachis, uchigatana, gloves) are not tagged in `armageddon_gear_tags.js`.
- **Non-vanilla capability overrides:** Ships `61` vanilla capability files under `data/minecraft/capabilities/` and `5` netherite smithing recipes under `data/minecraft/recipe/netherite_{dagger,greatsword,longsword,spear,tachi}_smithing.json`.

## Technical behaviour

- **Mixins (`7` files, `JAVA_21`):** `epicfight.mixins.json` (16 common + 22 client), `epicfight-platform.neoforge.mixins.json` (1 client), plus 5 optional compat client mixin files (`fgm` 2, `geckolib` 1, `skinlayers3d` 2, `vampirism` 1, `werewolves` 1) = **16 common + 30 client** mixins total.
- **Global Loot Modifier (1):** `data/epicfight/loot_modifiers/skillbook_modifier.json` (registered via `data/neoforge/loot_modifiers/global_loot_modifiers.json`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Living entities | `epicfight:{dodge_left,wither_ghost,wither_skeleton_minion}` | `dodge_left` (afterimage), `wither_ghost`, `wither_skeleton_minion`. |
| Helper entities (`entity-other`) | `epicfight:{area_effect_breath,death_harvest_orb,dropped_nether_star}` | `area_effect_breath`, `death_harvest_orb`, `dropped_nether_star`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `epicfight:{instability,stun_immunity}` | `instability` and `stun_immunity`. |
| Skills | `epicfight:{adaptive_skin,adrenaline_fiend,battojutsu,battojutsu_passive,berserker,blade_rush,bonebreaker,catharsis,combo_attacks,dancing_edge,death_harvest,demolition_leap,emergency_escape,empty,endurance,everlasting_allegiance,eviscerate,forbidden_strength,grasping_spire,guard,heartpiercer,hypervitality,impact_guard,knockdown_wakeup,liechtenauer,meteor_slam,parrying,phantom_ascent,relentless_combo,revelation,roll,rushing_tempo,sharp_stab,stamina_pillager,steel_whirlwind,step,sweeping_edge,swordmaster,technician,the_guillotine,tsunami,vengeance,wrathful_lighting}` | 43 combat, dodge, guard, passive, identity, and weapon innate skills (`epic-fight-mod.tsv`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special block | `epicfight:fracture_block` | Ground-fracture visual block from heavy slams. |
| Weapons, armor, books & misc | `epicfight:{bokken,diamond_dagger,diamond_greatsword,diamond_longsword,diamond_spear,diamond_tachi,glove,golden_dagger,golden_greatsword,golden_longsword,golden_spear,golden_tachi,iron_dagger,iron_greatsword,iron_longsword,iron_spear,iron_tachi,netherite_dagger,netherite_greatsword,netherite_longsword,netherite_spear,netherite_tachi,skillbook,stone_dagger,stone_greatsword,stone_longsword,stone_spear,stone_tachi,stray_hat,stray_pants,stray_robe,uchigatana,uchigatana_sheath,wooden_dagger,wooden_greatsword,wooden_longsword,wooden_spear,wooden_tachi}` | 38 items including tiered daggers, greatswords, longswords, spears, tachis, `uchigatana`, `bokken`, `glove`, `skillbook`, and `stray_*` armor. |

## Integrations

- **Pack patch:** [leylines-patches](leylines-patches.md) (`EpicFightDefaultItemsPassMixin`).
- **Installed Epic Fight ecosystem:** [epic-fight-bks-weapon-skills](epic-fight-bks-weapon-skills.md), [epic-fight-bks-armaments](epic-fight-bks-armaments.md), [epic-fight-bks-poise-stance](epic-fight-bks-poise-stance.md), [epic-fight-client-tweaks](epic-fight-client-tweaks.md), [epic-fight-fps-optimizer](epic-fight-fps-optimizer.md), [epic-fight-progressive-difficulty](epic-fight-progressive-difficulty.md), [epic-fight-twilight-forest-compat](epic-fight-twilight-forest-compat.md), [epic-fight-x-parcool](epic-fight-x-parcool.md), [epic-fight-x-punchy-neo](epic-fight-x-punchy-neo.md), [epicfight-global-stun](epicfight-global-stun.md), [epicfightcurioscompat](epicfightcurioscompat.md), [cataclysm-epicfight-stun-compat](cataclysm-epicfight-stun-compat.md), [compatlink-epic-fight-weapons-compat](compatlink-epic-fight-weapons-compat.md), [neo-forge-epic-fight-x-irons-spells-enhanced](neo-forge-epic-fight-x-irons-spells-enhanced.md), [p1neros-epic-bow](p1neros-epic-bow.md), [weapons-of-miracles-epicfight](weapons-of-miracles-epicfight.md).

## Needs a runtime test

- Confirm `EpicFightDefaultItemsPassMixin` fires cleanly during world/capability load and leaves no missing weapon capabilities.
- Confirm `badoptimizations.txt` (`enable_sky_color_caching: false`) prevents `FakeLevel` NPEs on client login.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/epic-fight-mod/main/`: `StrayPatch.java:17`, `EpicFightItems.java:127`, `CommonItemCapabilityProvider.java:46`.
- Patch mixins: `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/{EpicFightDefaultItemsPassMixin,DefaultItemsPassAttributeFallbackMixin,DefaultItemsPassEnchantmentFallbackMixin}.java`.
- Jar metadata & data: `epic-fight-21.17.3.1-mc1.21.1-neoforge.jar` (7 mixin JSONs, `data/minecraft/recipe/netherite_*_smithing.json`, `data/epicfight/loot_modifiers/skillbook_modifier.json`).
- Configs: `.cache/mod-reference/server-config/epicfight-{server,common}.toml`, `pack/config/badoptimizations.txt`.
- Runtime data: `docs/mods/reference/data/epic-fight-mod.tsv` (90 rows).
