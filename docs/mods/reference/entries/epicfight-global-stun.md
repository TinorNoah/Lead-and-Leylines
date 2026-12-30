+++
path = "mods/epicfight-global-stun.pw.toml"
kind = "library"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# epicfight global stun

epicfight global stun (`epicfight_globalstun`, `epicfight_globalstun-neoforge-1.21.1-1.5.jar`, `both` sides, All Rights Reserved) provides a shared Epic Fight stun-rule and attack-goal-tracking library used by compat mods such as Cataclysm epicfight stun compat (`0` TSV rows).

## In this pack

- **Build:** `epicfight_globalstun-neoforge-1.21.1-1.5.jar` (`side = "both"`, `pack/mods/epicfight-global-stun.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `epicfight_globalstun-common.toml`.

## Technical behaviour

- **Undeclared dependency (`META-INF/neoforge.mods.toml`):** Declares only `neoforge` `[21,)` and `minecraft` `[1.21.1,1.22)` (with blank authors/description and template `example.invalid` placeholder URLs), omitting `epicfight` despite mixing directly into Epic Fight classes. No access transformer and no nested JarJar libraries.
- **Mixins (`epicfight_globalstun.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `4` common (`MixinDodgeSkill`, `MixinEFNDodgeSkill_Step`, `LivingEntityAttackGoalMixin`, `MobAttackGoalTrackerMixin`), `1` client (`ControlEngineMixin`), `0` server.
- **Runtime config defaults (`epicfight_globalstun-common.toml`):**
  - `[general]`: `mode = "WHITELIST"`, `disable_guard_while_grabbed = true`, `allow_underwater_step = true`.
  - Empty rule and exclude lists under `[long_stun]`, `[knockdown_stun]`, `[neutralize_stun]`, and `[short_stun]`.

## Integrations

- **Targets:** [epic-fight-mod](epic-fight-mod.md).
- **Used by:** [cataclysm-epicfight-stun-compat](cataclysm-epicfight-stun-compat.md) (`AttackGoalTrackerRegistry`).

## Evidence

- `pack/mods/epicfight-global-stun.pw.toml` (`epicfight_globalstun-neoforge-1.21.1-1.5.jar`, sha1 `6a37f9c1486ced1503fde0495f44142b3c707603`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `epicfight_globalstun.mixins.json`.
- Runtime config `epicfight_globalstun-common.toml`.
