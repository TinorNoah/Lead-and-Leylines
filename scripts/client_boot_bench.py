#!/usr/bin/env python3
"""Automate cold/warm Prism client boot timing and parse phase breakdowns.

Launches Prism Launcher with `-l <instance>`, waits for the title screen
(`CheckEngine: title button` after `ModernFix: Game took ...`), parses phase
timings and `blocks.png-atlas` size from `latest.log`, and cleanly terminates
the Minecraft Java process between runs. Never modifies `pack/`.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import signal
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

DEFAULT_PRISM_BIN = Path("/Applications/Prism Launcher.app/Contents/MacOS/prismlauncher")
DEFAULT_INSTANCE = "Lead and Leylines"
PRISM_INSTANCES = (
    Path.home() / "Library" / "Application Support" / "PrismLauncher" / "instances"
)

TS_RE = re.compile(r"^\[(\d{2}[A-Za-z]{3}\d{4} \d{2}:\d{2}:\d{2}\.\d{3})\]")


def parse_ts(line: str) -> dt.datetime | None:
    m = TS_RE.match(line)
    if not m:
        return None
    return dt.datetime.strptime(m.group(1), "%d%b%Y %H:%M:%S.%f")


def find_game_pids(instance_dir: Path, include_crash_assistant: bool = True) -> list[int]:
    """Return PIDs of running java processes scoped to this Prism instance."""
    out = subprocess.run(
        ["ps", "-axo", "pid=,args="],
        capture_output=True,
        text=True,
        check=False,
    ).stdout
    pids: list[int] = []
    inst_str = str(instance_dir)
    for line in out.splitlines():
        line = line.strip()
        if not line:
            continue
        parts = line.split(None, 1)
        if len(parts) < 2:
            continue
        pid_s, args = parts
        is_java = "/bin/java" in args or args.startswith("java ")
        is_ca = "crash_assistant" in args
        if not is_java:
            continue
        if is_ca:
            if include_crash_assistant:
                pids.append(int(pid_s))
        elif inst_str in args:
            pids.append(int(pid_s))
    return pids


def find_minecraft_pid(instance_dir: Path) -> int | None:
    pids = find_game_pids(instance_dir, include_crash_assistant=False)
    return pids[0] if pids else None


def inspect_java_runtime(instance_cfg: Path) -> dict[str, str]:
    info: dict[str, str] = {}
    if instance_cfg.is_file():
        for line in instance_cfg.read_text(encoding="utf-8", errors="replace").splitlines():
            if "=" in line:
                k, v = line.split("=", 1)
                if k in ("JavaPath", "JavaVendor", "JavaVersion", "JavaRealArchitecture", "MinMemAlloc", "MaxMemAlloc"):
                    info[k] = v.strip()
    jpath = info.get("JavaPath", "")
    if jpath and Path(jpath).exists():
        info["file"] = subprocess.run(
            ["file", jpath], capture_output=True, text=True, check=False
        ).stdout.strip()
    return info


def stop_game_and_prism(instance_dir: Path, prism_proc: subprocess.Popen[Any] | None) -> None:
    for pid in find_game_pids(instance_dir):
        try:
            os.kill(pid, signal.SIGTERM)
        except ProcessLookupError:
            pass
    deadline = time.monotonic() + 25.0
    while time.monotonic() < deadline and find_game_pids(instance_dir):
        time.sleep(0.5)
    for pid in find_game_pids(instance_dir):
        try:
            os.kill(pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
    if prism_proc and prism_proc.poll() is None:
        prism_proc.terminate()
        try:
            prism_proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            prism_proc.kill()
            prism_proc.wait(timeout=5)


def split_log_runs(text: str) -> list[tuple[dt.datetime | None, str]]:
    """Split a log file (which may append across runs) into (start_ts, chunk_text) slices."""
    lines = text.splitlines(keepends=True)
    starts = [i for i, ln in enumerate(lines) if "ModLauncher running:" in ln]
    if not starts:
        return []
    slices: list[tuple[dt.datetime | None, str]] = []
    for idx, pos in enumerate(starts):
        end = starts[idx + 1] if idx + 1 < len(starts) else len(lines)
        slices.append((parse_ts(lines[pos]), "".join(lines[pos:end])))
    return slices


def extract_run_slice(
    text: str, since_dt: dt.datetime | None = None, run_index: int | None = None
) -> str | None:
    """Return a single run's text slice from a possibly multi-run latest.log."""
    runs = split_log_runs(text)
    if not runs:
        return None
    if run_index is not None:
        return runs[run_index][1] if 0 <= run_index < len(runs) else None
    if since_dt is not None:
        for start_ts, chunk in runs:
            if start_ts and start_ts >= since_dt:
                return chunk
        return None
    return runs[-1][1]


def parse_log_text(text: str) -> dict[str, Any]:
    lines = text.splitlines()

    def first_ts(pat: str) -> tuple[dt.datetime | None, str]:
        rx = re.compile(pat)
        for ln in lines:
            if rx.search(ln):
                return parse_ts(ln), ln
        return None, ""

    def last_ts(pat: str) -> tuple[dt.datetime | None, str]:
        rx = re.compile(pat)
        for ln in reversed(lines):
            if rx.search(ln):
                return parse_ts(ln), ln
        return None, ""

    t_start, _ = first_ts(r"ModLauncher running:")
    t_modfix, _ = first_ts(r"\[ModernFix/\]: Loaded configuration file")
    t_tacz_start, _ = first_ts(r"Start scanning for gun packs|GunPackFinder")
    t_tacz_end, _ = last_ts(r"Finished scanning for gun packs|GunsmithLib.*upgrade|\[TacZ/\]")
    t_bake_end, bake_line = first_ts(r"Posting dynamic ModelEvent\.ModifyBakingResult to mods took ([0-9.]+) s")
    t_blocks_atlas, blocks_line = first_ts(r"Created: (\d+x\d+x\d+) minecraft:textures/atlas/blocks\.png-atlas")
    t_other_atlas_end, _ = last_ts(r"Created: .*minecraft:textures/atlas/.*\.png-atlas")
    t_shader_end, _ = last_ts(r"ShaderInstance|ColourfulEverywhere.*Shader|Registering shaders for mod:")
    t_bsml_first, _ = first_ts(r"\[net\.minecraft\.client\.resources\.model\.BlockStateModelLoader/\]")
    t_bsml_last, _ = last_ts(r"\[net\.minecraft\.client\.resources\.model\.BlockStateModelLoader/\]")
    t_modernfix_done, mf_done_line = first_ts(r"\[ModernFix/\]: Game took ([0-9.]+) seconds to start")
    t_title, _ = first_ts(r"Check Engine: title button")

    bsml_count = sum(1 for ln in lines if "BlockStateModelLoader/]" in ln)
    reinhardt_s = None
    m_rein = re.search(r"reinhardtshbm:\s*([0-9.]+)\s*(s|ms)", text)
    if m_rein:
        val = float(m_rein.group(1))
        reinhardt_s = round(val if m_rein.group(2) == "s" else val / 1000.0, 2)

    bake_total_s = None
    m_bt = re.search(r"ModifyBakingResult to mods took ([0-9.]+) s", bake_line)
    if m_bt:
        bake_total_s = float(m_bt.group(1))

    mf_game_took_s = None
    m_mf = re.search(r"Game took ([0-9.]+) seconds to start", mf_done_line)
    if m_mf:
        mf_game_took_s = float(m_mf.group(1))

    atlas_dim = "unknown"
    m_at = re.search(r"Created:\s*(\d+x\d+x\d+)", blocks_line)
    if m_at:
        atlas_dim = m_at.group(1)

    dyn_res = "Option 'mixin.perf.dynamic_resources' overriden (by user configuration) to 'true'" in text

    def delta(a: dt.datetime | None, b: dt.datetime | None) -> float | None:
        if a and b:
            return round((b - a).total_seconds(), 2)
        return None

    return {
        "dynamic_resources": dyn_res,
        "blocks_atlas": atlas_dim,
        "modernfix_game_took_s": mf_game_took_s,
        "modlauncher_to_modernfix_done_s": delta(t_start, t_modernfix_done),
        "modlauncher_to_title_s": delta(t_start, t_title),
        "phases_s": {
            "modlauncher_init": delta(t_start, t_modfix),
            "modify_baking_result_total": bake_total_s,
            "modify_baking_reinhardtshbm": reinhardt_s,
            "blocks_atlas_upload_at": delta(t_start, t_blocks_atlas),
            "remaining_atlases_end_at": delta(t_start, t_other_atlas_end),
            "shaders_end_at": delta(t_start, t_shader_end),
            "render_thread_model_stall": delta(t_shader_end or t_bsml_first, t_bsml_last),
            "post_model_to_title": delta(t_bsml_last, t_title),
        },
        "blockstate_warning_lines": bsml_count,
    }


def sample_mac_memory() -> dict[str, Any]:
    """Capture macOS swap usage, free-memory percentage, and vm_stat compressed/pageout counts."""
    info: dict[str, Any] = {}
    swap_out = subprocess.run(
        ["sysctl", "-n", "vm.swapusage"], capture_output=True, text=True, check=False
    ).stdout
    m_sw = re.search(r"used\s*=\s*([0-9.]+)M", swap_out)
    if m_sw:
        info["swap_used_mb"] = round(float(m_sw.group(1)), 1)

    mp_out = subprocess.run(
        ["memory_pressure", "-Q"], capture_output=True, text=True, check=False
    ).stdout
    m_fr = re.search(r"System-wide memory free percentage:\s*(\d+)%", mp_out)
    if m_fr:
        info["free_pct"] = int(m_fr.group(1))

    vm_out = subprocess.run(
        ["vm_stat"], capture_output=True, text=True, check=False
    ).stdout
    m_ps = re.search(r"page size of (\d+) bytes", vm_out)
    page_bytes = int(m_ps.group(1)) if m_ps else 16384
    for key, pat in (
        ("compressed_mb", r"Pages occupied by compressor:\s*(\d+)"),
        ("free_mb", r"Pages free:\s*(\d+)"),
        ("pageouts", r"Pageouts:\s*(\d+)"),
    ):
        mv = re.search(pat, vm_out)
        if mv:
            val = int(mv.group(1))
            info[key] = val if key == "pageouts" else round(val * page_bytes / (1024 * 1024), 1)
    return info


def sample_rss_breakdown(mc_pid: int | None = None) -> dict[str, Any]:
    """Return Minecraft JVM RSS (MiB) and top competing process/app RSS totals (MiB)."""
    out = subprocess.run(
        ["ps", "-axo", "rss=,pid=,comm="], capture_output=True, text=True, check=False
    ).stdout
    mc_rss_mb: float | None = None
    grouped_kb: dict[str, int] = {}
    total_other_kb = 0
    for line in out.splitlines():
        line = line.strip()
        if not line:
            continue
        parts = line.split(None, 2)
        if len(parts) < 3:
            continue
        try:
            rss_kb = int(parts[0])
            pid = int(parts[1])
        except ValueError:
            continue
        comm = parts[2]
        if mc_pid is not None and pid == mc_pid:
            mc_rss_mb = round(rss_kb / 1024.0, 1)
            continue
        total_other_kb += rss_kb
        m_app = re.search(r"/([^/]+)\.app/", comm)
        label = m_app.group(1) if m_app else Path(comm).name
        grouped_kb[label] = grouped_kb.get(label, 0) + rss_kb
    top_apps = {
        k: round(v / 1024.0, 1)
        for k, v in sorted(grouped_kb.items(), key=lambda kv: kv[1], reverse=True)[:12]
    }
    return {
        "minecraft_rss_mb": mc_rss_mb,
        "total_other_rss_mb": round(total_other_kb / 1024.0, 1),
        "top_other_apps_mb": top_apps,
    }


def _parse_jcmd_heap_info(text: str) -> dict[str, Any]:
    info: dict[str, Any] = {}
    m_g1 = re.search(r"garbage-first heap\s+total\s+(\d+)K,\s+used\s+(\d+)K", text)
    if m_g1:
        info["heap_committed_mb"] = round(int(m_g1.group(1)) / 1024.0, 1)
        info["heap_used_mb"] = round(int(m_g1.group(2)) / 1024.0, 1)
    m_meta = re.search(r"Metaspace\s+used\s+(\d+)K,\s+committed\s+(\d+)K", text)
    if m_meta:
        info["metaspace_used_mb"] = round(int(m_meta.group(1)) / 1024.0, 1)
        info["metaspace_committed_mb"] = round(int(m_meta.group(2)) / 1024.0, 1)
    return info


def capture_jcmd_heap(java_path: Path | None, mc_pid: int | None) -> dict[str, Any]:
    """Capture jcmd GC.heap_info before and after GC.run on the live Minecraft JVM."""
    if not java_path or not mc_pid:
        return {"error": "missing java_path or mc_pid"}
    jcmd = java_path.parent / "jcmd"
    if not jcmd.is_file():
        return {"error": f"jcmd not found at {jcmd}"}
    r1 = subprocess.run(
        [str(jcmd), str(mc_pid), "GC.heap_info"],
        capture_output=True,
        text=True,
        timeout=15,
        check=False,
    )
    if r1.returncode != 0:
        return {"error": (r1.stderr or r1.stdout).strip() or f"jcmd exited {r1.returncode}"}
    before = _parse_jcmd_heap_info(r1.stdout)
    r_gc = subprocess.run(
        [str(jcmd), str(mc_pid), "GC.run"],
        capture_output=True,
        text=True,
        timeout=30,
        check=False,
    )
    time.sleep(1.5)
    r2 = subprocess.run(
        [str(jcmd), str(mc_pid), "GC.heap_info"],
        capture_output=True,
        text=True,
        timeout=15,
        check=False,
    )
    after = _parse_jcmd_heap_info(r2.stdout) if r2.returncode == 0 else {}
    rss_after = sample_rss_breakdown(mc_pid).get("minecraft_rss_mb")
    return {
        "before_gc": before,
        "after_full_gc": after,
        "gc_run_exit": r_gc.returncode,
        "rss_after_gc_mb": rss_after,
    }


def parse_gc_log(gc_log_path: Path, boot_wall_s: float | None = None) -> dict[str, Any]:
    """Parse HotSpot `-Xlog:gc*` unified log pauses, heap usage, Full GCs, and To-space exhausted."""
    if not gc_log_path.is_file():
        return {"error": f"GC log not found: {gc_log_path}"}
    text = gc_log_path.read_text(encoding="utf-8", errors="replace")
    pause_rx = re.compile(
        r"GC\((\d+)\)\s+(Pause\s+[^\n]+?)\s+(\d+)M->(\d+)M\((\d+)M\)\s+([0-9.]+)ms"
    )
    conc_rx = re.compile(r"GC\((\d+)\)\s+Concurrent\s+")
    pauses: list[tuple[int, str, int, int, int, float]] = []
    seen_ids: set[int] = set()
    to_space_exhausted = text.count("To-space exhausted")
    oom_lines = len(re.findall(r"OutOfMemoryError", text))
    unmatched_pause_lines = 0
    for ln in text.splitlines():
        m = pause_rx.search(ln)
        if m:
            gid = int(m.group(1))
            if gid not in seen_ids or "Pause" in m.group(2):
                seen_ids.add(gid)
                pauses.append(
                    (
                        gid,
                        m.group(2).strip(),
                        int(m.group(3)),
                        int(m.group(4)),
                        int(m.group(5)),
                        float(m.group(6)),
                    )
                )
        elif "[gc]" in ln and " Pause " in ln and not conc_rx.search(ln):
            unmatched_pause_lines += 1

    young = sum(1 for _, kind, *_ in pauses if "Pause Young (Normal)" in kind or "Pause Young (Concurrent Start)" in kind or "Pause Young (Prepare Mixed)" in kind)
    mixed = sum(1 for _, kind, *_ in pauses if "Pause Young (Mixed)" in kind)
    full = sum(1 for _, kind, *_ in pauses if "Pause Full" in kind)
    total_ms = round(sum(p[5] for p in pauses), 2)
    total_s = round(total_ms / 1000.0, 2)
    return {
        "pause_count": len(pauses),
        "young_pauses": young,
        "mixed_pauses": mixed,
        "full_gc_count": full,
        "to_space_exhausted_count": to_space_exhausted,
        "oom_count": oom_lines,
        "unmatched_pause_lines": unmatched_pause_lines,
        "max_heap_before_mb": max((p[2] for p in pauses), default=None),
        "max_heap_after_mb": max((p[3] for p in pauses), default=None),
        "last_heap_after_mb": pauses[-1][3] if pauses else None,
        "max_heap_committed_mb": max((p[4] for p in pauses), default=None),
        "max_pause_ms": max((p[5] for p in pauses), default=None),
        "total_pause_ms": total_ms,
        "total_pause_s": total_s,
        "gc_pct_of_boot": round(total_s / boot_wall_s * 100.0, 2) if boot_wall_s else None,
    }


def run_single_boot(
    run_idx: int,
    prism_bin: Path,
    instance: str,
    instance_dir: Path,
    timeout_s: int,
    prelaunch_timeout_s: int,
    sample_memory: bool = False,
    java_path: Path | None = None,
    gc_log_path: Path | None = None,
    jfr_dump_path: Path | None = None,
    class_histogram_path: Path | None = None,
) -> dict[str, Any]:
    log_path = instance_dir / ".minecraft" / "logs" / "latest.log"
    prev_mtime_ns = log_path.stat().st_mtime_ns if log_path.exists() else 0
    launch_dt = dt.datetime.now().replace(microsecond=0) - dt.timedelta(seconds=3)
    mem_before = sample_mac_memory() if sample_memory else None
    rss_before = sample_rss_breakdown(None) if sample_memory else None
    peak_swap = mem_before.get("swap_used_mb", 0.0) if mem_before else 0.0
    min_free_pct = mem_before.get("free_pct", 100) if mem_before else 100
    peak_comp_mb = mem_before.get("compressed_mb", 0.0) if mem_before else 0.0
    peak_pageouts = mem_before.get("pageouts", 0) if mem_before else 0
    peak_mc_rss_mb = 0.0
    java_heap_info: dict[str, Any] | None = None
    rss_at_title: dict[str, Any] | None = None
    jfr_dump_result: dict[str, Any] | None = None
    class_histogram_result: dict[str, Any] | None = None

    label = "Cold (first session launch)" if run_idx == 1 else f"Warm #{run_idx - 1}"
    print(f"[Run {run_idx}] Launching {instance!r} ({label})...", flush=True)
    t_launch = time.monotonic()
    proc = subprocess.Popen(
        [str(prism_bin), "-l", instance],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    saw_new_log = False
    t_modlauncher: float | None = None
    last_heartbeat = t_launch
    parsed: dict[str, Any] | None = None
    try:
        while True:
            now = time.monotonic()
            if not saw_new_log and (now - t_launch) > prelaunch_timeout_s:
                raise TimeoutError(
                    f"Run {run_idx} timed out after {prelaunch_timeout_s}s before ModLauncher started"
                )
            if saw_new_log and t_modlauncher is not None and (now - t_modlauncher) > timeout_s:
                raise TimeoutError(
                    f"Run {run_idx} timed out after {timeout_s}s waiting for title screen"
                )

            if log_path.exists() and log_path.stat().st_mtime_ns > prev_mtime_ns:
                text = log_path.read_text(encoding="utf-8", errors="replace")
                run_chunk = extract_run_slice(text, since_dt=launch_dt)
                if run_chunk:
                    if not saw_new_log:
                        saw_new_log = True
                        t_modlauncher = now
                    has_title = "Check Engine: title button" in run_chunk
                    has_mf = "Game took " in run_chunk and "seconds to start" in run_chunk
                    if has_title and has_mf:
                        time.sleep(1.5)
                        refreshed = extract_run_slice(
                            log_path.read_text(encoding="utf-8", errors="replace"),
                            since_dt=launch_dt,
                        )
                        parsed = parse_log_text(refreshed or run_chunk)
                        wall_s = round(time.monotonic() - t_launch, 2)
                        parsed["run"] = run_idx
                        parsed["label"] = label
                        parsed["wall_launch_to_title_s"] = wall_s
                        if sample_memory:
                            cur = sample_mac_memory()
                            peak_swap = max(peak_swap, cur.get("swap_used_mb", 0.0))
                            min_free_pct = min(min_free_pct, cur.get("free_pct", 100))
                            peak_comp_mb = max(peak_comp_mb, cur.get("compressed_mb", 0.0))
                            peak_pageouts = max(peak_pageouts, cur.get("pageouts", 0))
                            mc_pid = find_minecraft_pid(instance_dir)
                            rss_at_title = sample_rss_breakdown(mc_pid)
                            if rss_at_title.get("minecraft_rss_mb"):
                                peak_mc_rss_mb = max(peak_mc_rss_mb, rss_at_title["minecraft_rss_mb"])
                        if jfr_dump_path:
                            mc_pid = find_minecraft_pid(instance_dir)
                            if java_path and mc_pid and (java_path.parent / "jcmd").is_file():
                                r_jfr = subprocess.run(
                                    [str(java_path.parent / "jcmd"), str(mc_pid), "JFR.dump", "name=boot", f"filename={jfr_dump_path}"],
                                    capture_output=True,
                                    text=True,
                                    timeout=30,
                                    check=False,
                                )
                                jfr_dump_result = {
                                    "exit_code": r_jfr.returncode,
                                    "output": (r_jfr.stdout or r_jfr.stderr).strip(),
                                }
                            else:
                                jfr_dump_result = {"exit_code": -1, "output": "missing java_path, mc_pid, or jcmd"}
                        if sample_memory:
                            mc_pid = find_minecraft_pid(instance_dir)
                            java_heap_info = capture_jcmd_heap(java_path, mc_pid)
                        if class_histogram_path and run_idx == 1:
                            mc_pid = find_minecraft_pid(instance_dir)
                            if java_path and mc_pid and (java_path.parent / "jcmd").is_file():
                                r_hist = subprocess.run(
                                    [str(java_path.parent / "jcmd"), str(mc_pid), "GC.class_histogram"],
                                    capture_output=True,
                                    text=True,
                                    timeout=30,
                                    check=False,
                                )
                                class_histogram_path.parent.mkdir(parents=True, exist_ok=True)
                                if r_hist.returncode == 0:
                                    class_histogram_path.write_text(r_hist.stdout, encoding="utf-8")
                                class_histogram_result = {
                                    "exit_code": r_hist.returncode,
                                    "path": str(class_histogram_path),
                                    "lines": len(r_hist.stdout.splitlines()),
                                }
                            else:
                                class_histogram_result = {"exit_code": -1, "path": str(class_histogram_path), "lines": 0}
                        print(
                            f"[Run {run_idx}] Ready at title in {wall_s}s "
                            f"(ModernFix={parsed['modernfix_game_took_s']}s, "
                            f"ModLauncher->Title={parsed['modlauncher_to_title_s']}s, "
                            f"atlas={parsed['blocks_atlas']})",
                            flush=True,
                        )
                        break
                    if any(
                        err in run_chunk
                        for err in (
                            "Exception caught from launcher",
                            "Minecraft Crash Report",
                            "ERROR DISPLAY",
                            "Failed to locate a primary monitor",
                        )
                    ):
                        raise RuntimeError(f"Run {run_idx} failed/crashed during launch; see {log_path}")
            if now - last_heartbeat >= 30.0:
                extra = ""
                if sample_memory:
                    cur = sample_mac_memory()
                    peak_swap = max(peak_swap, cur.get("swap_used_mb", 0.0))
                    min_free_pct = min(min_free_pct, cur.get("free_pct", 100))
                    peak_comp_mb = max(peak_comp_mb, cur.get("compressed_mb", 0.0))
                    peak_pageouts = max(peak_pageouts, cur.get("pageouts", 0))
                    mc_pid = find_minecraft_pid(instance_dir)
                    rss_cur = sample_rss_breakdown(mc_pid)
                    if rss_cur.get("minecraft_rss_mb"):
                        peak_mc_rss_mb = max(peak_mc_rss_mb, rss_cur["minecraft_rss_mb"])
                    mc_rss_s = f", mc_rss={rss_cur['minecraft_rss_mb']}M" if rss_cur.get("minecraft_rss_mb") else ""
                    extra = f", free={cur.get('free_pct')}%, swap={cur.get('swap_used_mb')}M{mc_rss_s}"
                print(
                    f"[Run {run_idx}] waiting ({int(now - t_launch)}s elapsed, new_log={saw_new_log}{extra})...",
                    flush=True,
                )
                last_heartbeat = now
            time.sleep(1.0)
    finally:
        stop_game_and_prism(instance_dir, proc)

    assert parsed is not None
    if sample_memory:
        time.sleep(2.0)
        mem_after = sample_mac_memory()
        parsed["memory"] = {
            "before": mem_before,
            "peak_during_boot": {
                "min_free_pct": min_free_pct,
                "max_swap_used_mb": peak_swap,
                "max_compressed_mb": peak_comp_mb,
                "delta_pageouts": peak_pageouts - (mem_before or {}).get("pageouts", 0),
                "peak_minecraft_rss_mb": peak_mc_rss_mb or None,
            },
            "after_exit": mem_after,
            "java_heap": java_heap_info,
            "rss_breakdown": {
                "before": rss_before,
                "at_title": rss_at_title,
            },
            **({"class_histogram": class_histogram_result} if class_histogram_result is not None else {}),
        }
    elif class_histogram_result is not None:
        parsed["class_histogram"] = class_histogram_result
    if gc_log_path:
        parsed["gc_summary"] = parse_gc_log(gc_log_path, parsed.get("modlauncher_to_title_s"))
    if jfr_dump_result is not None:
        parsed["jfr_dump"] = jfr_dump_result
    return parsed


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--runs", type=int, default=3)
    parser.add_argument("--instance", default=DEFAULT_INSTANCE)
    parser.add_argument("--prism-bin", type=Path, default=DEFAULT_PRISM_BIN)
    parser.add_argument("--timeout", type=int, default=600, help="Seconds from ModLauncher start to title screen")
    parser.add_argument("--prelaunch-timeout", type=int, default=420, help="Seconds allowed for Prism pre-launch tasks")
    parser.add_argument("--cooldown", type=int, default=15, help="Seconds between runs")
    parser.add_argument("--sample-memory", action="store_true", help="Sample macOS swap/memory_pressure/vm_stat/RSS/jcmd heap during each run")
    parser.add_argument("--gc-log", type=Path, default=None, help="Parse a G1GC -Xlog:gc* file written by this run")
    parser.add_argument("--jfr-dump", type=Path, default=None, help="Dump an active JFR recording named 'boot' via jcmd at title screen")
    parser.add_argument("--class-histogram", type=Path, default=None, help="Capture jcmd GC.class_histogram on Run 1 after GC.run")
    parser.add_argument("--parse-log", type=Path, default=None, help="Parse an existing latest.log without launching")
    parser.add_argument("--run-index", type=int, default=0, help="Run slice index when using --parse-log")
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args()

    if args.parse_log:
        chunk = extract_run_slice(
            args.parse_log.read_text(encoding="utf-8", errors="replace"),
            run_index=args.run_index,
        )
        if not chunk:
            raise SystemExit(f"error: run index {args.run_index} not found in {args.parse_log}")
        print(json.dumps(parse_log_text(chunk), indent=2))
        return

    instance_dir = PRISM_INSTANCES / args.instance
    if not instance_dir.is_dir():
        raise SystemExit(f"error: instance directory not found: {instance_dir}")
    if not args.prism_bin.is_file():
        raise SystemExit(f"error: Prism binary not found: {args.prism_bin}")
    if find_game_pids(instance_dir):
        raise SystemExit(f"error: existing Java process already running for {args.instance!r}")

    java_info = inspect_java_runtime(instance_dir / "instance.cfg")
    java_path = Path(java_info["JavaPath"]) if java_info.get("JavaPath") else None
    caff_proc: subprocess.Popen[Any] | None = None
    if Path("/usr/bin/caffeinate").is_file():
        caff_proc = subprocess.Popen(
            ["/usr/bin/caffeinate", "-d", "-i", "-u", "-w", str(os.getpid())],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    results: list[dict[str, Any]] = []
    try:
        for i in range(1, args.runs + 1):
            results.append(
                run_single_boot(
                    i,
                    args.prism_bin,
                    args.instance,
                    instance_dir,
                    args.timeout,
                    args.prelaunch_timeout,
                    sample_memory=args.sample_memory,
                    java_path=java_path,
                    gc_log_path=args.gc_log,
                    jfr_dump_path=args.jfr_dump,
                    class_histogram_path=args.class_histogram,
                )
            )
            if i < args.runs:
                time.sleep(float(args.cooldown))
    finally:
        if caff_proc and caff_proc.poll() is None:
            caff_proc.terminate()

    payload = {
        "timestamp_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "instance": args.instance,
        "java": java_info,
        "runs": results,
    }
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
        print(f"wrote {args.out}")
    else:
        print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
