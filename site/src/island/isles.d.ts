export type VoxelMesh = { P: Int16Array; C: Uint8Array; T: Uint8Array; N: Int8Array; I: Uint32Array };
/** A square on the canvas, in pixels: its centre and how wide it is. */
export type Box = { x: number; y: number; size: number };
export type Point = [number, number, number];

export type Isles = {
  project(slug: string, x?: number, y?: number, z?: number): (Box & { front: boolean; depth: number }) | null;
  lay(spots: Array<Box & { slug: string }>, extra?: number): void;
  /** `clear` is a part of the canvas to keep free of other islands. */
  focus(slug: string | null, box?: Box & { clear?: { left: number; right: number; top: number; bottom: number } }, seconds?: number): void;
  hover(slug: string): void;
  /** Pointer position from -1 to 1. */
  look(x: number, y: number): void;
  /** Pairs of islands and how many mods link them, strongest first. */
  links(next: Array<[string, string, number]>): void;
  empty(slugs: Set<string>): void;
  reveal(x: number): void;
  grab(): void;
  pull(dx: number, seconds: number): void;
  drop(): void;
  night(on: boolean): void;
  still(on: boolean): void;
  dispose(): void;
};

/** Throws when the browser has no WebGL. */
export function createIsles(
  canvas: HTMLCanvasElement,
  options: { night: boolean; still: boolean; onFrame(): void; onLive(slug: string): void },
): Isles;
