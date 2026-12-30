+++
path = "mods/fragmentum-neoforge.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Fragmentum

Fragmentum (`fragmentum`, `fragmentum-5.6.0-1.21.1-neoforge.jar`, `both` sides, `Obscuria Modding License (OML)`, author `Obscuria`) is the shared framework for the Obscuria Collection multi-loader mods (`0` TSV rows, `0` data files, `3` asset files, `17` lang keys).

## In this pack

- **Build:** `fragmentum-5.6.0-1.21.1-neoforge.jar` (`sha1:f45259ce47f103f353420f20d78b863e49cd0ffb`, CurseForge `1123977` / file `10076951`, `side = "both"`, `pack/mods/fragmentum-neoforge.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "fragmentum"`, `version = "5.6.0"`, `clientSideOnly = false`, no `pack.mcmeta`.
- **Dependencies:** Requires `minecraft` (`1.21.1`, `BOTH`) and `neoforge` (`[1,)`, `BOTH`) — declares both `mandatory = true` and `type = "required"`.
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):**
  - `dev.isxander:yet-another-config-lib` `3.6.6+1.21.1-neoforge` (`yet_another_config_lib_v3`, `258` decompiled files).
  - `thedarkcolour:kotlinforforge-neoforge` `5.3.0` (`kotlinforforge`, `kotlinforforge-neoforge-5.3.0-all.jar`).
- **Access transformer:** `META-INF/accesstransformer.cfg` contains only `# sample_content`.
- **Mixins (`fragmentum.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `3` common (`MixinServerPacksSource`, `MixinTagLoader`, `MixinServerLifecycleHooks`), `3` client (`client.MixinClientTooltipComponentManager`, `client.MixinCreateWorldScreen`, `client.MixinMinecraft`), `0` server.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Supplies networking, config, and lifecycle utilities for Obscuria mods, bundling both `yet_another_config_lib_v3` (`3.6.6`) and `kotlinforforge` (`5.3.0`) via Jar-in-Jar.

## Integrations

- **Used by:** [Aquamirae](aquamirae.md) and [Loot Journal](loot-journal-neoforge.md).
- **Bundled deps:** `yet_another_config_lib_v3` (`3.6.6+1.21.1-neoforge`), `kotlinforforge` (`5.3.0`).

## Evidence

- `pack/mods/fragmentum-neoforge.pw.toml` (`fragmentum-5.6.0-1.21.1-neoforge.jar`, sha1 `f45259ce47f103f353420f20d78b863e49cd0ffb`, CurseForge `1123977` / `10076951`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/metadata.json`, and `fragmentum.mixins.json`.
