+++
path = "mods/flickerfix.pw.toml"
kind = "fix"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# FlickerFix

FlickerFix (`flickerfix`, `flickerfix-1.21.1-6.1.0.jar`, `client` side, All Rights Reserved) replaces Night Vision's 10-second strobe flicker with a smooth 1-second fade-out. It adds no blocks, items, entities, configs, lang keys, or world data (`0` TSV rows).

## In this pack

- **Build:** `flickerfix-1.21.1-6.1.0.jar` (`side = "client"`, `pack/mods/flickerfix.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21,)` and `minecraft` `[1.21.1,1.22)`. No access transformer and no nested JarJar libraries. Metadata retains commented `example.invalid` placeholder URLs.
- **Mixins (`flickerfix.mixins.json`, `JAVA_17`):** `0` common, `0` server, `1` client (`MixinGameRenderer`). The entire mod consists of 2 classes (`FlickerFix.java`, `MixinGameRenderer.java`).
- **Night Vision fade (`MixinGameRenderer.java`):** Injects cancellably at `HEAD` of `GameRenderer.getNightVisionScale`. For non-infinite `MobEffects.NIGHT_VISION`, returns `1.0F` while remaining duration `> 20` ticks and fades linearly (`duration * 0.05F`) over the final 20 ticks.

## Evidence

- `pack/mods/flickerfix.pw.toml` (`flickerfix-1.21.1-6.1.0.jar`, sha1 `3eadf069d9eeb7fb4e2295828a8aaefe6691d96d`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `flickerfix.mixins.json`.
- Decompiled source (`2` files): `FlickerFix.java`, `MixinGameRenderer.java`.
