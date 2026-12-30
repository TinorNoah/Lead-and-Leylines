+++
path = "mods/kotlin-for-forge.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Kotlin for Forge

Kotlin for Forge (`kotlinforforge`, `kotlinforforge-5.13.0-all.jar`, `both` sides, LGPL, author `thedarkcolour`) provides the NeoForge Kotlin language loader, helper extensions, and bundled Kotlin runtime libraries. It registers no items, blocks, entities, commands, mixins, assets, or configs.

## In this pack

- **Pack overrides:** None under `pack/` (no config file, KubeJS script, or quest references).
- **Generated configs:** None under `.cache/mod-reference/server-config/`.
- **Why it is installed:** Required language loader (`modLoader="kotlinforforge"`) or explicit dependency for multiple Kotlin-based mods listed under Integrations. Removing it prevents those mods from loading.
- **Duplicate bundled copy:** [fragmentum-neoforge](fragmentum-neoforge.md) (`fragmentum-5.6.0-1.21.1-neoforge.jar`) embeds an older JarJar copy (`META-INF/jarjar/kotlinforforge-neoforge-5.3.0-all.jar`). The standalone `5.13.0` jar provides the newer version.

## Technical behaviour

- **Outer archive:** `META-INF/MANIFEST.MF` marks `FMLModType: LIBRARY` and ships 11 nested JarJar archives (`META-INF/jarjar/metadata.json`), with no root `data/` or `assets/` files.
- **KFF modules (`5.13.0`):**
  - `thedarkcolour.kfflang-5.13.0.jar` (`FMLModType: LIBRARY`): registers `net.neoforged.neoforgespi.language.IModLanguageLoader` -> `thedarkcolour.kotlinforforge.neoforge.KotlinLanguageLoader` (and legacy Forge `IModLanguageProvider` -> `thedarkcolour.kotlinforforge.KotlinLanguageProvider`). Validates `@Mod` entrypoints and creates `KotlinModContainer` instances for Kotlin `object` / class mods.
  - `thedarkcolour.kfflib-5.13.0.jar` (`FMLModType: GAMELIBRARY`): Kotlin helpers and delegates for NeoForge/Forge (`DeferredHoldersKt`, `LazySidedDelegate`, `SidedGetterDelegate`, `PoseStackUtilKt`, `ProfilerUtilKt`, vector utilities, and `KotlinKt`).
  - `thedarkcolour.kffmod-5.13.0.jar`: defines mod ID `kotlinforforge` (`5.13.0`), declares `modLoader="kotlinforforge"`, `loaderVersion="[5,)"`, and required `minecraft` `[1.20.6,1.21.9)`. Its entrypoint `thedarkcolour.kotlinforforge.neoforge.test.KotlinForForge` logs `"Kotlin For Forge Enabled!"`.
- **Bundled JetBrains runtimes:** `kotlin-stdlib-2.4.21.jar`, `kotlin-stdlib-jdk7-2.4.21.jar`, `kotlin-stdlib-jdk8-2.4.21.jar`, `kotlin-reflect-2.4.21.jar`, `kotlinx-coroutines-core-jvm-1.11.0.jar`, `kotlinx-coroutines-jdk8-1.11.0.jar`, `kotlinx-serialization-core-jvm-1.13.0.jar`, and `kotlinx-serialization-json-jvm-1.13.0.jar`.
- **Mixins / access transformers / lang:** None (`0` mixins, `0` lang keys).

## Integrations

- **Mods using `modLoader = "kotlinforforge"` (9):** [aaron](aaron.md), [ae-additions-extra-cells-2-fork](ae-additions-extra-cells-2-fork.md), [ae2-mega-things](ae2-mega-things.md), [applied-create](applied-create.md), [betterp2p](betterp2p.md), [create-enchantable-machinery](create-enchantable-machinery.md), [create-ultimine](create-ultimine.md), [excessive-utilities](excessive-utilities.md), and [superb-warfare](superb-warfare.md).
- **Mods declaring a `[[dependencies.*]]` entry on `kotlinforforge` (7 active):** [aaron](aaron.md) (`[5.12.0,)`), [ae2-mega-things](ae2-mega-things.md) (`[5.6.0,)`), [applied-create](applied-create.md) (`[5,)`), [betterp2p](betterp2p.md) (`[5,)`), [excessive-utilities](excessive-utilities.md) (`[5.12.0,6.0.0)`), [fzzy-config](fzzy-config.md) (`[5.3.0,)`), and [tempad](tempad.md) (`[5.3.0,)`).
- **Commented-out dependency:** `observable` (`observable-5.4.4.jar`) comments out its `[[dependencies.observable]]` block for `kotlinforforge` in `META-INF/neoforge.mods.toml` despite `docs/mods/utility.md` listing it as a dependency.
- **Bundled copy:** [fragmentum-neoforge](fragmentum-neoforge.md) embeds `kotlinforforge-neoforge-5.3.0-all.jar` via JarJar.

## Needs a runtime test

- None.

## Evidence

- Pack entry: `pack/mods/kotlin-for-forge.pw.toml` (`kotlinforforge-5.13.0-all.jar`, `sha1:b1d5563f4e3db9ec4a4a2b371560aa171d6de237`, CurseForge project `351264`, file `9641139`).
- Jar metadata: `META-INF/MANIFEST.MF`, `META-INF/jarjar/metadata.json`, and nested `thedarkcolour.kffmod-5.13.0.jar` (`META-INF/neoforge.mods.toml`, `META-INF/mods.toml`), `thedarkcolour.kfflang-5.13.0.jar` (`META-INF/services/net.neoforged.neoforgespi.language.IModLanguageLoader`, `IModLanguageProvider`), `thedarkcolour.kfflib-5.13.0.jar` (`META-INF/MANIFEST.MF`).
- Decompiled source: `.cache/mod-reference/src/kotlin-for-forge/nested-thedarkcolour.kfflang-5.13.0/thedarkcolour/kotlinforforge/neoforge/KotlinLanguageLoader.java` and `nested-thedarkcolour.kffmod-5.13.0/thedarkcolour/kotlinforforge/neoforge/test/KotlinForForge.java`.
- Cross-jar dependency scan: `META-INF/neoforge.mods.toml` across 678 installed jars, plus `fragmentum-5.6.0-1.21.1-neoforge.jar` (`META-INF/jarjar/metadata.json`) and `observable-5.4.4.jar` (`META-INF/neoforge.mods.toml`).
