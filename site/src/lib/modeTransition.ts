import { createTimeline, stagger, type Timeline } from "animejs";

import type { DualityMode } from "@/lib/preferences";

export type ModeTransitionDetail = {
  id: number;
  from: DualityMode;
  to: DualityMode;
  x: number;
  y: number;
  reducedMotion: boolean;
  commitMode: () => void;
  claim: () => void;
};

let activeTransitionId = 0;
let activeTargetMode: DualityMode | null = null;
let pendingFallbackTimer: number | null = null;

export function clearActiveTransitionTarget(id: number): void {
  if (id === activeTransitionId) {
    activeTargetMode = null;
  }
}

export function switchModeWithTransition(
  nextMode: DualityMode,
  applyMode: (mode: DualityMode) => void,
  originEl?: HTMLElement | null,
  reducedMotion = false,
): void {
  const current: DualityMode =
    document.documentElement.getAttribute("data-mode") === "leyline" ? "leyline" : "lead";

  if (activeTargetMode === nextMode || (activeTargetMode === null && current === nextMode)) {
    return;
  }

  const rect = originEl?.getBoundingClientRect();
  const x = rect ? Math.round(rect.left + rect.width / 2) : Math.round(window.innerWidth * 0.78);
  const y = rect ? Math.round(rect.top + rect.height / 2) : 44;

  const id = ++activeTransitionId;
  activeTargetMode = nextMode;
  if (pendingFallbackTimer !== null) {
    window.clearTimeout(pendingFallbackTimer);
    pendingFallbackTimer = null;
  }

  let committed = false;
  let claimed = false;

  const commitMode = () => {
    if (committed || id !== activeTransitionId) return;
    committed = true;
    applyMode(nextMode);
  };

  const claim = () => {
    claimed = true;
  };

  window.dispatchEvent(
    new CustomEvent<ModeTransitionDetail>("ll-mode-transition", {
      detail: {
        id,
        from: current,
        to: nextMode,
        x,
        y,
        reducedMotion,
        commitMode,
        claim,
      },
    }),
  );

  if (!claimed) {
    commitMode();
    clearActiveTransitionTarget(id);
    return;
  }

  // Safety guarantee in case a running transition completes slightly late or unmounts mid-flight.
  pendingFallbackTimer = window.setTimeout(
    () => {
      pendingFallbackTimer = null;
      commitMode();
      clearActiveTransitionTarget(id);
    },
    reducedMotion ? 190 : 900,
  );
}

export function playModeSwitchAnimation(
  stageEl: HTMLElement,
  to: DualityMode,
  options: {
    reducedMotion?: boolean;
    onMidpoint?: () => void;
    onComplete?: () => void;
  } = {},
): () => void {
  const { reducedMotion = false, onMidpoint, onComplete } = options;
  const veil = stageEl.querySelector<HTMLElement>("[data-mt-veil]");
  const plates = Array.from(stageEl.querySelectorAll<HTMLElement>("[data-mt-plate]"));
  const motes = Array.from(stageEl.querySelectorAll<HTMLElement>("[data-mt-mote]"));

  let cancelled = false;
  let midTimer: number | null = null;
  let tl: Timeline | null = null;

  const resetElements = () => {
    if (veil) veil.style.opacity = "0";
    for (const p of plates) {
      p.style.opacity = "0";
      p.style.transform = "";
    }
    for (const m of motes) {
      m.style.opacity = "0";
      m.style.transform = "";
    }
  };

  resetElements();

  if (reducedMotion) {
    midTimer = window.setTimeout(() => {
      if (!cancelled) onMidpoint?.();
    }, 75);

    tl = createTimeline({
      onComplete: () => {
        if (cancelled) return;
        resetElements();
        onComplete?.();
      },
    });
    if (veil) {
      tl.add(veil, { opacity: [0, 0.52], duration: 75, ease: "linear" }, 0).add(
        veil,
        { opacity: [0.52, 0], duration: 75, ease: "linear" },
        75,
      );
    }
    return () => {
      cancelled = true;
      if (midTimer !== null) window.clearTimeout(midTimer);
      tl?.pause();
      resetElements();
    };
  }

  const rect = stageEl.getBoundingClientRect();
  const stageW = Math.max(320, rect.width || window.innerWidth);
  const stageH = Math.max(240, rect.height || window.innerHeight);

  // Midpoint fires at 360ms inside an ~820ms signature sequence.
  midTimer = window.setTimeout(() => {
    if (!cancelled) onMidpoint?.();
  }, 360);

  tl = createTimeline({
    onComplete: () => {
      if (cancelled) return;
      resetElements();
      onComplete?.();
    },
  });

  if (to === "leyline") {
    // Lead -> Leylines: brass grid plates fracture apart into motes, motes swirl, layout settles.
    if (veil) {
      tl.add(veil, { opacity: [0, 0.72], duration: 340, ease: "inOutQuad" }, 0).add(
        veil,
        { opacity: [0.72, 0], duration: 460, ease: "outCubic" },
        360,
      );
    }

    if (plates.length > 0) {
      tl.add(
        plates,
        {
          opacity: [0.85, 0.9, 0],
          scale: [1, 0.94, 0.22],
          rotate: (_el: unknown, i = 0) => (i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 7),
          x: (_el: unknown, i = 0) => Math.cos(i * 0.85) * Math.min(180, stageW * 0.16),
          y: (_el: unknown, i = 0) => Math.sin(i * 0.85) * Math.min(140, stageH * 0.14),
          delay: stagger(14, { grid: [6, 4], from: "center" }),
          duration: 420,
          ease: "inCubic",
        },
        0,
      );
    }

    if (motes.length > 0) {
      tl.add(
        motes,
        {
          opacity: [0, 0.95],
          scale: [0.35, 1.3],
          x: (_el: unknown, i = 0) => Math.cos(i * 1.15) * Math.min(260, stageW * 0.24),
          y: (_el: unknown, i = 0) => Math.sin(i * 1.15) * Math.min(180, stageH * 0.2) - 24,
          delay: stagger(9, { from: "center" }),
          duration: 390,
          ease: "outQuad",
        },
        60,
      ).add(
        motes,
        {
          opacity: [0.95, 0],
          scale: [1.3, 0.3],
          x: (_el: unknown, i = 0) => Math.cos(i * 1.15 + 0.9) * Math.min(340, stageW * 0.3),
          y: (_el: unknown, i = 0) => Math.sin(i * 1.15 + 0.9) * Math.min(220, stageH * 0.24) - 48,
          delay: stagger(8, { from: "first" }),
          duration: 420,
          ease: "outExpo",
        },
        400,
      );
    }
  } else {
    // Leylines -> Lead: motes condense inward, plates rivet into place with mechanical overshoot.
    if (veil) {
      tl.add(veil, { opacity: [0, 0.74], duration: 340, ease: "inQuad" }, 0).add(
        veil,
        { opacity: [0.74, 0], duration: 460, ease: "outCubic" },
        360,
      );
    }

    if (motes.length > 0) {
      tl.add(
        motes,
        {
          opacity: [0, 0.95, 0],
          scale: [1.25, 0.85, 0.2],
          x: [(_el: unknown, i = 0) => Math.cos(i * 1.2) * Math.min(260, stageW * 0.24), 0],
          y: [(_el: unknown, i = 0) => Math.sin(i * 1.2) * Math.min(180, stageH * 0.2), 0],
          delay: stagger(8, { from: "center", reversed: true }),
          duration: 380,
          ease: "inCubic",
        },
        0,
      );
    }

    if (plates.length > 0) {
      tl.add(
        plates,
        {
          opacity: [0, 0.88, 0.88, 0],
          scale: [0.62, 1.04, 1, 0.98],
          rotate: [(_el: unknown, i = 0) => (i % 2 === 0 ? -8 : 8), 0, 0, 0],
          x: 0,
          y: 0,
          delay: stagger(12, { grid: [6, 4], from: "center", reversed: true }),
          duration: 500,
          ease: "outBack(1.65)",
        },
        310,
      );
    }
  }

  return () => {
    cancelled = true;
    if (midTimer !== null) window.clearTimeout(midTimer);
    tl?.pause();
    resetElements();
  };
}
