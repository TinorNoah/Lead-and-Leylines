"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ModIcon } from "@/components/ModIcon";
import { ISLAND_REALMS, ISLAND_SHOTS, ISLAND_SYSTEMS } from "@/content/island";
import { JVM_ARGS_SNIPPET } from "@/content/packStory";
import type { IslandWorld } from "@/island/world";
import { displayName } from "@/lib/format";
import { setModeSwitchHandler, switchModeWithTransition } from "@/lib/modeTransition";
import {
  useModePreference,
  useReducedMotionPreference,
  type DualityMode,
} from "@/lib/preferences";
import { playUiSound } from "@/lib/sound";
import type { EnrichedMod, PackInfo } from "@/lib/types";

const RELEASES_URL = "https://github.com/TinorNoah/Lead-and-Leylines/releases";
const PHONE = "(max-width: 820px)";
const MEMORY = {
  16: { solid: 8, total: 9, text: "Give the game 8 to 9 GB. That’s the stack on the island, one block per GB." },
  24: { solid: 10, total: 12, text: "Give the game 10 to 12 GB. That’s the stack on the island, one block per GB." },
} as const;

type Props = {
  pack: PackInfo;
  mods: EnrichedMod[];
  modsByFile: Map<string, EnrichedMod>;
  releaseUrl?: string;
};

const modHref = (file: string) => `/mods?mod=${encodeURIComponent(file)}`;
const faceOf = (mode: DualityMode): 0 | 1 => (mode === "leyline" ? 1 : 0);

/** The two-sided voxel island and the sections it flies between. Lead is the town, Leylines the world beneath it. */
export function IslandHome({ pack, mods, modsByFile, releaseUrl = RELEASES_URL }: Props) {
  const [mode, setMode] = useModePreference();
  const [motionPref, setMotionPref, still] = useReducedMotionPreference();
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [spot, setSpot] = useState("hero");
  const [turned, setTurned] = useState(false);
  const [broken, setBroken] = useState(0);
  const [find, setFind] = useState<EnrichedMod | null>(null);
  const [realmIndex, setRealmIndex] = useState(2);
  const [late, setLate] = useState(false);
  const [ram, setRam] = useState<16 | 24>(16);
  const [copied, setCopied] = useState<"idle" | "done" | "manual">("idle");

  const rootRef = useRef<HTMLDivElement>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const pinsRef = useRef<HTMLDivElement>(null);
  const jvmRef = useRef<HTMLTextAreaElement>(null);
  const worldRef = useRef<IslandWorld | null>(null);

  const realms = useMemo(() => ISLAND_REALMS.filter((r) => late || !r.spoiler), [late]);
  const realm = realms[realmIndex] ?? realms[0]!;
  const treasure = useMemo(() => mods.filter((m) => m.category !== "libraries"), [mods]);

  const stepRealm = useCallback(
    (by: number) => setRealmIndex((i) => (i + by + realms.length) % realms.length),
    [realms.length],
  );

  // The engine keeps one set of callbacks for its whole life, so they read the current values from here.
  const live = useRef({ mode, still, realmId: realm.id, ram, treasure, stepRealm, setMode });
  useEffect(() => {
    live.current = { mode, still, realmId: realm.id, ram, treasure, stepRealm, setMode };
  });

  useEffect(() => {
    const holder = holderRef.current!;
    const root = rootRef.current!;
    const html = document.documentElement;
    const canvas = document.createElement("canvas");
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "application");
    canvas.setAttribute(
      "aria-label",
      "Two-sided block island. Arrow keys turn it over. Enter breaks a block in the middle.",
    );
    holder.append(canvas);

    let gone = false;
    let world: IslandWorld | null = null;
    let at = "";
    const quit = new AbortController();
    const on = { signal: quit.signal, passive: true };

    const frame = (id: string) => ISLAND_SHOTS[id]![window.matchMedia(PHONE).matches ? "phone" : "wide"];
    const look = (force = false) => {
      const line = window.innerHeight * (window.matchMedia(PHONE).matches ? 0.72 : 0.5);
      let id = "hero";
      for (const el of root.querySelectorAll<HTMLElement>("[data-shot]")) {
        if (el.getBoundingClientRect().top <= line) id = el.dataset.shot!;
      }
      // Stop drawing once the page below, and the header above, have fully covered the island.
      const under = root.getBoundingClientRect().bottom <= 64;
      world?.visible(!under);
      if (id === at && !force) return;
      at = id;
      setSpot(id);
      world?.shot(frame(id));
    };
    window.addEventListener("scroll", () => look(), on);
    window.addEventListener("resize", () => look(true), on);

    const boot = async () => {
      const { createWorld } = await import("@/island/world");
      if (gone) return;
      const made = await createWorld(canvas, {
        reduced: live.current.still,
        face: faceOf(live.current.mode),
        onFace(face) {
          live.current.setMode(face ? "leyline" : "lead");
          setTurned(true);
        },
        onNight(_, sky) {
          html.style.setProperty("--isl-sky", sky);
        },
        onBreak(blocks) {
          const pool = live.current.treasure;
          setBroken((n) => n + blocks);
          setFind(pool[Math.floor(Math.random() * pool.length)] ?? null);
          playUiSound(live.current.mode, "click");
        },
      });
      if (gone) return made.dispose();
      world = made;
      worldRef.current = made;

      // Pressing Lead or Leyline anywhere on this page turns the island instead of wiping the screen.
      setModeSwitchHandler((next) => {
        if (faceOf(next) !== made.face()) made.flip(1);
      });

      const pins = [...pinsRef.current!.children] as HTMLElement[];
      made.onFrame(() => {
        if (at !== "map") return;
        const side = made.face() ? "leyline" : "lead";
        ISLAND_SYSTEMS.forEach((system, i) => {
          const [x, y] = made.project(...system[side].pin);
          pins[i]!.style.transform = `translate(${x.toFixed(1)}px,${(y - 22).toFixed(1)}px) translate(-50%,-100%)`;
        });
      });

      const memory = MEMORY[live.current.ram];
      made.showRealm(live.current.realmId);
      made.setCrates(memory.solid, memory.total);
      look(true);
      setStatus("ready");
      made.start();
    };
    boot().catch((error) => {
      console.error("The island could not be drawn", error);
      if (!gone) setStatus("failed");
    });

    // Grab to turn, click to break.
    type Grip = { x: number; y: number; lx: number; ly: number; id: number; on: boolean; dir: [number, number]; side: 1 | -1 };
    let grip: Grip | null = null;
    const overRealm = (x: number, y: number) => {
      if (at !== "ring" || !world) return false;
      const [cx, cy] = world.project(58, -9, 0);
      const [ex, ey] = world.project(58, 4, 0);
      return Math.hypot(x - cx, y - cy) < Math.hypot(ex - cx, ey - cy);
    };
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button || grip) return;
      grip = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, id: e.pointerId, on: false, dir: [1, 0], side: 1 };
    }, on);
    window.addEventListener("pointermove", (e) => {
      if (!world) return;
      if (e.pointerType === "mouse") {
        world.hover(e.target === canvas ? [e.clientX, e.clientY] : null);
        world.pointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
      }
      if (!grip || e.pointerId !== grip.id) return;
      const dx = e.clientX - grip.x;
      const dy = e.clientY - grip.y;
      if (!grip.on && Math.hypot(dx, dy) > 7) {
        const sideways = e.pointerType === "touch" || Math.abs(dx) > Math.abs(dy);
        grip.dir = sideways ? [1, 0] : [0, 1];
        grip.side = sideways || grip.x >= world.project(0, -9, 0)[0] ? 1 : -1;
        grip.on = true;
        canvas.setPointerCapture(grip.id);
        canvas.dataset.held = "";
        world.grab();
      }
      if (grip.on) {
        world.pull(e.clientX - grip.lx, e.clientY - grip.ly, grip.dir, grip.side);
        grip.lx = e.clientX;
        grip.ly = e.clientY;
      }
    }, on);
    const release = (e: PointerEvent) => {
      if (!grip || e.pointerId !== grip.id) return;
      if (grip.on) world?.drop();
      else if (e.type === "pointerup" && world) {
        const box = canvas.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        if (overRealm(x, y)) live.current.stepRealm(1);
        else world.smash(x, y);
      }
      delete canvas.dataset.held;
      grip = null;
    };
    window.addEventListener("pointerup", release, on);
    window.addEventListener("pointercancel", release, on);
    canvas.addEventListener("keydown", (e) => {
      if (!world) return;
      if (e.key.startsWith("Arrow")) {
        e.preventDefault();
        world.flip(e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const shot = frame(at)[world.face()];
        world.smash(canvas.clientWidth * shot.cx, canvas.clientHeight * shot.cy);
      }
    }, { signal: quit.signal });

    return () => {
      gone = true;
      quit.abort();
      setModeSwitchHandler(null);
      world?.dispose();
      worldRef.current = null;
      canvas.remove();
      html.style.removeProperty("--isl-sky");
    };
  }, []);

  // Day and night belong to the island here, so scripts that read the light/dark theme follow it.
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = mode === "leyline" ? "dark" : "light";
  }, [mode]);
  useEffect(() => {
    const html = document.documentElement;
    return () => {
      html.dataset.theme = /(?:^|;\s*)ll-theme=light/.test(document.cookie) ? "light" : "dark";
    };
  }, []);

  useEffect(() => worldRef.current?.motion(!still), [still]);
  useEffect(() => worldRef.current?.showRealm(realm.id), [realm.id]);
  useEffect(() => worldRef.current?.setCrates(MEMORY[ram].solid, MEMORY[ram].total), [ram]);

  const other: DualityMode = mode === "lead" ? "leyline" : "lead";
  const flip = () => switchModeWithTransition(other, setMode, null, still);
  const night = mode === "leyline";

  const copyArgs = async () => {
    try {
      await navigator.clipboard.writeText(JVM_ARGS_SNIPPET);
      setCopied("done");
    } catch {
      setCopied("manual");
      requestAnimationFrame(() => jvmRef.current?.select());
    }
  };
  useEffect(() => {
    if (copied !== "done") return;
    const timer = window.setTimeout(() => setCopied("idle"), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const toggleLate = () => {
    setRealmIndex(late ? Math.min(realmIndex, 7) : ISLAND_REALMS.findIndex((r) => r.spoiler));
    setLate(!late);
  };
  const lateCount = ISLAND_REALMS.filter((r) => r.spoiler).length;

  return (
    <div ref={rootRef} className="isl" data-status={status} data-at={spot} data-still={still || undefined}>
      <div className="isl-stage">
        <div ref={holderRef} className="isl-canvas" />
        <div ref={pinsRef} className="isl-pins">
          {ISLAND_SYSTEMS.map((system) => (
            <a key={system.id} href={`#${system.id}`} tabIndex={-1} aria-label={system[mode].title}>
              <span>{system[mode].title}</span>
            </a>
          ))}
        </div>
        {status !== "ready" ? (
          <p className="isl-status" role="status">
            {status === "loading"
              ? "Building the island…"
              : "This browser couldn’t draw the island, but everything else here still works."}
          </p>
        ) : null}
        <div className="isl-tray">
          {find ? (
            <p aria-live="polite">
              <Link href={modHref(find.file)} className="isl-find">
                <ModIcon name={find.name} iconUrl={find.iconUrl} category={find.category} size={28} decorative />
                <span>
                  You dug up <strong>{displayName(find.name)}</strong>
                </span>
              </Link>
            </p>
          ) : status === "ready" && spot === "hero" && !turned ? (
            <p className="isl-hint">
              <span className="fine">Grab the island and turn it over</span>
              <span className="coarse">Swipe the island to turn it over</span>
            </p>
          ) : null}
        </div>
        <button
          type="button"
          className="isl-motion"
          aria-pressed={!still}
          onClick={() => setMotionPref(still ? "off" : "on")}
        >
          {still ? "Motion off" : "Motion on"}
        </button>
      </div>

      <div className="isl-page">
        <section data-shot="hero" className="isl-hero">
          <div className="isl-copy">
            <h1>
              Lead and <span>Leylines</span>
            </h1>
            <p className="isl-lede">
              A Minecraft modpack with {mods.length} mods. Build factories on one side and learn magic on the
              other.
            </p>
            <div className="isl-acts">
              <a className="isl-btn" href="#getting-started">
                Install
              </a>
              <Link className="isl-btn alt" href="/mods">
                Browse mods
              </Link>
            </div>
            {still && motionPref === "system" ? (
              <p className="isl-note">
                Your computer asks for less motion, so the island is holding still.{" "}
                <button type="button" className="isl-link" onClick={() => setMotionPref("off")}>
                  Turn motion on
                </button>
              </p>
            ) : null}
          </div>
        </section>

        <section id="systems" aria-labelledby="isl-systems">
          <div className="isl-stop" data-shot="map">
            <div className="isl-copy">
              <h2 id="isl-systems">{night ? "Six crafts, one night" : "Six trades, one town"}</h2>
              <p>Each one has its own set of mods. Pick a place on the island, or keep scrolling.</p>
              <ol className="isl-places">
                {ISLAND_SYSTEMS.map((system) => (
                  <li key={system.id}>
                    <a href={`#${system.id}`}>
                      <i aria-hidden="true" />
                      {system[mode].title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          {ISLAND_SYSTEMS.map((system) => (
            <div key={system.id} id={system.id} className="isl-stop" data-shot={system.id}>
              <div className="isl-copy">
                <h2>{system[mode].title}</h2>
                <p>{system[mode].text}</p>
                <ul className="isl-mods" aria-label="Mods to look at">
                  {system.modFiles.map((file) => {
                    const mod = modsByFile.get(file);
                    return mod ? (
                      <li key={file}>
                        <Link href={modHref(file)}>
                          <ModIcon name={mod.name} iconUrl={mod.iconUrl} category={mod.category} size={32} decorative />
                          {displayName(mod.name)}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <section id="realms" className="isl-realms" data-shot="ring" aria-labelledby="isl-realms-title">
          <div className="isl-copy">
            <h2 id="isl-realms-title">{ISLAND_REALMS.length} realms, one after another</h2>
            <p>Bosses called Keepers hold the way. Beat one and the next realm opens for your whole team.</p>
            <div className="isl-realm" aria-live="polite">
              <div>
                <h3>{realm.name}</h3>
                <p className="isl-gate">
                  {realm.tier}. {realm.gate}.
                </p>
                <p>{realm.text}</p>
              </div>
              {realm.keeper ? (
                <Image
                  key={realm.keeper}
                  src={`/art/keepers/${realm.keeper}.png`}
                  alt=""
                  width={128}
                  height={160}
                  unoptimized
                />
              ) : null}
            </div>
            <div className="isl-dial">
              <button type="button" className="isl-nudge" onClick={() => stepRealm(-1)} aria-label="Previous realm">
                ‹
              </button>
              <div role="group" aria-label="Choose a realm" className="isl-cubes">
                {realms.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-label={r.name}
                    title={r.name}
                    aria-pressed={r.id === realm.id}
                    onClick={() => setRealmIndex(i)}
                  >
                    <svg viewBox="0 0 36 40" aria-hidden="true">
                      <path fill={r.cube[0]} d="M18 1l17 9.5-17 9.5L1 10.5z" />
                      <path fill={r.cube[1]} d="M1 10.5L18 20v19L1 29.5z" />
                      <path fill={r.cube[2]} d="M35 10.5L18 20v19l17-9.5z" />
                    </svg>
                  </button>
                ))}
              </div>
              <button type="button" className="isl-nudge" onClick={() => stepRealm(1)} aria-label="Next realm">
                ›
              </button>
            </div>
            <button type="button" className="isl-link isl-late" aria-expanded={late} onClick={toggleLate}>
              {late ? "Hide the late-game realms" : `Show the ${lateCount} late-game realms (spoilers)`}
            </button>
            <p className="isl-note">We made these models and portraits for this page. The game looks different.</p>
          </div>
        </section>

        <section id="getting-started" className="isl-install" data-shot="depot" aria-labelledby="isl-install-title">
          <div className="isl-copy">
            <h2 id="isl-install-title">{night ? "Set it on the altar" : "Load up and go"}</h2>
            <fieldset>
              <legend>How much memory does your PC have?</legend>
              {([16, 24] as const).map((gb) => (
                <label key={gb}>
                  <input type="radio" name="ram" checked={ram === gb} onChange={() => setRam(gb)} />
                  <span>{gb === 16 ? "16 GB" : "24 GB or more"}</span>
                </label>
              ))}
              <output>{MEMORY[ram].text}</output>
            </fieldset>
            <ol className="isl-steps">
              <li>
                Download the latest <code>.mrpack</code> or <code>.zip</code> from GitHub Releases.
              </li>
              <li>In ATLauncher, open Instances, choose Import, and pick the file. Install it with Java 21.</li>
              <li>In the instance settings, set the memory above and paste in the pack’s Java arguments.</li>
            </ol>
            <div className="isl-acts">
              <a className="isl-btn" href={releaseUrl} target="_blank" rel="noreferrer">
                Get version {pack.version}
              </a>
              <button type="button" className="isl-btn alt" onClick={copyArgs}>
                {copied === "done" ? "Copied" : copied === "manual" ? "Press Ctrl+C to copy" : "Copy Java arguments"}
              </button>
            </div>
            {copied === "manual" ? (
              <textarea ref={jvmRef} readOnly value={JVM_ARGS_SNIPPET} aria-label="Java arguments" />
            ) : null}
            <details>
              <summary>Using another launcher?</summary>
              <p>Prism Launcher can import the same file. A one-click CurseForge listing is coming soon.</p>
            </details>
          </div>
        </section>

        <section className="isl-end" data-shot="end">
          <div className="isl-copy">
            <h2>{broken ? `${broken.toLocaleString("en")} blocks broken` : "Go on, break something"}</h2>
            <p>
              {broken
                ? "You did that. They all grow back, so there’s plenty left to dig."
                : "Click any block on the island. It grows back, and there’s a mod buried in every one."}
            </p>
            <div className="isl-acts">
              <button type="button" className="isl-btn" onClick={flip}>
                Turn the island over
              </button>
              <Link className="isl-btn alt" href="/mods">
                Browse {mods.length} mods
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
