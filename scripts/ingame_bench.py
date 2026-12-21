#!/usr/bin/env python3
"""Local-only Prism in-game benchmark harness (FPS, 1% lows, MSPT, Spark, GC, macOS swap).

Launches Prism Launcher directly into a fixed singleplayer world (`BenchWorld`),
injects temporary local-only KubeJS scripts + mode config in Prism `.minecraft/`,
automates fixed routes/scenarios, captures `/spark` (server) + `/sparkc` (client)
`.sparkprofile` files, HotSpot `-Xlog:gc*` pauses, `jcmd` heap snapshots, and
macOS `vm_stat`/`ps` memory pressure, and decodes Spark profiles via `SparkProfileDump`.

Never modifies `pack/` or `New World (1)`, and restores Prism `instance.cfg`,
`options.txt`, `config/iris.properties`, and any moved mod jars in `try/finally`.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import shutil
import signal
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import client_boot_bench as cbb  # noqa: E402

SCRATCH_DIR = Path(
    "/Users/ronitlohan/.gemini/antigravity/brain/5df065c5-e331-44dd-ae2d-774103c869f7/scratch"
)
DEFAULT_CLEAN_WORLD = SCRATCH_DIR / "BenchWorld.clean"
DEFAULT_BASE_WORLD = SCRATCH_DIR / "BenchWorld.with_base"
SPARK_DUMP_CP = SCRATCH_DIR

SHADER_COMPLEMENTARY = "ComplementaryReimagined_r5.10.1.zip"

JAVA21_G1GC_ARGS = (
    "-XX:+UnlockExperimentalVMOptions -XX:+UseG1GC "
    "-XX:G1NewSizePercent=20 -XX:G1ReservePercent=20 "
    "-XX:MaxGCPauseMillis=50 -XX:G1HeapRegionSize=32M "
    "-XX:+ParallelRefProcEnabled -XX:+DisableExplicitGC -XX:+AlwaysPreTouch "
    "-Dfml.loginTimeout=150 -Dfml.readTimeout=150"
)

KUBEJS_STARTUP_SCRIPT = r"""// Temporary local-only shared IPC map (removed automatically by scripts/ingame_bench.py)
let m = Utils.newMap()
m.put('client_ready', '0')
m.put('client_cmd', '')
m.put('client_ack', '')
global.INGAME_BENCH = m
"""

KUBEJS_SERVER_SCRIPT = r"""// Temporary local-only benchmark orchestrator (removed automatically by scripts/ingame_bench.py)
function emit(tag, obj) {
  let msg = obj === undefined ? 'INGAME_BENCH:' + tag : 'INGAME_BENCH:' + tag + ':' + JSON.stringify(obj)
  console.info(msg)
}

const CFG = __CFG_JSON__
const SIGNAL_DIR = __SIGNAL_DIR_JSON__

function ipcGet(k, defVal) {
  let m = global.INGAME_BENCH
  if (!m) return defVal
  let v = m.get(k)
  return v !== null && v !== undefined ? String(v) : defVal
}
function ipcSet(k, v) {
  let m = global.INGAME_BENCH
  if (m) m.put(k, String(v))
}
function hasSignal(name) {
  try {
    return JsonIO.readJson(SIGNAL_DIR + '/' + name + '.json') != null
  } catch (e) {
    return false
  }
}

let srvMeasuring = false
let tickSamples = []
let lastSampledTick = -1

function summarizeTicks(arr) {
  if (!arr.length) return { ticks: 0 }
  let sorted = arr.slice().sort((a, b) => a - b)
  let n = sorted.length
  let sum = 0.0
  let over50 = 0
  let over100 = 0
  for (let i = 0; i < n; i++) {
    sum += sorted[i]
    if (sorted[i] > 50.0) over50++
    if (sorted[i] > 100.0) over100++
  }
  let p = q => sorted[Math.min(n - 1, Math.max(0, Math.floor(q * (n - 1))))]
  return {
    ticks: n,
    avg_mspt: Number((sum / n).toFixed(3)),
    p50_mspt: Number(p(0.50).toFixed(3)),
    p95_mspt: Number(p(0.95).toFixed(3)),
    p99_mspt: Number(p(0.99).toFixed(3)),
    max_mspt: Number(sorted[n - 1].toFixed(3)),
    ticks_over_50ms: over50,
    ticks_over_100ms: over100
  }
}

function cmd(server, player, command) {
  try {
    let src = player
      ? player.createCommandSourceStack().withPermission(4).withSuppressedOutput()
      : server.createCommandSourceStack().withPermission(4).withSuppressedOutput()
    server.commands.performPrefixedCommand(src, command)
  } catch (e) {
    console.warn('INGAME_BENCH:CMD_ERR:' + command + ' -> ' + e)
  }
}

function stabilizePlayer(player) {
  try {
    player.setNoGravity(true)
    let ab = player.getAbilities()
    ab.mayfly = true
    ab.flying = true
    player.onUpdateAbilities()
  } catch (e) {
    console.warn('INGAME_BENCH:STABILIZE_ERR:' + e)
  }
}

function setBlocks(server, player, list) {
  for (let i = 0; i < list.length; i++) {
    cmd(server, player, 'setblock ' + list[i])
  }
}

function buildBase(server, player) {
  console.info('INGAME_BENCH:BUILD_BASE_START')
  cmd(server, player, 'fill -22 160 -22 22 160 22 minecraft:smooth_stone')
  cmd(server, player, 'fill -22 161 -22 22 178 22 minecraft:air')
  cmd(server, player, 'fill -22 159 -22 22 159 22 minecraft:stone')
  cmd(server, player, 'forceload add -22 -22 22 22')

  // Create wing (west side: x = -14..-2, z = -10..10)
  for (let z = -6; z <= 6; z += 4) {
    cmd(server, player, 'setblock -14 161 ' + z + ' create:creative_motor')
    cmd(server, player, 'setblock -13 161 ' + z + ' create:shaft')
    cmd(server, player, 'setblock -12 161 ' + z + ' create:cogwheel')
    cmd(server, player, 'setblock -11 161 ' + z + ' create:large_cogwheel')
    cmd(server, player, 'setblock -10 161 ' + z + ' create:shaft')
    cmd(server, player, 'setblock -9 161 ' + z + ' create:depot')
    cmd(server, player, 'setblock -9 163 ' + z + ' create:mechanical_press')
    cmd(server, player, 'setblock -7 161 ' + z + ' create:blaze_burner[blaze=kindled]')
    cmd(server, player, 'setblock -7 162 ' + z + ' create:basin')
    cmd(server, player, 'setblock -7 164 ' + z + ' create:mechanical_mixer')
  }
  // Create water wheels + water + crushing wheels + mechanical arms
  for (let i = 0; i < 4; i++) {
    let z = -9 + i * 6
    cmd(server, player, 'setblock -4 162 ' + z + ' create:water_wheel')
    cmd(server, player, 'setblock -4 163 ' + z + ' minecraft:water')
    cmd(server, player, 'setblock -3 162 ' + z + ' create:large_water_wheel')
    cmd(server, player, 'setblock -3 161 ' + (z + 1) + ' create:crushing_wheel')
    cmd(server, player, 'setblock -3 161 ' + (z - 1) + ' create:mechanical_arm')
  }
  cmd(server, player, 'fill -16 161 -14 -16 161 14 create:track')

  // AE2 wing (north-east: x = 4..14, z = -14..-4)
  cmd(server, player, 'fill 6 161 -12 9 162 -9 appliedenergistics2:controller')
  cmd(server, player, 'fill 7 161 -11 8 162 -10 minecraft:air')
  cmd(server, player, 'fill 4 161 -14 14 161 -14 appliedenergistics2:drive')
  cmd(server, player, 'fill 4 162 -14 7 162 -14 appliedenergistics2:drive')
  cmd(server, player, 'fill 11 161 -12 14 162 -12 appliedenergistics2:crafting_unit')
  for (let x = 4; x <= 11; x += 2) {
    cmd(server, player, 'setblock ' + x + ' 161 -6 appliedenergistics2:pattern_provider')
    cmd(server, player, 'setblock ' + (x + 1) + ' 161 -6 appliedenergistics2:molecular_assembler')
    cmd(server, player, 'setblock ' + x + ' 162 -6 appliedenergistics2:molecular_assembler')
    cmd(server, player, 'setblock ' + (x + 1) + ' 162 -6 appliedenergistics2:pattern_provider')
  }
  cmd(server, player, 'setblock 5 161 -9 appliedenergistics2:energy_acceptor')
  cmd(server, player, 'fill 5 161 -8 10 161 -8 appliedenergistics2:cable_bus')

  // Mekanism wing (south-east: x = 4..14, z = 4..14)
  for (let x = 4; x <= 14; x += 2) {
    cmd(server, player, 'setblock ' + x + ' 161 4 mekanism:ultimate_smelting_factory')
    cmd(server, player, 'setblock ' + (x + 1) + ' 161 4 mekanism:ultimate_enriching_factory')
    cmd(server, player, 'setblock ' + x + ' 161 7 mekanism:ultimate_crushing_factory')
    cmd(server, player, 'setblock ' + (x + 1) + ' 161 7 mekanism:ultimate_energy_cube')
    cmd(server, player, 'setblock ' + x + ' 161 10 mekanism:ultimate_chemical_tank')
    cmd(server, player, 'setblock ' + (x + 1) + ' 161 10 mekanism:ultimate_fluid_tank')
  }
  cmd(server, player, 'fill 4 162 4 15 162 4 mekanism:ultimate_universal_cable')
  cmd(server, player, 'fill 4 162 7 15 162 7 mekanism:ultimate_mechanical_pipe')
  cmd(server, player, 'fill 4 162 10 15 162 10 mekanism:ultimate_logistical_transporter')
  cmd(server, player, 'setblock 10 161 13 mekanism:digital_miner')

  // Vanilla block-entity density + beacon beams + campfires
  for (let z = -10; z <= 10; z++) {
    cmd(server, player, 'setblock 0 161 ' + z + ' minecraft:chest')
    if (z % 3 === 0) {
      cmd(server, player, 'setblock 1 161 ' + z + ' minecraft:hopper')
      cmd(server, player, 'setblock -1 161 ' + z + ' minecraft:furnace')
    }
  }
  let beacons = [[-16, -16], [16, -16], [-16, 16], [16, 16]]
  for (let b = 0; b < beacons.length; b++) {
    let bx = beacons[b][0], bz = beacons[b][1]
    cmd(server, player, 'fill ' + (bx - 1) + ' 160 ' + (bz - 1) + ' ' + (bx + 1) + ' 160 ' + (bz + 1) + ' minecraft:emerald_block')
    cmd(server, player, 'setblock ' + bx + ' 161 ' + bz + ' minecraft:beacon')
    cmd(server, player, 'setblock ' + (bx - 2) + ' 161 ' + bz + ' minecraft:campfire')
  }
  cmd(server, player, 'setblock -19 168 -19 minecraft:barrier')
  console.info('INGAME_BENCH:BUILD_BASE_DONE')
}

function buildArenaAndSpawnMobs(server, player) {
  console.info('INGAME_BENCH:BUILD_ARENA_START')
  cmd(server, player, 'fill -16 160 1184 16 160 1216 minecraft:stone_bricks')
  cmd(server, player, 'fill -16 161 1184 16 170 1216 minecraft:air')
  cmd(server, player, 'fill -16 161 1184 16 165 1184 minecraft:stone_bricks')
  cmd(server, player, 'fill -16 161 1216 16 165 1216 minecraft:stone_bricks')
  cmd(server, player, 'fill -16 161 1184 -16 165 1216 minecraft:stone_bricks')
  cmd(server, player, 'fill 16 161 1184 16 165 1216 minecraft:stone_bricks')
  // Prevent daylight burn with a glass skylight canopy so skeletons/undead stay alive
  cmd(server, player, 'fill -16 168 1184 16 168 1216 minecraft:tinted_glass')
  cmd(server, player, 'setblock -17 167 1183 minecraft:barrier')

  // Clear any leftover mobs in arena first
  cmd(server, player, 'execute positioned 0 161 1200 run kill @e[type=!player,distance=..50]')

  const roster = [
    ['minecraft:zombie', 10],
    ['minecraft:skeleton', 6],
    ['born_in_chaos_v1:bonescaller', 5],
    ['born_in_chaos_v1:barrel_zombie', 4],
    ['born_in_chaos_v1:decrepit_skeleton', 4],
    ['cataclysm:deepling_brute', 3],
    ['hyrule_terrors:bokoblin', 4],
    ['hyrule_terrors:lizalfos', 3],
    ['hyrule_terrors:stalmoblin', 2],
    ['tacz_bandits:bandit', 4],
    ['superbwarfare:senpai', 2]
  ]
  let idx = 0
  for (let r = 0; r < roster.length; r++) {
    let id = roster[r][0]
    let cnt = roster[r][1]
    for (let k = 0; k < cnt; k++) {
      let col = idx % 7
      let row = Math.floor(idx / 7)
      let mx = -9 + col * 3
      let mz = 1191 + row * 3
      cmd(server, player, 'summon ' + id + ' ' + mx + ' 161.5 ' + mz + ' {PersistenceRequired:1b}')
      idx++
    }
  }
  console.info('INGAME_BENCH:BUILD_ARENA_DONE:mobs=' + idx)
}

function buildPlan(cfg) {
  let d = cfg.durations || {}
  if (cfg.mode === 'smoke') {
    return [{ name: 'smoke', kind: 'stationary', durationS: d.smoke || 12, useSpark: true }]
  }
  if (cfg.mode === 'shaders_on') {
    return [{ name: 'D_shaders_on', kind: 'base', build: !cfg.skip_build_base, durationS: d.base || 60, useSpark: true }]
  }
  if (cfg.mode === 'ab_base_explore') {
    return [
      { name: 'B_base_ab', kind: 'base', build: !cfg.skip_build_base, durationS: d.base || 60, useSpark: true },
      { name: 'A_explore_ab', kind: 'explore', startX: 120, startZ: 500, stepX: 0.75, yaw: -90, durationS: d.explore_ab || 60, useSpark: true }
    ]
  }
  // suite_main: covers A, B, C, and E (>=600s continuous in-world)
  return [
    { name: 'A_explore', kind: 'explore', startX: 120, startZ: 0, stepX: 0.75, yaw: -90, durationS: d.explore || 120, useSpark: true },
    { name: 'B_base', kind: 'base', build: !cfg.skip_build_base, durationS: d.base || 60, useSpark: true },
    { name: 'C_combat', kind: 'combat', durationS: d.combat || 60, useSpark: true },
    { name: 'E_play_tail', kind: 'explore', startX: -800, startZ: 0, stepX: -0.5, yaw: 90, durationS: d.tail || 310, useSpark: false }
  ]
}

let state = 'WAIT_CLIENT'
let stateTick = 0
let phaseStartMs = 0
let plan = buildPlan(CFG)
let planIdx = -1
let currentStep = null
let flyX = 120.0
let flyZ = 0.0
let lastMeasureEpochMs = 0
let finalQuitSent = false

ServerEvents.loaded(event => {
  state = 'WAIT_CLIENT'
  stateTick = 0
  phaseStartMs = Date.now()
  plan = buildPlan(CFG)
  planIdx = -1
  currentStep = null
  srvMeasuring = false
  finalQuitSent = false
  ipcSet('client_cmd', '')
  ipcSet('client_ack', '')
  console.info('INGAME_BENCH:SERVER_LOADED:mode=' + CFG.mode)
})

ServerEvents.tick(event => {
  let server = event.server
  if (srvMeasuring) {
    let tc = server.getTickCount()
    if (tc > 0 && tc !== lastSampledTick) {
      lastSampledTick = tc
      let times = server.getTickTimesNanos()
      if (times && times.length > 0) {
        let ns = times[(tc - 1) % times.length]
        if (ns > 0) tickSamples.push(ns / 1000000.0)
      }
    }
  }
  let players = server.playerList.players
  if (players.isEmpty()) return
  let player = players.get(0)
  stateTick++

  if (state === 'WAIT_CLIENT') {
    if (ipcGet('client_ready', '0') === '1') {
      state = 'SETTLE_WORLD'
      stateTick = 0
      phaseStartMs = Date.now()
      cmd(server, player, 'gamemode creative @p')
      stabilizePlayer(player)
      cmd(server, player, 'time set day')
      cmd(server, player, 'weather clear')
      cmd(server, player, 'gamerule doDaylightCycle false')
      cmd(server, player, 'gamerule doWeatherCycle false')
    }
    return
  }

  if (state === 'SETTLE_WORLD') {
    if (Date.now() - phaseStartMs >= 4000) {
      emit('WORLD_READY', { epoch_ms: Date.now() })
      state = 'WAIT_E0'
      stateTick = 0
      phaseStartMs = Date.now()
    }
    return
  }

  if (state === 'WAIT_E0') {
    if (hasSignal('e0_done') || (Date.now() - phaseStartMs >= 600000)) {
      state = 'NEXT_SCENARIO'
      stateTick = 0
      phaseStartMs = Date.now()
    }
    return
  }

  if (state === 'NEXT_SCENARIO') {
    planIdx++
    if (planIdx >= plan.length) {
      emit('WAIT_END_HEAP', { epoch_ms: Date.now() })
      state = 'WAIT_E_END'
      stateTick = 0
      phaseStartMs = Date.now()
      return
    }
    currentStep = plan[planIdx]
    state = 'PREP_SCENARIO'
    stateTick = 0
    phaseStartMs = Date.now()
    return
  }

  if (state === 'PREP_SCENARIO') {
    if (stateTick === 1) {
      cmd(server, player, 'gamemode creative @p')
      stabilizePlayer(player)
      cmd(server, player, 'time set day')
      cmd(server, player, 'weather clear')
      if (currentStep.kind === 'explore') {
        flyX = currentStep.startX !== undefined ? currentStep.startX : 120.0
        flyZ = currentStep.startZ !== undefined ? currentStep.startZ : 0.0
        let yaw = currentStep.yaw !== undefined ? currentStep.yaw : -90
        cmd(server, player, 'tp @p ' + flyX + ' 175 ' + flyZ + ' ' + yaw + ' 28')
      } else if (currentStep.kind === 'base') {
        if (currentStep.build) {
          buildBase(server, player)
        }
        cmd(server, player, 'tp @p -18.5 169.5 -18.5 -45 20')
      } else if (currentStep.kind === 'combat') {
        buildArenaAndSpawnMobs(server, player)
        cmd(server, player, 'tp @p -16.5 169.0 1183.5 -45 24')
      }
    }
    let prepMs = currentStep.kind === 'base' && currentStep.build ? 8000 : 5000
    if (Date.now() - phaseStartMs >= prepMs) {
      stabilizePlayer(player)
      tickSamples = []
      lastSampledTick = -1
      srvMeasuring = true
      lastMeasureEpochMs = Date.now()
      if (currentStep.useSpark) {
        cmd(server, player, 'spark profiler start --thread *')
      }
      ipcSet('client_cmd', 'start:' + currentStep.name)
      emit('SCENARIO_START', {
        name: currentStep.name,
        kind: currentStep.kind,
        epoch_ms: lastMeasureEpochMs,
        duration_s: currentStep.durationS,
        use_spark: Boolean(currentStep.useSpark)
      })
      state = 'RUN_SCENARIO'
      stateTick = 0
      phaseStartMs = lastMeasureEpochMs
    }
    return
  }

  if (state === 'RUN_SCENARIO') {
    if (stateTick % 20 === 0) {
      stabilizePlayer(player)
    }
    if (currentStep.kind === 'explore') {
      let stepDx = currentStep.stepX !== undefined ? currentStep.stepX : 0.75
      let yaw = currentStep.yaw !== undefined ? currentStep.yaw : -90
      flyX += stepDx
      cmd(server, player, 'tp @p ' + flyX.toFixed(2) + ' 175 ' + flyZ + ' ' + yaw + ' 28')
    } else if (currentStep.kind === 'base') {
      if (stateTick % 20 === 0) {
        cmd(server, player, 'tp @p -18.5 169.5 -18.5 -45 20')
      }
    } else if (currentStep.kind === 'combat') {
      if (stateTick % 20 === 0) {
        cmd(server, player, 'tp @p -16.5 169.0 1183.5 -45 24')
      }
    }
    if (Date.now() - lastMeasureEpochMs >= currentStep.durationS * 1000) {
      srvMeasuring = false
      let endMs = Date.now()
      let metrics = summarizeTicks(tickSamples)
      metrics.name = currentStep.name
      metrics.start_epoch_ms = lastMeasureEpochMs
      metrics.end_epoch_ms = endMs
      emit('SERVER_METRICS', metrics)
      emit('SCENARIO_END', { name: currentStep.name, epoch_ms: endMs })
      ipcSet('client_cmd', 'stop:' + currentStep.name)
      if (currentStep.useSpark) {
        cmd(server, player, 'spark profiler stop --save-to-file')
      }
      state = 'STOP_SPARK_GAP'
      stateTick = 0
      phaseStartMs = Date.now()
    }
    return
  }

  if (state === 'STOP_SPARK_GAP') {
    let doneAck = 'stopped:' + currentStep.name
    let sparkMs = currentStep.useSpark ? 5000 : 1500
    let elapsedGap = Date.now() - phaseStartMs
    if (elapsedGap >= sparkMs && (ipcGet('client_ack', '') === doneAck || elapsedGap >= 15000)) {
      if (currentStep.kind === 'combat') {
        cmd(server, player, 'execute positioned 0 161 1200 run kill @e[type=!player,distance=..60]')
      }
      state = 'NEXT_SCENARIO'
      stateTick = 0
      phaseStartMs = Date.now()
    }
    return
  }

  if (state === 'WAIT_E_END') {
    if (hasSignal('e_end_done') || (Date.now() - phaseStartMs >= 45000)) {
      state = 'FINAL_STOP'
      stateTick = 0
      phaseStartMs = Date.now()
      finalQuitSent = false
    }
    return
  }

  if (state === 'FINAL_STOP') {
    if (stateTick === 1) {
      cmd(server, player, 'save-all flush')
    }
    if (!finalQuitSent && (Date.now() - phaseStartMs >= 3000)) {
      finalQuitSent = true
      emit('ALL_DONE', { epoch_ms: Date.now() })
      ipcSet('client_cmd', 'quit')
    }
  }
})
"""

KUBEJS_CLIENT_SCRIPT = r"""// Temporary local-only client FPS recorder (removed automatically by scripts/ingame_bench.py)
const MinecraftClient = Java.loadClass('net.minecraft.client.Minecraft')
const RenderFrameEventPost = Java.loadClass('net.neoforged.neoforge.client.event.RenderFrameEvent$Post')
let GLFW = null
try { GLFW = Java.loadClass('org.lwjgl.glfw.GLFW') } catch (e) { GLFW = null }

let measuringFrames = false
let lastFrameSec = 0.0
let frameTimesMs = []
let handledCmd = ''

function cIpcGet(k, defVal) {
  let m = global.INGAME_BENCH
  if (!m) return defVal
  let v = m.get(k)
  return v !== null && v !== undefined ? String(v) : defVal
}
function cIpcSet(k, v) {
  let m = global.INGAME_BENCH
  if (m) m.put(k, String(v))
}

NativeEvents.onEvent(RenderFrameEventPost, event => {
  if (GLFW != null) {
    let nowSec = GLFW.glfwGetTime()
    if (measuringFrames && lastFrameSec > 0.0) {
      let dtMs = (nowSec - lastFrameSec) * 1000.0
      if (dtMs > 0.05 && dtMs < 10000.0) {
        frameTimesMs.push(dtMs)
      }
    }
    lastFrameSec = nowSec
  } else {
    let mc = MinecraftClient.getInstance()
    if (measuringFrames && mc) {
      let dtMs = mc.getFrameTimeNs() / 1000000.0
      if (dtMs > 0.05 && dtMs < 10000.0) {
        frameTimesMs.push(dtMs)
      }
    }
  }
})

function summarizeFrames(name, arr) {
  if (!arr.length) return { name: name, frames: 0 }
  let sorted = arr.slice().sort((a, b) => a - b)
  let n = sorted.length
  let sum = 0.0
  let gt33 = 0
  let gt50 = 0
  let gt100 = 0
  for (let i = 0; i < n; i++) {
    sum += sorted[i]
    if (sorted[i] > 33.333) gt33++
    if (sorted[i] > 50.0) gt50++
    if (sorted[i] > 100.0) gt100++
  }
  let p = q => sorted[Math.min(n - 1, Math.max(0, Math.floor(q * (n - 1))))]
  let p99 = p(0.99)
  let top1Count = Math.max(1, Math.ceil(n * 0.01))
  let top1Sum = 0.0
  for (let i = n - top1Count; i < n; i++) top1Sum += sorted[i]
  let top01Count = Math.max(1, Math.ceil(n * 0.001))
  let top01Sum = 0.0
  for (let i = n - top01Count; i < n; i++) top01Sum += sorted[i]

  let avgMs = sum / n
  return {
    name: name,
    frames: n,
    avg_fps: Number((1000.0 / avgMs).toFixed(2)),
    avg_frame_ms: Number(avgMs.toFixed(3)),
    p50_frame_ms: Number(p(0.50).toFixed(3)),
    p95_frame_ms: Number(p(0.95).toFixed(3)),
    p99_frame_ms: Number(p99.toFixed(3)),
    max_frame_ms: Number(sorted[n - 1].toFixed(3)),
    p99_1pct_low_fps: Number((1000.0 / p99).toFixed(2)),
    avg_worst_1pct_fps: Number((1000.0 / (top1Sum / top1Count)).toFixed(2)),
    avg_worst_0_1pct_fps: Number((1000.0 / (top01Sum / top01Count)).toFixed(2)),
    frames_gt_33ms: gt33,
    frames_gt_50ms: gt50,
    frames_gt_100ms: gt100
  }
}

ClientEvents.tick(event => {
  let mc = MinecraftClient.getInstance()
  if (mc && mc.player != null && mc.level != null && mc.screen == null) {
    if (cIpcGet('client_ready', '0') !== '1') {
      cIpcSet('client_ready', '1')
      console.info('INGAME_BENCH:CLIENT_READY')
    }
  }

  let cmdVal = cIpcGet('client_cmd', '')
  if (!cmdVal || cmdVal === handledCmd) return
  handledCmd = cmdVal

  if (cmdVal === 'quit') {
    console.info('INGAME_BENCH:CLIENT_QUITTING')
    if (mc) mc.stop()
    return
  }

  if (cmdVal.startsWith('start:')) {
    let name = cmdVal.split(':', 2)[1]
    frameTimesMs = []
    lastFrameSec = GLFW != null ? GLFW.glfwGetTime() : 0.0
    measuringFrames = true
    cIpcSet('client_ack', 'started:' + name)
  } else if (cmdVal.startsWith('stop:')) {
    let name = cmdVal.split(':', 2)[1]
    measuringFrames = false
    let summary = summarizeFrames(name, frameTimesMs)
    console.info('INGAME_BENCH:CLIENT_METRICS:' + JSON.stringify(summary))
    cIpcSet('client_ack', 'stopped:' + name)
  }
})
"""


def _patch_kv_text(original: str, updates: dict[str, str], sep: str = ":") -> str:
    lines = original.splitlines()
    seen: set[str] = set()
    out: list[str] = []
    for ln in lines:
        if sep in ln and not ln.lstrip().startswith("#"):
            k, _ = ln.split(sep, 1)
            if k in updates:
                out.append(f"{k}{sep}{updates[k]}")
                seen.add(k)
                continue
        out.append(ln)
    for k, v in updates.items():
        if k not in seen:
            out.append(f"{k}{sep}{v}")
    return "\n".join(out) + "\n"


def _patch_instance_cfg(
    original: str, gc_log_path: Path, jvm_preset: str, max_mem: int | None = None
) -> str:
    lines = original.splitlines()
    # Extract original JvmArgs unless overriding preset
    jvm_args = None
    for ln in lines:
        if ln.startswith("JvmArgs="):
            raw = ln.split("=", 1)[1].strip()
            if raw.startswith('"') and raw.endswith('"'):
                raw = raw[1:-1]
            jvm_args = raw
            break
    if jvm_preset == "java21_g1gc":
        base_args = JAVA21_G1GC_ARGS
    else:
        base_args = jvm_args or JAVA21_G1GC_ARGS

    # Remove any old -Xlog:gc or -Dingame.bench.cfg
    filtered = [
        tok
        for tok in base_args.split()
        if not tok.startswith("-Xlog:gc") and not tok.startswith("-Dingame.bench.cfg=")
    ]
    filtered.append(f"-Xlog:gc*:file={gc_log_path}:time,uptime,level,tags")
    new_jvm_line = 'JvmArgs="' + " ".join(filtered) + '"'

    updates = {
        "JvmArgs": new_jvm_line.split("=", 1)[1],
        "OverrideJavaArgs": "true",
        "OverrideWindow": "true",
        "MinecraftWinWidth": "1280",
        "MinecraftWinHeight": "720",
        "ShowConsoleOnError": "false",
    }
    if max_mem is not None:
        updates["MaxMemAlloc"] = str(max_mem)
        updates["OverrideMemory"] = "true"
    return _patch_kv_text(original, updates, sep="=")


def _parse_gc_log_window(
    gc_log_path: Path, start_dt: dt.datetime | None, end_dt: dt.datetime | None
) -> dict[str, Any]:
    if not gc_log_path.is_file():
        return {"error": f"GC log missing: {gc_log_path}"}
    text = gc_log_path.read_text(encoding="utf-8", errors="replace")
    ts_rx = re.compile(r"^\[(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}[+-]\d{4})\]")
    pause_rx = re.compile(
        r"GC\((\d+)\)\s+(Pause\s+[^\n]+?)\s+(\d+)M->(\d+)M\((\d+)M\)\s+([0-9.]+)ms"
    )
    pauses: list[tuple[int, str, int, int, int, float]] = []
    seen_ids: set[int] = set()
    to_space = 0
    for ln in text.splitlines():
        if start_dt or end_dt:
            mts = ts_rx.match(ln)
            if not mts:
                continue
            try:
                line_dt = dt.datetime.strptime(mts.group(1), "%Y-%m-%dT%H:%M:%S.%f%z").replace(tzinfo=None)
            except ValueError:
                continue
            if start_dt and line_dt < start_dt:
                continue
            if end_dt and line_dt > end_dt:
                continue
        if "To-space exhausted" in ln:
            to_space += 1
        mp = pause_rx.search(ln)
        if mp:
            gid = int(mp.group(1))
            if gid not in seen_ids:
                seen_ids.add(gid)
                pauses.append(
                    (gid, mp.group(2).strip(), int(mp.group(3)), int(mp.group(4)), int(mp.group(5)), float(mp.group(6)))
                )
    durations = sorted(p[5] for p in pauses)
    total_ms = round(sum(durations), 2)
    win_s = (end_dt - start_dt).total_seconds() if (start_dt and end_dt) else None
    n = len(durations)
    p50 = round(durations[int(0.50 * (n - 1))], 2) if n else 0.0
    p95 = round(durations[int(0.95 * (n - 1))], 2) if n else 0.0
    return {
        "pause_count": n,
        "young_pauses": sum(1 for _, k, *_ in pauses if "Normal" in k or "Concurrent Start" in k or "Prepare Mixed" in k),
        "mixed_pauses": sum(1 for _, k, *_ in pauses if "Mixed" in k),
        "full_gc_count": sum(1 for _, k, *_ in pauses if "Pause Full" in k),
        "to_space_exhausted_count": to_space,
        "total_pause_ms": total_ms,
        "p50_pause_ms": p50,
        "p95_pause_ms": p95,
        "max_pause_ms": max(durations, default=0.0),
        "pauses_per_min": round(n / (win_s / 60.0), 2) if (win_s and win_s > 0) else None,
        "max_heap_before_mb": max((p[2] for p in pauses), default=None),
        "max_heap_after_mb": max((p[3] for p in pauses), default=None),
        "last_heap_after_mb": pauses[-1][3] if pauses else None,
    }


def _ensure_spark_dump_cp(java_path: Path, spark_jar: Path, compile_dir: Path) -> Path:
    if (SPARK_DUMP_CP / "SparkProfileDump.class").is_file():
        return SPARK_DUMP_CP
    if (compile_dir / "SparkProfileDump.class").is_file():
        return compile_dir
    src = SCRIPT_DIR / "SparkProfileDump.java"
    javac = java_path.parent / "javac"
    if not src.is_file() or not javac.is_file():
        raise FileNotFoundError(f"Cannot locate SparkProfileDump.class or {src} / {javac}")
    compile_dir.mkdir(parents=True, exist_ok=True)
    r = subprocess.run(
        [str(javac), "-cp", str(spark_jar), "-d", str(compile_dir), str(src)],
        capture_output=True,
        text=True,
        check=False,
    )
    if r.returncode != 0:
        raise RuntimeError(f"javac SparkProfileDump failed: {(r.stderr or r.stdout).strip()}")
    return compile_dir


def decode_spark_profile(
    java_path: Path, spark_jar: Path, profile_path: Path, cp_dir: Path | None = None
) -> dict[str, Any]:
    use_cp = _ensure_spark_dump_cp(java_path, spark_jar, cp_dir or profile_path.parent)
    r = subprocess.run(
        [
            str(java_path),
            "-cp",
            f"{use_cp}:{spark_jar}",
            "SparkProfileDump",
            str(profile_path),
        ],
        capture_output=True,
        text=True,
        timeout=60,
        check=False,
    )
    if r.returncode != 0:
        return {"file": str(profile_path), "error": (r.stderr or r.stdout).strip()}
    try:
        data = json.loads(r.stdout)
        data["file"] = str(profile_path)
        return data
    except json.JSONDecodeError as e:
        return {"file": str(profile_path), "error": f"JSON parse error: {e}", "raw_head": r.stdout[:300]}


def run_benchmark(args: argparse.Namespace) -> dict[str, Any]:
    instance_dir = cbb.PRISM_INSTANCES / args.instance
    mc_dir = instance_dir / ".minecraft"
    mods_dir = mc_dir / "mods"
    saves_dir = mc_dir / "saves"
    spark_dir = mc_dir / "config" / "spark"
    log_path = mc_dir / "logs" / "latest.log"
    instance_cfg_path = instance_dir / "instance.cfg"
    options_path = mc_dir / "options.txt"
    iris_path = mc_dir / "config" / "iris.properties"

    kjs_startup = mc_dir / "kubejs" / "startup_scripts" / "_local_ingame_bench.js"
    kjs_srv = mc_dir / "kubejs" / "server_scripts" / "_local_ingame_bench.js"
    kjs_cli = mc_dir / "kubejs" / "client_scripts" / "_local_ingame_bench.js"

    world_name = "BenchWorld"
    world_dest = saves_dir / world_name
    world_src = args.clean_world if args.world_source == "clean" else args.base_world
    if not world_src.is_dir():
        raise FileNotFoundError(f"Source world missing: {world_src}")

    if args.mode not in ("smoke", "suite_main", "shaders_on", "ab_base_explore"):
        raise ValueError(f"Unknown mode: {args.mode}")

    spark_jars = sorted(mods_dir.glob("spark-*.jar"))
    if not spark_jars:
        raise FileNotFoundError(f"spark jar not found in {mods_dir}")
    spark_jar = spark_jars[0]

    run_tag = f"{args.mode}-{int(time.time())}"
    run_scratch = SCRATCH_DIR / f"spark-{run_tag}"
    run_scratch.mkdir(parents=True, exist_ok=True)
    gc_log_path = run_scratch / "gc.log"
    bench_cfg_path = run_scratch / "bench_mode.json"

    orig_cfg = instance_cfg_path.read_text(encoding="utf-8", errors="replace")
    orig_opts = options_path.read_text(encoding="utf-8", errors="replace") if options_path.is_file() else None
    orig_iris = iris_path.read_text(encoding="utf-8", errors="replace") if iris_path.is_file() else None
    orig_world_backup: Path | None = None
    if world_dest.exists():
        orig_world_backup = run_scratch / "BenchWorld.preexisting"
        shutil.move(str(world_dest), str(orig_world_backup))

    existing_profiles = set(spark_dir.glob("*.sparkprofile")) if spark_dir.is_dir() else set()
    signal_dir = mc_dir / "config" / "_local_bench_signals"
    shutil.rmtree(signal_dir, ignore_errors=True)
    signal_dir.mkdir(parents=True, exist_ok=True)

    bench_cfg = {
        "mode": args.mode,
        "skip_build_base": bool(args.world_source == "base"),
        "durations": {
            "settle_ticks": 40,
            "smoke": args.smoke_seconds,
            "explore": args.explore_seconds,
            "base": args.base_seconds,
            "combat": args.combat_seconds,
            "tail": args.tail_seconds,
            "explore_ab": args.explore_ab_seconds,
        },
    }
    bench_cfg_path.write_text(json.dumps(bench_cfg, indent=2), encoding="utf-8")

    srv_js = (
        KUBEJS_SERVER_SCRIPT.replace("__CFG_JSON__", json.dumps(bench_cfg))
        .replace("__SIGNAL_DIR_JSON__", json.dumps("config/_local_bench_signals"))
    )

    runtime_info = cbb.inspect_java_runtime(instance_cfg_path)
    java_path = Path(runtime_info["JavaPath"]) if runtime_info.get("JavaPath") else None
    proc: subprocess.Popen[Any] | None = None

    moved_jars: list[tuple[Path, Path]] = []
    disabled_dir = run_scratch / "disabled_mods"

    results: dict[str, Any] = {
        "mode": args.mode,
        "world_source": args.world_source,
        "shaders_on": bool(args.mode == "shaders_on"),
        "shader_pack": SHADER_COMPLEMENTARY if args.mode == "shaders_on" else None,
        "jvm_preset": args.jvm_preset,
        "moreculling_present": False if args.skip_moreculling else any(mods_dir.glob("moreculling*.jar")),
        "java_runtime": runtime_info,
        "started_at": dt.datetime.now().isoformat(timespec="seconds"),
        "scenarios": {},
        "memory_timeline": [],
        "heap_e0": None,
        "heap_end": None,
        "gc_world_session": None,
        "spark_profiles": [],
    }

    try:
        # Optional local-only MoreCulling A/B toggle (always restored in finally:)
        if args.skip_moreculling:
            mc_jars = sorted(mods_dir.glob("moreculling*.jar"))
            if mc_jars:
                disabled_dir.mkdir(parents=True, exist_ok=True)
                for jar in mc_jars:
                    dst = disabled_dir / jar.name
                    shutil.move(str(jar), str(dst))
                    moved_jars.append((dst, jar))
                print(f"[A/B] Temporarily moved {[p.name for _, p in moved_jars]} aside", flush=True)

        # 1. Stage BenchWorld & KubeJS scripts & Prism configs
        shutil.copytree(world_src, world_dest)
        kjs_startup.parent.mkdir(parents=True, exist_ok=True)
        kjs_srv.parent.mkdir(parents=True, exist_ok=True)
        kjs_cli.parent.mkdir(parents=True, exist_ok=True)
        kjs_startup.write_text(KUBEJS_STARTUP_SCRIPT, encoding="utf-8")
        kjs_srv.write_text(srv_js, encoding="utf-8")
        kjs_cli.write_text(KUBEJS_CLIENT_SCRIPT, encoding="utf-8")

        instance_cfg_path.write_text(
            _patch_instance_cfg(orig_cfg, gc_log_path, args.jvm_preset, max_mem=args.max_mem),
            encoding="utf-8",
        )
        options_path.write_text(
            _patch_kv_text(
                orig_opts or "",
                {
                    "renderDistance": "12",
                    "simulationDistance": "8",
                    "mipmapLevels": "4",
                    "enableVsync": "false",
                    "maxFps": "260",
                    "pauseOnLostFocus": "false",
                    "fullscreen": "false",
                },
                sep=":",
            ),
            encoding="utf-8",
        )
        iris_updates = (
            {"enableShaders": "true", "shaderPack": SHADER_COMPLEMENTARY}
            if args.mode == "shaders_on"
            else {"enableShaders": "false", "shaderPack": ""}
        )
        iris_path.parent.mkdir(parents=True, exist_ok=True)
        iris_path.write_text(_patch_kv_text(orig_iris or "", iris_updates, sep="="), encoding="utf-8")

        prev_stat = (log_path.stat().st_mtime_ns, log_path.stat().st_size) if log_path.exists() else (0, 0)
        launch_dt = dt.datetime.now().replace(microsecond=0) - dt.timedelta(seconds=2)

        print(f"[Launch] Prism `-l \"{args.instance}\" -w \"{world_name}\"` (mode={args.mode}, shaders={args.mode == 'shaders_on'})", flush=True)
        proc = subprocess.Popen(
            [str(args.prism_bin), "-l", args.instance, "-w", world_name],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )

        # Wait & stream markers from latest.log
        t_launch = time.monotonic()
        last_heartbeat = t_launch
        deadline = t_launch + args.timeout_seconds
        seen_markers: set[int] = set()
        world_ready_dt: dt.datetime | None = None
        all_done_dt: dt.datetime | None = None
        jei_done = False
        e0_captured = False
        waiting_jei_since: float | None = None
        current_scen: str | None = None
        scen_wall: dict[str, dict[str, Any]] = {}
        spark_scenario_order: list[str] = []
        server_metrics: dict[str, Any] = {}
        client_metrics: dict[str, Any] = {}
        last_mem_sample = 0.0
        mc_pid: int | None = None
        saw_mc_pid = False

        while time.monotonic() < deadline:
            now_mono = time.monotonic()
            cur_mc_pid = cbb.find_minecraft_pid(instance_dir)
            if cur_mc_pid is not None:
                mc_pid = cur_mc_pid
                saw_mc_pid = True
            elif saw_mc_pid and not all_done_dt:
                raise RuntimeError("Minecraft JVM exited unexpectedly before ALL_DONE")
            elif not saw_mc_pid:
                if proc.poll() is not None and (now_mono - t_launch) > 5.0:
                    raise RuntimeError(
                        f"Prism Launcher exited early (rc={proc.returncode}) before launching Minecraft"
                    )
                if (now_mono - t_launch) > 60.0:
                    raise RuntimeError("Timed out waiting 60s for Minecraft JVM to spawn")

            cur_stat = (log_path.stat().st_mtime_ns, log_path.stat().st_size) if log_path.exists() else (0, 0)
            if cur_stat != prev_stat and cur_stat[1] > 0:
                prev_stat = cur_stat
                log_text = log_path.read_text(encoding="utf-8", errors="replace")
                chunk = cbb.extract_run_slice(log_text, since_dt=launch_dt) if hasattr(cbb, "extract_run_slice") else log_text
                if chunk:
                    lines = chunk.splitlines()
                    for idx, ln in enumerate(lines):
                        if idx in seen_markers:
                            continue
                        if "_local_ingame_bench.js" in ln and ("ERROR" in ln or "EvaluatorException" in ln):
                            raise RuntimeError(f"KubeJS benchmark script error: {ln}")
                        if "Minecraft Crash Report" in ln or "Exception caught from launcher" in ln:
                            raise RuntimeError(f"Game crashed during benchmark: {ln}")
                        if "Starting JEI took " in ln:
                            jei_done = True
                            results["jei_startup_line"] = ln.strip()
                            print(f"[JEI] {ln.strip()}", flush=True)
                        if "INGAME_BENCH:" not in ln:
                            continue
                        seen_markers.add(idx)
                        payload_raw = ln.split("INGAME_BENCH:", 1)[1].strip()
                        print(f"[Game] {payload_raw}", flush=True)
                        now_local = dt.datetime.now()

                        if payload_raw.startswith("WORLD_READY:"):
                            world_ready_dt = now_local
                            if args.mode == "smoke":
                                if mc_pid is None:
                                    mc_pid = cbb.find_minecraft_pid(instance_dir)
                                if java_path and mc_pid:
                                    results["heap_e0"] = cbb.capture_jcmd_heap(java_path, mc_pid)
                                    results["heap_e0"]["mac_mem"] = cbb.sample_mac_memory()
                                    results["heap_e0"]["rss"] = cbb.sample_rss_breakdown(mc_pid)
                                (signal_dir / "e0_done.json").write_text("{}", encoding="utf-8")
                                e0_captured = True
                            else:
                                waiting_jei_since = now_mono

                        elif payload_raw.startswith("SCENARIO_START:"):
                            data = json.loads(payload_raw.split("SCENARIO_START:", 1)[1])
                            current_scen = data["name"]
                            if data.get("use_spark"):
                                spark_scenario_order.append(current_scen)
                            scen_wall[current_scen] = {
                                "start_dt": now_local,
                                "mem_samples": [],
                                "mac_start": cbb.sample_mac_memory(),
                                "rss_start": cbb.sample_rss_breakdown(mc_pid),
                            }

                        elif payload_raw.startswith("SERVER_METRICS:"):
                            sm = json.loads(payload_raw.split("SERVER_METRICS:", 1)[1])
                            server_metrics[sm["name"]] = sm

                        elif payload_raw.startswith("CLIENT_METRICS:"):
                            cm = json.loads(payload_raw.split("CLIENT_METRICS:", 1)[1])
                            client_metrics[cm["name"]] = cm

                        elif payload_raw.startswith("SCENARIO_END:"):
                            data = json.loads(payload_raw.split("SCENARIO_END:", 1)[1])
                            sname = data["name"]
                            if sname in scen_wall:
                                scen_wall[sname]["end_dt"] = now_local
                                scen_wall[sname]["mac_end"] = cbb.sample_mac_memory()
                                scen_wall[sname]["rss_end"] = cbb.sample_rss_breakdown(mc_pid)
                            current_scen = None

                        elif payload_raw.startswith("WAIT_END_HEAP:"):
                            if mc_pid is None:
                                mc_pid = cbb.find_minecraft_pid(instance_dir)
                            if java_path and mc_pid:
                                results["heap_end"] = cbb.capture_jcmd_heap(java_path, mc_pid)
                                results["heap_end"]["mac_mem"] = cbb.sample_mac_memory()
                                results["heap_end"]["rss"] = cbb.sample_rss_breakdown(mc_pid)
                            (signal_dir / "e_end_done.json").write_text("{}", encoding="utf-8")

                        elif payload_raw.startswith("ALL_DONE:"):
                            all_done_dt = now_local

            # Non-smoke runs wait for JEI indexing to finish before E0 heap snapshot & scenario 1
            if (
                world_ready_dt
                and not e0_captured
                and waiting_jei_since is not None
                and (jei_done or (now_mono - waiting_jei_since) >= 540.0)
            ):
                if mc_pid is None:
                    mc_pid = cbb.find_minecraft_pid(instance_dir)
                if java_path and mc_pid:
                    results["heap_e0"] = cbb.capture_jcmd_heap(java_path, mc_pid)
                    results["heap_e0"]["mac_mem"] = cbb.sample_mac_memory()
                    results["heap_e0"]["rss"] = cbb.sample_rss_breakdown(mc_pid)
                    results["heap_e0"]["jei_done"] = jei_done
                (signal_dir / "e0_done.json").write_text("{}", encoding="utf-8")
                e0_captured = True

            # Periodic memory sampling every 5s once WORLD_READY
            if world_ready_dt and now_mono - last_mem_sample >= 5.0:
                last_mem_sample = now_mono
                m = cbb.sample_mac_memory()
                r = cbb.sample_rss_breakdown(mc_pid)
                sample = {
                    "t_world_s": round((dt.datetime.now() - world_ready_dt).total_seconds(), 1),
                    "scenario": current_scen or "idle",
                    "swap_used_mb": m.get("swap_used_mb"),
                    "free_pct": m.get("free_pct"),
                    "compressed_mb": m.get("compressed_mb"),
                    "pageouts": m.get("pageouts"),
                    "mc_rss_mb": r.get("minecraft_rss_mb"),
                    "other_rss_mb": r.get("total_other_rss_mb"),
                }
                results["memory_timeline"].append(sample)
                if current_scen and current_scen in scen_wall:
                    scen_wall[current_scen]["mem_samples"].append(sample)

            if now_mono - last_heartbeat >= 30.0:
                last_heartbeat = now_mono
                full_gcs = 0
                if gc_log_path.is_file():
                    full_gcs = len(
                        re.findall(
                            r"Pause Full\b",
                            gc_log_path.read_text(encoding="utf-8", errors="replace"),
                        )
                    )
                jei_note = ", waiting_jei=True" if (waiting_jei_since is not None and not e0_captured) else ""
                print(
                    f"[Wait] {int(now_mono - t_launch)}s elapsed "
                    f"(mc_pid={mc_pid}, world_ready={world_ready_dt is not None}, jei_done={jei_done}, "
                    f"scenario={current_scen}, full_gcs={full_gcs}{jei_note})",
                    flush=True,
                )
                if args.max_full_gcs > 0 and full_gcs >= args.max_full_gcs:
                    raise RuntimeError(
                        f"Aborted: Full GC thrashing ({full_gcs} >= {args.max_full_gcs})"
                    )

            if all_done_dt:
                # Wait up to 45s for clean Client.stop() exit so integrated server flushes region files
                exit_deadline = time.monotonic() + 45.0
                while time.monotonic() < exit_deadline and cbb.find_minecraft_pid(instance_dir):
                    time.sleep(0.5)
                break

            time.sleep(0.5)
        else:
            raise TimeoutError(f"Benchmark timed out after {args.timeout_seconds}s")

        # Ensure JVM is stopped cleanly before copying world or scanning spark profiles
        if cbb.find_minecraft_pid(instance_dir):
            cbb.stop_game_and_prism(instance_dir, proc)
        time.sleep(3.0)

        # Save BenchWorld cleanly if --save-base-to was requested
        if args.save_base_to:
            args.save_base_to.parent.mkdir(parents=True, exist_ok=True)
            if args.save_base_to.exists():
                shutil.rmtree(args.save_base_to)
            shutil.copytree(world_dest, args.save_base_to)
            print(f"[Saved] Clean world with base -> {args.save_base_to}", flush=True)

        # Assemble per-scenario summary
        all_names = sorted(set(server_metrics) | set(client_metrics) | set(scen_wall),
                           key=lambda n: scen_wall.get(n, {}).get("start_dt", dt.datetime.max))
        for sname in all_names:
            w = scen_wall.get(sname, {})
            start_dt_s = w.get("start_dt")
            end_dt_s = w.get("end_dt")
            m_start = w.get("mac_start") or {}
            m_end = w.get("mac_end") or {}
            msamples = w.get("mem_samples") or []
            delta_swap = None
            delta_pageouts = None
            if m_start.get("swap_used_mb") is not None and m_end.get("swap_used_mb") is not None:
                delta_swap = round(m_end["swap_used_mb"] - m_start["swap_used_mb"], 2)
            if m_start.get("pageouts") is not None and m_end.get("pageouts") is not None:
                delta_pageouts = int(m_end["pageouts"] - m_start["pageouts"])
            gc_win = _parse_gc_log_window(gc_log_path, start_dt_s, end_dt_s) if (start_dt_s and end_dt_s) else None
            results["scenarios"][sname] = {
                "client_fps": client_metrics.get(sname),
                "server_mspt": server_metrics.get(sname),
                "gc": gc_win,
                "memory": {
                    "swap_start_mb": m_start.get("swap_used_mb"),
                    "swap_end_mb": m_end.get("swap_used_mb"),
                    "delta_swap_mb": delta_swap,
                    "delta_pageouts": delta_pageouts,
                    "min_free_pct": min((x["free_pct"] for x in msamples if x.get("free_pct") is not None), default=m_end.get("free_pct")),
                    "peak_mc_rss_mb": max((x["mc_rss_mb"] for x in msamples if x.get("mc_rss_mb") is not None), default=None),
                    "unreliable_swapping": bool((delta_pageouts is not None and delta_pageouts > 200) or (delta_swap is not None and delta_swap > 100.0)),
                },
            }

        if world_ready_dt and all_done_dt:
            results["gc_world_session"] = _parse_gc_log_window(gc_log_path, world_ready_dt, all_done_dt)

        # Copy & decode newly generated .sparkprofile files chronologically
        if spark_dir.is_dir() and java_path:
            new_profiles = sorted(
                [p for p in spark_dir.glob("*.sparkprofile") if p not in existing_profiles],
                key=lambda p: p.stat().st_mtime,
            )
            for idx_p, p in enumerate(new_profiles):
                dest = run_scratch / p.name
                shutil.move(str(p), str(dest))
                decoded = decode_spark_profile(java_path, spark_jar, dest, cp_dir=run_scratch)
                t_names = [t.get("name") for t in decoded.get("threads", [])]
                decoded["scenario"] = (
                    spark_scenario_order[idx_p] if idx_p < len(spark_scenario_order) else f"profile_{idx_p}"
                )
                decoded["has_render_thread"] = "Render thread" in t_names
                decoded["has_server_thread"] = "Server thread" in t_names
                results["spark_profiles"].append(decoded)

    finally:
        cbb.stop_game_and_prism(instance_dir, proc)
        for src_jar, orig_jar in moved_jars:
            if src_jar.exists():
                shutil.move(str(src_jar), str(orig_jar))
        for tmp_file in (kjs_startup, kjs_srv, kjs_cli):
            if tmp_file.exists():
                tmp_file.unlink()
        shutil.rmtree(signal_dir, ignore_errors=True)
        instance_cfg_path.write_text(orig_cfg, encoding="utf-8")
        if orig_opts is not None:
            options_path.write_text(orig_opts, encoding="utf-8")
        if orig_iris is not None:
            iris_path.write_text(orig_iris, encoding="utf-8")
        elif iris_path.exists():
            iris_path.unlink()
        if world_dest.exists():
            shutil.rmtree(world_dest)
        if orig_world_backup and orig_world_backup.exists():
            shutil.move(str(orig_world_backup), str(world_dest))

    results["finished_at"] = dt.datetime.now().isoformat(timespec="seconds")
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(json.dumps(results, indent=2), encoding="utf-8")
        print(f"[Out] Wrote results -> {args.out}", flush=True)
    print_summary(results)
    return results


def _fmt(val: Any, suffix: str = "") -> str:
    return f"{val}{suffix}" if val is not None else "—"


def print_summary(results: dict[str, Any]) -> None:
    print("\n## In-Game Benchmark Summary")
    print(
        f"- Mode: `{results.get('mode')}` | Shaders: `{results.get('shaders_on')}` | "
        f"JVM: `{results.get('jvm_preset')}` | MoreCulling: `{results.get('moreculling_present')}`"
    )
    for tag, label in (("heap_e0", "E0 (Post-JEI)"), ("heap_end", "End of Session")):
        h = results.get(tag) or {}
        ag = h.get("after_full_gc") or {}
        mm = h.get("mac_mem") or {}
        if h:
            print(
                f"- Heap {label}: used={_fmt(ag.get('heap_used_mb'), ' MiB')} / "
                f"committed={_fmt(ag.get('heap_committed_mb'), ' MiB')}, "
                f"meta={_fmt(ag.get('metaspace_used_mb'), ' MiB')}, "
                f"swap={_fmt(mm.get('swap_used_mb'), ' MiB')} (free={_fmt(mm.get('free_pct'), '%')})"
            )

    print(
        "\n| Scenario | Avg FPS | p99 1% Low | Worst 1% Avg | Avg / p99 MSPT | "
        "GC Pauses (p95 / max ms) | Swap Delta / Pageouts | Reliable? |"
    )
    print("|---|---:|---:|---:|---|---:|---:|---|")
    for sname, sdata in (results.get("scenarios") or {}).items():
        cf = sdata.get("client_fps") or {}
        sm = sdata.get("server_mspt") or {}
        gc = sdata.get("gc") or {}
        mem = sdata.get("memory") or {}
        mspt_s = f"{_fmt(sm.get('avg_mspt'))} / {_fmt(sm.get('p99_mspt'))} ms"
        gc_s = f"{_fmt(gc.get('pause_count'))} ({_fmt(gc.get('p95_pause_ms'))} / {_fmt(gc.get('max_pause_ms'))})"
        mem_s = f"{_fmt(mem.get('delta_swap_mb'), ' MiB')} / {_fmt(mem.get('delta_pageouts'))}"
        rel = "Unreliable (swapping)" if mem.get("unreliable_swapping") else "Yes"
        print(
            f"| {sname} | {_fmt(cf.get('avg_fps'))} | {_fmt(cf.get('p99_1pct_low_fps'))} | "
            f"{_fmt(cf.get('avg_worst_1pct_fps'))} | {mspt_s} | {gc_s} | {mem_s} | {rel} |"
        )

    for sp in results.get("spark_profiles") or []:
        scen = sp.get("scenario", "?")
        for tname in ("Render thread", "Server thread"):
            th = next((t for t in sp.get("threads", []) if t.get("name") == tname), None)
            if not th:
                continue
            top = ", ".join(
                f"{m['mod']} ({m['incl_ms']:.0f}ms)" for m in (th.get("top_mods") or [])[:10]
            )
            print(f"- Spark `{scen}` [{tname}] Top-10 mods (inclusive ms): {top or 'none'}")


def main() -> int:
    ap = argparse.ArgumentParser(description="Run automated local Prism in-game benchmarks.")
    ap.add_argument("--instance", default=cbb.DEFAULT_INSTANCE)
    ap.add_argument("--prism-bin", type=Path, default=cbb.DEFAULT_PRISM_BIN)
    ap.add_argument("--mode", choices=["smoke", "suite_main", "shaders_on", "ab_base_explore"], required=True)
    ap.add_argument("--world-source", choices=["clean", "base"], default="clean")
    ap.add_argument("--clean-world", type=Path, default=DEFAULT_CLEAN_WORLD)
    ap.add_argument("--base-world", type=Path, default=DEFAULT_BASE_WORLD)
    ap.add_argument("--save-base-to", type=Path, default=None)
    ap.add_argument("--jvm-preset", choices=["current", "java21_g1gc"], default="current")
    ap.add_argument("--max-mem", type=int, default=None, help="Temporarily override Prism MaxMemAlloc (MiB); restored on exit.")
    ap.add_argument("--max-full-gcs", type=int, default=60, help="Abort on Full GC thrashing at >=N Pause Full events (0 disables).")
    ap.add_argument("--skip-moreculling", action="store_true", help="Temporarily move moreculling*.jar aside and restore on exit.")
    ap.add_argument("--smoke-seconds", type=int, default=12)
    ap.add_argument("--explore-seconds", type=int, default=120)
    ap.add_argument("--base-seconds", type=int, default=60)
    ap.add_argument("--combat-seconds", type=int, default=60)
    ap.add_argument("--tail-seconds", type=int, default=310)
    ap.add_argument("--explore-ab-seconds", type=int, default=60)
    ap.add_argument("--timeout-seconds", type=int, default=3600)
    ap.add_argument("--out", type=Path, required=True)
    args = ap.parse_args()
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(143))

    run_benchmark(args)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
