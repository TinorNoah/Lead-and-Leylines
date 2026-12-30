+++
path = "mods/fdlib.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# FDLib

FDLib (`fdlib`, `fdlib-1.0.9-1.21.1.jar`, `both` sides, All Rights Reserved, author `FINDERFEED`) is a shared animation, cutscene, camera, particle, and multiblock library required by [qliphoth-awakening](qliphoth-awakening.md). It registers **3** runtime debug/utility rows (**1** block `fdlib:test`, **1** entity `fdlib:client_camera`, **1** empty-obtain item `fdlib:test_multiblock`).

Required dependencies: `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1,1.22)`. Uses `META-INF/accesstransformer.cfg`. Note `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Client-only mixin placed in common `mixins` array:** `fdlib.mixins.json` lists **`KeyboardInputMixin`** (targeting client-only `net.minecraft.client.player.KeyboardInput` and calling `Minecraft.getInstance().player`) inside `"mixins"` rather than `"client"`. Verify on dedicated server boots (note: Mixin skips/ignores or only fails when `KeyboardInput` is classloaded, so headless smoke test passes today).
- **Debug/test artifacts shipped in release jar:**
  - `fdlib/test.json` (`"sausage": "minecraft:acacia_leaves"`, `"_comment_testField2": "Testim fignyu"`).
  - `fdlib:test`, `fdlib:test_multiblock` (also noted in `docs/mods/known-client-asset-issues.md:38`).
- **Default client config (`.cache/mod-reference/server-config/fdlib/fdlib_client.json`, no pack override):** `impactFramesEnabled = true` (black-and-white flash on impacts).

## Technical behaviour

- **Mixins (`fdlib.mixins.json`, 1 common + 12 client):**
  - Common (`"mixins"`): `KeyboardInputMixin` (targets client-only `KeyboardInput.tick` to nullify movement during cutscenes).
  - Client (`"client"`): `AbstractContainerScreenMixin`, `ChannelAccessMixin`, `ChannelMixin`, `GameRendererMixin`, `ItemEntityRendererMixin`, `ItemInHandLayerMixin`, `ItemInHandRendererMixin`, `LocalPlayerMixin`, `MinecraftMixin`, `MouseHandlerMixin`, `ParticleEngineMixin`, `SoundEngineMixin`.
- **Lang:** 2 keys (`0` tooltip/description/message/advancement keys).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Utility camera entity (1) | `fdlib:client_camera` | Misc entity (`health 20`) used by FDLib's cutscene camera system. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Test block (1) | `fdlib:test` | Leftover test block (`hardness 1.5`). |
| Test item (1) | `fdlib:test_multiblock` | Leftover test multiblock item (no recipe/loot; flagged in `docs/mods/known-client-asset-issues.md:38`). |

## Integrations

- **Downstream consumer:** [qliphoth-awakening](qliphoth-awakening.md).

## Needs a runtime test

- Confirm dedicated server startup remains clean with `KeyboardInputMixin` misplaced in `"mixins"` rather than `"client"`.

## Evidence

- Jar metadata: `fdlib-1.0.9-1.21.1.jar` (`META-INF/neoforge.mods.toml`, `fdlib.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/fdlib/main/com/finderfeed/fdlib/mixin/KeyboardInputMixin.java`.
- Config defaults: `.cache/mod-reference/server-config/fdlib/{fdlib_client,test}.json`.
- Runtime data: `docs/mods/reference/data/fdlib.tsv` (3 rows).
