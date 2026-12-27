+++
path = "mods/armageddon.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-27
gaps = []
+++

# Armageddon

The pack's progression spine. Twelve Keepers each lock one tier of blocks, tools, and armor. Beating them in order opens the next tier, and killing the Bringer of Doom's second form turns on Hardmode.

## In this pack

Build `Armageddon-for-NeoForge-1.21.1-v3.3.0d-Polished.jar`, both sides, needs GeckoLib. Progression, Nether lock, enchantment lock, and block locks are on, as by default. The pack changes two things: which boss starts Hardmode (`armageddon_mod_keeper_config.toml`) and the text of eight lore scrolls (`armageddon_mod_config.toml`).

- The [pack scripts](../pack/kubejs-scripts.md) replace seven summon recipes with cross-mod ones, add dimension locks, and put other mods' gear into the tier tags. [Armageddon Tooltips](armageddon-tooltips.md) shows the tier on items.
- `leylines_patches` lets machines (fake players) use locked tools. A real player still cannot.
- `lead-leylines-armageddon-models` fixes model file names the game rejects.

### Problems found

1. **The Elvenite Paladin cannot be summoned in survival, so Act I stops at chapter 4.** `TitanInsignaRightclickedProcedure` refuses unless the player has the vanilla advancement `minecraft:story/enter_the_end`. The pack only opens the End after the Paladin dies. Each waits for the other. The infinite Titan's Insigna uses the same check. Only creative mode, spectator mode, or a command gets past it.
2. **The Nether is locked twice.** The pack's lock opens it for the whole server; Armageddon's own check is per player and tests `overworld_conqueror`. A player who was not within 56 blocks when Eldorath died is thrown back to the Overworld after 3 seconds, at the same coordinates, which can be inside stone or in the air.
3. **Credit depends on standing close.** Keeper advancements go to players within 56 blocks of the kill.
4. A boss disappears if it, or one of its minions, kills any player (`are_bosses_despawning_if_a_player_is_killed`). The summon item loses one of its five uses.
5. The Sun Emblem has two routes: 4 Bloody Ingots and a sunflower, or 2 Hemalith Catalysts to a master Cartographer.

## Bosses, raids and events

Health and damage are base values from the running pack. Extra players within 128 blocks at the summon add health (the Colossus gains 175 for each). Falling and drowning do not hurt bosses, and explosions hurt only the Famine. Each boss breaks weak blocks around it when hit. Each needs open air above and no copy of itself within 64 blocks. Order is checked per player.

| Boss | ID | Health / damage | Summon item | Must have beaten | Fight |
|---|---|---|---|---|---|
| The Iron Colossus | `armageddon_mod:the_iron_colossus` | 300 / 6 | Iron Remote | nobody | Slams that slow and stun, thrown iron blocks |
| The Goblin Lord | `armageddon_mod:the_gobelin_lord` | 380 / 5 | Strange Coin | Colossus | Roar, thrown potions, calls sword and mage goblins |
| Arion, mounted | `armageddon_mod:arion_tyrantofthe_emerald_wrath_ravager` | 300 / 4 | Emerald Totem | Goblin Lord | Ravager charges, weakening roar, evoker fangs. Its death starts the second part |
| Arion, on foot | `armageddon_mod:arion_tyrant_of_the_emerald_wrath_soldat` | 350 / 6 | second part | | Sword combos, fangs, a 30-second strength and resistance buff |
| Eldorath the Ancient Builder | `armageddon_mod:eldoraththe_ancient_builder` | 575 / 10 | Builder Stone | Arion | Axe slams, calls Ancient Allays, heals and strengthens himself |
| Zoranth, the Forgotten One | `armageddon_mod:zoranththe_forgotten_one` | 975 / 28 | Fiery Wither Skull, only in the Nether | Eldorath | Wither hits, turns invisible, fireballs, calls wither skeletons and blazes |
| The Elvenite Paladin | `armageddon_mod:the_elvenite_paladin` | 900 / 34 | Titan's Insigna | see problem 1 | Hammer combos that stun for 5 seconds, thrown hammer, lightning, a second stage below half health |
| Vaedric, the Fallen Wanderer | `armageddon_mod:vaedricthe_fallen_wanderer` | 1000 / 47 | Wanderer's Fallen Shard, only in the End | Paladin | Teleports, Void Flame, thrown swords, dragon fireballs, Angry Endermen |
| Bringer of Doom | `armageddon_mod:bringer_of_doom` | 814 / 66 | The Key of Doom | Vaedric | Darkness, levitation, heavy slows. Its death starts the second part |
| Bringer of Doom, second form | `armageddon_mod:bringer_of_doom_p_2` | 781 / 70 | second part | | Hangs in the air, changes the time of day, meteors, wither skulls, Chaos State, undead waves. Untouchable except in its weak state |
| The Famine, First Calamity | `armageddon_mod:the_famine` | 875 / 65 | Sigil of Calamity | Bringer of Doom | Hunger bullets and slams |
| The Chaos, Second Calamity | `armageddon_mod:the_chaos` | 700 / 55 | same fight | | Flies; meteorites, wither skulls, lightning, calls nether mobs and witches |
| The Discord, Fourth Calamity | `armageddon_mod:the_discord` | 900 / 70 | same fight | | Nausea, sculk shots, copies of itself |
| Sanghor, Lord of Blood | `armageddon_mod:sanghor_lord_of_blood` | 400 / 70 | Cocoon of Blood | the Calamities | Blood Orbs, stuns, blindness. Its death starts the second part |
| Sanghor, second form | `armageddon_mod:sanghor_lord_of_bloodp_2` | 400 / 70 | second part | | Hemorrhage, flying blood slashes, drains health |
| Zoranth, Newborn of the Zenith | `armageddon_mod:zoranth_newborn_of_the_zenith` | 1000 / 85 | The Sun Emblem | Sanghor | Sunbeams, Sunburn (cancels fire resistance), explosions, heals |
| Nyxaris, the Veil of Oblivion | `armageddon_mod:nyxaris_the_veil_of_oblivion` | 1000 / 100 | The Corrupted Tear | Zenith Zoranth | Amaterasu fire that does not burn out, darkness, spears for 55 damage |

The three Calamities share one fight, about 2,475 health in all. **There is no Third Calamity.** The numbering jumps from second to fourth and nothing in the mod explains it. Khyros, the villain of all the text, has no body, fight, or dimension.

**Hardmode** starts when the Bringer of Doom's second form (`armageddon_mod:bringer_of_doom_p_2`) dies, however it was summoned. The mod's default is the Ender Dragon. It lasts for the whole world. Every mob that spawns or loads after that gets 2.5 times its health, and monsters deal 2 times damage. The change is per mob and permanent. Armageddon's bosses, the Wither, the Dragon, and the Warden are exempt; **other mods' bosses are not**.

What each Keeper opens:

| Tier | ID | Opened by |
|---|---|---|
| Iron | `armageddon_mod:the_iron_keeper` | Iron Colossus |
| Gold | `armageddon_mod:the_gold_keeper` | Goblin Lord |
| Emerald | `armageddon_mod:the_emerald_keeper` | Arion |
| Diamond, all enchanted gear, and the Nether | `armageddon_mod:the_diamond_keeper`, `armageddon_mod:overworld_conqueror` | Eldorath |
| Netherite | `armageddon_mod:the_netherite_keeper` | Zoranth |
| Elvenite | `armageddon_mod:the_elvenite_keeper` | Elvenite Paladin |
| Voiderite | `armageddon_mod:the_voiderite_keeper` | Vaedric |
| Calamitous | `armageddon_mod:the_cataclysm_keeper` | the Calamities |
| Bloody | `armageddon_mod:the_blood_keeper` | Sanghor |
| Helionite | `armageddon_mod:the_sun_keeper` | Zenith Zoranth |
| Shadow | `armageddon_mod:the_shadow_keeper` | Nyxaris |

A locked tool deals no damage and breaks nothing. Locked armor drops to the ground. Blocks of a locked tier cannot be broken by hand.

## Creatures and NPCs

None of these spawn naturally.

| Name | ID | Role |
|---|---|---|
| Little Sword Goblin, Little Mage Goblin | `armageddon_mod:{little_sword_goblin,little_mage_goblin}` | Goblin Lord's helpers. Sword goblins drop a Gilded Nugget half the time |
| Ancient Allay | `armageddon_mod:ancient_allay` | Eldorath's helper. All leave when he dies |
| Angry Enderman | `armageddon_mod:angry_enderman` | Vaedric's helper, 55 health, 20 damage |
| The Discord Illusion | `armageddon_mod:the_discord_illusion` | Copy of the Discord, 120 health |
| Blood Orb | `armageddon_mod:blood_orb` | Sanghor's orb. Roots and bleeds on touch |
| Rift | `armageddon_mod:rift` | Made by the Indomita Furia sword; holds and damages everything within 8 blocks |

Technical entities: sunbeams `armageddon_mod:{sunbeam_1,passive_sunbeam}`, blood slashes `armageddon_mod:{bloody_slash_entity,passive_blood_slash}`, and shots `armageddon_mod:{shadowed_spear,star_bullet,witheredarrow,fire_ball,elvenite_hammer_projectile,abyssal_ball_ballball,prismatic_ball_ball_ball}`. Projectiles: `armageddon_mod:*_projectile`, `armageddon_mod:{bo_d_meteor,chaos_slash,famine_bullet,fire_spark,grass_blade,iced_bolt,iron_colossus_iron_block,passive_iron_colossus_iron_block,spear_of_doom,spear_of_the_end,wooden_boomerang_preojectile}`.

## Lore and guidance

Each boss drops a scroll. Hold Shift to read it. The pack replaces the text of the first eight Keepers' scrolls with eyewitness accounts; the rest are the mod's own. Two more are crafted. The guide book `armageddon_mod:the_armageddon_encyclopedia` is only a display item; the real book is a Patchouli book in the pack's Akashic Tome.

| Scroll | ID | What it tells |
|---|---|---|
| The Armageddon War | `armageddon_mod:the_armageddon_war_lore_scroll` | **Khyros tried to merge the three realms into one domain of ruin.** The old clans beat him; nobody knows how. He fled to a dark dimension of his own, where he watches and whispers, and turned fallen warriors into guardians |
| The Keepers | `armageddon_mod:the_keepers_lore_scroll` | Keepers are not alive but bound, knowingly or not, by Khyros. Defeat breaks their chains and frees them |
| Iron Colossus | `armageddon_mod:iron_colossus_lore_scroll` | A maintenance slip: the left hand is stuck, so passengers climb the right arm. The flower on its head shows people which way to run. *(Mod's own text: A golem made to protect. A flower grows on its head. It failed in the war)* |
| Goblin Lord | `armageddon_mod:gobelin_lord_lore_scroll` | He gave a holed coin to each household that took the ferry. A full coin meant someone was still to fetch. *(Mod's own text: A coward, one of the last of his clan, who crowned himself)* |
| Arion | `armageddon_mod:arion_lore_scroll` | He took a surrender at dusk and ordered the forest cleared before dawn. Dawn never came. *(Mod's own text: An ordinary Illager who rose by killing Ancient Builders)* |
| Eldorath | `armageddon_mod:eldorath_lore_scroll` | He put his mason's mark under a stone. A child on the far side had learned to read his name. *(Mod's own text: The Builders hid in the Nether and End and became Piglins and Endermen. He escaped that)* |
| Zoranth | `armageddon_mod:zoranth_lore_scroll` | People trapped behind a door began to change. He scratched their names on it, low enough for those who could not stand. *(Mod's own text: A rescuer sent into the Nether. The portal closed behind him, probably on purpose)* |
| Elvenite Paladin | `armageddon_mod:elvenite_paladin_lore_scroll` | Told to admit every citizen on a census. Someone keeps adding the names of the dead in a small hand. *(Mod's own text: An automaton still guarding a village that is long gone)* |
| Vaedric | `armageddon_mod:vaedric_lore_scroll` | He threw his sword at the dragon and missed, then fell for a hundred years and caught it. *(Mod's own text: A hero who fought the Dragon and Khyros, was thrown into the Void, and came back half Enderman)* |
| Ender Dragon | `armageddon_mod:ender_dragon_lore_scroll` | Khyros's war hound, exiled. Her death is a release |
| Bringer of Doom | `armageddon_mod:bringer_of_doom_lore_scroll` | Six lights on the bank, each a different harbour. Every boat steered for the one it knew. *(Mod's own text: Announces Khyros's awakening and three Calamities. Its true loyalty is unknown)* |
| The Famine, The Chaos, The Discord | `armageddon_mod:{the_famine_lore_scroll,the_chaos_lore_scroll,the_discord_lore_scroll}` | Pieces of Khyros. Chaos obeys nobody, not even him |
| Sanghor | `armageddon_mod:sanghor_lord_of_blood_lore_scroll` | Older than Khyros. A mage who sold part of his freedom, and mourns it |
| Zenith Zoranth | `armageddon_mod:zoranth_newborn_of_the_zenith_lore_scroll` | After you beat him he begged Khyros for power, and lost himself. Defeat finally frees him |
| Nyxaris | `armageddon_mod:nyxaris_lore_scroll` | A legendary hero who chose to serve Khyros out of admiration. A trace of him is left |
| Wither, Warden, Elder Guardian | `armageddon_mod:{wither_lore_swroll,warden_lore_scroll,elder_guardian_lore_scroll}` | Weapons and guards the Builders made; the first two went wrong |

Spoken lines set up a meeting that never comes. When Hardmode starts, an unnamed voice says "Our paths will soon cross, and I shall await you." Nyxaris dies saying that the End approaches and "Fate has already chosen."

## Resources, machines and logistics

| Name | ID | Source and use |
|---|---|---|
| Colossal Iron Ingot | `armageddon_mod:colossal_iron_ingot` | Colossus's bag |
| Gilded Nugget, Gilded Plate | `armageddon_mod:{gilded_nugget,gilded_plate}` | Goblin Lord's bag and goblins; upgrades gold gear |
| Elvenite | `armageddon_mod:{elvenite_ore,raw_elvenite,elvenite_ingot,elvenite_nugget,elvenite_block}` | Ore in Overworld deepslate, Y -64 to 15; also the Paladin's bag |
| Voiderite | `armageddon_mod:{voiderite_ore,raw_voiderite,voiderite,voiderite_nugget,voiderite_block}` | Ore in End stone, Y 40 to 70, only in the `minecraft:the_end` biome; also Vaedric's bag |
| Bloody metal | `armageddon_mod:{bloody_ore,raw_bloody_ore,bloody_ingot,bloody_nugget,bloody_block}` | Ore in Overworld deepslate, Y -64 to 15; also Sanghor's bag |
| Helionite | `armageddon_mod:{helionite_ingot,helionite_nugget,helionite_block}` | Only Zenith Zoranth's bag. The config names a Helionite ore that does not exist |
| Shadow Fragment, Shadowed Ingot | `armageddon_mod:{shadow_fragment,shadowed_ingot}` | Nyxaris's bag |
| Doom Powder | `armageddon_mod:doom_powder` | Bringer of Doom's bag |
| Khyros's Goldened Tear, Ender Dragon Bone | `armageddon_mod:{khyros_tear,ender_dragon_bone}` | Ender Dragon's bag |
| Ancient Prism | `armageddon_mod:ancient_prism` | Elder Guardian's bag |
| Trapped Souls | `armageddon_mod:trapped_souls` | Warden's bag |
| Withered Splintered Bone | `armageddon_mod:withered_splintered_bone` | The Wither |
| Spirits of Chaos, Dread, Despair | `armageddon_mod:{spiritof_chaos,spiritof_dread,spirit_of_despair}` | 20% from matching vanilla monsters once that player has beaten the Calamities; also the Calamities' bag. The Specter's Judgement raises the chance |
| Tinkerer's Workshop | `armageddon_mod:tinkerer_workshop` | Decoration; clicking it only plays a sound |

Crafted materials:

| Name | ID | Recipe |
|---|---|---|
| Calamitous Core | `armageddon_mod:calamitous_core` | 8× #souls, doom powder |
| Cosmos Shard | `armageddon_mod:cosmos_shard` | eclipsium alloy, hemalith catalyst, dying star, khyros tear, umbral sun |
| Dying Star | `armageddon_mod:dying_star` | 4× crying obsidian, amethyst shard, 2× voiderite, nether star, ender pearl |
| Echoing Scrap | `armageddon_mod:echoing_scrap` | 3× trapped souls, netherite scrap, echo shard |
| Eclipsium Alloy | `armageddon_mod:eclipsium_alloy` | 2× doom powder, elvenite ingot, voiderite, #c:ingots/netherite |
| Gemwoven Fragment | `armageddon_mod:gemwoven_fragment` | 4× amethyst shard, #c:storage blocks/emerald |
| Heart Of The Abyss | `armageddon_mod:heart_of_the_abyss` | 4× ender dragon bone, 2× amethyst shard, 2× ancient prism, heart of the sea |
| Hemalith Catalyst | `armageddon_mod:hemalith_catalyst` | 3× bloody ingot, blaze powder, 2× quartz |
| Umbral Sun | `armageddon_mod:umbral_sun` | helionite ingot, khyros tear, shadow fragment |
| Vitalis Pearl | `armageddon_mod:vitalis_pearl` | short grass, phantom membrane, khyros tear, blaze powder, prismarine crystals |

Building blocks come in four sets, Elvenite, Voiderite, Bloody, and Helionite, each with bricks, cracked, chiseled, and mossy forms, slabs, stairs, and walls: `armageddon_mod:*_bricks*`, `armageddon_mod:mossy_*`.

## Items and gear

**Summon items.** Five uses each. `armageddon_mod:infinite_*` versions never wear out and cost 2 Nether Stars plus 2 items of a later tier.

| Name | ID | Recipe in this pack |
|---|---|---|
| Iron Remote | `armageddon_mod:iron_remote` | 5× create:andesite alloy, #c:ingots/brass, redstone block, 2× copper ingot |
| Strange Coin | `armageddon_mod:strange_coin` | 4× #c:ingots/gold, colossal iron ingot |
| Emerald Totem | `armageddon_mod:emerald_totem` | 2× colossal iron ingot, iron colossus relic, 4× #c:plates/steel, totem of undying, ars nouveau:source gem |
| Builder Stone | `armageddon_mod:builder_stone` | arion relic, twilightforest:lich trophy, 2× ars nouveau:source gem block, create:precision mechanism, 2× iceandfire:dragonbone, 2× modern industrialization:steel machine casing |
| Fiery Wither Skull | `armageddon_mod:fiery_wither_skull` | bosses of mass destruction:blazing eye, nether brick, eldorath relic, twilightforest:fiery ingot, wither skeleton skull, 2× forbidden arcanus:mundabitur dust, 2× neovitae:blood orb apprentice |
| Titan's Insigna | `armageddon_mod:titan_insigna` | 2× fdbosses:fire and ice core, zoranth relic, modern industrialization:electronic circuit, 2× spectrum:shimmerstone gem, 2× deeperdarker:reinforced echo shard, spectrum:onyx shard |
| Wanderer's Fallen Shard | `armageddon_mod:wanderers_fallen_shard` | 2× bosses of mass destruction:obsidian heart, elvenite paladin relic, 2× betterend:aeternium ingot, 2× oritech:energite ingot, mekanism:ultimate control circuit, elvenite ingot |
| The Key Of Doom | `armageddon_mod:the_key_of_doom` | mekanism:pellet polonium, 2× cataclysm:ignitium ingot, kubejs:leyline anchor core, 2× cataclysm:cursium ingot, modern industrialization:digital circuit, 2× vaedric the fallen wanderer relic |
| Sigil Of Calamity | `armageddon_mod:sigil_of_calamity` | Bringer of Doom’s bag |
| Cocoon Of Blood | `armageddon_mod:cocoon_of_blood` | egg, calamitous core, nether wart |
| The Sun Emblem | `armageddon_mod:the_sun_emblem` | 4× bloody ingot, sunflower |
| The Corrupted Tear | `armageddon_mod:the_corrupted_tear` | helionite ingot, 3× coal, khyros tear |

Boss relics are placeable trophies, and in this pack also parts of later recipes: `armageddon_mod:*_relic`, `armageddon_mod:{the_calamities_relic_1,warden_relics}`. Treasure bags are opened with a right click: `armageddon_mod:*_treasure_bag`, `armageddon_mod:*_treasurebag`, `armageddon_mod:goblin_lord_treasure_bagg`.

**Gear sets**

| Set | ID | Notes |
|---|---|---|
| Gilded | `armageddon_mod:gilded_armor_*`, `armageddon_mod:gilded_{sword,axe,pickaxe,shovel,hoe,paxel,pike}` | Gold gear plus the Gilded template and a plate |
| Novice, Apprentice, Expert Builder armor | `armageddon_mod:novice_builder_armor_*`, `armageddon_mod:apprentice_builder_armor_*`, `armageddon_mod:expert_builder_armor_*` | Leather with Colossal Iron, then diamond, then netherite. Full set gives speed, jump, and 1.5, 3, or 4 blocks of extra reach |
| Elvenite | `armageddon_mod:elvenite_armor_*`, `armageddon_mod:elvenite_{sword,axe,pickaxe,shovel,hoe,paxel,scythe}` | |
| Calamitous armor | `armageddon_mod:calamitous_armor_*` | Elvenite armor upgraded; as strong as Voiderite, lasts longer |
| Voiderite | `armageddon_mod:voiderite_armor_*`, `armageddon_mod:voiderite_{sword,axe,pickaxe,shovel,hoe,paxel,scythe}` | Immune to Void Flame; hits inflict it |
| Bloody | `armageddon_mod:bloody_armor_*`, `armageddon_mod:bloody_{sword,axe,pickaxe,shovel,hoe,paxel,scythe}` | Kills heal one heart |
| Helionite | `armageddon_mod:helionite_armor_*`, `armageddon_mod:helionite_{sword,axe,pickaxe,shovel,hoe,paxel,scythe}` | Sets targets on fire. The scythe has no recipe |
| Prismatic tools | `armageddon_mod:prismatic_{sword,axe,pickaxe,shovel,hoe}` | From Ancient Prisms; stronger under water |
| Hollow, Unstable, Hungry tools | `armageddon_mod:hollow_{axe,pickaxe,shovel}`, `armageddon_mod:unstable_{axe,pickaxe,shovel}`, `armageddon_mod:the_hungery_{axe,pickaxe,shovel}` | Made from Despair, Chaos, and Dread spirits: longer reach, explosive mining, or feeds you |
| Pikes and throwing daggers | `armageddon_mod:*_pike`, `armageddon_mod:*_throwing_dagger` | Long reach; daggers deal 4 to 20 when thrown |
| Boss helmets | `armageddon_mod:{arion_helmet_helmet,zoranths_helmet_helmet}` | Arion's and Zoranth's bags, 25% and 20% |

**Sword of the Elements.** Three stages: `armageddon_mod:broken_sword_ofthe_elements`, `armageddon_mod:swordofthe_elements`, `armageddon_mod:ultimate_sword_of_the_elements`. Right-clicking a block turns each into a fire, grass, ice, lightning, or sculk form: `armageddon_mod:broken_sword_of_the_*`, `armageddon_mod:sword_of_the_*`, `armageddon_mod:sword_ofthe_elements_grass`, `armageddon_mod:ultimate_sword_of_the_*`. The second and third stages need Vitalis Pearls and Calamitous Cores, so the last one is Hardmode gear. The base is the Rusty Sword of the Legendary Hero, from the Ender Dragon.

**Single weapons.** Effects are the mod's own descriptions; attack is the extra damage in the running pack.

| Name | ID | Attack | Effect | Source |
|---|---|---|---|---|
| Antique Melted Iron Sword | `armageddon_mod:antique_melted_iron_sword` | +5 | It wasn't just a stick apparently.. Hit: [Melted Iron] Has a chance to strike with molten metal (12% chance) Use: [Colossus Rampage] Shoots 4 Melted Iron Block around you damaging your enemies | dropped by the Iron Colossus |
| Aqua Tide | `armageddon_mod:aqua_tide` | +6 | Use: Water Breathing III (15s) | **no source found** |
| Cleaver Of The Starved | `armageddon_mod:cleaver_of_the_starved` | +12 | Hit: [Hunger Fang] Steal your enemies's food and slow them! | craft: 4× spiritof dread, calamitous core, stick |
| Creative Obliterator | `armageddon_mod:creative_obliterator` | +1 |  | **no source found** |
| Dragon's Fang | `armageddon_mod:dragons_fang` | +12.5 | Use: [Dragonflare] Shoots a Dragon Fireball from your sword When an entity is hit [Dragon's Bite] Can perfom a Dragon's Slash (14% chance) When held: Become immune to Dragonbreath damage | Ender Dragon's bag |
| Echo Of Discord | `armageddon_mod:echo_of_discord` | +12 | Unbreakable When throwed: [Chaos Fang] Inflict Chaos State I (50% chance) | craft: 2× spiritof dread, spirit of despair, calamitous core, iron throwing dagger |
| Eclipsium Edge | `armageddon_mod:eclipsium_edge` | +14.5 | Use: [Shattered Blade] Gains a powerful buff for 15 seconds that will reduce your enemies to ashes with each successive hit. When a Boss is hit: [Cataclysmic Slash] Deals 15 additional damage! | craft: 4× eclipsium alloy, ender dragon bone |
| Eclipsium Reaper | `armageddon_mod:eclipsium_reaper` | +15.5 | Use: [Shattered Blade] Gains a powerful buff for 15 seconds that will reduce your enemies to ashes with each successive hit. When a Boss is hit: [Cataclysmic Slash] Deals 15 additional damage! | craft: 4× eclipsium alloy, 2× ender dragon bone |
| Fork of Lamentations | `armageddon_mod:fork_of_lamentations` | +16.5 | Use: [Forks of Doom] Throws a serie of forks that pierces through the enemies and stuns them. Hit: [Spike of Doom] Can explode shorlty on the target (25%chance) | craft: 4× doom powder, lament of khyros |
| Gilded Goblin's Mace | `armageddon_mod:gilded_goblins_mace` | +7.5 | Hit: [Lord's Uppercut] Has a chance to Stun the target and inflicting Poison I (35% chance). Use: [Lord's Growl] Push back all enemies around you and inflict Weakness I on them | dropped by the Goblin Lord |
| Hellforged Bident | `armageddon_mod:hellforged_bident` | +10.5 | Hit: [Ghost Spears] Has a 30% chance to damage the entities next to your target | craft: netherite upgrade smithing template, diamond pike, #c:ingots/netherite |
| Illagers's Executioner | `armageddon_mod:illagers_executioner` | +5 | Hit: [Brutal Sentence] Deals a critical strike if the target is below 25% health Has a chance of summoning an Evoker Fang. When a villager is hit: [Old Remnant] Executes him instantly | pillager outpost chests |
| Incendarius | `armageddon_mod:incendarius` | +15 | Use: [Inferno Burst] Summons a wave of flame around you and ignites every entities Flamebound Pact | craft: blaze powder, 2× blaze rod, raw elvenite, rustyswordofthelegendaryhero |
| Indomita Furia | `armageddon_mod:indomita_furia` | +21 | Hit: [Untamed Fury] Unless you are strong enough, this sword will harm you. You must master it through perseverance. (100 hits needed) [Master's Wrath] Summons a Star from above dealing high damage and stunning enemies. Use on block: [Cosmos Rift] When enough power, summons a Rift with a star fall around you. When enough power, summons a Rift with a star fall around you | craft: 4× cosmos shard, end crystal, calamitous core, ender dragon bone |
| Eternal Steel Hammer | `armageddon_mod:iron_colossus_arm` | +5 | Hit: [Colossus Fist] Stuns the target for 1s. Like a Pickaxe! Made of the arm of the fallen Iron Colossus | Colossus's bag |
| Lament Of Khyros | `armageddon_mod:lament_of_khyros` | +14.5 | Use: [Spear of the End] Throws a spear that pierces through the enemies and stuns them | craft: 3× khyros tear, ender dragon bone, colossal iron ingot |
| Lance Of The Veil | `armageddon_mod:lance_of_the_veil` | +24 | Hit: [Amaterasu] Inflicts Amaterasu, the most powerful flame that last forever.. Use: [Duskfang Lunge] Inflicts Amaterasu, Slowness and Darkness to entities around you | Nyxaris's bag |
| Marrow Club | `armageddon_mod:marrow_club` | +8 | On hit: Has a chance to Stun your target! | craft: 2× bone block, bone |
| Netherite Lostsword | `armageddon_mod:netherite_lostsword` | +11 | Use: [Fiery Touch] For 10 seconds you'll make more damage and set entities around you on fire during each hit | craft: blaze powder, 2× #c:ingots/netherite, netherite scrap, stick |
| Piglin's Battleaxe | `armageddon_mod:piglins_battleaxe` | +9 | Fast as Gold! Hit: [Brute's Blow] Deals increased knockbacks When held: [Brute's Rage] Increases your Strength level as your health decreases | bastion treasure chests |
| Primalis | `armageddon_mod:primalis` | +12 | Sneak-use: [Primal Forces] Cycles between the powers of Fire, Air, Water, and Nature to shape your strike. Fire can burn your enemies. Air will launch you in the sky. Ice will freeze your enemies if hit. Nature will launch a grass blade and poison your enemies | craft: 3× vitalis pearl, ender dragon bone, rustyswordofthelegendaryhero |
| Radiant Sanctifier | `armageddon_mod:radiant_sanctifier` | +6 | Hit: [Divine Retribution] Inflicts Blindness and Glowing on hit | craft: #c:ingots/gold, 2× #c:nuggets/gold, #c:storage blocks/raw gold, gemwoven fragment |
| Rusty Sword of the Legendary Hero | `armageddon_mod:rustyswordofthelegendaryhero` | +3 |  | Ender Dragon's bag |
| Sanguir | `armageddon_mod:sanguir` | +16 | Hit: [Crimson Spears] Has a 30% chance to damage the entities around your target. Kill: [Blood Drain] Heals you for one heart. Use: [Bloody Area] Applies Bleeding V to all enemies around you and damage them | craft: hemalith catalyst, hellforged bident, bloody ingot |
| Scalding Silence | `armageddon_mod:scalding_silence` | +19 | Use: [Ashfall Cloak] Covers you in ashes and grants you 3 devastating inferno hits. Hit: [Cinder Touch] Sets the target on fire | craft: 4× blaze rod, vitalis pearl, calamitous core, rustyswordofthelegendaryhero |
| Scorching Staff | `armageddon_mod:scorching_staff` | +7 | Use: [Fire Ball] Shoots a Fireball that can damage bosses | **no source found** |
| Scythe of the Withered Shadow | `armageddon_mod:scytheofthe_withered_shadow` | +11 | Hit: [Withered Touch] Inflicts Wither I (10 seconds) Use: [Hellfire Cloud] Burns every entities in a large radius dealing heavy damage | Zoranth's bag |
| Shivering Shard | `armageddon_mod:shivering_shard` | +5.5 | Hit: [Frostbite] Frozes the target of +15% per hit Inflicts Slowness on hit | craft: powder snow bucket, snow block, gemwoven fragment |
| The Skyfang Tempest | `armageddon_mod:skyfang_tempest` | +13 | Hit: [Howling Slash] Can performs a Howling Slash dealing damage in a short zone and sending the target into the air. (20% chance) Use: [Tempest] Deals damage in a large zone around you striking lightnings and sending the targets in to air | craft: feather, 2× phantom membrane, raw elvenite, the gale piercer |
| Spear of Longinus | `armageddon_mod:spear_of_longinus` | +18 | Use: [Echo of Instrumentality] Performs a massive forward dash, piercing through all enemies and setting them on fire. When swung: [Spear Dance] Can throw a Spear of Instrumentality in front of you. (30% chance) | craft: 2× bloody ingot, fork of lamentations, calamitous core |
| Staff Of The Abyss | `armageddon_mod:staff_of_the_abyss` | +7 | Use: [Abyssal Ball] Shoots an Abyssal Ball that can damage bosses | craft: 2× amethyst shard, heart of the abyss, ender dragon bone, #c:sandstone/blocks |
| Staff Of The Cosmos | `armageddon_mod:staff_of_the_cosmos` | +14 | Use on block: [Star Rain] Summons a Star Rain above the enemies that can damage bosses! | craft: 2× cosmos shard, calamitous core, red wool, 2× ender dragon bone |
| Thalassar | `armageddon_mod:thalassar` | +15.5 | Hit in water: [Abyssal Touch] Deals x1.5 damage and inflicts Slowness + Mining Fatigue In water: [Abyss Power] Gains Haste and Water Breathing Use: [Abyssal Balls] Shoots a serie of powerful Abyssal Balls in front of you that slow your enemies and blind them | craft: 2× heart of the abyss, 2× spiritof dread, the prismatic blade |
| The Annihilation | `armageddon_mod:the_annihilation` | +17 | Hit: [Chaotic Voidflame] Combine the power of Fire and VoidFlame to burn your enemies. Use: [Rift of Annihilation] A devastating dash that ignites Void Flame and Chaos State, exploding after a brief delay to annihilate nearby foes | craft: 2× calamitous core, the chaos saber, spiritof chaos, the voidfang saber |
| The Chaos Saber | `armageddon_mod:the_chaos_saber` | +14 | Hit: [Chaos State] Explode after a quick time Explode after a quick time | craft: 3× doom powder, khyros tear, rustyswordofthelegendaryhero |
| The Chaosphere Blade | `armageddon_mod:the_chaosphere_blade` | +16.5 | Hit: [Chaotic Strikes] Applicts a random debuff to the target When swung: [Chaotic Sacrifice] Unleashes a devastating slash of chaos that pierces through your enemies. (33% chance) | craft: 4× calamitous core, doom powder, colossal iron ingot, the emerald wrath |
| The Doomcaller Bell | `armageddon_mod:the_doom_caller_bell` | +4 | Use on block: [Doom Call] Rain a meteor onto enemies's head | craft: 4× spiritof chaos, calamitous core, bell, 2× colossal iron ingot, netherrack |
| The Duskfire Blade | `armageddon_mod:the_duskfire_blade` | +19 | Hit: Inflicts Amaterasu randomly Use: [Nyxaris's Shockwave] Burns the enemies with Amaterasu, slow them and strike ligthnings! | craft: 4× shadow fragment, umbral sun, true helionite sword |
| The Emerald Wrath | `armageddon_mod:the_emerald_wrath` | +6 | The Legendary Sword of Arion! When in main hand: Hero Of the Village I Use: [Arion's Dash] Performs a short range dash that deals damage to your enemies | Arion's bag |
| The Excidium | `armageddon_mod:the_excidium` | +15 |  | **no source found** |
| The Exsanguination | `armageddon_mod:the_exsanguination` | +17 | Hit: [Sanguine Wound] Inflicts Hemorrhage I (5 seconds) Use: [Laceration] Releases a burst of continual sanguine damage at your position. Kill: [Blood Drain] Heals you of one heart | craft: 2× hemalith catalyst, 2× bloody ingot, ender dragon bone |
| The Eye Of The Sun | `armageddon_mod:the_eye_of_the_sun` | +21 | Hit: [Helios's Touch] Ignites the target for 10 seconds Use: [Sun Tempest] Ignites and strikes all nearby enemies with Sunbeam, dealing 25 damage | Zenith Zoranth's bag |
| The Gale Piercer | `armageddon_mod:the_gale_piercer` | +6 | Hit: [Howling Tempest] Has a chance to project the target into the air | craft: feather, 2× #c:ingots/iron, phantom membrane, gemwoven fragment |
| The Holy Sword | `armageddon_mod:the_holy_sword` | +13.5 | Use: [Sacred Land] Ignites the targets and strikes a lightning on them in a large zone. Hit: [Holy Slash] Can performs a Holy Slash , which deals additional damage to enemies by setting them ablaze (18% chance) | craft: 4× khyros tear, #c:storage blocks/gold, raw elvenite, radiant sanctifier |
| The Lost Voidblade | `armageddon_mod:the_lost_voidblade` | +15 | Hit: Inflicts Void Flame I (8 seconds) Use: [Voidflame Teleportation] Teleports you where you looking at and makes a small Voidflame Explosion | Vaedric's bag |
| The North Star | `armageddon_mod:the_north_star` | +13 | Use: [Winter's Frost] Frozes the enemies around you and spawn an ice block on them! Frostbite | craft: 3× packed ice, raw elvenite, rustyswordofthelegendaryhero |
| The Oathbreaker of Chaos | `armageddon_mod:the_oathbreaker_of_chaos` | +17.5 | Use: [Oathbreaker's Rule] Stun, launch the enemies and set them on fire Give you Strength I (5 seconds) Hit: [Headbreaker] Has a chance to Stun the enemy | craft: 2× doom powder, 3× spiritof chaos, the titans oath, obsidian |
| The Prismatic Blade | `armageddon_mod:the_prismatic_blade` | +12 | Hit in water: [Prismatic Touch] Deals x1.5 damage and inflicts Slowness + Mining Fatigue In water: [Sea Power] Gains Haste and Water Breathing Use: [Prismatic Balls] Shoots a serie of Prismatic Balls in front of you that slow your enemies | craft: ancient prism, 2× prismarine shard, prismatic sword, rustyswordofthelegendaryhero |
| The Rift Piercer | `armageddon_mod:the_rift_piercer` | +15 | Hit: [Blink Slash] Randomly teleport the target | craft: 2× spiritof dread, 2× #c:gems/emerald, calamitous core |
| The Scarlet Guillotine | `armageddon_mod:the_scarlet_guillotine` | +18.5 | Hit: [Sanguine Wound] Inflicts Hemorrhage I (5 seconds) Use: [Blood Slash] Kill: [Blood Drain] Heals you of one heart | craft: 2× bloody ingot, 2× hemalith catalyst, bloody scythe |
| The Scorchfang | `armageddon_mod:the_scorchfang` | +7 | Hit: [Flamebound Pact] Sets the target on fire | craft: colossal iron ingot, 2× coal block, flint and steel, gemwoven fragment |
| The Specter's Judgement | `armageddon_mod:the_specters_judgement` | +14 | More chance to get spirits when an entity dies! | craft: 4× calamitous core, blaze rod, cobbled deepslate |
| The Stick | `armageddon_mod:the_stick` | +3 | It is just a simple stick.. ? | village house chests |
| Sword Of The Hollow Maw | `armageddon_mod:the_sword_of_the_starved` | +17 | Hit: [Devour] Reap your enemies's hunger and slow them briefly [Gluttonous Strike] The hungrier you are, the more damage the sword deals Randomly inflict Hunger and Slowness When an entity has Hunger, deals 20% additonal damage | craft: 5× spiritof dread, calamitous core, rustyswordofthelegendaryhero |
| The Shadowstep Dagger | `armageddon_mod:the_teleportation_dagger` | +10 | Unbreakable When thrown: [Warp Rush] Teleports the player where the dagger lands | craft: 3× spirit of despair, crying obsidian, echo of discord |
| The Titan's Oath | `armageddon_mod:the_titans_oath` | +12 | Hit: [Titan's Punch] Has a chance to stun the target and strike it with lightning. Use: [Titan's Rule] Knocks targets down and sets them on fire | Paladin's bag |
| The Vampiric Blade | `armageddon_mod:the_vampiric_blade` | +17 | Use: [Bloodbane] Drains life from all nearby mobs, replenishing your health with each strike Hit: [Crimson Bleeding] Hitting an enemy has a chance to restore your health (75% chance) Has another chance of dealing a critical Vampiric Strike (25% chance) | craft: 2× spiritof dread, hemalith catalyst, 2× spirit of despair, calamitous core, bloody sword |
| The Voidfang Saber | `armageddon_mod:the_voidfang_saber` | +13.5 | Hit: [VoidFlame] An ancient flame made of void that deals very high damage An ancient flame made of void that deals very high damage | craft: 3× voiderite, khyros tear, rustyswordofthelegendaryhero |
| The Warden Slayer | `armageddon_mod:the_warden_slayer` | +20 | -Donor Item- Hit: [Sonic Rupture] Each strike infuses the target with Resonance effect, causing a violent sonic implosion after three hits. Use: [Souls Release] Release the trapped souls in a devastating burst, inflicting massive damage, Darkness, and Stun to all nearby enemies. albinoorange | craft: 4× echoing scrap, trapped souls, echo shard, rustyswordofthelegendaryhero |
| The Whisper of Poison | `armageddon_mod:the_whisper_of_poison` | +5.5 | Hit: [Toxin's Kiss] Inflicts Poison on hit | craft: 2× fermented spider eye, 2× gilded plate, gemwoven fragment |
| The Wilting Virescence | `armageddon_mod:the_wilting_virescence` | +10 | Use: [Poisonous's Splash] Lauches 3 Lingering Potions of Poison in front of you! Toxin's Kiss | craft: rustyswordofthelegendaryhero, 2× fermented spider eye, raw elvenite |
| The Worldbreaker Axe | `armageddon_mod:the_world_breaker_axe` | +11 | Hit: Sets the target on fire Use: [Hell's Rift] Launches enemies into the air, dealing heavy damage upon impact and setting them ablaze | craft: netherite upgrade smithing template, the worldshaper axe, #c:ingots/netherite |
| The Worldflare Axe | `armageddon_mod:the_world_flare_axe` | +19 | Hit: [Helios's Touch] Ignites the target for 10 seconds Use: [Sundering Strike] Launches enemies into the air, dealing 25 impact damage while striking them with lightning and flames | craft: helionite smithing template, the world breaker axe, helionite ingot |
| The Worldshaper Axe | `armageddon_mod:the_worldshaper_axe` | +10 | Use: [World Rift] Launches enemies into the air and deals 8 damage on impact | Eldorath's bag |
| The Guardian's Torrent | `armageddon_mod:true_aqua_tide` | +13 | When tool in hand tick: Water Breathing I Use: [Aqua Tide] Launches enemies into the air and drow them dealing 10 damages Hit: [Guardian's Slap] Randomly inflicts Mining Fatigue I | craft: rustyswordofthelegendaryhero, 2× prismarine shard, aqua tide, prismarine crystals |
| The Zenith | `armageddon_mod:true_helionite_sword` | +19 | Hit: [Helios's Touch] Ignites the target for 10 seconds Use: [Helios's Shockwave] Burns the enemies, slows them and strikes lightnings! [Zenithian's Aura] Just holding this sword will set nerby foes on fire | craft: helionite ingot, 2× sunflower, helionite sword, rustyswordofthelegendaryhero |
| Withered Spineblade | `armageddon_mod:withered_spineblade` | +11 | Hit: [Withered Kiss] Inflicts Wither I to your target Use: [Withered Skulls] Shoots a bunch of Withered Skulls in front of you | craft: 3× withered splintered bone, colossal iron ingot, bone |
| Woe Splitter | `armageddon_mod:woe_splitter` | +13 | Use: [Despair Wave] Inflicts Chaos State to every enemies arround you and slow them | craft: 3× doom powder, colossal iron ingot, stick |
| Wooden Boomerang | `armageddon_mod:wooden_boomerang` | +2 | (W.I.P) | **no source found** |
| Yūgure | `armageddon_mod:yugure` | +14.5 | Use: [Galaxy's Rupture] Dashes forward with the force of collapsing stars, slashing everything in your path. Hit: [Stellar Uplift] A sudden burst of collapsing starlight launches the target skyward before gravity claims them back (5% chance) | craft: 2× dying star, 2× voiderite nugget, voiderite |

**Accessories, tools, and other items.** Most go in Curios slots. Drops from animals, fish, golems, strays, and guardians start only after that player has beaten the Ender Dragon (frogs drop from the start); Looting raises them.

| Name | ID | Effect | Source |
|---|---|---|---|
| Absorption Stone | `armageddon_mod:absorbtion_stone` | Use: Can remove you the Amaterasu effect! | craft: 2× doom powder, 2× redstone, deepslate |
| Abyssal Charm | `armageddon_mod:abyssal_charm` | While worn and submerged in water: Gains a blessing from the sea granting you the Dolphin Grace , Conduit Power and Strength effects When hit: Unleashes an Abyssal Shockwave that slows nearby enemies. Has a 30-second cooldown | craft: amethyst shard, charm of the sea, heart of the abyss |
| Allays Wing | `armageddon_mod:allays_wing` | During a critical hit, you'll deal 18% additional damage | pillager outpost chests |
| Anathema Gauntlet | `armageddon_mod:anathema_gauntlet` | Hit: Inflicts Fire, Poison, Wither and has a chance to strike down a lightning! | craft: 2× khyros tear, zoranths hand, 2× ender dragon bone, poisonous hand, calamitous core, cinder hand, hand of the storms |
| Ancient Builder's Charm | `armageddon_mod:ancient_builders_charm` | Gives you a permanent Haste I effect! | Eldorath's bag |
| Ankh Aegis | `armageddon_mod:anhk_aegis` | +5 Armor +1 Armor Toughness +15% Knockback Resistance Protect you from Wither, Poison, Blindness, Darkness, Mining Fatigue, Weakness, Hunger, Nausea and Voidflame | craft: 4× elvenite ingot, 2× calamitous core, voidcall ward, khyros tear, ankh tablet |
| Ankh Tablet | `armageddon_mod:ankh_tablet` | Protects you from Wither, Poison, Blindness, Darkness, Mining Fatigue, Weakness, Hunger and Nausea | craft: 4× doom powder, protectors core, vagabonds hood, calamitous core, necrotoxic shell, eye of darkness |
| Antique Pendant | `armageddon_mod:antique_pendant` | +1 Attack Damage +2 Luck +0.1 Attack Speed | craft: 3× elvenite ingot, string, quartz |
| Arion's Heart | `armageddon_mod:arion_heart` | +1 Heart | Arion's bag |
| Arion's Helmet | `armageddon_mod:arion_helmet_helmet` | The Legendary helmet of Arion! | Arion's bag |
| Bee Stinger | `armageddon_mod:bee_stinger` | Protects you from Poison | bees, 4.5% |
| Blindfold | `armageddon_mod:blindfold` | Protects you from Blindness | strays, 10% |
| Blood Flask | `armageddon_mod:blood_flask` | If you hit an entity, adds +1 Bleeding effect to the target with any Bloody weapon Increases Bleeding damage by 60% | craft: 2× spiritof chaos, doom powder, 3× hemalith catalyst, glass bottle, 2× khyros tear |
| Bone Effigy | `armageddon_mod:bone_effigy` | If you are below 50% HP , applies Resistance II (15 seconds) | craft: 2× bone meal, 2× bone, bone block |
| Brain Of Discord | `armageddon_mod:brain_of_discord` | Allows you to dodge an attack upon taking damage. (45s cooldown) Releases a Confusion Explosion upon taking damage | craft: 5× spirit of despair, rotten flesh, calamitous core |
| Burst Ball | `armageddon_mod:burst_ball` | Releases a defensive shockwave upon taking damage.-Has a 45 seconds cooldown | craft: 4× colossal iron ingot, #c:storage blocks/iron |
| Smithing Template | `armageddon_mod:calamitous_smithing_template` | Calamitous Upgrade Applies to: Elvenite Equipment Ingredients: Calamitous Core | craft: 5× netherrack, elvenite ingot, 2× calamitous core, #souls |
| The Chaos's Wing | `armageddon_mod:chaoss_wing` | During a critical hit,, you'll deal 35% additional damage | craft: 4× doom powder, calamitous core, 3× spiritof chaos, vexs wing |
| Charm Of The Sea | `armageddon_mod:charm_of_the_sea` | While worn and submerged in water: Gains a blessing from the sea granting you the Dolphin Grace and Conduit Power effects | craft: 2× string, 2× prismarine crystals, ancient prism |
| Cinder Hand | `armageddon_mod:cinder_hand` | Hit: Inflicts Fire (10 seconds) | craft: 2× khyros tear, 3× blaze rod, blaze powder, bone |
| Cloak Of The Abyss | `armageddon_mod:cloak_of_the_abyss` | While worn and submerged in water: Makes yourself invisible | craft: ancient prism, 2× heart of the abyss, leather chestplate, fermented spider eye |
| Colossal Shield | `armageddon_mod:colossal_shield` | +2 Armor | craft: 6× colossal iron ingot |
| Colossal Ward | `armageddon_mod:colossal_ward` | +3 Armor +0.5 Armor Toughness | craft: 8× #c:gems/diamond, colossal shield |
| Contract Of The Cosmos | `armageddon_mod:contract_ofthe_cosmos` | Adds +1 Cosmic Sickness effect to the target with any Cosmic weapon +15% Attack Damage | craft: ink sac, 2× cosmos shard, paper |
| Crimson Shard | `armageddon_mod:crimson_shard` | Allows you to stack Bleeding twice (+2 instead of +1) if your HP is below 50% with any Bloody weapon | craft: 3× #c:ingots/gold, 2× bloody ingot, hemalith catalyst |
| Dragonborn Empyreans | `armageddon_mod:dragonborn_empyreans` | +15% Movement Speed Reduces fall damage by 75%. +0.5 Step Height | craft: 4× khyros tear, 2× ender dragon bone, olympian strides, dragon breath, frog leg |
| Elvenite Bell | `armageddon_mod:elvenite_bell` | Allows you to Stun enemies randomly, but very rarely (5% chance) | Paladin's bag |
| Elvenite Burst Ball | `armageddon_mod:elvenite_burst_ball` | Releases a defensive shockwave upon taking damage that will Stun the enemies.-Has a 40 seconds cooldown | craft: tinkerers accesory template, burst ball, elvenite bell |
| Endermen Totem | `armageddon_mod:endermen_totem` | Allows you to watch Endermen in the eyes! | Vaedric's bag |
| Evoker's Pendant | `armageddon_mod:evokers_pendant` | If hit, releases a magical explosion, spawning Evoker Fangs on all entities around you. 30s Cooldown | woodland mansion chests |
| Eye of The Darkness | `armageddon_mod:eye_of_darkness` | Protects you from Darkness and Blindness | craft: tinkerers accesory template, blindfold, sculk eye gem |
| Famine's Treat | `armageddon_mod:famines_treat` | Gains food and saturation over time Each inflicted hit will increase your food and saturation level | craft: 5× spiritof dread, bone, calamitous core |
| Fiery Wither Skull | `armageddon_mod:fiery_wither_skull` | Use: and in the Nether: Summon Zoranth, The Forgotten One! | craft: bosses of mass destruction:blazing eye, nether brick, eldorath relic, twilightforest:fiery ingot, wither skeleton skull, 2× forbidden arcanus:mundabitur dust, 2× neovitae:blood orb apprentice |
| Fisher's Hat | `armageddon_mod:fisher_hat` | Protects you from Nausea | fish, 7.5% |
| Fossilized Claw | `armageddon_mod:fossilized_claw` | +2 Block Reach | craft: 2× bone block, 2× bone, bone meal |
| Frog Leg | `armageddon_mod:frog_leg` | +0.5 Step Height | frogs, 20% |
| Frosted Stick | `armageddon_mod:frosted_stick` | Use: 8 Ranged Damage Slow the target | craft: 2× snowball, powder snow bucket, 5× ice, sparkling stick |
| Smithing Template | `armageddon_mod:gilded_ingot_smithing_template` | Gilded Ingot Upgrade Applies to: Golden Equipment Ingredients: Gilded Ingot | Goblin Lord's bag; craft: 7× #c:ingots/gold, gilded nugget, gilded ingot smithing template |
| Gilded Shackles | `armageddon_mod:gilded_shackles` | +1 Attack Damage | craft: 4× gilded plate, gilded nugget |
| Glowbug Lantern | `armageddon_mod:glowbug_lantern` | When SHIFT is pressed in the dark, places a Light Block below you | craft: moss block, 2× colossal iron ingot, lantern, glow berries |
| Golden Spoon | `armageddon_mod:golden_spoon` | Increases Golden Apple tolerance to 5 before sickness | craft: khyros tear, 2× #c:nuggets/gold, enchanted golden apple, gilded plate |
| Gravity Normalizer | `armageddon_mod:gravity_normalizer` | Sneak-use: Allows you to not be pushed by Gravity. (W.I.P) | craft: 2× cosmos shard, feather |
| Greater Idol Of The Divine Retribution | `armageddon_mod:great_idol_of_the_divine_retribution` | Allow the Divine Retribution effect to build up even faster Creative Only | **no source found** |
| Guardian's Crystal | `armageddon_mod:guardians_crystal` | Protects you from Mining Fatigue | guardians, 4% |
| Hand Of The Storms | `armageddon_mod:hand_of_the_storms` | Hit: Can randomly strike lightning on the target | craft: 2× khyros tear, lightning rod, 2× #c:ingots/copper, amethyst shard, bone |
| Hand of the Weaks | `armageddon_mod:hand_of_the_weaks` | Hit: Inflicts Weakness I (10 seconds) | craft: 2× khyros tear, fermented spider eye, 2× colossal iron ingot, #c:storage blocks/iron, bone |
| Heart Of The Automaton | `armageddon_mod:heart_of_the_automaton` | +2.5 Hearts Belonging to an old friend | Paladin's bag |
| Heart Of The Beloved | `armageddon_mod:heart_of_the_beloved` | Consumable When used: | Ender Dragon's bag |
| Heart Of The Non-Beloved | `armageddon_mod:heart_of_the_non_beloved` | When used: | **no source found** |
| Smithing Template | `armageddon_mod:helionite_smithing_template` | Helionite Upgrade Applies to: Netherite Equipment Ingredients: Helionite Ingot | Zenith Zoranth's bag |
| Hemorrhage Charm | `armageddon_mod:hemorrhage_charm` | If the target has Hemorrhage, you'll deal 20% more damage to them | Sanghor's bag |
| Hunter's Cloak | `armageddon_mod:hunter_cloak` | Protects you from Hunger | pigs, cows, sheep, 2% |
| Idol Of The Divine Retribution | `armageddon_mod:idol_of_the_divine_retribution` | Allow the Divine Retribution effect to build up faster Creative Only | **no source found** |
| Iron Ring | `armageddon_mod:iron_ring` | Protects you from Weakness | iron golems, 18% |
| Leather Bracer | `armageddon_mod:leather_bracer` | +15% Knockback Resistance +0.5 Attack Knockback | craft: 2× leather, #wool |
| Life Necklace | `armageddon_mod:life_necklace` | If you are below 50% HP , releases a Life Explosion dealing damage to the enemies while healing yourself. -Has a 50 seconds cooldown. When the explosion occurs, inflicts Hemorrhage to your enemies | craft: 3× string, 2× bloody ingot, hemalith catalyst |
| Lucky Beetle | `armageddon_mod:lucky_beetle` | Reduces fall damage by half. Blessed by the ancients, its chitinous shell absorbs the most brutal impacts | desert pyramid chests |
| Moon Charm | `armageddon_mod:moon_charm` | Grants you the Night Vision effect | craft: 2× phantom membrane, 2× khyros tear, 2× glowstone dust, clock, 2× spider eye |
| Necrotoxic Shell | `armageddon_mod:necrotoxic_shell` | Protects you from Wither and Poison | craft: tinkerers accesory template, wither spine, bee stinger |
| Neptune's Gifted Boots | `armageddon_mod:neptunes_gifted_boots` | Allows you to walk freely on water. The waters hold you above… though their weight lingers below | shipwreck chests |
| Netherbound Shackles | `armageddon_mod:netherbound_shackles` | +2 Attack Damage | craft: 2× #c:ingots/netherite, gilded shackles |
| Zenithian's Skull | `armageddon_mod:obsidian_skull` | Protects you from Fire and Sunburn | Zenith Zoranth's bag |
| Olympian Strides | `armageddon_mod:olympian_strides` | +12% Movement Speed Reduces fall damage by half | craft: 2× gilded plate, pegasus boots, #c:gems/diamond, lucky beetle |
| Pegasus Boots | `armageddon_mod:pegasus_boots` | +10% Movement Speed | village house chests |
| Pendant Of Convergence | `armageddon_mod:pendant_of_convergence` | +2 Attack Damage +0.2 Attack Speed +2 Luck When below 30% health triggers an Explosion of Convergence. -Has a 40 seconds cooldown | craft: 4× eclipsium alloy, antique pendant |
| Piglin's Emblem | `armageddon_mod:piglins_emblem` | Makes Piglins neutral | bastion treasure chests |
| Pocket Compass | `armageddon_mod:pocket_compass` | If you are below the layer 0, gives you Resistance I +1 Armor Resistance I | craft: 2× #c:ingots/iron, #c:gems/emerald, 2× #c:ingots/copper, compass |
| Pocket Sun | `armageddon_mod:pocket_sun` | [Zoranth's Blessing] +2 Attack Damage Grants you the Glowing and Fire Resistance effects On a critical hit, adds +1 Solar Sear effect to the target with any Solar weapon It will make you shine even in the darkness | Zenith Zoranth's bag |
| Poisonous Hand | `armageddon_mod:poisonous_hand` | Hit: Inflicts Poison II (10 seconds) | craft: 2× khyros tear, fermented spider eye, 2× spider eye, bee stinger, bone |
| Prism Of Realms | `armageddon_mod:prism_of_realms` | Unbreakable Use: [Realm's Wrath] Triggers a random effect depending on the realm: Nether -> Unleashes a wave of flames around the player. End -> Teleportation. Overworld -> Nature regeneration. Use: and sneaked: Cycles between the effects | craft: 4× bone block, 2× vitalis pearl, 2× eclipsium alloy, cobblestone |
| Protector's Core | `armageddon_mod:protectors_core` | Protects you from Weakness and Mining Fatigue | craft: tinkerers accesory template, iron ring, guardians crystal |
| Ravager Horn | `armageddon_mod:ravager_horn` | While worn and while sprinting: Applies Strength I (0.35 seconds) to the wearer | **no source found** |
| Rift Anchor | `armageddon_mod:rift_anchor` | Use on block: [Anchorage] Sets an anchor at your position. Use in air: [Teleportation] Teleports you at your anchor Doesn't work across dimensions! | craft: chain, 5× doom powder, colossal iron ingot |
| Ring Of Bravery | `armageddon_mod:ring_of_bravery` | +0.1 Attack Speed Increases food consumption when an entity is hit A simple ring that feels lighter than air, guiding your blade through the wind | craft: #c:ingots/iron, gilded plate, feather, colossal iron ingot, #c:ingots/gold |
| Ring Of The Conqueror | `armageddon_mod:ring_of_the_conqueror` | +0.2 Attack Speed +5% Knockback Resistance Increases food level when an entity is hit (25% chance) The dragon's essence has satiated the ring's endless hunger | craft: 2× ender dragon bone, 2× dragon breath, ring of bravery |
| Rose Ring | `armageddon_mod:rose_ring` | Protects you from Weakness Deals Thorn damage when hurt | craft: tinkerers accesory template, iron ring, rose bush |
| Rose Shield | `armageddon_mod:rose_shield` | +2 Armor Protects you from Weakness Deals high Thorn damage when hurt | craft: tinkerers accesory template, colossal shield, rose ring |
| Sandstep Anklet | `armageddon_mod:sandstep_anklet` | While worn and on a Sand Block: Gains Speed II | craft: 3× #sand, string, 2× feather, leather |
| Sanguine Vow | `armageddon_mod:sanguine_vow` | While worn Inflicting Hemorrhage, will make the effect last 200% longer. +0.1% Attack Speed | craft: 3× bloody ingot, hemalith catalyst |
| Schulk Eye Gem | `armageddon_mod:sculk_eye_gem` | Protects you from Darkness | Warden's bag |
| Seal Of Cataclysm | `armageddon_mod:seal_of_cataclysm` | +3 Attack Damage | craft: 2× calamitous core, netherbound shackles |
| Sealed Bottle | `armageddon_mod:sealed_bottle` | +25% Attack Damage -25% Armor and Armor Toughness Can inflict Chaos State I to the target (10% chance) | Bringer of Doom's bag |
| Shield Of The Devourers | `armageddon_mod:shield_of_the_devourers` | When an entity is hit, it removes Resilient from it and grants Regeneration instead while lowering your hunger. (8s cooldown) +4 Armor Even the biggest foodies can't resist this protection | craft: 4× spiritof dread, 2× helionite ingot, 2× calamitous core, shield of the resilients |
| Shield Of The Resilients | `armageddon_mod:shield_of_the_resilients` | Decreases the duration of the Resilient effect by 1.5 second when applying a status effect +3 Armor | craft: 4× gilded plate, 2× khyros tear, 2× elvenite ingot, colossal shield |
| Solar Obelisk | `armageddon_mod:solar_obelisk` | Use: Sets the time to day! | craft: 2× polished blackstone, helionite block |
| Souls Repellent | `armageddon_mod:souls_repellent` | Releases an echoing shockwave upon taking damage.-Has a 60 seconds cooldown. Adds one level of Resonance | craft: 2× netherite scrap, 2× echo shard, echoing scrap |
| Sparkling Stick | `armageddon_mod:sparkling_stick` | Use: 6 Ranged Damage | craft: stick |
| Spelunker Talisman | `armageddon_mod:spelunker_talisman` | Gives you Haste II Gives you Resistance II when below layer 0 +2 Armor +3 Block Reach | craft: 4× deepslate, string, pocket compass, khyros tear, fossilized claw, ancient builders charm |
| Spiky Ring | `armageddon_mod:spiky_ring` | On a critical hit, adds +1 Bleeding effect to the target with any Bloody weapon +0.5 Attack Damage | craft: 4× bloody ingot, iron ring |
| Spirit of Despair | `armageddon_mod:spirit_of_despair` | The cold soul of despair, an eternal silence where life finds no refuge | Calamities' bag |
| Spirit of Chaos | `armageddon_mod:spiritof_chaos` | The essence of pure chaos, distorted and uncontrollable, shattering the order of worlds | Calamities' bag |
| Spirit of Dread | `armageddon_mod:spiritof_dread` | A soul consumed by eternal fear, witnessing the unspoken terrors of the past | Calamities' bag |
| Spoon of the Last Repast | `armageddon_mod:spoon_of_the_last_repast` | Increases Golden Apple tolerance to 8 before sickness | craft: 3× #c:ingots/iron, calamitous core, golden spoon |
| Star Necklace | `armageddon_mod:star_necklace` | Allows you to stack Cosmic Sickness twice (+2 instead of +1) if your HP is below 50% with any Cosmic weapon. When below 50% HP, triggers a Cosmic Explosion. -Has a 50 seconds cooldown | craft: 3× string, 2× cosmos shard, glowstone dust |
| The Armageddon Encyclopedia | `armageddon_mod:the_armageddon_encyclopedia` | Item serving for patchouli, it does nothing without the mod! | **no source found** |
| The Eclypse | `armageddon_mod:the_eclypse` | +3 Attack Damage Grants you the Glowing effect Grants you the Fire Resistance effect Grants you the Night Vision effect It will make you shine even in the darkness A perfect fusion between the sun and the moon | craft: 2× eclipsium alloy, moon charm, shadow fragment, pocket sun |
| The Heart | `armageddon_mod:the_heart` | +4 Hearts | craft: 4× ghast tear, heart of the automaton, 2× hemalith catalyst, arion heart, heart of the abyss |
| The Zenith Walkers | `armageddon_mod:the_zenith_walkers` | +20% Movement Speed Reduces fall damage by 100%. +0.5 Step Height Allow you to walk freely on water and lava. Where others see a cliff or a void, the Zenith Walkers see only a path yet to be taken | craft: 4× vitalis pearl, 2× voiderite, neptunes gifted boots, dragonborn empyreans, vulcans forged striders |
| Thorned Requital | `armageddon_mod:thorned_requital` | +6 Armor +2 Armor Toughness +16% Knockback Resistance Deals very high Thorn damage when hurt Protect you from Wither, Poison, Blindness, Darkness, Mining Fatigue, Weakness, Hunger, Nausea, Voidflame, Fire and Sunburn | craft: 2× vitalis pearl, obsidian skull, 2× rose bush, rose shield, calamitous core, anhk aegis, helionite ingot |
| Tinkerer's Accesory Template | `armageddon_mod:tinkerers_accesory_template` | Used to combine Accesories in the Smithing Table Applies to: Accesories | End city chests; craft: 7× end stone, khyros tear, tinkerers accesory template |
| Vagabond's Hood | `armageddon_mod:vagabonds_hood` | Protects you from Hunger and Nausea | craft: tinkerers accesory template, hunter cloak, fisher hat |
| Vampiric Talisman | `armageddon_mod:vampiric_talisman` | Lowers your health by -2 Hearts. But each critical hit inflicted restores 1 Heart | Sanghor's bag |
| Venerated Locket | `armageddon_mod:venerated_locket` | -Donor Item- Lowers your Armor by 100% Lowers your Armor Toughness by 100% But increases your Attack Damage by 100%! You will never be alone no matter where you are.. dixontyconderoga | craft: 2× khyros tear, string, 2× hemalith catalyst, ender eye, elvenite block |
| Vex's Wing | `armageddon_mod:vexs_wing` | During a critical hit, you'll deal 25% additional damage | craft: 2× #c:ingots/iron, 2× gemwoven fragment, allays wing |
| Void Rose | `armageddon_mod:void_rose` | -Donor Item- When place down or when collide: Inflicts Regeneration I and Voidflame I to all players around. (randomly) razmo | Vaedric's bag |
| Voidcall Ward | `armageddon_mod:voidcall_ward` | +4 Armor +0.5 Armor Toughness +10% Knockback Resistance Voidflame Immunity | craft: 8× voiderite, colossal ward |
| Vulcan's Forged Striders | `armageddon_mod:vulcans_forged_striders` | Allows you to walk freely on lava. Forged in the world's core by an Ancient who sought to conquer the living fire | Nether fortress chests |
| Wanderer's Fallen Shard | `armageddon_mod:wanderers_fallen_shard` | Use: and in the End: Summon Vaedric, the Fallen Wanderer ! | craft: 2× bosses of mass destruction:obsidian heart, elvenite paladin relic, 2× betterend:aeternium ingot, 2× oritech:energite ingot, mekanism:ultimate control circuit, elvenite ingot |
| Wither's Spine | `armageddon_mod:wither_spine` | Protect you from Wither | the Wither |
| Withered Bone Effigy | `armageddon_mod:withered_bone_effigy` | If you are below 50% HP , applies Resistance II (15 seconds) and explodes into a Withered Cloud | craft: 4× withered splintered bone, bone effigy |
| Zoranth's Hand | `armageddon_mod:zoranths_hand` | Hit: 25% chance to inflict Wither II (5 seconds) | Zoranth's bag |

**No way to get these in survival:** the rows marked "no source found", `armageddon_mod:{creative_obliterator,elvenite_halo_helmet,fire_spark_item,splintered_bone,temporary_oak_plank}`, and four leftover parts from old summon recipes, `armageddon_mod:{strange_alloy,sleepy_emerald_totem,wither_skull_no,void_fragment}`. The `armageddon_mod:ancient_blueprint` from End cities is no longer needed: the pack's recipe for the Titan's Insigna leaves it out. Spawn eggs (`armageddon_mod:*_spawn_egg`) are creative only.

## Abilities and progression

| Effect | ID | What it does |
|---|---|---|
| Bleeding | `armageddon_mod:bleeding` | Built by Bloody weapons. At 10 levels: weapon damage plus 10% of current health |
| Cosmic Sickness | `armageddon_mod:cosmic_sickness` | Built by Cosmic weapons. At 10 levels: weapon damage plus 50 |
| Solar Sear | `armageddon_mod:solar_sear` | Built by Solar weapons. At 10 levels: weapon damage plus 40, stun, fire |
| Resilient | `armageddon_mod:resilient` | Given to a target after such a burst, 10 seconds. Blocks new Bleeding, Solar Sear, and Resonance |
| Resonance | `armageddon_mod:resonance` | Bursts at the third level |
| Hemorrhage | `armageddon_mod:hemorrhage` | 4 damage each second; cancels regeneration |
| Amaterasu | `armageddon_mod:amaterasu` | Black fire: 11 damage a pulse to players, 2 to others. Lasts until cured with an Absorption Stone |
| Void Flame | `armageddon_mod:void_flame` | 2 damage a pulse |
| Sunburn | `armageddon_mod:sunburn` | Burns and removes fire resistance |
| Chaos State | `armageddon_mod:chaos_state` | The target explodes after 3 seconds |
| Stun | `armageddon_mod:stun` | Holds the target. No effect on Armageddon's bosses |
| Golden Apple Sickness | `armageddon_mod:golden_apple_sickness` | Switched off in the config, so the two golden spoons do nothing useful |

## Integrations

- The pack uses Keeper kills to open dimensions, raise [Apotheosis](apotheosis.md) tiers, and gate TaCZ, Point Blank, Marvel, AE2, and Create recipes.
- Finales reuse Zenith Zoranth, Sanghor, and Nyxaris as Gateway enemies.
- Curios for accessories, JEI info pages, Better Combat attack data.

## Needs a runtime test

- Problem 1: craft a Titan's Insigna in a fresh survival world and try it before entering the End.
- Whether Hardmode's health change also hits already strengthened bosses from other mods twice.
- How the slow, scripted attacks hold up against guns, jets, and Epic Fight.

## Evidence

- Summoning, order, and messages: `*Rightclicked*Procedure`; rewards: `*KeeperProcedure*`, `*EntityDies*`, `*Treasure*Bag*`; Hardmode: `HardmodeBossProcedureProcedure`, `IncreaseLifeOfMobsAndDamgetestProcedureProcedure`; Nether: `NetherPreventionProcedureProcedure`; trade: `ArmageddonModModTrades`.
- Attack lists come from the animations, effects, and spawned entities in each boss's `*OnEntityTickUpdateProcedure`, not from playing.
- `minecraft:story/enter_the_end` is a plain "changed dimension to the End" advancement, and no pack file or mod code found grants it another way.
- Recipes, stats, tags, ore biomes: the running pack's data. Drops written in code were extracted by script.
