+++
path = "mods/tacz-bandits.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# TACZ Bandits

TACZ Bandits (`tacz_bandits`, `tacz_bandits-1.3.jar`, `both` sides) adds gun-wielding hostile bandit mobs armed with TaCZ firearms and attachments across the Overworld. It registers 2 TSV IDs: 1 entity (`tacz_bandits:bandit`) and 1 spawn egg (`tacz_bandits:bandit_spawn_egg`).

Required dependency: `tacz`. Bundled JarJar libraries: none.

## In this pack

- **Spawn throttling (`pack/config/incontrol/spawn.json:19-29`):** Halves Overworld `tacz_bandits` spawns within `800` blocks of world spawn (`random: 0.5`, `result: "deny"`).
- **Pack config (`pack/config/tacz_bandits-common.toml`)** overrides the generated defaults in `.cache/mod-reference/server-config/tacz_bandits-common.toml`:
  - **Overrides set by pack:** `canBreakGlass = false` (disables deliberate glass breaking in `performShoot`) and `weaponDropChance = 0.0` (disables ordinary weapon drops; Variant 3 RPG bandits bypass this via hardcoded drops).
  - **Remaining defaults:** `spawnChance = 1.0` (multiplier on biome modifier weight `3`, group `1–2`, across `#minecraft:is_overworld` — `295` biomes in runtime TSV; plus optional `wasteland_reborn` modifier), `hostileToMobs = true` (targets non-bandit `Monster` entities and `IronGolem`s in addition to players), `canOpenDoors = true`, `weaponAttachmentChance = 0.3`.
- **Empty `obtain` items (1 in TSV):** `tacz_bandits:bandit_spawn_egg` (creative-only `DeferredSpawnEggItem`).

### Problems found

- **No lang file (0 keys):** Displays raw translation keys (`entity.tacz_bandits.bandit`, `item.tacz_bandits.bandit_spawn_egg`).
- **Missing spawn egg model (`docs/mods/known-client-asset-issues.md:38`):** Client logs missing model for `tacz_bandits:item/bandit_spawn_egg`.
- **Very high XP reward:** `BanditEntity` sets `this.xpReward = 250` (`BanditEntity.java:78`), far above standard Overworld hostile mobs.
- **Variant 3 ignores `weaponDropChance = 0.0`:** Hardcoded `1%` `tacz:rpg7` and `5%` `1–3` `tacz:rpg_rocket` drops remain active (`BanditEntity.java:319-334`).
- **Door opening still enabled:** `canOpenDoors = true` in defaults (`pack/config/tacz_bandits-common.toml` only overrides `canBreakGlass = false` and `weaponDropChance = 0.0`).
- **RPG bandits bypass LOS checks:** `hasLineOfSight` and `canSeeOrGlass` unconditionally return `true` when holding an RPG (`BanditEntity.java:225-240`); `performShoot` only aborts if a non-glass block is within `3` blocks directly in front of the muzzle.

## Technical behaviour

- **Mixins:** None.
- **Attributes & AI (`BanditEntity.java`):** Base monster attributes `40` HP, `0.25` speed, `64` follow range, `3` melee damage, `xpReward = 250`. On `finalizeSpawn`, rolls 5 variants (`VARIANT` synched int):
  - **Variants 0/1 (84%):** `40` HP, random weapon from `ak47`, `m4a1`, `deagle`, `deagle_golden`, `vector45`, `hk_mp5a5`, `db_long`.
  - **Variant 4 — Sniper (10%):** `30` HP, `80` follow range, random weapon from `m700`, `kar98k`, `sks`; base shot delay `40` ticks (+0–1); rolls scope + muzzle attachments on `weaponAttachmentChance`.
  - **Variant 2 — Heavy (5%):** `50` HP, `rpk` (fallback `m249`); base shot delay `3` ticks (+0–1).
  - **Variant 3 — RPG (1%):** `40` HP, `rpg7`; base shot delay `80` ticks (+0–1); ignores `weaponDropChance` and instead drops `rpg7` at `1%` and 1–3 `rpg_rocket` at `5%`.
- **Infinite ammo:** `performShoot` refills the held gun's magazine to full and sets `bulletInBarrel = true` on every shot (`BanditEntity.java:280-285`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entities | `tacz_bandits:bandit` | 30–50 HP (variant-dependent; base `40`), `3` melee dmg, `250` XP. Spawns in `#minecraft:is_overworld` (`295` biomes in TSV, weight `3`, `1–2`); halved within `800` blocks of spawn by In Control. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Spawn eggs | `tacz_bandits:bandit_spawn_egg` | Creative-only spawn egg; missing client model; raw lang key. |

## Integrations

- **Required dependency:** [timeless-and-classics-zero](timeless-and-classics-zero.md) (all bandit guns, ammo, and attachments use `tacz` IDs).
- **Optional biome modifier:** `wasteland_reborn` (conditional on `neoforge:mod_loaded`; adds 4 wasteland biomes).
- **Pack spawn control:** [in-control](in-control.md) (`pack/config/incontrol/spawn.json:19-29`).

## Needs a runtime test

- Confirm `tacz_bandits:bandit` does not cause excessive block damage or unfair deaths from RPG bandits firing through walls/glass (`hasLineOfSight` returns `true`).
- Verify `xpReward = 250` feels balanced against other Overworld mobs.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/tacz-bandits/main/`: `TACZBanditsMod.java`, `entity/BanditEntity.java`.
- Jar data: `tacz_bandits-1.3.jar` (`data/tacz_bandits/neoforge/biome_modifier/spawn_bandits{,_wasteland}.json`, `data/tacz_bandits/tags/worldgen/biome/bandit_spawn_biomes.json`).
- Pack files: `pack/config/tacz_bandits-common.toml`, `pack/config/incontrol/spawn.json:19-29`, `docs/mods/known-client-asset-issues.md:38`.
- Configs: `.cache/mod-reference/server-config/tacz_bandits-common.toml`.
- Runtime data: `docs/mods/reference/data/tacz-bandits.tsv` (2 rows).
