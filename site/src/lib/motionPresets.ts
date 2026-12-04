import { loadAnime } from "@/lib/anime";
import type { DualityMode } from "@/lib/preferences";

export function runHeroIntro(
  containerEl: HTMLElement,
  mode: DualityMode,
  reducedMotion = false,
): () => void {
  const items = Array.from(containerEl.querySelectorAll<HTMLElement>("[data-hero-intro]"));
  const media = containerEl.querySelector<HTMLElement>("[data-hero-media]");

  if (items.length === 0 && !media) return () => {};

  if (reducedMotion) {
    for (const el of items) {
      el.style.opacity = "1";
      el.style.transform = "";
      el.style.clipPath = "";
    }
    if (media) {
      media.style.opacity = "1";
      media.style.transform = "";
      media.style.clipPath = "";
    }
    return () => {};
  }

  const isLead = mode === "lead";
  let cancelled = false;
  let activeTl: { pause: () => void } | null = null;

  void loadAnime().then(({ createTimeline, stagger }) => {
    if (cancelled) return;
    const tl = createTimeline();
    activeTl = tl;

    if (items.length > 0) {
      tl.add(
        items,
        isLead
          ? {
              opacity: [0.88, 1],
              x: [-14, 0],
              delay: stagger(45),
              duration: 240,
              ease: "outQuad",
            }
          : {
              opacity: [0.85, 1],
              y: [12, 0],
              delay: stagger(65),
              duration: 360,
              ease: "outCubic",
            },
        0,
      );
    }

    if (media) {
      tl.add(
        media,
        isLead
          ? {
              opacity: [0.15, 1],
              x: [22, 0],
              duration: 340,
              ease: "outBack(1.3)",
            }
          : {
              opacity: [0, 1],
              scale: [0.96, 1],
              duration: 620,
              ease: "outCubic",
            },
        80,
      );
    }
  });

  return () => {
    cancelled = true;
    activeTl?.pause();
    for (const el of items) {
      el.style.opacity = "1";
      el.style.transform = "";
    }
    if (media) {
      media.style.opacity = "1";
      media.style.transform = "";
    }
  };
}

export function runScrollReveal(
  targetEl: HTMLElement,
  mode: DualityMode,
  reducedMotion = false,
): () => void {
  const items = Array.from(targetEl.querySelectorAll<HTMLElement>("[data-reveal-item]"));
  const list = items.length > 0 ? items : [targetEl];

  if (reducedMotion) {
    for (const el of list) {
      el.style.opacity = "1";
      el.style.transform = "";
    }
    return () => {};
  }

  const isLead = mode === "lead";
  let cancelled = false;
  let activeAnim: { pause: () => void } | null = null;

  void loadAnime().then(({ animate, stagger }) => {
    if (cancelled) return;
    activeAnim = animate(list, {
      opacity: [0, 1],
      y: isLead ? [12, 0] : [22, 0],
      scale: isLead ? [0.985, 1] : [0.97, 1],
      delay: stagger(isLead ? 45 : 75),
      duration: isLead ? 240 : 520,
      ease: isLead ? "outQuad" : "outCubic",
    });
  });

  return () => {
    cancelled = true;
    activeAnim?.pause();
    for (const el of list) {
      el.style.opacity = "1";
      el.style.transform = "";
    }
  };
}

export function runMicroAction(
  targetEl: HTMLElement,
  mode: DualityMode,
  reducedMotion = false,
): () => void {
  let cancelled = false;
  let activeAnim: { pause: () => void } | null = null;

  void loadAnime().then(({ animate }) => {
    if (cancelled) return;
    if (reducedMotion) {
      activeAnim = animate(targetEl, {
        opacity: [0.7, 1],
        duration: 140,
        ease: "linear",
      });
      return;
    }

    const isLead = mode === "lead";
    activeAnim = animate(
      targetEl,
      isLead
        ? {
            scale: [1, 0.96, 1.02, 1],
            x: [0, 2, 0],
            duration: 210,
            ease: "outBack(1.7)",
          }
        : {
            scale: [1, 1.03, 1],
            y: [0, -5, 0],
            duration: 460,
            ease: "outCubic",
          },
    );
  });

  return () => {
    cancelled = true;
    activeAnim?.pause();
    targetEl.style.transform = "";
  };
}
