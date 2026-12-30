+++
path = "mods/neo-forge-epic-fight-x-irons-spells-enhanced.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# Epic Fight x Iron's Spells: Enhanced Animations community port

Epic Fight x Iron's Spells: Enhanced Animations (`efiscompat`, `efiscompat-2.6.0-neoforge-1.21.1-port.jar`, `both` sides, GNU GPLv3 license, author `Yukami`) maps Iron's Spellbooks casting animations onto Epic Fight rigs and coordinates spell cancellation/cooldowns with guarding and dodging (`0` TSV rows).

## In this pack

- **Build:** `efiscompat-2.6.0-neoforge-1.21.1-port.jar` (`side = "both"`, `pack/mods/neo-forge-epic-fight-x-irons-spells-enhanced.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `efiscompat.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.219,)`, `minecraft` `[1.21.1]`, `epicfight` `[0,)` (`AFTER`, [epic-fight-mod](epic-fight-mod.md)), and `irons_spellbooks` `[0,)` (`AFTER`, [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md)). Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`mixins.epicironcompat.json`, `JAVA_17`):** `6` common (`MixinCancelAnimation`, `MixinComboBasicAttack`, `MixinDodge`, `MixinGuard`, `MixinOnSpellFinish`, `MixinSkillExecution`), `2` client (`MixinRenderItemBase`, `MixinPlayerAnimatorCompat`), `0` server.
- **Data:** `97` spell animation mapping files under `data/efiscompat/spell_animations/`.
- **Runtime config defaults (`efiscompat.toml`):** `["General Settings"]`: `staffWeapon` (10 default Iron's Spellbooks staves/weapons: `blood_staff`, `ice_staff`, `graybeard_staff`, `artificer_cane`, `lightning_rod`, `magehunter`, `keeper_flamberge`, `spellbreaker`, `amethyst_rapier`, `hither_thither_wand`), `hideTwoHandedItems = true`, `hideOffHandItems = true`, `castingDelay = 0.0`, `EnableSkillCooldownOnGuard = true`, `EnableDodgeCancelling = true`, `EnableSkillCooldownOnDodge = true`.

## Integrations

- **Required dependencies:** [epic-fight-mod](epic-fight-mod.md) and [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md).

## Evidence

- `pack/mods/neo-forge-epic-fight-x-irons-spells-enhanced.pw.toml` (`efiscompat-2.6.0-neoforge-1.21.1-port.jar`, sha1 `4bf6f28d5052c8e01593e121887fc88a0bbc8fd2`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `mixins.epicironcompat.json`, `META-INF/accesstransformer.cfg`.
- Runtime config `efiscompat.toml`.
