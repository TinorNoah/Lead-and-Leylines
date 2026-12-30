+++
path = "mods/notenoughrecipebook.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Not Enough Recipe Book [NERB]

Not Enough Recipe Book (`nerb`, `nerb-neoforge-0.6.2.1-1.21.1.jar`, `both` sides, All Rights Reserved, author `Shatterbyte`) disables Minecraft's vanilla recipe book and strips its recipe-unlock overhead while leaving JEI intact (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `nerb-neoforge-0.6.2.1-1.21.1.jar` (`sha1:4cbe7bc85a2dc12820c6e88355dd3eed7dfeaea8`, CurseForge `738663` / file `10118579`, `side = "both"`, `pack/mods/notenoughrecipebook.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `version = "0.6.2.1+1.21.1"` (no `pack.mcmeta` in jar).
- **Dependencies:** Requires `neoforge` (`[21.1.219,)`, `BOTH`), `minecraft` (`[1.21.1,1.21.2)`, `BOTH`), and `octolib` (`[0.6.2,)`, `BOTH`).
- **Mixins (`nerb-common.mixins.json`, `7` common, `8` client, `0` server):**
  - Common: `ConfigManagerMixin`, `PlayerAdvancementsAccessor`, `PlayerAdvancementsMixin`, `PlayerListMixin`, `RecipeManagerMixin`, `ServerPlayerMixin`, `ServerRecipeBookMixin`.
  - Client: `ButtonMixin`, `ClientPacketListenerMixin`, `ClientRecipeBookMixin`, `ContainerEventHandlerMixin`, `RecipeBookComponentMixin`, `ScreenMixin`, `compat.emi.EMISidebarPanelMixin`, `compat.emi.EMIScreenManagerMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime configs (`config/nerb/`):**
  - `server.yaml`: `recipeBookMode: DISABLED`, `clearRecipeBookData: true`, `recipeWhitelist: []`, `recipeBlacklist: []`.
  - `client.yaml`: `buttonMode: HIDDEN` (hides the recipe book button and skips client recipe book updates).
  - `general.yaml`: `buttonMode: TOGGLE` (legacy/general config file present alongside split `server.yaml` and `client.yaml`).
  - `compat/emi.yaml`: `toggleableSidebars: [craftables]` (inactive; `emi` is not installed).

## Technical behaviour

- **Split config difference:** Runtime `config/nerb/client.yaml` sets `buttonMode: HIDDEN`, whereas `config/nerb/general.yaml` still holds `buttonMode: TOGGLE`. Check in-game if the button is expected to toggle JEI or remain hidden.
- **Doc drift (`docs/mods/utility.md:115`):** Still lists `Not Enough Recipe Book-NEOFORGE-0.4.3+1.21.jar`; the pack installs `0.6.2.1-1.21.1` (TOML version `0.6.2.1+1.21.1`).
- **Pack role (`docs/mods/deferred.md:87`):** Covers vanilla recipe-book removal directly without `Recipe Essentials` (removed 2026-11-14).

## Integrations

- **Required library:** `octolib` (`[0.6.2,)`).
- **Optional viewer compat:** Hooks `emi` sidebars via `compat.emi.*` mixins (`emi` is not installed); [Just Enough Items (JEI)](jei.md) serves as the pack's recipe viewer.

## Evidence

- `pack/mods/notenoughrecipebook.pw.toml` (`nerb-neoforge-0.6.2.1-1.21.1.jar`, sha1 `4cbe7bc85a2dc12820c6e88355dd3eed7dfeaea8`, CurseForge `738663` / `10118579`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `nerb-common.mixins.json` (`0` `pack.mcmeta`).
- Runtime configs: `config/nerb/server.yaml`, `config/nerb/client.yaml`, `config/nerb/general.yaml`, and `config/nerb/compat/emi.yaml`.
