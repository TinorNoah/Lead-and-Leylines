+++
path = "mods/parcool.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# ParCool! ~ Minecraft Parkour ~

ParCool! (`parcool`, `ParCool-1.21.1-4.0.2.0.jar`, `both` sides) adds parkour movement actions (dodge, wall jump, wall run, fast run, breakfall, grappling, ziplines, slide, crawl) driven by a configurable stamina and learning system, plus Traceur gear, zipline/grapple items, and a Patchouli guide (`parcool_guide`). It registers 9 TSV IDs: 1 mob effect (`inexhaustible`) and 8 items.

No required dependencies.

## In this pack

- **First-join guide suppressed & moved to Akashic Tome:** `pack/global_packs/required_data/lead-leylines-starting-kit/data/parcool/loot_table/grant_parcool_guide.json` overrides the grant table to `{"type": "minecraft:empty"}`. Both Akashic Tomes (`Welcome` and `Lost Your Tome?`) in `pack/config/ftbquests/quests/chapters/getting_started.snbt:76-79,515-518` pre-load `parcool:parcool_guide`; `useful_mods.snbt:1331` also tracks it.
- **Default keybinds (`pack/config/defaultoptions/keybindings.txt:9-11`):** Binds `dodge`, `breakfall`, and `horizontal_wall_run` to `key.keyboard.left.alt`.
- **Server config (`.cache/mod-reference/server-config/parcool-server.toml`):** Configures per-action stamina costs and learning gates (e.g., `wall_jump`, `wall_run`, and `fast_run` have `need_learning = true`; `grapple` and `ride_zipline` are available with `learn_cost = 0`). AttributeFix defaults exist for `parcool.{charge_jump.power,fast_run.speed,max_stamina,breakfall.damage_reduction,stamina_recovery,fast_swim.speed,slide_down.deceleration,horizontal_wall_run.duration}`.

### Problems found

- **Shared `Left Alt` keybind** across `dodge`, `breakfall`, and `horizontal_wall_run` (context-dependent by design, though players may notice overlaps with other mods using Left Alt).

## Technical behaviour

- **Mixins (`parcool.mixins.json`, `JAVA_17`):** 4 common mixins (`common.EntityMixin`, `common.LivingEntityMixin`, `common.PlayerMixin`, `common.ServerGamePacketListenerImplMixin`) and 10 client mixins (`client.AbstractClientPlayerMixin`, `client.CameraMixin`, `client.ClientLevelMixin`, `client.ItemInHandRendererMixin`, `client.LivingRendererMixin`, `client.LocalPlayerMixin`, `client.OptionsMixin`, `client.PlayerItemInHandLayerMixin`, `client.PlayerModelMixin`, `client.PlayerRendererMixin`).

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Inexhaustible | `parcool:inexhaustible` | Grants stamina exhaustion immunity during parkour actions. |

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Grappling Hook | `parcool:grappling_hook` | Grapple tool (`grapple.available = true`). |
| Hook | `parcool:hook` | Crafting component for grappling/zipline hooks. |
| Iron Zipline Hook | `parcool:iron_zipline_hook` | Iron-tier zipline riding hook. |
| Wooden Zipline Hook | `parcool:wooden_zipline_hook` | Basic zipline riding hook. |
| Zipline Rope | `parcool:zipline_rope` | Rope used to construct ziplines. |
| Traceur's Boots | `parcool:traceur_boots` | Parkour boots (Curios/armor). |
| Traceur's Gloves | `parcool:traceur_gloves` | Parkour gloves (Curios/armor). |
| ParCool Guide | `parcool:parcool_guide` | Patchouli guide book (pre-loaded in Akashic Tome). |

## Integrations

- **Installed bridges/addons:** [epic-fight-x-parcool](epic-fight-x-parcool.md), [parcool-compatibility-addon-neoforge-edition](parcool-compatibility-addon-neoforge-edition.md), [epic-fight-mod](epic-fight-mod.md), [curios](curios.md), [patchouli](patchouli.md).

## Needs a runtime test

- Confirm Left Alt bindings do not conflict with Epic Fight dodge/combat keys during active play.

## Evidence

- Jar metadata: `ParCool-1.21.1-4.0.2.0.jar` (`parcool.mixins.json`).
- Pack files: `pack/global_packs/required_data/lead-leylines-starting-kit/data/parcool/loot_table/grant_parcool_guide.json`, `pack/config/defaultoptions/keybindings.txt:9-11`, `pack/config/ftbquests/quests/chapters/getting_started.snbt:76-79,515-518`, `pack/config/ftbquests/quests/chapters/useful_mods.snbt:1331`.
- Configs: `.cache/mod-reference/server-config/parcool-server.toml`.
- Runtime data: `docs/mods/reference/data/parcool.tsv` (9 rows).
