+++
path = "mods/flux-networks.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Flux Networks

Flux Networks (`fluxnetworks`, `FluxNetworks-1.21.1-8.0.0.jar`, `both` sides, MIT, authors `Sonar Sonic, BloCamLimb`) provides cross-dimensional wireless FE energy networks, player/team network permissions, wireless inventory charging, energy storage blocks, and optional chunk loading on plugs/points. Per `docs/mods/rules.md:22`, it sits alongside [applied-flux](applied-flux.md). It registers **11** runtime items (`2` empty-obtain rows: `flux_dust`, `admin_configurator`).

Required dependencies: `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1, 1.22)`. Optional: `modernui`, `jei`, `the_one_probe`. Bundled JarJar libraries: none.

## In this pack

- **Quests (`pack/config/ftbquests/quests/chapters/useful_mods.snbt`):** Requests `fluxnetworks:flux_plug` (`:915,935`), `fluxnetworks:flux_point` (`:940`), and `fluxnetworks:flux_controller` (`:967`).
- **Reward tables:** `fracture_mastery_cache.snbt:29` (`flux_core`), `useful_utilities.snbt:29,34` (`flux_dust`, `flux_core`).
- **Pack overrides:** None under `pack/` (no KubeJS or config overrides).
- **Server config (`.cache/mod-reference/server-config/fluxnetworks-server.toml`, all defaults):**
  - `[networks]`: `maximumPerPlayer = 5`, `enableSuperAdmin = true`, `superAdminRequiredPermission = 1`.
  - `[general]`: `enableFluxRecipe = true` (left-click obsidian over bedrock/flux block with redstone in-world), `enableChunkLoading = true`.
  - `[blacklist]`: `blockBlacklistStrings = ["actuallyadditions:block_phantom_energyface"]`, `itemBlackListStrings = [""]`.
  - `[energy]`: `defaultLimit = 800000` FE/t; Basic `2,000,000` / `20,000`; Herculean `16,000,000` / `120,000`; Gargantuan `128,000,000` / `720,000`.
- **Common config (`.cache/mod-reference/server-config/fluxnetworks-common.toml`, all defaults):** `integration.enableGTCEU = true` (inactive; GTCEU absent) and One Probe display toggles.
- **Empty TSV obtain rows (2):**
  - `fluxnetworks:flux_dust` — created in-world via the bedrock/obsidian redstone crush mechanic (`enableFluxRecipe = true`), also rolled in `useful_utilities.snbt:29`.
  - `fluxnetworks:admin_configurator` — admin/creative tool with no survival recipe.

## Technical behaviour

- **No mixins.**
- **Relocation protection:** Tags all 6 network blocks and block entities (`flux_plug`, `flux_point`, `flux_controller`, and the 3 storage blocks) in `c:relocation_not_supported` (`block` and `tile_entity_type`) so cardboard boxes / movers cannot corrupt network state.
- **Config wipe recipes:** Each network block/storage includes a `fluxnetworks:config_wipe_recipe` recipe.
- **Lang:** 123 keys (`6` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Network nodes | `fluxnetworks:flux_plug` | Quest item (`useful_mods.snbt:935`). Extracts energy into a flux network (`defaultLimit = 800,000` FE/t; chunk-loadable). |
| Network nodes | `fluxnetworks:flux_point` | Quest item (`useful_mods.snbt:940`). Inserts energy from a flux network (`defaultLimit = 800,000` FE/t; chunk-loadable). |
| Network nodes | `fluxnetworks:flux_controller` | Quest item (`useful_mods.snbt:967`). Enables wireless player inventory charging across dimensions. |
| Energy storage | `fluxnetworks:basic_flux_storage` | `2,000,000` FE buffer, `20,000` FE/t transfer limit. |
| Energy storage | `fluxnetworks:herculean_flux_storage` | `16,000,000` FE buffer, `120,000` FE/t transfer limit. |
| Energy storage | `fluxnetworks:gargantuan_flux_storage` | `128,000,000` FE buffer, `720,000` FE/t transfer limit. |
| Tools | `fluxnetworks:flux_configurator` | Copies/pastes flux device settings. |
| Tools | `fluxnetworks:admin_configurator` | **Empty TSV obtain:** admin/creative tool, no survival recipe. |
| Materials | `fluxnetworks:flux_dust` | **Empty TSV obtain:** in-world obsidian/bedrock crush of redstone (`enableFluxRecipe = true`); reward table item. |
| Materials | `fluxnetworks:flux_core`, `fluxnetworks:flux_block` | Core crafting intermediates (`flux_core` in reward tables). |

## Integrations

- **Related:** [applied-flux](applied-flux.md) (FE in ME networks), [jei](jei.md).

## Needs a runtime test

- Confirm whether `enableChunkLoading = true` should remain unrestricted on the multiplayer server.

## Evidence

- Jar metadata & data: `FluxNetworks-1.21.1-8.0.0.jar` (`META-INF/neoforge.mods.toml`, `data/c/tags/`, `data/fluxnetworks/recipe/`).
- Pack files: `pack/config/ftbquests/quests/chapters/useful_mods.snbt:915-967`, `pack/config/ftbquests/quests/reward_tables/{fracture_mastery_cache,useful_utilities}.snbt`.
- Configs: `.cache/mod-reference/server-config/fluxnetworks-server.toml`, `.cache/mod-reference/server-config/fluxnetworks-common.toml`.
- Runtime data: `docs/mods/reference/data/flux-networks.tsv` (11 rows).
