+++
path = "mods/cataclysm-epicfight-stun-compat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data", "config"]
checked = 2026-12-29
gaps = []
+++

# Cataclysm epicfight stun compat

Cataclysm epicfight stun compat (`cataclysm_epicfight_stun_compat`, `cataclysm_epicfight_stun_compat-1.1.jar`, `both` sides, All Rights Reserved) maps L_Ender's Cataclysm boss attacks to Epic Fight hit-stun types, registers Maledictus combat-goal tracking with Epic Fight Global Stun, and adds block-protection and nerf toggles for The Leviathan and The Harbinger (`0` TSV rows).

## In this pack

- **Build:** `cataclysm_epicfight_stun_compat-1.1.jar` (`side = "both"`, `pack/mods/cataclysm-epicfight-stun-compat.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `cataclysm_epicfight_stun_compat-common.toml`.
- **Default boss nerfs & block protection:** Out of the box, `[leviathan].nerf = true`, `[harbinger].nerf = true`, `[stun_effect].unable_to_act_while_stunned = true`, and `[ets].block_protection = true` (prevents The Leviathan and The Harbinger from destroying blocks).

## Technical behaviour

- **Undeclared hard dependencies (`META-INF/neoforge.mods.toml`):** Declares only `neoforge` `[21,)` and `minecraft` `[1.21.1,1.22)` (and retains commented `example.invalid` placeholder URLs), yet directly imports L_Ender's Cataclysm ([lendercataclysm](lendercataclysm.md)), Epic Fight ([epic-fight-mod](epic-fight-mod.md)), and Epic Fight Global Stun ([epicfight-global-stun](epicfight-global-stun.md) — `AttackGoalTrackerRegistry`). No access transformer and no nested JarJar libraries.
- **Mixins (`cataclysm_epicfight_stun_compat.mixins.json`, `JAVA_21`, `defaultRequire = 1`):**
  - Common (`13`): `leviathan.AbyssOrbTimedExplosionMixin`, `leviathan.LeviathanTailWhipsCooldownMixin`, `leviathan.LeviathanRushAttackMixin`, `leviathan.LeviathanEntityMixin`, `leviathan.LeviathanAttackGoalMixin`, `leviathan.LeviathanBlockProtectionMixin`, `leviathan.LeviathanTongueNoGriefingMixin`, `leviathan.PortalAbyssBlastMixin`, `leviathan.AbyssBlastMixin`, `harbinger.HarbingerHeightFixMixin`, `harbinger.HarbingerMissileFixMixin`, `harbinger.HarbingerBlockProtectionMixin`, `harbinger.HarbingerDeathLaserGoalMixin`.
  - Client (`2`): `client.fix.EpicGrabbingFixer`, `client.fix.GrabbedEntityRenderMixin`.
- **Runtime config defaults (`cataclysm_epicfight_stun_compat-common.toml`):**
  - `[ignis]`: `melee_attack = true`, `fire_ball = true`.
  - `[scylla]`: `melee_attack = true`, `ceraunus = true`, `wave = true`, `projectile = true`.
  - `[maledictus]`: `15` per-attack stun mappings (`swing_stun = "SHORT"`, `halberd_swing_stun = "LONG"`, `combo_stun = "SHORT"`, `spin_slashes_stun = "SHORT"`, `uppercut_stun = "SHORT"`, `charge_stun = "KNOCKDOWN"`, `flying_smash_stun = "KNOCKDOWN"`, `flying_halberd_smash_stun = "KNOCKDOWN"`, `radagon_slam_stun = "KNOCKDOWN"`, `mass_effect_stun = "KNOCKDOWN"`, `grab_hit_stun = "HOLD"`, `grab_finish_neutralize = true`, `grab_finish_neutralize_time = 1.5`, `projectile_stun = "SHORT"`, `phantom_halberd_stun = "NONE"`).
  - `[leviathan]`: `nerf = true`, `melee_attack = true`, `abyssal_blast = true`, `abyss_orb = true`.
  - `[harbinger]`: `nerf = true`, `melee_attack = true`, `projectile = true`, `death_laser = true`.
  - `[netherite_monstorosity]` *(upstream spelling typo)*: `melee_attack = true`, `projectile = true`.
  - `[ancient_remnant]`: `melee_attack = true`, `sandstorm = true`, `projectile = true`.
  - `[ender_guardian]`: `melee_attack = true`, `void_rune = true`, `ets = true`.
  - `[stun_effect]`: `unable_to_act_while_stunned = true`.
  - `[ets]`: `block_protection = true`.

## Integrations

- **Bridges (undeclared in metadata):** [lendercataclysm](lendercataclysm.md), [epic-fight-mod](epic-fight-mod.md), [epicfight-global-stun](epicfight-global-stun.md).

## Evidence

- `pack/mods/cataclysm-epicfight-stun-compat.pw.toml` (`cataclysm_epicfight_stun_compat-1.1.jar`, sha1 `fa50ef01fe897e1471041d483102142e5b36e68a`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `cataclysm_epicfight_stun_compat.mixins.json`.
- Decompiled source (`32` files): `CataclysmCompatConfig.java`, `MaledictusGoalProfiles.java`, `EpicGrabbingFixer.java`, `GrabbedEntityRenderMixin.java`.
- Runtime config `cataclysm_epicfight_stun_compat-common.toml`.
