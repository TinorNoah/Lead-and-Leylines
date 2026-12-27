"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

import { useModePreference, useReducedMotionPreference } from "@/lib/preferences";
import { playUiSound } from "@/lib/sound";

type Side = "day" | "night";

/** Loose blocks that fall beside you: picture, distance from the left, size, seconds to pass, delay. */
const FALLING: Array<[string, number, number, number, number]> = [
  ["rock", 48, 62, 26, -4],
  ["crate", 57, 78, 17, -9],
  ["crystal", 63, 56, 30, -24],
  ["grass", 88, 96, 14, -2],
  ["rock", 82, 56, 34, -20],
  ["crystal", 95, 66, 21, -13],
  ["crate", 41, 58, 24, -17],
  ["grass", 54, 60, 31, -11],
];

type Rect = { left: number; top: number; width: number };
/** One block under the island: what it is and where it was grabbed. */
type Placed = { kind: string; from: Rect };

/** The bedrock you fell through, with the island far above the hole. */
function Ceiling({ side }: { side: Side }) {
  return (
    <div className="void-ceiling" data-side={side}>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/void/${side}-sky.webp`} alt="" className="void-sky" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/void/${side}.webp`} alt="" className="void-rock" />
      </div>
    </div>
  );
}

/** The island you landed on. Every block you put under it lifts it one step nearer the hole. */
function Tower({ side, blocks, step, slide }: { side: Side; blocks: Placed[]; step: number; slide: number }) {
  const [, , still] = useReducedMotionPreference();
  const lastRef = useRef<HTMLImageElement>(null);
  const last = blocks.at(-1);

  useLayoutEffect(() => {
    const el = lastRef.current;
    if (!el || !last || still) return;
    const to = el.getBoundingClientRect();
    const dx = last.from.left - to.left;
    const dy = last.from.top - to.top;
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${last.from.width / to.width}) rotate(-20deg)` },
        { transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 70}px) scale(1.1) rotate(200deg)`, offset: 0.6 },
        { transform: "rotate(360deg)" },
      ],
      { duration: 520, easing: "cubic-bezier(0.4, 0, 0.4, 1)" },
    );
  }, [last, still]);

  return (
    <div
      className="void-tower"
      data-built={blocks.length ? "" : undefined}
      style={{ transform: `translate(${blocks.length * slide}px, ${-blocks.length * step}px)` }}
    >
      {/* Under the island, top block first; the newest goes in at the bottom. */}
      {blocks.map(({ kind }, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          ref={i === blocks.length - 1 ? lastRef : undefined}
          src={`/void/${kind}.webp`}
          alt=""
          className="void-step"
          style={{ width: step * 1.28, bottom: -(i + 0.55) * step, marginLeft: -step * 0.64 }}
        />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/islets/${side}/void.webp`} alt="" className="void-islet" />
    </div>
  );
}

export default function NotFound() {
  const [mode] = useModePreference();
  const [, , reducedMotion] = useReducedMotionPreference();
  const [lens, setLens] = useState(false);
  const [placed, setPlaced] = useState<Placed[]>([]);
  /** How high the climb is, measured when it starts. */
  const [climb, setClimb] = useState({ goal: 6, step: 64, slide: 0 });
  const [out, setOut] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const router = useRouter();
  const side: Side = mode === "lead" ? "day" : "night";

  const grab = (kind: string, el: HTMLElement) => {
    if (out || (placed.length && placed.length >= climb.goal)) return;
    let { goal } = climb;
    if (!placed.length) {
      // The hole sits 69% across and 30% down the rock picture.
      const rock = ref.current!.querySelector(".void-ceiling > div")!.getBoundingClientRect();
      const isle = ref.current!.querySelector(".void-islet")!.getBoundingClientRect();
      const up = isle.top + isle.height / 2 - (rock.top + rock.height * 0.3);
      goal = Math.min(7, Math.max(3, Math.round(up / 66)));
      setClimb({ goal, step: up / goal, slide: (rock.left + rock.width * 0.69 - isle.left - isle.width / 2) / goal });
    }
    const { left, top, width } = el.getBoundingClientRect();
    setPlaced([...placed, { kind, from: { left, top, width } }]);
    playUiSound(mode, placed.length + 1 === goal ? "complete" : "click");
    if (placed.length + 1 === goal) setOut(true);
  };

  useEffect(() => {
    if (!out) return;
    const timer = window.setTimeout(() => router.push("/"), reducedMotion ? 900 : 1900);
    return () => window.clearTimeout(timer);
  }, [out, reducedMotion, router]);

  const left = climb.goal - placed.length;

  // The pointer is a hole into the other side's world, and the view leans a little with it.
  const look = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const { style, clientWidth, clientHeight } = ref.current;
    style.setProperty("--mx", `${event.clientX}px`);
    style.setProperty("--my", `${event.clientY + window.scrollY}px`);
    if (!reducedMotion) {
      style.setProperty("--px", String(event.clientX / clientWidth - 0.5));
      style.setProperty("--py", String(event.clientY / clientHeight - 0.5));
    }
    setLens(true);
  };

  return (
    <main
      ref={ref}
      className="void"
      data-side={side}
      data-out={out ? "" : undefined}
      onPointerMove={look}
      onPointerLeave={() => setLens(false)}
    >
      <div className="void-scene" aria-hidden="true">
        <Ceiling side={side} />
        {lens ? (
          <div className="void-lens">
            <Ceiling side={side === "day" ? "night" : "day"} />
          </div>
        ) : null}
        {FALLING.map(([kind, x, size, seconds, delay], i) => (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            className="void-block"
            onPointerDown={(event) => {
              const el = event.currentTarget;
              grab(kind, el);
              // It comes round again from below.
              if (!reducedMotion) for (const fall of el.getAnimations()) fall.currentTime = 0;
            }}
            style={
              {
                left: `${x}%`,
                width: size,
                top: `${46 + ((i * 29) % 47)}%`,
                "--far": 0.45 + size / 170,
                animationDuration: `${seconds}s`,
                animationDelay: `${delay}s`,
              } as CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/void/${kind}.webp`} alt="" draggable={false} />
          </button>
        ))}
        <Tower side={side} blocks={placed} step={climb.step} slide={climb.slide} />
      </div>
      <div className="void-copy">
        <h1 className="mode-display">You fell out of the world</h1>
        <p>There is no page at this address. Go back to the island, or look for the mod you wanted.</p>
        <p className="void-hint">
          {out
            ? "You made it. Back to the island."
            : placed.length
              ? `${left} more ${left === 1 ? "block" : "blocks"} and you are out.`
              : "Or grab the blocks falling past you and build your way back up."}
        </p>
        <div>
          <Link href="/" className="isl-btn">
            Back to the island
          </Link>
          <Link href="/mods" className="isl-btn alt">
            Browse mods
          </Link>
        </div>
      </div>
    </main>
  );
}
