+++
path = "mods/compatlink-epic-fight-weapons-compat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# CompatLink - Epic Fight Weapons Compat

CompatLink (`compatlink`, `compatlink-neoforge-1.3.0.jar`, `both` sides, MIT license, author `qkakak011`) provides JSON data-driven weapon and entity capability mappings for Epic Fight (`0` TSV rows, `0` mixins).

## In this pack

- **Build:** `compatlink-neoforge-1.3.0.jar` (`side = "both"`, `pack/mods/compatlink-epic-fight-weapons-compat.pw.toml`).
- **Pack overrides:** No custom mapping JSONs are shipped under `pack/config/compatlink/`.
- **Runtime files:** `config/compatlink/settings.json` (`auto_trails = true`, `auto_resource_reload = true`), `config/compatlink/mappings/_example.json.disabled`, and client `config/compatlink/generated_resources/pack.mcmeta`.

## Technical behaviour

- **Version metadata mismatch:** The jar filename is `compatlink-neoforge-1.3.0.jar`, whereas `META-INF/neoforge.mods.toml` still declares `version = "1.2.0"`.
- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.0,)` and `minecraft` `[1.21.1,1.22)`. Optional: `epicfight` `[21.13,)` (`AFTER`, [epic-fight-mod](epic-fight-mod.md)). No access transformer, no mixins, and no nested JarJar libraries.

## Integrations

- **Optional target engine:** [epic-fight-mod](epic-fight-mod.md).

## Evidence

- `pack/mods/compatlink-epic-fight-weapons-compat.pw.toml` (`compatlink-neoforge-1.3.0.jar`, sha1 `159e63b4eeecb4802f48e8563ec441e3eaa1ee8d`, `side = "both"`).
- `META-INF/neoforge.mods.toml`.
- Runtime config `config/compatlink/settings.json`.
