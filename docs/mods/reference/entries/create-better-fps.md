+++
path = "mods/create-better-fps.pw.toml"
kind = "performance"
status = "verified"
evidence = ["data"]
checked = 2026-12-30
gaps = []
+++

# Create Better FPS

Create Better FPS (`createbetterfps`, `createbetterfps-1.21.1-1.1.6.jar`, `client` side, MIT license, author `MoePus`) optimizes Create's `SuperByteBuffer` rendering path for Sodium/Iris (`0` TSV rows, `0` configs).

## In this pack

- **Build:** `createbetterfps-1.21.1-1.1.6.jar` (`side = "client"`, `pack/mods/create-better-fps.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:97`.
- **Stale doc note:** `docs/mods/performance.md:57` still lists `createbetterfps-1.21.1-1.1.5.jar` instead of `1.1.6`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.262,)`, `minecraft` `[1.21.1,1.22)`, `sodium` `[0.8.14-beta.1,)` (`CLIENT`, [sodium](sodium.md)). Optional: `iris` `[1.8.8,)` (`CLIENT`, [irisshaders](irisshaders.md)). Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`createbetterfps.mixins.json`, `JAVA_8`):** Lists `3` client rendering mixins (`ShadedBlockSbbBuilderMixin`, `SuperBufferFactoryMixin`, `SuperByteBufferBuilderMixin`) under `"mixins"` (common) instead of `"client"`. Safe in this pack because `side = "client"`.

## Integrations

- **Required dependency:** [sodium](sodium.md).
- **Optional:** [irisshaders](irisshaders.md).
- **Targets:** [create](create.md).

## Evidence

- `pack/mods/create-better-fps.pw.toml` (`createbetterfps-1.21.1-1.1.6.jar`, sha1 `7e3a3d09e96f79c010b4ab168b2f95c5739f4a68`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `createbetterfps.mixins.json`, `META-INF/accesstransformer.cfg`.
- `docs/mods/content.md:97`, `docs/mods/performance.md:57`.
