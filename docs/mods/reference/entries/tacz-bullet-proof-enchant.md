+++
path = "mods/tacz-bullet-proof-enchant.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Bullet Armor Enchant

Bullet Armor Enchant (`bulletarmorenchant`, `bulletarmorenchant-2.1-1.21.1.jar`, `both` sides, `MIT`, author(s) `Zwachinabottle`) adds ballistic/bullet protection enchantments compatible with TaCZ damage (`5` TSV rows, `38` jar entries, `11` data, `1` assets).

## In this pack

- **Build:** `bulletarmorenchant-2.1-1.21.1.jar` (`sha1:7ccc1c335ea204355ec040a6629888aa433d89fc`, direct URL (`https://edge.forgecdn.net/files/9940/661/bulletarmorenchant-2.1-1.21.1.jar`), `side = "both"`, `pack/mods/tacz-bullet-proof-enchant.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "bulletarmorenchant"`, `version = "2.1-1.21.1"`, `displayName = "Bullet Armor Enchant"`.
- **Declared non-loader dependencies:** `tacz` (optional, `[*,)`).
- **Mixins:** None.
- **Runtime config:** `config/bulletarmorenchant-server.toml`.

## Abilities and progression

| Name | ID | Notes |
|---|---|---|
| Armor Piercing Proof | `bulletarmorenchant:armor_piercing_proof` | max level 4; Obtain: on #minecraft:enchantable/armor |
| Bullet Proof | `bulletarmorenchant:bullet_proof` | max level 4; Obtain: on #minecraft:enchantable/armor |
| Explosive Proof | `bulletarmorenchant:explosive_proof` | max level 4; Obtain: on #minecraft:enchantable/armor |
| Incendiary Proof | `bulletarmorenchant:incendiary_proof` | max level 4; Obtain: on #minecraft:enchantable/armor |
| Juggernaut | `bulletarmorenchant:juggernaut` | max level 1; Obtain: on #minecraft:enchantable/armor |

## Integrations

- **Optional dependency declared in TOML:** TaCZ.

## Evidence

- `pack/mods/tacz-bullet-proof-enchant.pw.toml` (`bulletarmorenchant-2.1-1.21.1.jar`, sha1 `7ccc1c335ea204355ec040a6629888aa433d89fc`, direct URL (`https://edge.forgecdn.net/files/9940/661/bulletarmorenchant-2.1-1.21.1.jar`), `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/tacz-bullet-proof-enchant.tsv` (`5` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/bulletarmorenchant-server.toml`.
