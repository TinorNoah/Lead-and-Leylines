# Title-Screen Live Heap Histogram (`8192 MiB`, `v0.3.7`)

Captured at the title screen immediately after `jcmd <pid> GC.run` via `jcmd <pid> GC.class_histogram` on Run 1 of [`docs/audit/client-boot-baseline-clean.json`](client-boot-baseline-clean.json) (`6,526.7 MiB` live heap / `995.6 MiB` Metaspace), and diffed against an identical capture **without** `MoreCulling` ([`docs/audit/bench-jfr-no-moreculling.json`](bench-jfr-no-moreculling.json): `5,801.6 MiB` live heap / `994.0 MiB` Metaspace).

> **Note on shallow vs retained bytes:** `GC.class_histogram` reports **shallow instance bytes** per class (`5,859.1 MiB` total objects with `MoreCulling`, `5,237.6 MiB` without). Backing primitives (`byte[]`, `int[]`, `Object[]`, `float[]`) hold the fields referenced by model, animation, and blockstate objects, while `jcmd GC.heap_info` after `GC.run` measures the true post-GC live heap delta (**`-725.1 MiB`** vs Run 1, **`-738.2 MiB`** vs the 3-run clean mean of `6,539.8 MiB`).

---

## 1. Top 25 Live Classes by Shallow Bytes (`With MoreCulling` + Diff vs `Without MoreCulling`)

| Rank | Class | Owner / Subsystem | Instances | Shallow MiB | Share | Delta vs No `MoreCulling` |
|---:|---|---|---:|---:|---:|---:|
| 1 | `byte[]` | `java.base` *(strings, JSON/UTF-8, buffers, compressed data)* | 10,814,594 | **889.9 MiB** | 15.2% | `+29.4 MiB` (`+805,867`) |
| 2 | `int[]` | `java.base` *(`BakedQuad` vertex data, voxel bitsets, lookup tables)* | 7,629,800 | **821.0 MiB** | 14.0% | **`+115.7 MiB`** (`+834,091`) |
| 3 | `net.minecraft.client.renderer.block.model.BakedQuad` | `minecraft` *(baked model faces)* | 7,300,743 | **334.2 MiB** | 5.7% | **`+113.3 MiB`** (`+2,474,929`) |
| 4 | `java.lang.Object[]` | `java.base` *(collections, lists, registries, maps)* | 3,565,583 | **299.0 MiB** | 5.1% | `+39.0 MiB` (`+374,368`) |
| 5 | `java.lang.String` | `java.base` *(9.84M strings: IDs, keys, models, config)* | 9,842,544 | **225.3 MiB** | 3.8% | `+18.4 MiB` (`+802,483`) |
| 6 | `float[]` | `java.base` *(animation keyframes, vertex transforms)* | 1,406,765 | **200.0 MiB** | 3.4% | `+5.3 MiB` (`+154,141`) |
| 7 | `net.minecraft.world.level.block.state.BlockState` | `minecraft` *(all registered blockstates)* | 1,234,345 | **169.5 MiB** | 2.9% | **`+9.4 MiB`** (`+0` inst — 8 B/state `MoreCulling` mixin field) |
| 8 | `org.joml.Vector3f` | `org.joml` *(model/animation vectors)* | 6,778,455 | **155.1 MiB** | 2.6% | `+3.5 MiB` (`+154,086`) |
| 9 | `software.bernie.geckolib.animation.keyframe.Keyframe` | `geckolib` *(entity/item animation keyframes)* | 3,460,482 | **132.0 MiB** | 2.3% | `+0.0 MiB` |
| 10 | `java.util.HashMap$Node` | `java.base` | 3,637,101 | **111.0 MiB** | 1.9% | `+2.6 MiB` |
| 11 | `mod.azure.azurelib.common.animation.controller.keyframe.AzKeyframe` | `azurelib` *(animation keyframes)* | 2,507,817 | **95.7 MiB** | 1.6% | `+0.0 MiB` |
| 12 | `it.unimi.dsi.fastutil.objects.ObjectArrayList` | `fastutil` *(quad lists, collection wrappers)* | 3,888,756 | **89.0 MiB** | 1.5% | `-0.0 MiB` |
| 13 | `java.util.ArrayList` | `java.base` | 3,616,934 | **82.8 MiB** | 1.4% | `+5.4 MiB` |
| 14 | `jdk.internal.vm.FillerElement[]` | `java.base` *(G1GC humongous/TLAB alignment filler)* | 90,859 | **79.7 MiB** | 1.4% | `+25.0 MiB` |
| 15 | `com.google.gson.internal.LinkedTreeMap$Node` | `gson` *(parsed JSON trees held in memory)* | 1,657,400 | **75.9 MiB** | 1.3% | `+0.2 MiB` |
| 16 | `java.util.LinkedHashMap$Entry` | `java.base` | 1,738,037 | **66.3 MiB** | 1.1% | `-0.0 MiB` |
| 17 | `java.util.HashMap$Node[]` | `java.base` | 421,249 | **62.9 MiB** | 1.1% | `+2.5 MiB` |
| 18 | `net.minecraft.world.phys.shapes.SubShape` | `minecraft` *(created by `MoreCulling` shape slicing)* | 1,104,692 | **59.0 MiB** | 1.0% | **`+59.0 MiB`** (`1,104,692 → 313`) |
| 19 | `long[]` | `java.base` *(BitSets / discrete voxel shapes)* | 276,327 | **56.6 MiB** | 1.0% | `+12.0 MiB` |
| 20 | `software.bernie.geckolib.cache.object.GeoVertex` | `geckolib` *(baked GeckoLib vertices)* | 2,471,872 | **56.6 MiB** | 1.0% | `-0.1 MiB` |
| 21 | `mod.azure.azurelib.common.cache.object.GeoVertex` | `azurelib` *(baked AzureLib vertices)* | 2,318,424 | **53.1 MiB** | 0.9% | `+0.0 MiB` |
| 22 | `net.minecraft.world.phys.shapes.VoxelShape[]` | `minecraft` *(`MoreCulling` `cullingShapesByFace` 6-element arrays)* | 1,239,850 | **47.5 MiB** | 0.8% | **`+47.2 MiB`** (`1,239,850 → 2,761`) |
| 23 | `net.minecraft.client.resources.model.ModelResourceLocation` | `minecraft` *(model keys)* | 1,889,682 | **43.3 MiB** | 0.7% | **`+11.5 MiB`** (`+504,444`) |
| 24 | `double[]` | `java.base` | 603,347 | **42.6 MiB** | 0.7% | `-20.0 MiB` |
| 25 | `org.joml.Matrix4f` | `org.joml` | 483,261 | **36.9 MiB** | 0.6% | `-0.0 MiB` |

*(Additionally at #28: `net.minecraft.world.phys.shapes.SliceShape`, `1,104,692` instances = `33.7 MiB`, delta `+33.7 MiB`; and `BlockBehaviour$BlockStateBase$Cache`, `676,457` instances = `20.6 MiB`, delta `+20.6 MiB`.)*

---

## 2. Targeted Subsystem Breakdown (What Makes Up the `6.53 GiB` Live Heap)

| Subsystem | Shallow Objects (With `MoreCulling`) | Delta Without `MoreCulling` | Key Drivers & Notes |
|---|---:|---:|---|
| **`MoreCulling` shape cache + forced caches** | `0.00 MiB` (`62` direct config objs) + `BlockState` mixin fields | **`-725.1 MiB` true live heap** (`-621.6 MiB` shallow) | `MoreCulling`'s `initShapeCache()` retains `1.24M` `VoxelShape[]` (`+47.2 MiB`), `1.10M` `SubShape` (`+59.0 MiB`), `1.10M` `SliceShape` (`+33.7 MiB`), `676k` `BlockStateBase$Cache` (`+20.6 MiB`), `9.4 MiB` `BlockState` mixin field, `+2.47M` `BakedQuad`s (`+113.3 MiB`), `+115.7 MiB` `int[]`, `+99k` `SimpleBakedModel` (`+5.4 MiB`), `+504k` `ModelResourceLocation` (`+11.5 MiB`), and `+517k` `SoftReference` (`+19.7 MiB`). |
| **Baked & unbaked models (`Dynamic` + `Permanent`)** | **`394.3 MiB`** (`9.69M` inst) *(+ `int[]` vertices)* | `-139.6 MiB` shallow (`-3.42M` inst) | Even **without** `MoreCulling`, **`4.83M` `BakedQuad`s (`220.9 MiB` + `~705 MiB` `int[]`!)** remain live at the title screen (`4,680` permanent models, item models, `reinhardtshbm` `ModifyBakingResult`, `SimpleBedrockModel`). |
| **Blockstates, `VoxelShape`s & `FerriteCore`** | **`375.3 MiB`** (`7.20M` inst) | `-169.6 MiB` shallow | **`1,234,345` `BlockState`s** (`169.5 MiB` / `160.1 MiB` without MC) + `FerriteCore` `FastMapEntryMap` (`18.8 MiB`) + `BinaryFastMapKey` (`1.3 MiB`). Without `MoreCulling`, `VoxelShape` objects drop to `ArrayVoxelShape` (`8.5 MiB`), `BitSetDiscreteVoxelShape` (`12.1 MiB`), and Lithium `VoxelShapeSimpleCube` (`2.7 MiB`). |
| **`ModernFix` direct classes** | **`5.5 MiB`** (`124.7k` inst) | `0.0 MiB` | `CompactUnihexContents$Shorts` / `$Bytes` (`5.5 MiB`) font compression + `4` `DynamicModelCache` / `LRUMap` wrappers; the baked objects cached inside them are counted under `BakedQuad` / `SimpleBakedModel` above. |
| **Recipes & ingredients (Title Screen)** | **`0.28 MiB`** (`17.0k` inst) | `0.0 MiB` | **Negligible at title screen** — recipes and JEI indexes load when entering a world / starting the integrated server. |
| **`GeckoLib` + `AzureLib` animations & geo caches** | **`525.0 MiB`** (`17.41M` inst) *(+ JOML `192 MiB` / `float[]`)* | `~0 MiB` | Persistent entity/armor/gun keyframe + `GeoVertex` caches loaded across mods (`267.4 MiB` GeckoLib + `257.6 MiB` AzureLib, plus shared `Vector3f`/`float[]`). |
| **Top non-JDK / non-Minecraft mod class owners** | — | — | `geckolib` (`267.3 MiB`), `azurelib` (`257.7 MiB`), `org.joml` (`202.4 MiB`), `fastutil` (`156.9 MiB`), `asm`/`asm.tree` (`115.9 MiB`), `tacz` (`69.7 MiB`), `guava` (`59.0 MiB`), `kotlin.reflect` (`54.9 MiB`), `jdk.zipfs` (`35.3 MiB`), `mixin` (`34.0 MiB`), `datafixerupper` (`33.2 MiB`), `reinhardtshbm` (`28.5 MiB`), `gson` (`23.9 MiB`), `ferritecore` (`20.8 MiB`), `neoforge` (`17.5 MiB`), `punchy` (`15.0 MiB`), `rhino` (`8.5 MiB`), `entity_model_features` (`7.7 MiB`). |
