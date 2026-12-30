+++
path = "mods/playeranimator.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# playerAnimator

playerAnimator (`playeranimator`, `player-animation-lib-forge-2.0.4+1.21.1.jar`, `both` sides, MIT, author `KosmX`) is a client-rendered player animation library providing layered keyframe/modifier animation playback and first-person arm/camera integration. It registers no items, blocks, entities, commands, assets, lang keys, or configs.

Required dependency: `minecraft` `[1.21,1.21.2)`.

## In this pack

- **Pack overrides:** None under `pack/` (no config file, KubeJS script, or quest references).
- **Generated configs:** None under `.cache/mod-reference/server-config/` or Prism `config/`.
- **Why it is installed:** Required by [create-wizardry](create-wizardry.md), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md), and [marvel-legacy](marvel-legacy.md), and used optionally by three additional mods (see Integrations).

### Problems found

- **Stale dependency claims in existing docs:** `docs/mods/content.md:61` states [epic-fight-mod](epic-fight-mod.md) requires `playerAnimator`, and `docs/installed/catalog.toml` says [parcool](parcool.md) and "climbable ropes" use it. In the installed jars, neither `epic-fight-21.17.3.1-mc1.21.1-neoforge.jar` nor `ParCool-1.21.1-4.0.2.0.jar` declares `playeranimator` in `META-INF/neoforge.mods.toml` (only [parcool-compatibility-addon-neoforge-edition](parcool-compatibility-addon-neoforge-edition.md) declares it as optional), and no climbable-ropes mod is installed.

## Technical behaviour

- **API surface (`dev.kosmx.playerAnim.*`):** Layered animation stacks (`api/layered/`), modifiers (`api/layered/modifier/`), first-person configuration (`api/firstPerson/`), Gson and OpenNBS animation codecs (`core/data/gson/`, `core/data/opennbs/`), and player animation registration helpers (`minecraftApi/`).
- **Mixins (`playerAnimator-common.mixins.json`, 0 common, 17 client, 0 server):**
  - Body/equipment rendering: `ArmorFeatureRendererMixin`, `BipedEntityModelMixin`, `CapeLayerMixin`, `ElytraLayerMixin`, `FeatureRendererMixin`, `HeldItemMixin`, `ModelPartMixin`, `PlayerEntityMixin`, `PlayerModelAccessor`, `PlayerModelMixin`, `PlayerRendererMixin`.
  - First-person rendering: `firstPerson.CameraAccessor`, `firstPerson.EntityRenderDispatcherMixin`, `firstPerson.ItemInHandRendererMixin`, `firstPerson.LevelRendererMixin`, `firstPerson.LivingEntityRendererMixin`.
  - Conditional bend mixin: `LivingEntityRenderRedirect_bendOnly` is gated by `MixinConfig` calling `Helper.isBendEnabled()` -> `HelperImpl.isBendyLibPresent()` (`LoadingModList.get().getModFileById("bendylib") != null`). `bendylib` is not installed in this pack, so 16 of the 17 mixins apply.
- **Access transformer (`META-INF/accesstransformer.cfg`):** `public-f net.minecraft.client.model.geom.ModelPart`.
- **Assets / data / lang:** None (`0` files).
- **Code footprint:** 98 decompiled Java files.

## Integrations

- **Required dependents (3):** [create-wizardry](create-wizardry.md) (`[2.0.0+1.21.1,)`), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md) (`[2.0.1+1.21.1,)`), and [marvel-legacy](marvel-legacy.md) (`[2.0.0,)`, which lists the `playeranimator` dependency block twice in its `neoforge.mods.toml`).
- **Optional dependents (3):** [kryzenth](kryzenth.md) (`[2.0,)`, `CLIENT`), `lr-tactical-1-21-1` (`[2.0.1,)`, `CLIENT`), and [parcool-compatibility-addon-neoforge-edition](parcool-compatibility-addon-neoforge-edition.md) (`[2.0.4+1.21.1,)`, `BOTH`).
- **Not installed:** `bendylib` (limb-bending redirect stays disabled).

## Needs a runtime test

- None.

## Evidence

- Pack entry: `pack/mods/playeranimator.pw.toml` (`player-animation-lib-forge-2.0.4+1.21.1.jar`, `sha1:05be8ddcc78532b9a5520c718edc6c971cd0057c`, CurseForge project `658587`, file `7389814`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `playerAnimator-common.mixins.json`.
- Decompiled source: `.cache/mod-reference/src/playeranimator/main/dev/kosmx/playerAnim/impl/mixin/MixinConfig.java`, `impl/Helper.java`, and `impl/neoforge/HelperImpl.java`.
- Cross-jar dependency scan: `META-INF/neoforge.mods.toml` across 678 installed jars, plus explicit checks of `epic-fight-21.17.3.1-mc1.21.1-neoforge.jar`, `ParCool-1.21.1-4.0.2.0.jar`, and Prism `mods/` for `bendylib`.
