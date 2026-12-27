/** One camera framing: a point on the island (x, height, z), angles in degrees, and where it sits on screen. */
export type Shot = {
  at: [number, number, number];
  yaw: number;
  el: number;
  size: number;
  sway?: number;
  cx: number;
  cy: number;
  side: "l" | "r" | null;
};

export type IslandWorld = {
  start(): void;
  /** [town side, night side] */
  shot(pair: [Shot, Shot]): void;
  /** 0 = town (Lead), 1 = night world (Leylines) */
  face(): 0 | 1;
  flip(dir?: 1 | -1): void;
  grab(): void;
  pull(dx: number, dy: number, dir: [number, number], side: 1 | -1): void;
  drop(): void;
  hover(at: [number, number] | null): void;
  pointer(x: number, y: number): void;
  smash(x: number, y: number): string | null;
  project(x: number, h: number, z: number): [number, number];
  showRealm(id: string): void;
  setCrates(solid: number, total: number): void;
  motion(on: boolean): void;
  visible(on: boolean): void;
  onFrame(fn: () => void): void;
  dispose(): void;
};

export function createWorld(
  canvas: HTMLCanvasElement,
  options: {
    reduced: boolean;
    face?: 0 | 1;
    onFace(face: 0 | 1): void;
    onNight(night: number, sky: string): void;
    onBreak(blocks: number): void;
  },
): Promise<IslandWorld>;
