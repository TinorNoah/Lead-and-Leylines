+++
path = "mods/balm.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Balm

Balm (`balm`, `balm-neoforge-1.21.1-21.0.68.jar`, `both` sides, All Rights Reserved, author `BlayTheNinth`) is the shared abstraction layer required by TwelveIterations / BlayTheNinth mods (`0` TSV rows, `8` data files, `6` asset files, `36` lang keys, `454` main decompiled source files).

## In this pack

- **Build:** `balm-neoforge-1.21.1-21.0.68.jar` (`sha1:be8a1146d9d551edb115096c3045711360775fb0`, CurseForge `531761` / file `10032224`, `side = "both"`, `pack/mods/balm.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "balm"`, `version = "21.0.68"`, `pack_format = 18` (`"Balm"`).
- **Dependencies:** Requires `neoforge` (`[21.0.82-beta,)`, `BOTH`) and `minecraft` (`[1.21.1,)`, `BOTH`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `net.blay09.mods:kuma-api-neoforge` `21.0.8+1.21` (`kuma_api`, `24` decompiled files).
- **Mixins (`9` common, `10` client, `0` server across `2` configs, also declared in `MANIFEST.MF` `MixinConfigs`, `defaultRequire = 1`):**
  - `balm.mixins.json` (`JAVA_17`): common `ChunkMapAccessor`, `TrackedEntityAccessor`; client `ModelBakeryAccessor`.
  - `balm.neoforge.mixins.json` (`JAVA_21`): common `CropBlockMixin`, `StemBlockMixin`, `ReloadableServerResourcesMixin`, `SlotAccessor`, `MinecraftServerMixin`, `EntityMixin`, `PlayerListMixin`; client `AbstractContainerScreenAccessor`, `CheckboxAccessor`, `ImageButtonAccessor`, `KeyMappingAccessor`, `MouseHandlerAccessor`, `ScreenAccessor`, `ModelBakeryMixin`, `OptionsScreenMixin`, `MinecraftMixin`.
- **Jar data (`8` files):** `data/balm/loot_modifiers/loot_modifiers.json`, `data/balm/neoforge/biome_modifier/balm.json`, `data/neoforge/loot_modifiers/global_loot_modifiers.json`, and `5` common item tags (`eggs`, `nuggets`, `stones`, `nuggets/gold`, `nuggets/iron`).
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Bundles `kuma_api` for cross-platform keybinding registration alongside Balm's event, networking, config, and tag wrappers.

## Integrations

- **Used by:** [Waystones](waystones.md), [Crafting Tweaks](crafting-tweaks.md), [Default Options](default-options.md), `trashslot`, `clienttweaks`, and `inventoryessentials`.

## Evidence

- `pack/mods/balm.pw.toml` (`balm-neoforge-1.21.1-21.0.68.jar`, sha1 `be8a1146d9d551edb115096c3045711360775fb0`, CurseForge `531761` / `10032224`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `META-INF/jarjar/metadata.json`, `balm.mixins.json`, and `balm.neoforge.mixins.json`.
