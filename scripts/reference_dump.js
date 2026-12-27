// Copied into a throwaway server by `python3 scripts/mod_reference.py export`. Never shipped in pack/.
// Writes the final registries, recipes, loot, tags, spawns, structures, and trades to kubejs/dump/.
// KubeJS's Rhino breaks on `const` inside reused closures and blocks getClass(), hence `let` and no reflection.
ServerEvents.loaded(event => {
  let server = event.server
  let L = n => Java.loadClass(n)
  let BIR = L('net.minecraft.core.registries.BuiltInRegistries')
  let REG = L('net.minecraft.core.registries.Registries')
  let JsonOps = L('com.mojang.serialization.JsonOps')
  let ItemStack = L('net.minecraft.world.item.ItemStack')
  let DC = L('net.minecraft.core.component.DataComponents')
  let J = L('com.google.gson.JsonObject'), JA = L('com.google.gson.JsonArray'), JP = L('com.google.gson.JsonPrimitive')
  let ra = server.registryAccess()
  let ops = ra.createSerializationContext(JsonOps.INSTANCE)
  let errs = []
  let out = (n, o) => { JsonIO.write('kubejs/dump/' + n + '.json', o); console.info('[refdump] ' + n + ' ' + o.size()) }
  let step = (n, f) => { let o = new J(); try { f(o); out(n, o) } catch (e) { console.error('[refdump] FAIL ' + n + ' ' + e); errs.push(n + ': ' + e) } }
  let each = (reg, f) => reg.entrySet().forEach(en => { let id = String(en.getKey().location()); try { f(id, en.getValue()) } catch (e) { errs.push(id + ': ' + e) } })
  let num = (o, k, v) => o.add(k, new JP(Number(v)))
  let str = (o, k, v) => o.add(k, new JP(String(v)))

  step('items', o => each(BIR.ITEM, (id, it) => {
    let s = new ItemStack(it), e = new J()
    str(e, 'name', s.getHoverName().getString())
    if (s.getMaxStackSize() != 64) num(e, 'stack', s.getMaxStackSize())
    if (s.getMaxDamage() > 0) num(e, 'durability', s.getMaxDamage())
    str(e, 'rarity', s.getRarity().name())
    let food = s.get(DC.FOOD); if (food) { num(e, 'nutrition', food.nutrition()); num(e, 'saturation', food.saturation()) }
    let am = s.getAttributeModifiers()
    if (am && !am.modifiers().isEmpty()) { let a = new JA(); am.modifiers().forEach(m => a.add(String(m.attribute().getRegisteredName()) + ' ' + String(m.modifier().operation()) + ' ' + String(m.modifier().amount()) + ' ' + String(m.slot()))); e.add('attributes', a) }
    o.add(id, e)
  }))
  step('blocks', o => each(BIR.BLOCK, (id, b) => {
    let e = new J(); str(e, 'name', b.getName().getString())
    let st = b.defaultBlockState(); num(e, 'resistance', b.getExplosionResistance()); num(e, 'hardness', b.defaultDestroyTime())
    if (st.requiresCorrectToolForDrops()) str(e, 'needs_tool', true)
    str(e, 'loot', b.getLootTable().location()); o.add(id, e)
  }))
  let DA = L('net.minecraft.world.entity.ai.attributes.DefaultAttributes')
  step('entities', o => each(BIR.ENTITY_TYPE, (id, t) => {
    let e = new J(); str(e, 'name', t.getDescription().getString()); str(e, 'category', t.getCategory().name())
    num(e, 'w', t.getWidth()); num(e, 'h', t.getHeight()); if (t.fireImmune()) str(e, 'fire_immune', true)
    str(e, 'loot', t.getDefaultLootTable().location())
    if (DA.hasSupplier(t)) { let sup = DA.getSupplier(t), a = new J(); each(BIR.ATTRIBUTE, (aid, at) => { let h = BIR.ATTRIBUTE.wrapAsHolder(at); if (sup.hasAttribute(h)) num(a, aid, sup.getBaseValue(h)) }); e.add('attributes', a) }
    o.add(id, e)
  }))
  let simple = (n, reg, nm) => step(n, o => each(reg, (id, v) => { let e = new J(); try { str(e, 'name', nm(v)) } catch (x) {} o.add(id, e) }))
  simple('effects', BIR.MOB_EFFECT, v => v.getDisplayName().getString())
  simple('attributes', BIR.ATTRIBUTE, v => Text.translatable(v.getDescriptionId()).getString())
  simple('professions', BIR.VILLAGER_PROFESSION, v => v.name())
  simple('potions', BIR.POTION, v => String(v.getEffects()))
  simple('tabs', BIR.CREATIVE_MODE_TAB, v => v.getDisplayName().getString())
  step('fluids', o => each(BIR.FLUID, (id, v) => str(o, id, v.getFluidType().getDescription().getString())))
  step('all_registries', o => ra.registries().forEach(r => { let k = String(r.key().location()); let a = new JA(); r.value().keySet().forEach(x => a.add(String(x))); o.add(k, a) }))

  let coded = (n, key, cls, field) => step(n, o => { let codec = L(cls)[field || 'DIRECT_CODEC']; each(ra.registryOrThrow(key), (id, v) => { let r = codec.encodeStart(ops, v); if (r.result().isPresent()) o.add(id, r.result().get()); else errs.push(n + ' ' + id + ' ' + r.error().get().message()) }) })
  coded('structures', REG.STRUCTURE, 'net.minecraft.world.level.levelgen.structure.Structure')
  coded('template_pools', REG.TEMPLATE_POOL, 'net.minecraft.world.level.levelgen.structure.pools.StructureTemplatePool')
  coded('structure_sets', REG.STRUCTURE_SET, 'net.minecraft.world.level.levelgen.structure.StructureSet')
  coded('enchantments', REG.ENCHANTMENT, 'net.minecraft.world.item.enchantment.Enchantment')
  coded('dimension_types', REG.DIMENSION_TYPE, 'net.minecraft.world.level.dimension.DimensionType')
  coded('placed_features', REG.PLACED_FEATURE, 'net.minecraft.world.level.levelgen.placement.PlacedFeature')
  coded('configured_features', REG.CONFIGURED_FEATURE, 'net.minecraft.world.level.levelgen.feature.ConfiguredFeature')
  step('structure_biomes', o => each(ra.registryOrThrow(REG.STRUCTURE), (id, v) => { let a = new JA(); v.biomes().forEach(h => a.add(String(h.getRegisteredName()))); o.add(id, a) }))
  let MC = L('net.minecraft.world.entity.MobCategory')
  step('biomes', o => each(ra.registryOrThrow(REG.BIOME), (id, b) => {
    let e = new J(); num(e, 'temperature', b.getBaseTemperature()); str(e, 'precip', b.hasPrecipitation())
    let sp = new J(); MC.values().forEach(c => { let l = b.getMobSettings().getMobs(c).unwrap(); if (l.isEmpty()) return; let a = new JA(); l.forEach(s => a.add(String(BIR.ENTITY_TYPE.getKey(s.type)) + ' w' + s.getWeight().asInt() + ' ' + s.minCount + '-' + s.maxCount)); sp.add(c.name(), a) })
    e.add('spawns', sp)
    let f = new JA(); b.getGenerationSettings().features().forEach(hs => hs.forEach(h => f.add(String(h.getRegisteredName())))); e.add('features', f)
    o.add(id, e)
  }))
  step('dimensions', o => server.getAllLevels().forEach(l => { let e = new J(); str(e, 'type', ra.registryOrThrow(REG.DIMENSION_TYPE).getKey(l.dimensionType())); str(e, 'generator', l.getChunkSource().getGenerator()); let a = new JA(); l.getChunkSource().getGenerator().getBiomeSource().possibleBiomes().forEach(h => a.add(String(h.getRegisteredName()))); e.add('biomes', a); o.add(String(l.dimension), e) }))

  let Recipe = L('net.minecraft.world.item.crafting.Recipe')
  step('recipes', o => server.getRecipeManager().getRecipes().forEach(h => {
    let id = String(h.id())
    try { let r = Recipe.CODEC.encodeStart(ops, h.value()); if (r.result().isPresent()) o.add(id, r.result().get()); else { let e = new J(); str(e, 'type', BIR.RECIPE_TYPE.getKey(h.value().getType())); str(e, 'encode_error', r.error().get().message()); try { str(e, 'result', h.value().getResultItem(ra).kjs$getId()) } catch (x) {} o.add(id, e) } }
    catch (x) { let e = new J(); str(e, 'encode_error', x); o.add(id, e) }
  }))
  let LT = L('net.minecraft.world.level.storage.loot.LootTable')
  step('loot', o => each(server.reloadableRegistries().get().registryOrThrow(REG.LOOT_TABLE), (id, v) => { let r = LT.DIRECT_CODEC.encodeStart(server.reloadableRegistries().get().createSerializationContext(JsonOps.INSTANCE), v); if (r.result().isPresent()) o.add(id, r.result().get()); else str(o, id, 'encode_error ' + r.error().get().message()) }))
  step('advancements', o => { let A = L('net.minecraft.advancements.Advancement'); server.getAdvancements().getAllAdvancements().forEach(h => { let r = A.CODEC.encodeStart(ops, h.value()); if (r.result().isPresent()) o.add(String(h.id()), r.result().get()) }) })
  let tags = (n, reg) => step(n, o => reg.getTags().forEach(p => { let a = new JA(); p.getSecond().forEach(h => a.add(String(h.getRegisteredName()))); o.add(String(p.getFirst().location()), a) }))
  tags('tags_item', BIR.ITEM); tags('tags_block', BIR.BLOCK); tags('tags_entity', BIR.ENTITY_TYPE); tags('tags_fluid', BIR.FLUID); tags('tags_biome', ra.registryOrThrow(REG.BIOME)); tags('tags_structure', ra.registryOrThrow(REG.STRUCTURE))

  step('trades', o => {
    let VT = L('net.minecraft.world.entity.npc.VillagerTrades'), V = L('net.minecraft.world.entity.EntityType').VILLAGER.create(server.overworld()), rnd = server.overworld().getRandom()
    let dump = (listings, a) => { L('java.util.Arrays')['stream(java.lang.Object[])'](listings).forEach(l => { let seen = {}; for (let k = 0; k < 6; k++) { let txt; try { let of = l.getOffer(V, rnd); if (!of) continue; let b = of.getCostB(); txt = of.getBaseCostA().getCount() + 'x ' + BIR.ITEM.getKey(of.getBaseCostA().getItem()) + (b.isEmpty() ? '' : ' + ' + b.getCount() + 'x ' + BIR.ITEM.getKey(b.getItem())) + ' -> ' + of.getResult().getCount() + 'x ' + BIR.ITEM.getKey(of.getResult().getItem()) } catch (e) { txt = 'error ' + e } if (!seen[txt]) { seen[txt] = 1; a.add(new JP(String(txt))) } } }) }
    VT.TRADES.forEach((prof, map) => { let p = new J(); map.forEach((lvl, ls) => { let a = new JA(); dump(ls, a); p.add(String(lvl), a) }); o.add(String(BIR.VILLAGER_PROFESSION.getKey(prof)), p) })
    let w = new J(); VT.WANDERING_TRADER_TRADES.forEach((lvl, ls) => { let a = new JA(); dump(ls, a); w.add(String(lvl), a) }); o.add('wandering_trader', w)
  })
  let e = new JA(); errs.forEach(x => e.add(String(x))); JsonIO.write('kubejs/dump/_errors.json', e)
  console.info('[refdump] COMPLETE errors=' + errs.length)
})
