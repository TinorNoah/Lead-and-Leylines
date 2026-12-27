import type { Slot, TreePlan } from "@/lib/linkTree";

/** A logo to draw, or a letter when there is none. */
export type Face = { icon: string | null; letter: string };
/** An island beside or under the tree. `y` is its ground, in the tree's own pixels. */
export type Isle = Face & { id: string; x: number; y: number; need?: boolean };
export type Stage = {
  w: number;
  h: number;
  /** Where the foot of the tree stands. */
  x: number;
  y: number;
  scale: number;
  /** Clouds keep to the right of this. */
  clear: number;
  root: Face;
  isles: Isle[];
  icon: (id: string) => Face;
};
/** Where things are at this moment, for the links on top. */
export type Moving = {
  plan: TreePlan;
  slots: Array<Slot & { ax: number; ay: number; st: number; th: number; ph: number; drop: number }>;
  isles: Array<Isle & { px?: number; up?: number }>;
};

export type LinkScene = {
  /** Draw another tree. `from` is what was pressed: its logo flies to the foot. */
  show(plan: TreePlan, stage: Stage, from?: string | null): Promise<void>;
  hover(id: string | null): void;
  /** Keep these lit and the rest in shade, or null for all alike. */
  mark(ids: ReadonlySet<string> | null): void;
  /** Light up everything at once. */
  all(): void;
  move(event: PointerEvent): void;
  leave(): void;
  grab(id: string, event: PointerEvent): void;
  drop(): void;
  dispose(): void;
};

export function createLinkScene(
  canvas: HTMLCanvasElement,
  options: { still: boolean; place(now: Moving, at: { X0: number; G0: number; S: number }): void },
): LinkScene;
