+++
path = "mods/resourceful-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src"]
checked = 2026-12-30
gaps = []
+++

# Resourceful Lib

Resourceful Lib (`resourcefullib`, `resourcefullib-neoforge-1.21-3.0.12.jar`, `both` sides, MIT license, authors `ThatGravyBoat, Epic_Oreo`) is Team Resourceful's shared NeoForge library for networking, registries, codecs, fluid helpers, UI/menu utilities, custom block outline highlights, and embedded pack registration. It registers no blocks, items, entities, recipes, or config files (`0` TSV rows; `0` lang keys); players encounter it directly only through custom block selection outlines on dependent mods and the `/rlib info` client command.

Required dependencies: `neoforge` `[21.0.0-beta,)`, `minecraft` `[1.21,)`. Bundled JarJar libraries: `com.teamresourceful:bytecodecs:1.1.2` (`META-INF/jars/bytecodecs-1.1.2.jar`) and `com.teamresourceful:yabn:1.0.3` (`META-INF/jars/yabn-1.0.3.jar`).

## In this pack

- **No pack overrides or configs:** `rg` finds no references to `resourcefullib` under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`. The runtime file `config/resourceful-config-web.json` belongs to the separate mod `resourcefulconfig` (`resourcefulconfig-neoforge-1.21-3.0.11.jar`), not Resourceful Lib.
- **What breaks without it:** [chipped](chipped.md), [handcrafted](handcrafted.md), [tempad](tempad.md), and `endermanoverhaul` (`mods/enderman-overhaul.pw.toml`) all declare `resourcefullib` as a required dependency on both sides, so NeoForge refuses to load without it. In addition, `creeperoverhaul` (`mods/creeper-overhaul.pw.toml`) directly imports `com.teamresourceful.resourcefullib` across 18 classes.
- **Player-visible features in use:** Custom block outline JSONs under `assets/<mod>/resourcefullib/highlights/` are shipped by [chipped](chipped.md) (`7` block files + `7` shape files) and [handcrafted](handcrafted.md) (`177` block files).

### Problems found

- **Doc drift for Variants&Ventures:** `docs/installed/catalog.toml:1344` and `docs/mods/deferred.md:162` state that Variants&Ventures uses Resourceful Lib. In `variantsandventures-neoforge-1.0.31-mc1.21.1.jar`, `META-INF/neoforge.mods.toml` lists only `neoforge`, `minecraft`, and optional client `yet_another_config_lib_v3`, with zero file or bytecode references to `resourcefullib`.
- **Undeclared hard dependency in Creeper Overhaul:** `CreeperOverhaul-neoforge-1.21.1-4.0.6.jar` (`META-INF/neoforge.mods.toml`) lists `geckolib`, `resourcefulconfig`, `neoforge`, and `minecraft`, omitting `resourcefullib`, even though 18 of its classes reference `com.teamresourceful.resourcefullib` (including `Creepers`, `CreepersClient`, `Network`, `Packet`, `ResourcefulCreativeModeTab`, `CloseablePoseStack`, `CloseableScissorStack`, `RenderUtils`, `ScreenUtils`, and `Constants`). `resourcefulconfig` does not declare a dependency on `resourcefullib` either, so removing Resourceful Lib would fail Creeper Overhaul without a NeoForge dependency error naming it.

## Technical behaviour

- **Mixins (`resourcefullib.mixins.json`):** `compatibilityLevel = JAVA_17`, `defaultRequire = 1`.
  - Common (`mixins`): `ResourcefulFlowingFluidMixin` targets Resourceful Lib's own `ResourcefulFlowingFluid`, caching and returning `fluid.getData().data()` from `getFluidType()` (throws `IllegalStateException` if null).
  - Client / server: none.
- **Networking (`ResourcefulLibNeoForge`, `NeoForgeNetworking`):** Listens to `RegisterPayloadHandlersEvent` and registers clientbound/serverbound `NetworkPacketPayload` handlers on versioned channels (`<channel>/v<protocolVersion>`), supporting optional registrars.
- **Custom block highlights (`ResourcefulLibNeoForgeClient`, `HighlightHandler`):** Registers a `SimpleJsonResourceReloadListener` for `resourcefullib/highlights` and intercepts `RenderHighlightEvent.Block` to draw custom wireframe lines (from JSON definitions or `Highlightable` blocks) and cancel vanilla outline rendering when matched.
- **Client command (`/rlib info`):** Registered on `RegisterClientCommandsEvent`. Calls `SystemInfo.buildForDiscord()` to collect OS, Java, Minecraft, and Launcher (`minecraft.launcher.brand`, `minecraft.launcher.version`, optional `minecraft.modpack.name`) fields into a Markdown code block, copies it to the clipboard, and sends `[Resourceful Lib]: Info copied to clipboard!`.
- **Global storage (`GlobalStorage`):** Called during `ResourcefulLib.init()`. Creates OS-specific `resourcefullib` cache and data directories (`%LOCALAPPDATA%\.resourcefullib\{cache,data}` on Windows; `~/Library/Caches/resourcefullib` and `~/Library/Application Support/resourcefullib` on macOS; `$XDG_CACHE_HOME`/`~/.cache` and `$XDG_DATA_HOME`/`~/.local/share` on Linux) and writes a `README.txt` in each if absent.
- **Embedded pack loader (`NeoForgeResourcePackHandler`):** Scans `IModInfo.getModProperties()` for `resourcefullib:resourcepack` and exposes `resourcepacks/<name>` folders on `AddPackFindersEvent`. No installed mod jar in this pack uses the `resourcefullib:resourcepack` property.
- **Code footprint:** `189` decompiled Java files in `main`, `20` in `nested-bytecodecs-1.1.2`, and `23` in `nested-yabn-1.0.3` (`common/*` covers codecs, bytecodecs, caches, colors, datagen, fluids, inventory, items, menus, NBT, networking, recipes, registries, and utils; `client/*` covers UI components, fluid properties, highlights, scissor/pose stack helpers, screens, and sysinfo).

## Integrations

- **Declared required dependents (`META-INF/neoforge.mods.toml`):**
  - [chipped](chipped.md) (`chipped-neoforge-1.21.1-4.0.2.jar`): requires `[3.0.0,)` on `BOTH`; 21 classes reference `com.teamresourceful.resourcefullib`, ships 14 highlight JSONs.
  - `endermanoverhaul` (`endermanoverhaul-neoforge-1.21.1-2.0.3.jar`, `mods/enderman-overhaul.pw.toml`): requires `[3.0.11,)` on `BOTH`; 58 classes reference `com.teamresourceful.resourcefullib`.
  - [handcrafted](handcrafted.md) (`handcrafted-neoforge-1.21.1-4.0.3.jar`): requires `[3.0.0,)` on `BOTH`; 24 classes reference `com.teamresourceful.resourcefullib`, ships 177 highlight JSONs.
  - [tempad](tempad.md) (`tempad-1.21.1-3.0.4-all.jar`): requires `[3.0.12,)` on `BOTH`; 143 classes reference `com.teamresourceful.resourcefullib` (also bundles `resourcefullibkt-neoforge-1.21-2.0.2.jar`, a separate Kotlin helper artifact).
- **Other bytecode references without a declared `neoforge.mods.toml` dependency:**
  - `creeperoverhaul` (`CreeperOverhaul-neoforge-1.21.1-4.0.6.jar`, `mods/creeper-overhaul.pw.toml`): 18 classes (core/client/cosmetics/networking; see Problems found).
  - `apothic_compats` (`apothic_compats-0.2.6.1.jar`): 5 datagen classes (`data/friendsandfoes/`, `data/the_bumblezone/`) referencing `ResourcefulRegistry`, `RegistryEntry`, and `HolderRegistryEntry`.
  - [rechiseled-chipped](rechiseled-chipped.md) (`rechiseled_chipped-2.0-1.21.1.jar`): 1 datagen class (`data/Recipes.class`) referencing `RegistryEntry`.
  - `sophisticatedbackpacks` (`sophisticatedbackpacks-1.21.1-3.26.27.2292.jar`): 2 classes (`compat/chipped/ChippedCompat.class`, `data/SBPRecipeProvider.class`) referencing `RegistryEntry`.
  - `sophisticatedstorage` (`sophisticatedstorage-1.21.1-1.6.31.2284.jar`): 2 classes (`compat/chipped/ChippedCompat.class`, `data/StorageRecipeProvider.class`) referencing `RegistryEntry`.

## Needs a runtime test

- Custom block outline rendering for [chipped](chipped.md) benches and [handcrafted](handcrafted.md) furniture (client-only `RenderHighlightEvent.Block` path).
- `/rlib info` clipboard output and feedback message on the client.

## Evidence

- Packwiz metadata: `pack/mods/resourceful-lib.pw.toml` (`CurseForge` project `570073`, file `5973188`, `sha1:24389c8e48ff0e8594e4686b750c494c66a5f8df`).
- Jar verified matching SHA-1 `24389c8e48ff0e8594e4686b750c494c66a5f8df`: `resourcefullib-neoforge-1.21-3.0.12.jar` (`META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `resourcefullib.mixins.json`, `META-INF/MANIFEST.MF`).
- Decompiled source under `.cache/mod-reference/src/resourceful-lib/`:
  - `main/com/teamresourceful/resourcefullib/ResourcefulLib.java`
  - `main/com/teamresourceful/resourcefullib/neoforge/ResourcefulLibNeoForge.java`
  - `main/com/teamresourceful/resourcefullib/neoforge/ResourcefulLibNeoForgeClient.java`
  - `main/com/teamresourceful/resourcefullib/neoforge/NeoForgeResourcePackHandler.java`
  - `main/com/teamresourceful/resourcefullib/mixins/neoforge/ResourcefulFlowingFluidMixin.java`
  - `main/com/teamresourceful/resourcefullib/common/fluid/ResourcefulFlowingFluid.java`
  - `main/com/teamresourceful/resourcefullib/common/network/neoforge/NeoForgeNetworking.java`
  - `main/com/teamresourceful/resourcefullib/common/utils/files/GlobalStorage.java`
  - `main/com/teamresourceful/resourcefullib/client/highlights/HighlightHandler.java`
  - `main/com/teamresourceful/resourcefullib/client/sysinfo/SystemInfo.java`
  - `main/com/teamresourceful/resourcefullib/client/sysinfo/defaults/LauncherInfo.java`
  - `nested-bytecodecs-1.1.2/` (20 files), `nested-yabn-1.0.3/` (23 files)
- Cross-jar metadata and bytecode scan across the Prism instance `mods/` directory for `resourcefullib`, `com/teamresourceful/resourcefullib`, `resourcefullib:resourcepack`, and `/resourcefullib/highlights/`.
- Existing pack docs inspected: `docs/installed/catalog.toml:1344`, `docs/mods/deferred.md:162`, and `config/resourceful-config-web.json` (confirmed owned by `resourcefulconfig`).
- Upstream issue tracker (from `neoforge.mods.toml`): https://github.com/Team-Resourceful/ResourcefulLib/issues/new/choose
