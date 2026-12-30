+++
path = "mods/titanium.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "data"]
checked = 2026-12-30
gaps = []
+++

# Titanium

Titanium (`titanium`, `titanium-1.21-4.0.57.jar`, `both` sides, LGPL, authors `TheCodedOne, Buuz135`) is a shared machine, GUI, networking, config, and reward framework used by Horizon Studio mods. In production it registers no gameplay blocks or items (`0` TSV rows); players encounter it through dependent mods' machine screens, tooltips, and the `/titanium-rewards` commands.

Required dependencies: `neoforge` `[21.0,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/`.
- **Generated runtime configs (all defaults in `.cache/mod-reference/server-config/titanium/` and Prism `config/titanium/`):**
  - `titanium/titanium.toml` (`[TitaniumConfig]`, `Type.STARTUP`) — leftover test config keys (`thisIsABoolean = true`, `NOT_BOOLEAN = false`, `intAngery = 7`, `[TitaniumConfig.Dabber] dabby = "lil dab"`, `[TitaniumConfig.TestBlock] DUMB_VALUE = 135`) still generated in production because `TitaniumConfig` is annotated with `@ConfigFile` even though the test blocks are not registered.
  - `titanium/titanium-tags.toml` (`[TagConfig]`) — `ITEM_PREFERENCE` list used by `TagUtil` when picking an item from a tag: `["minecraft", "emendatusenigmatica", "immersiveengineering", "thermal", "create", "mekanism", "jaopca", "kubejs", "appliedenergistics2", "pneumaticcraft", "occultism", "tmechworks", "industrialforegoing", "botania", "quark", "pedestals"]`. Several listed mod IDs are not installed in this pack, and `modern_industrialization` is absent from the default list.
- **Without it:** `functional-storage`, [industrial-foregoing](industrial-foregoing.md), [industrial-foregoing-additional](industrial-foregoing-additional.md), [industrial-foregoing-souls](industrial-foregoing-souls.md), [replication](replication.md), and `replication-ae2-bridge` fail dependency checks and will not load.

### Problems found

- **Literal translation keys in `/titanium-rewards` feedback:** `com.hrznstudio.titanium.command.RewardCommand` sends `Component.literal("titanium.rewards.remove_success")` (line 88) and `Component.literal("titanium.rewards.enabled_success")` (line 109) instead of `Component.translatable(...)`, displaying raw keys even though `assets/titanium/lang/en_us.json` defines both strings (`RewardGrantCommand` uses `Component.translatable` correctly).
- **Missing `.requires(...)` permission check on reward commands:** Neither `/titanium-rewards` nor `/titanium-rewards-grant` restricts command registration by operator permission level in `RewardCommand.java` / `RewardGrantCommand.java` (both rely on internal UUID / `RewardGiver` checks instead).

## Technical behaviour

- **Production registrations (`Titanium.java`):**
  - Menu type: `titanium:addon_container` (`BasicAddonContainer`, paired client-side with `BasicAddonScreen` in `TitaniumClient`).
  - Data component types: `titanium:stored_energy` (`StoredEnergyAttachment.CODEC`) and `titanium:augments` (`Codec.unboundedMap(Codec.STRING, Codec.FLOAT)`).
  - Condition codec: `titanium:content_exists` (`ContentExistsCondition.CODEC`).
  - Network channel: `titanium` with messages `button_click`, `reward_sync`, and `tile_field`.
  - Commands registered on `ServerStartingEvent`: `/titanium-rewards <enable|disable> <reward> <option>` and `/titanium-rewards-grant <reward>`.
  - Tick handler: updates `NetworkManager` block networks on `LevelTickEvent.Post` (server side).
  - Client handler (`TitaniumClient`): cancels and redraws `RenderHighlightEvent.Block` outlines for `BasicBlock` instances with `hasIndividualRenderVoxelShape()`.
- **Dev-only registrations (`!FMLLoader.isProduction()`):** `test_serializer`, `test_recipe_type`, `block_test`, `block_twenty_four_test`, `block_asset_test`, `machine_test`, and `creative_generator` are skipped in production. The jar still ships `4` empty block loot tables under `data/titanium/loot_tables/blocks/` and `3` `titanium:test_serializer` recipes under `data/titanium/recipes/test_serializer/` (gated by `titanium:content_exists` on `titanium:test_serializer`).
- **Rewards sync:** On `PlayerLoggedInEvent`, `RewardWorldStorage` initializes any eligible rewards for the player's UUID and broadcasts a `RewardSyncMessage` snapshot to all online players.
- **Mixins / Access transformers:** `0` mixins. Ships `META-INF/accesstransformer.cfg` (widening `ServerPlayer#triggerDimensionChangeTriggers`, `enteredNetherPosition`, `EntityRenderDispatcher#playerRenderer`, `EditBox#isEditable`, `Slot#x/y`, `RecipeManager#byType`, `LevelRenderer#renderShape`) and `META-INF/accesstransformermoj.cfg` (subset of the same entries).
- **Code footprint:** `318` class files (`255` decompiled Java files); `53` lang keys (facing/tank/redstone/progress/energy tooltips and test block names).

## Integrations

- **Required by:** `functional-storage` (`[1.20.4-4,)`, `BOTH`), [industrial-foregoing](industrial-foregoing.md) (`[3.2.8,)`, `BOTH`), [industrial-foregoing-additional](industrial-foregoing-additional.md) (`[3.2.8,)`, `BOTH`), [industrial-foregoing-souls](industrial-foregoing-souls.md) (`[4.0.32,)`, `BOTH`), [replication](replication.md) (`[4.0.32,)`, `BOTH`), `replication-ae2-bridge` (`[4.0.0,)`, `BOTH`).

## Needs a runtime test

- Confirm whether `/titanium-rewards` raw key output affects any player-facing reward flows on this pack.

## Evidence

- Packwiz metadata: `pack/mods/titanium.pw.toml` (`titanium-1.21-4.0.57.jar`, `sha1:995f2fbd37ca63161a44f1683fa389675417e09a`, CurseForge project `287342` / file `9917135`).
- Jar metadata & data: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/accesstransformermoj.cfg`, `data/titanium/loot_tables/blocks/`, `data/titanium/recipes/test_serializer/`.
- Decompiled source: `.cache/mod-reference/src/titanium/main/com/hrznstudio/titanium/` (`Titanium.java`, `TitaniumClient.java`, `command/RewardCommand.java`, `command/RewardGrantCommand.java`, `_impl/TagConfig.java`, `_impl/test/TitaniumConfig.java`).
- Configs: `.cache/mod-reference/server-config/titanium/titanium.toml`, `.cache/mod-reference/server-config/titanium/titanium-tags.toml`, and matching files under Prism `config/titanium/`.
- Dependent scan: `META-INF/neoforge.mods.toml` across `676` installed mod jars.
