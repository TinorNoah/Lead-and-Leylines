+++
path = "mods/knight-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Knight Lib

Knight Lib (`knightlib`, `knightlib-neoforge-1.21.1-2.1.1.jar`, `both` sides, `GNU LGPLv3`, author `Xylonity`) is Xylonity's shared bridge library adding animation/rendering hooks, Great Chalice / essence drops, and utility entities (`7` TSV rows, `14` data files, `64` asset files, `46` lang keys including `13` tooltip/description/message/advancement keys, `368` decompiled source files).

## In this pack

- **Build:** `knightlib-neoforge-1.21.1-2.1.1.jar` (`sha1:bea1432e60654c999d6fb08ebd4d19d9eb773f7e`, CurseForge `1105855` / file `10058217`, `side = "both"`, `pack/mods/knight-lib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "knightlib"`, `version = "2.1.1"`, `pack_format = 8` (`"Knight Lib"`), `2`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Requires `neoforge` (`[21.1.150,)`, `BOTH`) and `minecraft` (`[1.21.1, 1.22)`, `BOTH`).
- **Mixins (`10` common, `18` client, `0` server across `2` configs, `defaultRequire = 1`):**
  - `knightlib.mixins.json`: `9` common, `15` client.
  - `knightlib.neoforge.mixins.json`: `1` common (`EntityPersistentDataMixin`), `3` client (`CameraMixin`, `KnightLibArmorTextureClientMixin`, `KnightLibItemRendererClientMixin`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/knightlib.toml`):** `[Great Chalice]` `YEET_GRAIL_WHEN_FILLED = true`; `[Essence Drop Probabilities]` `SMALL_ESSENCE_DROP_RATE = 0.125`, `GREAT_ESSENCE_DROP_RATE = 0.05`, empty `ESSENCE_ENTITY_WHITELIST` and `ESSENCE_ENTITY_BLACKLIST`.

## Creatures and NPCs

### Utility entities (1)

| Name | ID | Notes |
|---|---|---|
| entity.knightlib.great_chalice_starset_ring | `knightlib:great_chalice_starset_ring` | misc |

## Items and gear

### Essences, chalice items, and library items (6)

| Name | ID | Notes |
|---|---|---|
| Empty Grail | `knightlib:empty_grail` | Obtain: recipe crafting_shaped×1 [knightlib:empty_grail] |
| Filled Grail | `knightlib:filled_grail` | Used in: 9: companions:croissant_dragon_chocolate_armor, companions:croissant_dragon_stawberry_armor (+7) |
| Great Chalice | `knightlib:great_chalice` | Obtain: recipe crafting_shaped×1 [knightlib:great_chalice]; mined knightlib:great_chalice |
| Great Essence | `knightlib:great_essence` | Obtain: recipe crafting_shaped×1, crafting_shapeless×3 [knightlib:heart_of_the_sea_to_great_essence (+3)]; Used in: 1: knightlib:great_essence_to_small_essence |
| Homunculus | `knightlib:homunculus` | Obtain: recipe crafting_shapeless×1 [knightlib:homunculus]; Used in: 2: companions:big_bread, companions:empty_puppet |
| Small Essence | `knightlib:small_essence` | Obtain: recipe crafting_shapeless×1 [knightlib:great_essence_to_small_essence]; Used in: 1: knightlib:small_essence_to_great_essence |

## Technical behaviour

- Provides shared animation/screen-shake/camera/loot/recipe utilities alongside its own essence drop system (`12.5%` small essence, `5%` great essence from monsters) and Great Chalice reward spawning.

## Integrations

- Shared dependency library for Xylonity's mods (such as `knightquest` when installed).

## Evidence

- `pack/mods/knight-lib.pw.toml` (`knightlib-neoforge-1.21.1-2.1.1.jar`, sha1 `bea1432e60654c999d6fb08ebd4d19d9eb773f7e`, CurseForge `1105855` / `10058217`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `knightlib.mixins.json`, `knightlib.neoforge.mixins.json`, and runtime `.cache/mod-reference/server-config/knightlib.toml`.
- `docs/mods/reference/data/knight-lib.tsv` (`7` rows).
