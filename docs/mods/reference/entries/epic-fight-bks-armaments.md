+++
path = "mods/epic-fight-bks-armaments.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Epic Fight:BK's Armaments

Epic Fight: BK's Armaments (`er_animations`, `er_animations-6.1.1-neoforge.jar`, `both` sides) adds Elden Ring / Dark Souls-style weapons with grip-aware one-handed, two-handed, and paired movesets, 17 weapon-enhancement enchantments, 6 wound/status effects, 7 heavy/thrust skills, and a custom camera system. It registers 183 TSV IDs: 6 mob effects, 17 enchantments, 5 `entity-other` VFX entities, 7 skills, and 148 items.

Required dependencies: `bks_weapon_arts`, `epicfight`, `epicfight_poise`. Exact-pinned at `6.1.1-neoforge` by `leylines_patches` (`docs/mods/rules.md:53`).

## In this pack

- **No pack overrides or KubeJS scripts:** None of the 148 weapons are locked in `armageddon_gear_tags.js`.
- **Common config (`.cache/mod-reference/server-config/er_animations-common.toml`):** `combat_revision.defaults_version = 2`, `stamina_defaults_revision = 1`, `projectile_mana_cost = 20.0`, **`weapon_care.soulbound_weapons = true`** (weapons kept on death), per-weapon base damages (`7.0–13.0`).
- **Ground shatter config (`.cache/mod-reference/server-config/er_animations-ground-shatter.toml`):** `all_attacks = false`, `attack_overrides = []`.
- **Custom recipes (`.cache/mod-reference/server-config/er_animations-recipes.toml`):** Defines 3×3 crafting grids for base/smithable weapons (`claymore`, `bastard_sword`, `flamberge`, `knights_greatsword`, `lordsworns_greatsword`, `uchigatana`, `long_sword`, `broadsword`, etc.).
- **Empty `obtain` items (76 in TSV):** Mostly Somber/legendary weapons injected by `data/er_animations/loot_modifiers/somber_weapons.json` (`134` entries across pools `blood, chests, dragon, ember, frost, knight, lunar, night, sacred`), plus `7` `*_reversed` paired-grip variants, `katana_sheath`, and `moonknight_greatsword_spectral`.

### Problems found

- **Dead legacy plural tag:** Ships `data/er_animations/tags/items/locked_weapon_skill.json` (plural `tags/items/` is ignored on NeoForge 1.21.1; singular `tags/item/locked_weapon_skill.json` present: `True`).
- **Default `soulbound_weapons = true`:** Keeps mod weapons on death regardless of gamerules/tombstones.
- **No Armageddon gear locks:** Somber/legendary armaments (e.g., `malikeths_black_blade`, `dark_moon_greatsword`, `rivers_of_blood`) bypass Armageddon tier locks.
- **Heavy client mixin surface:** **33 common + 81 client** mixins across 4 JSONs, including Iris/Oculus/BetterThirdPerson/Leawind camera hooks in `er_camera.mixins.json`.

## Technical behaviour

- **Mixins (`4` files, `JAVA_21`):**
  - `er_animations.mixins.json`: 33 common + 40 client mixins (movesets, combos, dodge/jump/charge guards, ground shatter, perfumer bottle damage, katana sheaths, handwraps, coatings, trail rendering).
  - `er_camera.mixins.json`: 0 common + 38 client mixins (shoulder/aim camera, crosshair, visibility, Iris/Oculus/BetterThirdPerson/Leawind compat).
  - `er_animations.equipment_display.mixins.json`: 0 common + 2 client mixins.
  - `er_compute_cleanup.mixins.json`: 0 common + 1 client mixin.
- **Global Loot Modifier (1):** `data/er_animations/loot_modifiers/somber_weapons.json` (registered via `data/neoforge/loot_modifiers/global_loot_modifiers.json`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| VFX entities (`entity-other`) | `er_animations:{beam,slash,spike,surge,vfx}` | `beam`, `slash`, `spike`, `surge`, `vfx`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `er_animations:{bleed_wound,burn,cursed,death_wound,destined_death,vulnerable}` | `bleed_wound`, `burn`, `cursed`, `death_wound`, `destined_death`, `vulnerable`. |
| Enchantments | `er_animations:{bloody,dark,destined_death,fiery,frenzy,frosty,gravity,holy,lightning,magic,poisonous,rally,refined,sharp,shirking,simple,velvet}` | 17 weapon-enhancement enchantments (`bloody`, `dark`, `destined_death`, `fiery`, `frenzy`, `frosty`, `gravity`, `holy`, `lightning`, `magic`, `poisonous`, `rally`, `refined`, `sharp`, `shirking`, etc.). |
| Skills | `er_animations:{claymore_thrust,colossal_thrust,greataxe_heavy,greatsword_heavy,katana_thrust,sword_thrust,tachi_heavy}` | 7 thrust/heavy weapon skills (`claymore_thrust`, `colossal_thrust`, `greataxe_heavy`, `greatsword_heavy`, `katana_thrust`, `sword_thrust`, `tachi_heavy`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Weapons & sheaths (1) | `er_animations:{alabaster_lords_sword,armaments_dagger,armaments_giant_crusher,armaments_great_epee,armaments_great_katana,armaments_mace,armaments_messmer_soldier_spear,armaments_milady,armaments_rapier,armaments_scythe,armaments_spear,armaments_sword_of_night,armaments_sword_of_night_and_flame,astora_colossal_greatsword,axe_of_godrick,banished_knights_greatsword,banished_knights_halberd,bastard_sword,black_knife,blasphemous_blade,bloodhounds_fang,bloody_helice,bolt_of_gransax,brick_hammer,broadsword,butchering_knife,carian_knights_sword,cathedral_knight_colossal_greatsword,claymore,cleanrot_knights_sword,crescent_moon_axe,cross_naginata,crystal_spear,dancers_enchanted_swords,dancers_enchanted_swords_reversed,dark_moon_greatsword,death_knights_longhaft_axe,death_knights_twin_axes,deaths_poker,dismounter,dragon_hunters_great_katana,dragon_kings_cragblade,earth_seeker,eclipse_shotel,eclipse_shotel_reversed,eleonoras_poleblade,estoc,falchion,falchion_reversed,falx}` | 148 weapons, Somber legendaries, paired/reversed variants, and sheaths; full stats in `epic-fight-bks-armaments.tsv`. |
| Weapons & sheaths (2) | `er_animations:{falx_reversed,fire_knights_greatsword,firelink_greatsword,flamberge,friedes_great_scythe,frozen_needle,gargoyles_black_halberd,gargoyles_blackblade,gargoyles_greatsword,glaive,godskin_stitcher,godslayers_greatsword,golden_halberd,golden_order_greatsword,great_stars,greataxe,greatsword,greatsword_of_solitude,grossmesser,grossmesser_reversed,guardians_swordspear,gundyrs_halberd,hand_axe,hand_of_malenia,handwraps,hefty_scimitar,highland_axe,hookclaws,icerind_hatchet,inseparable_sword,iron_ball,iron_cleaver,iron_greatsword,iron_spear,katana_sheath,knights_greatsword,large_club,lazuli_glintstone_sword,ledas_sword,leontiels_greatsword,long_sword,lordsworns_greatsword,lorians_greatsword,lothric_knight_colossal_greatsword,lothric_knight_sword,lothrics_holy_sword,malikeths_black_blade,marais_executioners_sword,mohgwyntms_sacred_spear,moonknight_greatsword}` | 148 weapons, Somber legendaries, paired/reversed variants, and sheaths; full stats in `epic-fight-bks-armaments.tsv`. |
| Weapons & sheaths (3) | `er_animations:{moonknight_greatsword_spectral,moonlight_greatsword,moonrithylls_knight_sword,morgotts_cursed_sword,nagakiba,nightrider_glaive,onyx_blade,ordoviss_greatsword,pata,perfumer_bottle_bleeding,perfumer_bottle_dark,perfumer_bottle_death,perfumer_bottle_fire,perfumer_bottle_frostbite,perfumer_bottle_lightning,perfumer_bottle_madness,perfumer_bottle_poison,perfumer_bottle_sleep,pike,pontiff_knight_great_scythe,radahns_greatsword,radahns_greatsword_lord,rakshasas_great_katana,reduvia,regalia_of_eochaid,ringed_knight_straight_sword,rivers_of_blood,royal_greatsword,sacred_relic_sword,scimitar,scimitar_reversed,short_spear,spear_of_the_impaler,splitleaf_greatsword,star_lined_sword,sword_of_light,treespear,troll_knights_colossal_sword,twin_princes_greatsword,twinblade,uchigatana,velvet_sword_of_st_trina,vyketms_war_spear,watchdogs_colossal_greatsword,wing_of_astel,wing_of_astel_reversed,winged_scythe,zweihander}` | 148 weapons, Somber legendaries, paired/reversed variants, and sheaths; full stats in `epic-fight-bks-armaments.tsv`. |

## Integrations

- **Required dependencies:** [epic-fight-mod](epic-fight-mod.md), [epic-fight-bks-weapon-skills](epic-fight-bks-weapon-skills.md), [epic-fight-bks-poise-stance](epic-fight-bks-poise-stance.md).
- **Exact-pin record:** [leylines-patches](leylines-patches.md) (`docs/mods/rules.md:53`).

## Needs a runtime test

- Confirm `somber_weapons.json` populates dungeon/boss chests properly and confirm the singular `tags/item/locked_weapon_skill.json` matches the leftover plural `tags/items/locked_weapon_skill.json`.
- Confirm `er_camera.mixins.json` works cleanly alongside Iris/Colorwheel/ParCool/Punchy.

## Evidence

- Jar metadata & data: `er_animations-6.1.1-neoforge.jar` (4 mixin JSONs — 33 common, 81 client; `data/er_animations/loot_modifiers/somber_weapons.json`; `data/er_animations/tags/items/locked_weapon_skill.json`).
- Configs: `.cache/mod-reference/server-config/er_animations-{common,ground-shatter,recipes}.toml`.
- Runtime data: `docs/mods/reference/data/epic-fight-bks-armaments.tsv` (183 rows).
