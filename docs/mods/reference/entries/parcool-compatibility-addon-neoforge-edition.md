+++
path = "mods/parcool-compatibility-addon-neoforge-edition.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data"]
checked = 2026-12-30
gaps = []
+++

# ParCool+ Compatibility++

ParCool+ Compatibility++ (`parcool_compat_addon`, `ParCool-CompatibilityAddon-1.21.1-3.4.3.3-1.2.1.jar`, `both` sides, LGPL-3.0 license, version `1.2.1`) provides animation and collision compatibility bridges between ParCool and other movement/rendering mods (`0` TSV rows, `0` configs, `0` lang keys).

## In this pack

- **Build:** `ParCool-CompatibilityAddon-1.21.1-3.4.3.3-1.2.1.jar` (`side = "both"`, `pack/mods/parcool-compatibility-addon-neoforge-edition.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.228,21.2)`, `minecraft` `[1.21.1,1.22)`, `parcool` `[3.4.3.3,)` (`BEFORE`, [parcool](parcool.md)). Optional: `sable` `[2.0.5,3)`, `bettercombat` `[2.3.2+1.21.1,)`, `carryon` `[2.2.4,)`, `playeranimator` `[2.0.4+1.21.1,)` ([playeranimator](playeranimator.md)), `entity_texture_features` `[7.0.13,)` ([entity-texture-features-fabric](entity-texture-features-fabric.md)), and `entity_model_features` `[3.0.17,)` ([entity-model-features](entity-model-features.md)). No access transformer and no nested JarJar libraries.
- **Mixins (`parcool_compat_addon.mixins.json`, `JAVA_21`):** `3` common (`sable.WorldUtilSableCollisionMixin`, `sable.CliffJumpSableMixin`, `sable.ClingReleaseSableMixin`), `5` client (`client.PlayerRendererFirstPersonStateMixin`, `client.LivingEntityRendererPlayerBaseStateMixin`, `client.PlayerModelEmfCompatMixin`, `client.PlayerModelAnimationCompositionMixin`, `client.AnimationApplierCompositionMixin`), `0` server.

## Integrations

- **Required dependency:** [parcool](parcool.md).
- **Optional targets installed in this pack:** [playeranimator](playeranimator.md), [entity-model-features](entity-model-features.md), and [entity-texture-features-fabric](entity-texture-features-fabric.md).

## Evidence

- `pack/mods/parcool-compatibility-addon-neoforge-edition.pw.toml` (`ParCool-CompatibilityAddon-1.21.1-3.4.3.3-1.2.1.jar`, sha1 `406c7ce9941a3b0057ff99d25c99abc14b6f7114`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `parcool_compat_addon.mixins.json`.
