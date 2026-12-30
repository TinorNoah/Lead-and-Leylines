+++
path = "mods/geckolib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# GeckoLib

GeckoLib (`geckolib`, `geckolib-neoforge-1.21.1-4.9.6.jar`, `both` sides, license `MIT`, authors `Gecko, Eliot, AzureDoom, DerToaster, Tslat, Witixin`) is a 3D keyframe animation and geometry rendering engine used by content, boss, magic, tech, weapon, and biome mods in this pack. Players see its effect through animated entities, armor, items, and block entities provided by dependent mods.

## In this pack

- **Build:** `geckolib-neoforge-1.21.1-4.9.6.jar` (`sha1:56a92ca535021e7ebcc55c51617500d708416ca0`, CurseForge `388172` / file `9939003`, `side = "both"`, `639,024` bytes, `pack/mods/geckolib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`):** `modId = "geckolib"`, `version = "4.9.6"`, `displayName = "GeckoLib 4"`, `Built-On-Minecraft: 1.21.1`, `modLoader = "javafml"` `[4,)`, no `pack.mcmeta`, no bundled JarJar libraries.
- **Dependencies:** Requires `neoforge` (`[21.1.150,)`, `BOTH`; pack ships `21.1.268`) and `minecraft` (`[1.21,)`, `BOTH`). Marks `geckoanimfix` as `incompatible` (`BOTH`; not installed).
- **Pack overrides / configs:** No config file under `pack/config/` or `.cache/mod-reference/server-config/`, and none generated on the client. Under `pack/global_packs/required_resources/lead-leylines-armageddon-models/assets/armageddon_mod/animations/`, the pack republishes `arion__tyrant_of_the_emerald_wrath.animation.json` and `zoranth__the_forgotten_one.animation.json` under sanitized `ResourceLocation`-safe names (referencing `geckolib_format_version`).
- **Content:** Library only — `0` TSV rows (`data/geckolib.tsv` absent), `0` lang keys. Registers one data component type, `geckolib:stack_animatable_id` (`Codec.LONG`, `ByteBufCodecs.VAR_LONG`, persistent and network-synchronized), used to track per-stack singleton animation instances.

### Problems found

- **Doc drift (`docs/mods/worldgen.md:13`, `docs/mods/content.md:60`, `docs/mods/content.md:114`, `docs/mods/deferred.md:24`):** Still cite GeckoLib `4.9.3`; the pack installs `4.9.6` (which `geckolibbetterfps` `1.1.0` requires as `[4.9.6,5)`).
- **Inaccurate note in `docs/mods/known-client-asset-issues.md:59`:** States that `pointblank`, `twilight_spellbooks`, `farmers_spell`, and `block_factorys_bosses` geo files newer than `1.12.0` "do not load" on GeckoLib. In `GeckoLibCache.loadModels`, `FormatVersion` `V_1_14_0`, `V_1_21_0`, and unknown/null versions log a warning and still fall through to `BakedModelFactory.getForNamespace(...).constructGeoModel(GeometryTree.fromModel(model))`.
- **Upstream duplicate dependency declaration (Armageddon):** `Armageddon-for-NeoForge-1.21.1-v3.3.0d-Polished.jar`'s `META-INF/neoforge.mods.toml` lists `geckolib` (`[0,)`, `BOTH`) twice — once as `required` (lines 32–37) and once as `optional` (lines 45–50).

## Technical behaviour

- **Entrypoints:** `GeckoLib` (`@Mod("geckolib")`) registers `GeckoLibNetworkingNeoForge`, the `DATA_COMPONENTS_REGISTER` (`geckolib:stack_animatable_id`), and `GeckoLibConstants.init()`; on `Dist.CLIENT`, `GeckoLibClient.init()` calls `GeckoLibCache.registerReloadListener()`.
- **Service providers (`META-INF/services/`):** `GeckoLibClient`, `GeckoLibEvents`, `GeckoLibNetworking`, `GeckoLibPlatform`.
- **Asset loading (`GeckoLibCache`):** Registers a client `PreparableReloadListener` that asynchronously parses `animations/**/*.json` and `geo/**/*.json`, skipping namespaces `moreplayermodels`, `customnpcs`, and `gunsrpg` by default (`registerNamespaceExclusion` allows adding more). `FormatVersion` defines `1.12.0`, `1.14.0`, and `1.21.0`; only `1.12.0` loads without warning, while `1.14.0`, `1.21.0`, and unknown versions warn and still attempt model construction.
- **Animation engine:** Supports `GeoEntity`, `GeoBlockEntity`, `GeoItem`, `GeoReplacedEntity`, `SingletonGeoAnimatable`, and stateless animatables. `EasingType` registers `33` easing names (`linear`, `none` alias, `step`, `catmullrom`, plus `in`/`out`/`inOut` variants for `sine`, `quad`, `cubic`, `quart`, `quint`, `expo`, `circ`, `back`, `elastic`, and `bounce`). Keyframe events cover sounds (`SoundKeyframeEvent` / `AutoPlayingSoundKeyframeHandler`), particles (`ParticleKeyframeEvent`), and custom instructions (`CustomInstructionKeyframeEvent`).
- **Data tickets (`DataTickets`):** `7` runtime tickets (`block_entity`, `itemstack`, `entity`, `equipment_slot`, `entity_model_data`, `tick`, `item_render_perspective`) and `7` serializable tickets (`geckolib:anim_state`, `geckolib:anim`, `geckolib:use_ticks`, `geckolib:active`, `geckolib:open`, `geckolib:closed`, `geckolib:direction`).
- **Networking (`GeckoLibNetworkingNeoForge` / `GeckoLibNetworking`):** Registers an optional `geckolib` payload channel with `15` clientbound (`playToClient`) packets: data sync, animation trigger, stop-triggered animation, stateless play, and stateless stop for each of entity, block entity, and singleton animatables.
- **Mixins (`geckolib.mixins.json`, `7` total, `JAVA_17`, `defaultRequire = 1`):**
  - Common (`3`): `AbstractContainerMenuMixin` (strips `stack_animatable_id` on `doClick` copies; enforces ID equality in `synchronizeSlotToRemote` and `triggerSlotListeners`), `ItemStackMixin` (strips `stack_animatable_id` on partial `split` copies; ignores it inside `isSameItemSameComponents`), `LivingEntityMixin` (checks `stack_animatable_id` equality in `equipmentHasChanged`).
  - Client (`4`): `BlockEntityWithoutLevelRendererMixin` (routes `renderByItem` to `GeoRenderProvider`), `HumanoidArmorLayerMixin` (wraps `renderArmorPiece` to render Geo armor), `LevelRendererMixin` (updates `query.actor_count` in `MathParser` and tracks `geckolib$renderingWorld`), `TextureManagerMixin` (priority `2000`, `require = 0`, wraps `SimpleTexture` creation to substitute `AnimatableTexture` for animated textures).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `ModelPart$Cube`, `ModelPart.cubes`, `AgeableListModel` scaling/offset fields, `LevelRenderer.renderBuffers` / `shouldShowEntityOutlines`, `BufferBuilder.building`, `EntityRenderDispatcher.renderers`, `ItemRenderer.blockEntityRenderer`, `RenderStateShard` inner shards, `RenderType$CompositeState` / `create(...)`, `PatchedDataComponentMap.copyOnWrite`, `OutlineBufferSource$EntityOutlineGenerator`, and `VertexMultiConsumer$Double`.

## Integrations

Dependency and compatibility declarations verified from installed jars' `META-INF/neoforge.mods.toml`:

- **Required by (26 installed mods, all `BOTH`):**
  - [AdvancedAE](advancedae.md) (`advanced_ae`, `[4.8.2,)`)
  - [Aquamirae](aquamirae.md) (`aquamirae`, `[4.8.0,)`)
  - [Armageddon](armageddon.md) (`armageddon_mod`, `[0,)` — duplicated as `optional` in its TOML)
  - [Ars Nouveau](ars-nouveau.md) (`ars_nouveau`, `[4.2.1,)`)
  - [Bosses of Mass Destruction](bosses-of-mass-destruction-forge.md) (`bosses_of_mass_destruction`, `[4.5.8,)`)
  - [Bosses' Rise](bossesrise.md) (`block_factorys_bosses`, `[4.8.2,5)`)
  - [CelesTech](celestech.md) (`celestech`, `[4.9.3,)`)
  - [Create: Wizardry](create-wizardry.md) (`create_wizardry`, `[4.7.0,)`)
  - `creeperoverhaul` (`creeper-overhaul`, `[4.5.5,)`)
  - [Critters and Companions](critters-and-companions.md) (`crittersandcompanions`, `[4.9.1,)`)
  - `endermanoverhaul` (`enderman-overhaul`, `[4.7,)`)
  - `farmers_spell` (`farmers-spell`, `[4.9.2,)`)
  - `gbf` (`geckolibbetterfps`, `[4.9.6,5)` — pins the pack's current minimum)
  - [Integrated Superheroes](integrated-superheroes.md) (`integrated_superheroes`, `[4.7,)`)
  - [Iron's Lib](irons-lib.md) (`irons_lib`, soft Maven version `4.9.3`)
  - [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) (`irons_spellbooks`, `[4.7.5.1,)`)
  - [Kryzenth](kryzenth.md) (`kryzenth`, `[4.7,)`)
  - [Mowzie's Mobs](mowzies-mobs.md) (`mowziesmobs`, `[4.8.3,)`)
  - [Myths and Legends](myths-n-legends.md) (`mythsandlegends`, `[4.7,)`)
  - [NeoVitae](neovitae.md) (`neovitae`, `*`)
  - [Oh The Biomes We've Gone](oh-the-biomes-weve-gone.md) (`biomeswevegone`, `[4.6,)`)
  - [Oritech](oritech.md) (`oritech`, `*`)
  - [Patakos Bosses](patakos-bosses.md) (`patakos_bosses`, `[4.9,)`)
  - [TaCZ Turrets](tacz-turrets.md) (`tacz_turrets`, `[4.9.4,)`)
  - [Vic's Point Blank](vics-point-blank.md) (`pointblank`, `[4.9.2,)`)
  - [YUNG's Cave Biomes](yungs-cave-biomes.md) (`yungscavebiomes`, `[4.7.6,)`)
- **Optional for (3 installed mods, all `BOTH`):** [Born in Chaos](born-in-chaos.md) (`born_in_chaos_v1`, `[0,)`), [Superb Warfare](superb-warfare.md) (`superbwarfare`, `[4.7.0,)`), and [Twilight Endgame](twilight-endgame.md) (`twilight_endgame`, `[0,)`).
- **Compatibility mixins / version guards:**
  - [Epic Fight](epic-fight-mod.md) ships optional `epicfight-compat.geckolib.mixins.json` (`MixinGeoArmorRenderer`, client-only, `required: false`).
  - `alltheleaks` declares `geckolib` `(,4.5]` as `incompatible` (`BOTH`) for memory-leak fixes; `4.9.6` is outside that range.

Four menu/UI jars (`drippy-loading-screen`, `fancymenu`, `konkrete`, `melody`) were absent from `.cache/mod-files/` and the `LL-claude-test` mods folder during the scan, so their TOMLs were not checked.

## Needs a runtime test

- Confirm in-game how models from `pointblank`, `twilight_spellbooks`, `farmers_spell`, and `block_factorys_bosses` that emit `Unsupported geometry json version` warnings (`1.14.0` / `1.21.0`) actually render, since `GeckoLibCache.loadModels` still passes them to `constructGeoModel`.

## Evidence

- `pack/mods/geckolib.pw.toml` (`geckolib-neoforge-1.21.1-4.9.6.jar`, `sha1:56a92ca535021e7ebcc55c51617500d708416ca0`, CurseForge `388172` / `9939003`, `side = "both"`).
- Archive metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/services/*`, `geckolib.mixins.json`.
- Decompiled source under `.cache/mod-reference/src/geckolib/main/` (`197` `.java` files): `GeckoLib.java`, `GeckoLibClient.java`, `GeckoLibConstants.java`, `cache/GeckoLibCache.java`, `loading/json/FormatVersion.java`, `animation/EasingType.java`, `constant/DataTickets.java`, `network/GeckoLibNetworkingNeoForge.java`, `service/GeckoLibNetworking.java`, and all `7` classes under `mixin/`.
- Pack resource overrides: `pack/global_packs/required_resources/lead-leylines-armageddon-models/assets/armageddon_mod/animations/`.
- Existing docs checked: `docs/mods/worldgen.md:13`, `docs/mods/content.md:60`, `docs/mods/content.md:114`, `docs/mods/deferred.md:24`, `docs/mods/known-client-asset-issues.md:59`.
- Upstream links (from `neoforge.mods.toml`): https://github.com/bernie-g/geckolib/issues and http://geckolib.com/
