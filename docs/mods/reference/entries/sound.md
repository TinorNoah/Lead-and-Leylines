+++
path = "mods/sound.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Sounds

Sounds (`sounds`, `sounds-2.4.22+lts+1.21.1-neoforge.jar`, `client` side, ARR license, authors `IMB11, cassiancc`) adds configurable UI, inventory, status-effect, chat, and world-interaction sound effects while enhancing vanilla sounds. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `sounds-2.4.22+lts+1.21.1-neoforge.jar` (`side = "client"`, `pack/mods/sound.pw.toml`).
- **Existing docs:** Matches `docs/mods/utility.md:112` (note that line mislabels MRU as ARR; Sounds itself is `ARR`, whereas [mru](mru.md) is `MIT`).
- **Pack overrides:** None under `pack/config/`. Generated client runtime configs live under `config/sounds/`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** `clientSideOnly = true`. Required `neoforge` `[4,)`, `minecraft` `[1.21, 1.21.1]`, `mru` `[1.0.19+LTS+1.21.1,)` ([mru](mru.md)), and `yet_another_config_lib_v3` `[*,)` ([yacl](yacl.md)), all `side = "CLIENT"`. Optional: `rsls`.
- **Bundled JarJar library:** `META-INF/jarjar/mixinextras-neoforge-0.5.0.jar`. No access transformer.
- **Mixins (`sounds.mixins.json`, `JAVA_21`, `minMixinExtrasVersion = 0.5.0-rc.1`, `defaultRequire = 1`):** `0` common, `0` server, `33` client (`ActionControllerElementMixin`, `BlockSoundMixin`, `SoundManagerMixin`, `SoundsOptionsScreenMixin`, `TitleScreenWidget`, `accessors.BlockAccessor`, `compat.AmendmentsDirectionalCakeMixin`, `compat.InventiveInventoryCompatMixin`, `compat.InventorioCompatMixin`, `compat.TrashSlotFix`, `ui.CreativeInventorySoundEffects`, `ui.CreativeScreenHandlerMixin`, `ui.EditBoxSoundEffects`, `ui.HotbarKeybindSoundEffects`, `ui.HotbarSoundEffects`, `ui.ItemDragSoundEffect`, `ui.ItemDropSoundEffect`, `ui.ItemTransferSoundEffects`, `ui.MentionSoundEffect`, `ui.PlayerEntityMixin`, `ui.ScreenSoundEffect`, `ui.TypingSoundEffect`, `world.actions.CakeEatSoundMixin`, `world.actions.EnderpearlVarietyMixin`, `world.actions.FrostWalkerSoundsMixin`, `world.actions.LeadSnappingSoundMixin`, `world.actions.PlantPotFillSoundMixin`, `world.mechanics.BowPullSoundEffect`, `world.mechanics.DaylightDetectorBlockMixin`, `world.mechanics.FurnaceMinecartEntityMixin`, `world.mechanics.JukeboxBlockEntityMixin`, `world.mechanics.RepeaterBlockMixin`, `world.mechanics.SwordSwingSoundEffect`).
- **Client runtime configs (`config/sounds/`):** `5` JSON files: `chat.json`, `event.json` (status-effect gain/lose sounds enabled, `ignoreSilencedStatusEffects = true`), `mod_utils.json` (`hideSoundsButtonInSoundMenu = false`), `ui.json` (inventory/hotbar/drag/drop/typing sounds enabled, `ignoreEmptyInventorySlots = false`), and `world.json` (`enableEnderpearlVariety = true`, `disableBlocksEntirely = false`, `ignoredBlocks = []`, world action/mechanic sounds enabled).

## Integrations

- **Required dependencies:** [mru](mru.md) and [yacl](yacl.md).
- **Compat mixin:** [amendments](amendments.md) (`compat.AmendmentsDirectionalCakeMixin`).

## Evidence

- `pack/mods/sound.pw.toml` (`sounds-2.4.22+lts+1.21.1-neoforge.jar`, sha1 `cbfa42a31515e1bac4bafcdd974fbba29b7d106a`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `sounds.mixins.json`, `META-INF/jarjar/mixinextras-neoforge-0.5.0.jar`.
- Client runtime configs: `config/sounds/{chat,event,mod_utils,ui,world}.json`.
- `docs/mods/utility.md:112`.
