+++
path = "mods/epicfightcurioscompat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data"]
checked = 2026-12-30
gaps = []
+++

# Epic Fight: Curios Compat 4.0

Epic Fight: Curios Compat 4.0 (`epicfight_curios_compat`, `EpicFight x Curios Compat [NeoForge] 4.0.jar`, `client` side, Apache-2.0 license, author `Unitei`, credits `ContourLab 2019-2026`) renders Curios slots, bone-synced Artifacts/Relics/Reliquified Artifacts, and compatible backpacks/elytra/toolbelts while Epic Fight animations are active (`0` TSV rows, `0` configs).

## In this pack

- **Build:** `EpicFight x Curios Compat [NeoForge] 4.0.jar` (`side = "client"`, `pack/mods/epicfightcurioscompat.pw.toml`).
- **Pack rules & docs:** Explicitly `client`-only in `docs/mods/rules.md:61` (loads client classes on servers); matches `docs/mods/content.md:61`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.222,)`, `minecraft` `[1.21.1]`, `curios` `[9.5.1,)` (`AFTER`, `CLIENT`, [curios](curios.md)), and `epicfight` `[21.17.3.1,)` (`AFTER`, `CLIENT`, [epic-fight-mod](epic-fight-mod.md)). No access transformer and no nested JarJar libraries.
- **Mixins (`JAVA_21`, `6` configs, `12` client mixins total, refmap `epicfight_curios_compat.refmap.json`):**
  - `epicfight_curios_compat.mixins.json` (`required = true`, `defaultRequire = 1`, `3` client): `EntityCrouchGateMixin`, `HumanoidCurioPoseMixin`, `LocalPlayerCrouchGateMixin`.
  - `epicfight_curios_compat.backpacked.mixins.json` (`required = false`, `defaultRequire = 0`, `1` client): `BackpackLayerMixin`.
  - `epicfight_curios_compat.elytra.mixins.json` (`required = false`, `defaultRequire = 0`, `4` client): `ElytraLayerMixin`, `EntityRendererMapAccessor`, `LivingRendererLayersAccessor`, `PatchedElytraLayerMixin`.
  - `epicfight_curios_compat.modularbackpacks.mixins.json` (`required = false`, `defaultRequire = 0`, `1` client): `ModularBackpackModelMixin`.
  - `epicfight_curios_compat.toolbelt.mixins.json` (`required = false`, `defaultRequire = 0`, `1` client): `ToolBeltLayerMixin`.
  - `epicfight_curios_compat.wornlayers.mixins.json` (`required = false`, `defaultRequire = 0`, `2` client): `BeansBackFeatureMixin`, `BackSlotLayerMixin`.
- **Data footprint:** `5` files under `epicfight_curios_compat/curios/`, `2` under `data/curios/tags/item/`, and `26` legacy 1.20.x files under `data/curios/tags/items/`.

## Integrations

- **Required dependencies:** [curios](curios.md) and [epic-fight-mod](epic-fight-mod.md).

## Evidence

- `pack/mods/epicfightcurioscompat.pw.toml` (`EpicFight x Curios Compat [NeoForge] 4.0.jar`, sha1 `be6647c9679e4d367aea8e5cc39a103eaf1049ad`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, all `6` `epicfight_curios_compat*.mixins.json` files.
- `docs/mods/rules.md:61`, `docs/mods/content.md:61`.
