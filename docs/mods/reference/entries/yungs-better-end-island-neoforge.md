+++
path = "mods/yungs-better-end-island-neoforge.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# YUNG's Better End Island (NeoForge) [1.20.4 - 1.21.1 ONLY]

YUNG's Better End Island (`betterendisland`, `YungsBetterEndIsland-1.21.1-NeoForge-3.1.2.jar`, `both` sides, LGPLv3, authors `YUNGNICKYOUNG, Acarii`) redesigns the central End island and Ender Dragon fight (`0` TSV rows, `13` lang keys).

## In this pack

- **Build:** `YungsBetterEndIsland-1.21.1-NeoForge-3.1.2.jar` (`sha1:832f2c17425debe74a9f267f4136f1a0f0221d19`, CurseForge `1015127` / file `6300968`, `side = "both"`, `pack/mods/yungs-better-end-island-neoforge.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `minecraft` (`[1.21, 1.22)`), `neoforge` (`[21.0.0,)`), and `yungsapi` (`[1.21.1-NeoForge-5.1.4,)`).
- **Mixins (`betterendisland.mixins.json`, `10` common, `0` client, `0` server, `mixinPriority = 500`):**
  - `EndDragonFightMixin` (`7` `@Inject` hooks)
  - `EndergeticExpansionMixins` (`1` `@Inject`)
  - `EndGatewayFeatureMixin` (`1` `@Inject`)
  - `EndPlatformFeatureMixin` (`1` `@Inject`)
  - `EndSpikeMixin` (`2` `@Inject`)
  - `PrimaryLevelDataMixin` (`2` `@Inject`)
  - `ServerLevelMixin` (`3` `@Inject`)
  - `SpikeFeatureMixin` (`2` `@Inject`)
  - `TheEndGatewayBlockEntityMixin` (`2` `@Inject`)
  - `accessor.EndDragonFightAccessor` (`@Accessor`s for `portalLocation`, `dragonKilled`, `previouslyKilled`, `dragonEvent`, `gateways`)
- **Pack overrides:** None under `pack/`.
- **Runtime config (`betterendisland-neoforge-1_21.toml`, `["YUNG's Better End Island"]`):**
  - `"Resummoned Dragon Drops Egg" = false`
  - `"Spawn Vanilla Obsidian Platform" = false`
  - `"Spawn Vanilla End Gateways" = false`
  - `"Play Bell Sound" = true`
  - `"Spawn Central Tower Initially" = true`
  - `"Respawn Central Tower on Resummon" = true`

## Technical behaviour

- **Assets & data:** Ships `42` structure NBTs under `data/betterendisland/structure/` and block tags under `betterendisland` and `minecraft`. `pack.mcmeta` sets `pack_format = 34`.
- **Lang quirk:** All `13` lang keys use Fabric AutoConfig prefixes (`text.autoconfig.betterendisland-fabric-1_21.*`).

## Integrations

- **Required:** `yungsapi` (`[1.21.1-NeoForge-5.1.4,)`).

## Evidence

- `pack/mods/yungs-better-end-island-neoforge.pw.toml` (`YungsBetterEndIsland-1.21.1-NeoForge-3.1.2.jar`, sha1 `832f2c17425debe74a9f267f4136f1a0f0221d19`, CurseForge `1015127` / `6300968`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `betterendisland.mixins.json`, decompiled mixin annotations, and lang file.
- Runtime config: `betterendisland-neoforge-1_21.toml`.
