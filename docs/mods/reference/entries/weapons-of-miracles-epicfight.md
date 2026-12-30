+++
path = "mods/weapons-of-miracles-epicfight.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Weapons of Miracles - epic fight

Weapons of Miracles (`wom`, `WeaponsOfMiracles-2.0.178.jar`, `both` sides) adds stylized Epic Fight weapons, movesets, 64 combat skills, 1 enchantment (`invigoration`), 5 combat mobs (`evil_skeleton`, `hollow`, `lupus_rex`, `lycanth`, `saulomonk`), and 2 helper entities. It registers 139 TSV IDs: 1 enchantment, 7 living entities, 3 `entity-other` projectiles/effects, 64 items, and 64 skills.

Required dependency: `epicfight`.

## In this pack

- **No KubeJS or datapack gameplay overrides:** Uses default config and no Armageddon gear locks. Easy NPC Bastion Zero presets (`warden_kael`, `commander_vance`, `pell`) reference `wom` items visually, and `bks_weapon_arts-skills.toml` explicitly excludes several `wom` skills (`lunar_eclipse`, `orbital_beam`, `rechargement`, etc.) from mana scroll conversion.
- **Common config (`.cache/mod-reference/server-config/wom.toml`):** `spawnStrongerMobs = false`, `strongerMobsDropEmeralds = false`, `strongerMobsMoreEXP = false`, `skeletonMoreMelee = 50`.
- **Empty `obtain` items (24 in TSV):** 5 spawn eggs (`evil_skeleton`, `hollow`, `lupus_rex`, `lycanth`, `saulomonk`), mob/visual weapon and prop items (`blackstar`, `claw`, `evil_tachi`, `fur`, `gesetz_{aura,handle}`, `herrscher_aura`, `hollow_longsword`, `moonless_handle`, `satsujin_sheath`, `solar_obscuridad`), `eternal_fire_arcane`, `nova`, `orbit`, 3 bracelets (`celerity`, `demon`, `obsidian`), and 2 masks (`cursed_mask`, `unholy_cursed_mask`).

### Problems found

- **No Armageddon gear locks:** None of the 64 weapons/artifacts are tagged in `armageddon_gear_tags.js`.

## Technical behaviour

- **Mixin (`mixins.wom.json`, `JAVA_21`):** 1 common mixin (`MixinClientboundSetEntityMotionPacket`), 0 client mixins.
- **Data payload:** Ships `59` `skill_parameters`, `29` `capabilities`, `37` recipes, `7` `epicskills`, `6` biome modifiers, and `7` files under `data/minecraft/` (tags).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Combat mobs | `wom:{evil_skeleton,hollow,lupus_rex,lycanth,saulomonk}` | Base HP from Java: `saulomonk` (`120.0`), `lupus_rex` (`100.0`, scaled on spawn), `evil_skeleton` (`80.0`), `lycanth` (`60.0` / `120.0`), `hollow` (`40.0`). |
| Helper entities | `wom:{ender_hand,targeting_helper}` | Summoned/targeting helper entities. |
| Projectiles & VFX (`entity-other`) | `wom:{antitheus_darkness,enderblast,napoleon_bullet}` | `antitheus_darkness`, `enderblast`, `napoleon_bullet`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Enchantment | `wom:invigoration` | Stamina/invigoration enchantment. |
| Skills (1) | `wom:{adrenaline,agony_plunge,all_eyes_on_me,all_eyes_on_you,aqua_maneuvre,arrow_tenacity,avatar_of_might,back_and_forth,bull_charge,buster_parade,charybdis,counter_attack,critical_knowledge,dancing_blade,demon_mark_passive,demonic_ascension,dodge_master,dopamine,ender_blast,ender_fusion,ender_obscuris,ender_step,evil_tachi_passive,flash_mutilation,heart_shield,herrscher_passive,inner_growth,latent_retribution,lethal_focus,lunar_echo_passive,lunar_eclipse,lunatic_vivacity,manipulator,meditation,mindset,napoleon_passive,natural_sprinter,orbital_beam,pain_anticipation,perfect_bulwark,plunder_perdition,precise_roll,proximity_exploiter,punishment_kick,rechargement,regierung,ruine_passive,sakura_state}` | 64 Epic Fight skills and weapon innates; full data in `weapons-of-miracles-epicfight.tsv`. |
| Skills (2) | `wom:{satsujin_passive,shadow_step,shooting_style,shulker_cloak,solar_arcano,solar_passive,soul_protection,spider_techniques,time_travel,torment_passive,true_berserk,unbreakable,unbreakable_passive,vampirize,vengeful_parry,voodoo_magic}` | 64 Epic Fight skills and weapon innates; full data in `weapons-of-miracles-epicfight.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Weapons, bracelets, masks & misc (1) | `wom:{agony,antitheus,blackstar,celerity_bracelet,claw,cursed_mask,demon_bracelet,demon_seal,diamond_armbracelet,diamond_crown,diamond_greataxe,diamond_legbottomseal,diamond_legtopseal,diamond_staff,emerald_anklebracelet,emerald_chakra,emerald_earrings,emerald_tasset,ender_blaster,eternal_fire_arcane,evil_skeleton_spawn_egg,evil_tachi,fur,gesetz,gesetz_aura,gesetz_handle,golden_chrono,golden_greataxe,golden_kit,golden_mokassin,golden_monocle,golden_staff,herrscher,herrscher_aura,hollow_longsword,hollow_spawn_egg,iron_greataxe,iron_staff,jabberwocky,lupus_rex_spawn_egg,lycanth_spawn_egg,moonless,moonless_handle,napoleon,netherite_belt,netherite_chains,netherite_greataxe,netherite_manicle}` | 64 items including weapons, sheaths/handles/auras, bracelets, masks, and spawn eggs; full stats in `weapons-of-miracles-epicfight.tsv`. |
| Weapons, bracelets, masks & misc (2) | `wom:{netherite_mask,netherite_staff,nova,obsidian_bracelet,orbit,overly_large_cylinder,ruine,satsujin,satsujin_sheath,saulomonk_spawn_egg,solar,solar_obscuridad,stone_staff,tormented_mind,unholy_cursed_mask,wooden_staff}` | 64 items including weapons, sheaths/handles/auras, bracelets, masks, and spawn eggs; full stats in `weapons-of-miracles-epicfight.tsv`. |

## Integrations

- **Required dependency:** [epic-fight-mod](epic-fight-mod.md).
- **Connected pack mod:** [epic-fight-bks-weapon-skills](epic-fight-bks-weapon-skills.md) (`bks_weapon_arts-skills.toml` excludes selected `wom` skills).

## Needs a runtime test

- Confirm whether `evil_tachi`, `hollow_longsword`, `cursed_mask`, and `solar_obscuridad` drop in Java from WoM mobs or are creative/visual-only.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/weapons-of-miracles-epicfight/main/reascer/wom/`: `world/entity/mob/{EvilSkeleton,Hollow,Lycanth,Saulomonk,LupusRex}.java`, `world/item/WOMArmorMaterials.java:24,96-97`.
- Jar metadata: `WeaponsOfMiracles-2.0.178.jar` (`mixins.wom.json`).
- Config: `.cache/mod-reference/server-config/wom.toml`.
- Runtime data: `docs/mods/reference/data/weapons-of-miracles-epicfight.tsv` (139 rows).
