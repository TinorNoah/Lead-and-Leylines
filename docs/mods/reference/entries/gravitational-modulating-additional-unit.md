+++
path = "mods/gravitational-modulating-additional-unit.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Gravitational Modulating Additional Unit

Adds one MekaSuit bodyarmor module that extends Mekanism's Gravitational Modulating Unit with five toggles/settings: automatic flight engagement, instant horizontal stopping, FOV locking, adjustable vertical flight speed, and muting the modulating sound. It consumes no extra energy of its own and gates its flight features on the base unit being installed, enabled, and powered.

## In this pack

Obtainable via its unchanged shaped crafting recipe, unlocked by the recipe advancement `gmut:recipes/misc/module_gravitational_modulating_additional_unit` when obtaining `mekanism:module_gravitational_modulating_unit`. No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` override or reference `gmut`. The mod ships no config file of its own; settings live per-module in Mekanism's Module Tweaker UI.

Using its flight features requires `mekanism:module_gravitational_modulating_unit` on the same armor piece, enabled, and with enough energy for Mekanism's `gear.energyUsage.gravitationalModulation` setting (`1000` J/t in `.cache/mod-reference/server-config/Mekanism/gear.toml` and Prism `config/Mekanism/gear.toml`).

### Problems found

- `gmut` `META-INF/neoforge.mods.toml` sets `itemIcon="gravitationalmodulatingunittweaks:module_gravitational_modulating_additional_unit"` (a stale mod ID instead of `gmut:module_gravitational_modulating_additional_unit`), so Catalogue cannot resolve the icon.
- `gmut` `pack.mcmeta` retains placeholder metadata (`"description": "examplemod resources"`, `"pack_format": 9`).
- `ClientEventHandler.onComputeFovModifier` forces `ComputeFovModifierEvent` FOV modifier to `1.0F` whenever `fix_fov` is enabled on any worn slot — it does **not** check whether the player is flying, whether the base Gravitational Modulating Unit is installed/powered, or whether another FOV effect (sprinting, bow draw, spyglass) is active.
- `EntityModuleHelper.findArmorEnabledModule` iterates all `EquipmentSlot.values()` rather than restricting to `CHEST`, even though the module is only registered for MekaSuit bodyarmor via IMC.
- Unlike `mekanism:module_gravitational_modulating_unit`, `gmut:module_gravitational_modulating_additional_unit` is not listed in the runtime item tag `#mekanism:unit`.

## Items and gear

| Name | ID | Obtain | Notes |
| --- | --- | --- | --- |
| Gravitational Modulating Additional Unit | `gmut:module_gravitational_modulating_additional_unit` | Shaped crafting (`["ACA", "ABA", "PPP"]`: `#mekanism:alloys/reinforced`, `#c:circuits/ultimate`, `mekanism:module_base`, `#c:pellets/polonium`) → 1 | `ItemModule` with `Rarity.RARE`, added to `MekanismCreativeTabs.MEKANISM`. Installs `gmut:gravitational_modulating_additional_unit` into a MekaSuit bodyarmor piece (max stack size `1`). No loot tables or further crafting uses. |

## Abilities and progression

| Name | ID | Source | Notes |
| --- | --- | --- | --- |
| Gravitational Modulating Additional Unit | `gmut:gravitational_modulating_additional_unit` | Mekanism module registry (`MekanismIMC.addMekaSuitBodyarmorModules`) | `maxStackSize = 1`. Exposes 5 module configs (listed under Technical behaviour). Requires `mekanism:gravitational_modulating_unit` enabled and powered for flight behaviours (`fly_always`, `stop_immediately`, `vertical_speed`); `fix_fov` and `mute_modulating_sound` check only whether this module is enabled. |

## Technical behaviour

### Module configuration options

| Label | Config ID | Default | Side | Actual code behaviour |
| --- | --- | --- | --- | --- |
| Defy Gravity Always | `gmut:fly_always` | `false` | Server + Client | When GMU is ready and `!player.isShiftKeyDown()` and `!player.getAbilities().flying`, sets `player.getAbilities().flying = true` and calls `player.onUpdateAbilities()`. |
| Stop Immediately | `gmut:stop_immediately` | `true` | Client | When GMU is ready, `flying`, and both `zza == 0.0F` and `xxa == 0.0F`, multiplies `deltaMovement` by `(0.0, 1.0, 0.0)` to zero horizontal drift while keeping vertical momentum. |
| Fix FOV | `gmut:fix_fov` | `false` | Client | In `ComputeFovModifierEvent`, unconditionally sets `e.setNewFovModifier(1.0F)` whenever the module is enabled. |
| Vertical Speed Modifier | `gmut:vertical_speed` | `OFF` (`1.0`) | Client (cycled via server packet) | When GMU is ready, flying as `LocalPlayer`, and camera entity is the player, holding jump (`+1`) or sneak (`-1`) adds `j * (speed - 1.0F) * flyingSpeed * 3.0F` to Y velocity. |
| Mute Modulating Sound | `gmut:mute_modulating_sound` | `false` | Client (Mixin) | `GravitationalModulationSoundMixin` injects at `HEAD` of `GravitationalModulationSound.shouldPlaySound(Player)` and cancels with `false` when enabled. |

### `VerticalSpeed` enum modes

| Mode | Multiplier | Added vertical term (`j = ±1`) |
| --- | --- | --- |
| `OFF` | `1.0` | `0.0` |
| `LOW` | `1.5` | `±0.5 × flyingSpeed × 3.0` |
| `MEDIUM` | `2.0` | `±1.0 × flyingSpeed × 3.0` |
| `HIGH` | `2.5` | `±1.5 × flyingSpeed × 3.0` |
| `ULTRA` | `3.0` | `±2.0 × flyingSpeed × 3.0` |

### Runtime mechanics

- **Readiness gate (`GMUTCommonPlayerTickHandler.isGravitationalModulationReady`):** fetches `MekanismModules.GRAVITATIONAL_MODULATING_UNIT` via `IModuleHelper.INSTANCE.getIfEnabled(stack, ...)` and checks `module.hasEnoughEnergy(stack, MekanismConfig.gear.mekaSuitEnergyUsageGravitationalModulation)` (`1000` J/t in this pack). No separate energy cost is deducted by `gmut`.
- **Keybinding & networking:** registers `key.gmut.vertical_speed` ("Vertical Speed Modifier Switch") under category `constants.gmut.key_category`, defaulting to unbound (`keyCode = -1`). Pressing it while the module is enabled sends `gmut:switch_vertical_speed` (`PacketSwitchVerticalSpeedPacket`) to the server with `shift = -1` if sneaking, else `+1`, and plays `MekanismSounds.HYDRAULIC`. The server updates `gmut:vertical_speed` via `moduleContainer.replaceModuleConfig(...)` and displays a mode-change message.
- **Mixins:** `gmut.mixin.client.json` registers `GravitationalModulationSoundMixin` (targets `mekanism.client.sound.GravitationalModulationSound#shouldPlaySound`, `remap = false`). `gmut.mixin.common.json` declares an empty `mixins` array.
- **Creative tab:** adds `gmut:module_gravitational_modulating_additional_unit` to `MekanismCreativeTabs.MEKANISM`.
- **Localization:** ships 7 language files (`de_de`, `en_us`, `ja_jp`, `ko_kr`, `pt_br`, `tr_tr`, `zh_cn`).

## Integrations

- [Mekanism](mekanism.md) (required): registers the module on MekaSuit bodyarmor via `MekanismIMC.addMekaSuitBodyarmorModules`, depends on `mekanism:gravitational_modulating_unit` and `MekanismConfig.gear.mekaSuitEnergyUsageGravitationalModulation` (`1000` J/t), uses `MekanismSounds.HYDRAULIC` and `MekanismCreativeTabs.MEKANISM`, and mixins into `mekanism.client.sound.GravitationalModulationSound`.

## Needs a runtime test

- Confirm whether `fix_fov = true` overrides spyglass zoom and bow draw in-game as the `ComputeFovModifierEvent` handler suggests.
- Confirm whether `stop_immediately` and `vertical_speed` (`ULTRA = 3.0`) behave smoothly with server-side movement validation when flying in survival.
- Confirm that `GravitationalModulationSoundMixin` cleanly mutes the modulating flight sound against the pinned Mekanism build (`10.7.20.86` in `LL-claude-test`) on the client.

## Evidence

- Packwiz entry: `pack/mods/gravitational-modulating-additional-unit.pw.toml` (`GravitationalModulatingAdditionalUnit-1.21.1-6.4.jar`, `sha1:244d8b57aa7d34e247f3dd09cacf647a9ba1cfab`, CurseForge project `656136` / file `6895172`, side `both`).
- Jar metadata & data: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `gmut.mixin.client.json`, `gmut.mixin.common.json`, `data/gmut/recipe/module_gravitational_modulating_additional_unit.json`, `data/gmut/advancement/recipes/misc/module_gravitational_modulating_additional_unit.json`, `assets/gmut/lang/en_us.json`.
- Decompiled source (`.cache/mod-reference/src/gravitational-modulating-additional-unit/main/giselle/gmut/`): `GravitationalModulatingUnitTweaks.java`, `common/GMUTCommonPlayerTickHandler.java`, `common/content/gear/mekasuit/{EntityModuleHelper,ModuleGravitationalModulatingAdditionalUnit,VerticalSpeed}.java`, `common/network/{GMUTPacketHandler,to_server/PacketSwitchVerticalSpeedPacket}.java`, `common/registries/{GMUTItems,GMUTModules}.java`, `client/{ClientEventHandler,ClientRegistration}.java`, `client/key/GMUTKeyHandler.java`, `client/mixin/GravitationalModulationSoundMixin.java`.
- Config & runtime data: `.cache/mod-reference/server-config/Mekanism/gear.toml` and Prism `config/Mekanism/gear.toml` (`gravitationalModulation = 1000`), `python3 scripts/mod_reference.py show gmut:{module_gravitational_modulating_additional_unit,gravitational_modulating_additional_unit}`, `python3 scripts/mod_reference.py show mekanism:module_gravitational_modulating_unit`, `.cache/mod-reference/runtime/tags_item.json`.
