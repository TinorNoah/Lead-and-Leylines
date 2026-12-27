+++
path = "mods/artifacts.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-26
gaps = []
+++

# Artifacts

45 wearable trinkets, an umbrella, and two foods that never run out. None can be crafted from nothing: players find them in chests, on a few mobs, and by killing Mimics. Each trinket does one clear thing (double jump, invisibility, walking on lava), so a find changes how someone plays.

## In this pack

- Everything runs on the mod's default configs. Nothing under `pack/` overrides it. The numbers on this page come from `artifacts/items.toml` and `artifacts/general.toml` as generated on the pack server.
- 48 of the 49 items can be obtained in survival. Only the Mimic Spawn Egg (`artifacts:mimic_spawn_egg`) is creative-only.
- One quest asks for any artifact: **Artifacts Trinkets** in Useful Mods. It gives 150 XP and a random reward.
- Trinkets go in Curios slots. The mod asks for 1 head, 1 necklace, 1 belt, 1 feet, and 2 hands slots. Other mods may add more.
- The chest loot is tied to vanilla loot table names, not to vanilla buildings. Many structure mods here reuse those tables, so their chests can hold artifacts too (see below).
- Five artifacts have an on/off key, and **all five keys are unbound** by default. The pack does not bind them. Until a player sets one under Controls > Artifacts, the only way to turn off the Scarf of Invisibility, the Charm of Shrinking, or the magnet is to take it off.

### Where artifacts come from

- **Mimics**: always one. The best source by far.
- **Chests**: one roll per chest that uses one of 30 vanilla loot tables. [Lootr](lootr.md) gives every player their own copy of a loot chest, so each player gets their own roll; a Mimic's artifact exists once. Chance of any artifact: bastion treasure 65%, big underwater ruin 45%, woodland mansion 40%, jungle temple 35%, mineshaft, stronghold, igloo, and end city 30%, pillager outpost, buried treasure, and hoglin stable 25%, desert temple 20%, monster room, nether fortress, ancient city, ruined portal, and shipwreck treasure 15%. Village chests run from 5% (most houses, butcher) to 20% (tannery, temple). Snowy and taiga houses have 8%.
- **Brushing**: 6.25% of suspicious sand and gravel finds in desert temples, desert wells, and ocean ruins are replaced by an artifact. In trail ruins only the rare finds count, not the common ones.
- **The full pool**: used by Mimics, campsite chests, and part of the bastion and mansion rolls. Most artifacts are about 2.3% each. Rarer: Umbrella and Whoopee Cushion 1.4%, Helium Flamingo 1.1%, Everlasting Beef 0.6%.

Structure packs whose chests use these vanilla tables include Epic Villages, Epic Structures, Epic Jungle Temples, Epic Witch Huts, ATi Structures, Towns and Towers, Create Sky Village, YUNG's Better Dungeons, Illager Invasion, and [L_Ender's Cataclysm](lendercataclysm.md).

Chests with their own tables can hold artifacts too, because of [Loot Integrations](loot-integrations.md) and its addons. They add 1 to 4 extra stacks to a chest, picked from fresh rolls of the vanilla tables. Those rolls include the artifact chance, and a modded item is four times as likely to be picked as a vanilla one. This reaches:

- YUNG's strongholds, desert temples, dungeons, Nether fortresses, and ocean monuments;
- most [When Dungeons Arise](when-dungeons-arise.md) and [Seven Seas](when-dungeons-arise-seven-seas.md) buildings;
- [Ice and Fire](iceandfire-ce.md) dragon caves and roosts, hydra and cyclops caves, graveyards, mausoleums, and myrmex hives, plus the drops of the gorgon, cyclops, and hydra;
- [Yggdrasil](yggdrasils.md) structures, the [Awesome Dungeon](awesome-dungeon.md) ocean and End editions, and vanilla trial chambers.

The vanilla tables also get 1 or 2 extra stacks this way. The percentages on this page are Artifacts' own roll only. The added chance is not calculated.

## Creatures and NPCs

| Name | ID | Stats | Where | Drops |
|---|---|---|---|---|
| Mimic | `artifacts:mimic` | 60 health, 5 damage, 0.8 knockback resistance, 10 XP | Underground campsites (30% of their chests), six Compat Structures buildings | Always exactly one artifact from the full pool |

- It looks like a chest and sits still ("dormant") until a player it can see comes within about 6 blocks, or hits it. Then it hunts within 16 blocks by hopping, and hurts on contact at most once a second. Lootr turns every loot chest in the pack into its own Loot Chest, and the Mimic wears that same texture, so the two look alike.
- **Arrows and other projectiles do nothing while it stands on the ground.** They only work while it is in the air, unless the damage ignores armor. The rule covers damage types in `#minecraft:is_projectile`: arrows, tridents, fireballs, and some modded bolts and thrown weapons. Guns get around it: bullets from [TaCZ](timeless-and-classics-zero.md) and [Point Blank](vics-point-blank.md) are not in that tag, and neither are Iron's Spells damage types.
- On Peaceful it never attacks. It panics and hops around instead.
- It never spawns naturally and never despawns. Each one is a single, non-repeating fight.
- Ars Nouveau jars, Supplementaries cages, Create seats, and Spectrum's Staff of Remembrance refuse it.

Mobs that can wear an artifact. The chance is 0.15% per mob, and only for natural spawns, not spawners or mobs placed with new terrain. The item is destroyed unless a player gets the kill.

| Name | ID | Can wear |
|---|---|---|
| Zombie | `minecraft:zombie` | Cowboy Hat, Bunny Hoppers, Scarf of Invisibility |
| Husk | `minecraft:husk` | Vampiric Glove, Thorn Pendant |
| Drowned | `minecraft:drowned` | Snorkel, Flippers |
| Skeleton | `minecraft:skeleton` | Night Vision Goggles, a drinking hat, Flame Pendant |
| Stray | `minecraft:stray` | Snowshoes, Steadfast Spikes |
| Bogged | `minecraft:bogged` | Antidote Vessel, Rooted Boots |
| Wither Skeleton | `minecraft:wither_skeleton` | Fire Gauntlet, Antidote Vessel |
| Piglin, Zombified Piglin | `minecraft:{piglin,zombified_piglin}` | Golden Hook, Universal Attractor, Obsidian Skull |
| Piglin Brute | `minecraft:piglin_brute` | Onion Ring, Strider Shoes |
| Ghast | `minecraft:ghast` | Any one of five hats and goggles, on 1 April only |

## Dimensions, biomes and structures

| Name | ID | Where | What is inside |
|---|---|---|---|
| Underground campsite | `artifacts:underground_campsite` | Caves in all 297 Overworld biomes of the pack, Y -60 to 40 | Campfire, furnace, a work station, then either a bed and one barrel or a stack of three or more barrels, plus one chest |
| Minimalist campsite | `artifacts:underground_minimalist_campsite` | Off (`minimalistCampsites = false`) | One chest or Mimic only |

The game makes 40 attempts per chunk and keeps one in ten. A spot needs a solid cave floor with some flat room and a ceiling within 6 blocks. It is a small feature, not a structure, so `/locate` and maps cannot find it.

The chest in each campsite:

- 30%: a Mimic instead of a chest.
- Otherwise 1 in 8: a trapped chest **with TNT under it**.
- Otherwise a normal chest. Twilight Forest adds its eight wooden chests to the same tag, but players do not see them: Lootr replaces them all with its Loot Chest.
- Contents: tools up to diamond, armor up to iron, junk, raw ores, a 30% chance of an enchanted book or golden apple, and a 15% chance of an artifact.

Each barrel is 70% likely to be filled, with one kind of goods: food, crops, books, ingots, gems, rails, minecarts, TNT, and similar. No artifacts.

[Compat Structure](compat-structure.md) adds six buildings around this mod, each with a Mimic already in place: a house (`good_house`), a lost campfire in taiga, a crimson and a warped campfire in the Nether, a meteor in the End highlands and midlands, and catacombs whose bottom room holds two Mimics. These Mimics are placed awake, so they hop around in the open instead of posing as a chest, and none of the six buildings has a loot chest. The Mimic is the reward. No other installed structure places one.

## Items and gear

All trinkets are rare, stack to 1, and are fireproof. Right-click equips them, except the Onion Ring, which gets eaten. "Best chests" lists the vanilla loot tables with the highest chance per chest. A dash means the Mimic or generic pool is as good as anything.

Head slot:

| Name | ID | Effect | Best chests |
|---|---|---|---|
| Plastic Drinking Hat | `artifacts:plastic_drinking_hat` | Eat 1.5 times and drink 2.5 times as fast | Mineshaft 2.5% (3 in 4 are this one) |
| Novelty Drinking Hat | `artifacts:novelty_drinking_hat` | Same, with a joke line in the tooltip | Same roll, 1 in 4 |
| Snorkel | `artifacts:snorkel` | 30 seconds of Water Breathing, refilled above water | Big underwater ruin 10.4%, buried treasure 2.8% |
| Night Vision Goggles | `artifacts:night_vision_goggles` | Constant but weak night vision (strength 0.15). Has a toggle key | Mineshaft 2.5% |
| Villager Hat | `artifacts:villager_hat` | +75 reputation with every villager, so cheaper trades | Igloo 7.5%, village houses 5% |
| Superstitious Hat | `artifacts:superstitious_hat` | +1 Looting | Stronghold 3.8%, underwater ruin 3.5% |
| Cowboy Hat | `artifacts:cowboy_hat` | +40% speed for mounts that take a saddle | Hoglin stable 3.7% |
| Angler's Hat | `artifacts:anglers_hat` | +1 Luck of the Sea and +1 Lure | Jungle temple 5.8% |

Necklace slot:

| Name | ID | Effect | Best chests |
|---|---|---|---|
| Lucky Scarf | `artifacts:lucky_scarf` | +1 Fortune | Igloo 7.5%, stronghold 3.8% |
| Scarf of Invisibility | `artifacts:scarf_of_invisibility` | Permanent Invisibility. The scarf itself and armor stay visible. Has a toggle key | Pillager outpost 2.5% |
| Cross Necklace | `artifacts:cross_necklace` | +20 ticks of invulnerability after each hit, so about 1.5 seconds instead of 0.5 | Bastion treasure 11.3%, village temple 5% |
| Panic Necklace | `artifacts:panic_necklace` | Speed I for 8 seconds after taking damage | Bastion treasure 4.1% |
| Shock Pendant | `artifacts:shock_pendant` | 25% chance to strike an attacker with lightning, only if the attacker is under open sky. Wearer is immune to lightning | Ancient city 1.9% |
| Flame Pendant | `artifacts:flame_pendant` | 40% chance to burn an attacker for 10 seconds and give the wearer Fire Resistance for 10 | Hoglin stable 3.7% |
| Thorn Pendant | `artifacts:thorn_pendant` | 50% chance to deal 2 to 6 damage to an attacker | Desert temple 2.9% |
| Charm of Sinking | `artifacts:charm_of_sinking` | Walk and mine on the sea floor as if on land, air lasts longer, no fall damage in water. Has a toggle key | Village temple 5% |
| Charm of Shrinking | `artifacts:charm_of_shrinking` | Half size. Has a toggle key | Monster room 3.8% |

Belt slot:

| Name | ID | Effect | Best chests |
|---|---|---|---|
| Cloud in a Bottle | `artifacts:cloud_in_a_bottle` | Double jump, stronger while sprinting, and it resets the fall. +3 blocks of safe fall | Underwater ruin 3.5% |
| Obsidian Skull | `artifacts:obsidian_skull` | Fire Resistance for 30 seconds on taking fire damage, then a 60-second cooldown | Mineshaft 2.5% |
| Antidote Vessel | `artifacts:antidote_vessel` | Cuts vanilla bad effects to 5 seconds: Blindness, Nausea, Mining Fatigue, Hunger, Levitation, Slowness, Poison, Weakness, Wither. **Not** Darkness, and no effect from other mods | Village temple 5%, bastion treasure 4.1% |
| Universal Attractor | `artifacts:universal_attractor` | Item magnet with a 5-block reach. Ignores items the wearer dropped. Has a toggle key | Ruined portal 1.5% |
| Crystal Heart | `artifacts:crystal_heart` | +10 max health (5 hearts) | Bastion treasure 4.1% |
| Helium Flamingo | `artifacts:helium_flamingo` | Swim through the air for 8 seconds, 15 seconds to recharge. Starts with the sprint key in mid-air, or by swimming out of water. Stopping early costs a 3-second wait | End city 8.6% |
| Chorus Totem | `artifacts:chorus_totem` | On a deadly hit, tries to teleport the holder 16 or more blocks away and leaves them at 9 health. Used up. Also works in the hand. Does not save from the void | Woodland mansion 27%, end city 12.9% |
| Warp Drive | `artifacts:warp_drive` | Ender pearls are not used up and do no damage, but each throw costs 2 hunger. With less hunger the pearl is spent as normal | Village temple 5%, end city 4.3% |

Hands slots (two can be worn):

| Name | ID | Effect | Best chests |
|---|---|---|---|
| Digging Claws | `artifacts:digging_claws` | +30% mining speed, and bare hands or any tool harvest like stone | Village toolsmith 7.5% |
| Feral Claws | `artifacts:feral_claws` | +30% attack speed | Village weaponsmith 6.7% |
| Power Glove | `artifacts:power_glove` | +4 attack damage | Stronghold 3.8% |
| Fire Gauntlet | `artifacts:fire_gauntlet` | Melee hits burn for 8 seconds | Bastion treasure 7.7% |
| Pocket Piston | `artifacts:pocket_piston` | +0.75 knockback | Village toolsmith 7.5% |
| Vampiric Glove | `artifacts:vampiric_glove` | Heals 20% of melee damage dealt, at most 6 per hit | Village armorer 2.5% |
| Golden Hook | `artifacts:golden_hook` | +50% experience from mobs | Bastion treasure 11.3% |
| Onion Ring | `artifacts:onion_ring` | Haste II for 6 seconds per hunger point eaten. Right-clicking it eats it (2 hunger), so equip it from the Curios screen | Mineshaft 5% |
| Pickaxe Heater | `artifacts:pickaxe_heater` | Raw ore drops come out smelted, with the smelting XP | Stronghold 3.8% |
| Withered Bracelet | `artifacts:withered_bracelet` | 30% chance to give Wither II for 8 seconds on a melee hit | Monster room 3.8% |

Feet slot:

| Name | ID | Effect | Best chests |
|---|---|---|---|
| Aqua-Dashers | `artifacts:aqua_dashers` | Sprint across any fluid. It fails after touching water or falling more than 6 blocks, until the next landing. Lava holds too, but burns without Fire Resistance | Stronghold 3.8% |
| Bunny Hoppers | `artifacts:bunny_hoppers` | +40% jump strength, +10 blocks of safe fall, rabbit hurt sounds | Jungle temple 5.8% |
| Kitty Slippers | `artifacts:kitty_slippers` | Creepers run away and will not target the wearer. Phantoms break off their dive with a hiss. Cat hurt sounds | Jungle temple 11.7% |
| Running Shoes | `artifacts:running_shoes` | +40% sprint speed, and sprinting steps up full blocks | Village armorer 2.5% |
| Snowshoes | `artifacts:snowshoes` | Walk on powder snow, +30% speed on snow | Ancient city ice box 20%, igloo 15% |
| Steadfast Spikes | `artifacts:steadfast_spikes` | Immune to knockback, no slipping on ice | Bastion treasure 4.1% |
| Flippers | `artifacts:flippers` | +70% swim speed | Big underwater ruin 10.4% |
| Rooted Boots | `artifacts:rooted_boots` | On grass, moss, podzol, or dirt paths: 1 hunger every 10 seconds, and eating acts as bone meal | Jungle temple 11.7% |
| Strider Shoes | `artifacts:strider_shoes` | Stand on lava while sneaking, immune to magma block damage | Monster room 3.8% |

Any slot, or not worn:

| Name | ID | Effect | Best chests |
|---|---|---|---|
| Whoopee Cushion | `artifacts:whoopee_cushion` | 12% chance to fart when sneaking or double jumping. **Wardens and sculk sensors hear it** | Bonus chest table 100%, village tannery 4.4% |
| Umbrella | `artifacts:umbrella` | Held: falls slowly (gravity cut by 87.5%), no fall damage, keeps rain off. Right-click: works as a shield | Village tannery 6.7%, buried treasure 2.8% |
| Mimic Spawn Egg | `artifacts:mimic_spawn_egg` | Spawns a Mimic. Creative only | - |

The bonus chest table is not only for the bonus chest world option. Some chests in ATi Structures, Epic Structures, Epic Jungle Temples, Epic Witch Huts, and Epic Villages use it, so each of those holds a Whoopee Cushion for certain.

Piglins treat anyone wearing a Golden Hook, Cross Necklace, Antidote Vessel, or Universal Attractor as wearing gold. They also pick those four up from the ground.

The Antidote Vessel, melee effects, and creeper rule are narrow on purpose. "Melee" means the player and mob attack damage types, dealt directly. Epic Fight swings count. Arrows, spells, and TaCZ bullets do not trigger the Fire Gauntlet, Vampiric Glove, or Withered Bracelet. **Point Blank guns do**: their shots deal plain player attack damage, and the [Apotheosis compat](apotheosis-x-point-blank-compat.md) runs the after-hit effects, so all three gloves work at gun range. The three pendants react to any living attacker whose hit runs the vanilla after-hit effects, which includes arrows. The creeper rule covers the vanilla creeper and the [Creeper Overhaul](creeper-overhaul.md) ones, not creeper-like mobs from other mods.

## Food and farming

| Name | ID | Food | How to get it |
|---|---|---|---|
| Everlasting Beef | `artifacts:everlasting_beef` | 3 hunger, 1.8 saturation, never used up, 15-second cooldown | 0.2% from a cow or mooshroom killed by a player, 5% in village butcher chests, 1.2% in hoglin stables |
| Eternal Steak | `artifacts:eternal_steak` | 8 hunger, 12.8 saturation, never used up, 15-second cooldown | Cook Everlasting Beef in a furnace, smoker, or campfire |

## Abilities and progression

| Name | ID | What it does | Source |
|---|---|---|---|
| Magnetism | `artifacts:magnetism` | Pulls dropped items to the holder. Reach is 1 block per level, at most 10 | Only the Universal Attractor (level 5). No potion |

The mod also adds attributes that any other item, quest, or script can use, such as `artifacts:generic.invincibility_ticks`, `artifacts:generic.eating_speed`, `artifacts:generic.mount_speed`, `artifacts:player.entity_experience`, `artifacts:player.villager_reputation`, and `artifacts:generic.flatulence`. The rest are `artifacts:generic.{attack_burning_duration,drinking_speed,movement_speed_on_snow,slip_resistance,sprinting_speed,sprinting_step_height}`.

## Lore and guidance

No book or story text. What exists:

- Three advancements under the vanilla Adventure tab: Amateur Archaeologist (find an artifact), Chest Slayer (kill a Mimic), and the hidden Adventurous Eater (eat the Onion Ring).
- The Novelty Drinking Hat's tooltip lets the hat boast about being "#1" and letting gravity do its drinking.
- Campsites tell a quiet story on their own: abandoned beds, cold campfires (only 1 in 10 is lit), and a chest that may be a Mimic or a bomb. Someone was here before, and something may still be.

## Integrations

- [Curios](curios.md): needed for every trinket. Without it they only show a warning.
- [Lootr](lootr.md): replaces campsite chests, trapped chests, and barrels with per-player ones. Mimics use Lootr's chest texture unless Lootr is set to vanilla textures.
- [Loot Integrations](loot-integrations.md) and its addons: carry artifacts into modded chests (see "Where artifacts come from").
- [Point Blank](vics-point-blank.md) with its [Apotheosis compat](apotheosis-x-point-blank-compat.md): gunshots trigger the melee gloves.
- [Twilight Forest](the-twilight-forest.md): adds its eight chests to `#artifacts:campsite_chests`.
- [Compat Structure](compat-structure.md): six structures with Mimics.
- [Creeper Overhaul](creeper-overhaul.md): its creepers fear the Kitty Slippers.
- [Apothic Compats](apothic-compats.md): puts all 45 slot trinkets in its Curios loot categories, the groups it uses for affixes and gems.
- [Ars Elemental](ars-elemental.md): lists the same 45 trinkets in `#ars_elemental:soulbound_extra`, so its Soulbound enchantment accepts them.
- ExpandAbility is bundled in the jar. It provides the swim and fluid-walking hooks for the Helium Flamingo, Charm of Sinking, Aqua-Dashers, and Strider Shoes.

## Needs a runtime test

- How often campsites really appear. The rules are known, the density in this pack's caves is not.
- The tooltip line that names a toggle key is added only when the player's world is not client-side, so it probably never shows.
- Whether movement artifacts (Cloud in a Bottle, Aqua-Dashers, Helium Flamingo) behave with ParCool and Epic Fight movement.

## Evidence

- `artifacts.registry.ModItems`: every item and its abilities. Numbers from `artifacts/items.toml`.
- `artifacts.entity.MimicEntity`: `hurt`, `playerTouch`, `NearestPlayerTargetGoal`, `tick`.
- `artifacts.event.ArtifactHooks`, `artifacts.component.ability.*`, `artifacts.component.SwimData`, `artifacts.effect.MagnetismMobEffect`, `artifacts.attribute.DynamicAttributeModifier`, `artifacts.item.UmbrellaItem`.
- `artifacts.mixin.item.NaturalSpawnerMixin` and `data/artifacts/loot_table/entity_equipment/`: worn artifacts.
- `artifacts.world.CampsiteFeature`, `AbstractCampsiteFeature`, and `data/artifacts/worldgen/`.
- `data/artifacts/loot_table/inject/` and `loot_modifiers/inject/`: chest percentages are table chance times item weight. `neoforge:loot_table_id` conditions tie them to vanilla table names.
- `.cache/mod-reference/runtime/`: biomes with the campsite feature, final tags. Structure templates in the installed jars: use of vanilla chest tables and Mimic placement.
- `artifacts.registry.ModKeyMappings`: unbound keys.
- `com.lootintegrations.loot.GlobalLootModifierIntegration` and `data/lootintegrations/loot/` in the Loot Integrations jars: extra stacks in modded chests.
- `noobanidus.mods.lootr.common.mixin.ticker`, tag `#lootr:convert/chests`, and `lootr-common.toml`: chest conversion and per-player loot.
- `artifacts.util.DamageSourceHelper.isMeleeAttack`, `com.vicmatskiv.pointblank.item.HurtingItem`, and `com.visteus.apothicpb.event.GunPostAttackHandler`: which hits count as melee.
- Compat Structure templates: Mimic NBT (`isDormant` is 0) and the missing loot tables.
