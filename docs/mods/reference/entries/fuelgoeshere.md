+++
path = "mods/fuelgoeshere.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Fuel Goes Here

Fuel Goes Here (`fuelgoeshere`, `fuelgoeshere-1.21.1-1.2.0.jar`, `both` sides, All Rights Reserved, author `LobsterJonn`) shift-clicks furnace fuels into the fuel slot even when they also have a smelting recipe (`0` TSV rows, `0` lang keys, `0` configs).

## In this pack

- **Build:** `fuelgoeshere-1.21.1-1.2.0.jar` (`sha1:8b5f1c77adb52641189961896e10aa47399eccde`, CurseForge `659090` / file `6003423`, `side = "both"`, `pack/mods/fuelgoeshere.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.0-beta,)`) and `minecraft` (`[1.21, 1.22)`).
- **Mixins (`fuelgoeshere.mixin.json`, `2` common, `0` client, `0` server):** `MixinAbstractFurnaceMenu` and `MixinBlockIronFurnaceContainerBase` (optional `ironfurnaces` compat).
- **Pack overrides / configs:** None.

## Technical behaviour

- Ships `2` item tags under `data/fuelgoeshere/tags/item/`.
- `pack.mcmeta` ships unexpanded `{"text":"${mod_id} resources"}` (`pack_format = 15`).

## Integrations

- **Optional mixin target:** `ironfurnaces`.

## Evidence

- `pack/mods/fuelgoeshere.pw.toml` (`fuelgoeshere-1.21.1-1.2.0.jar`, sha1 `8b5f1c77adb52641189961896e10aa47399eccde`, CurseForge `659090` / `6003423`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin list from dossier.
