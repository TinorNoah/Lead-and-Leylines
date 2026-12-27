/** Page pixels per block on the wall. Layer heights are multiples of this. */
export const VOXEL: number;
/** `top` and `h` in page pixels; ores and holes in blocks from the layer's bottom left. */
export type ShaftLayer = {
  top: number;
  h: number;
  ground: number;
  ores: Array<[x: number, y: number, colour: number]>;
  holes: Array<[x: number, y: number]>;
};
export type Shaft = {
  lay(layers: ShaftLayer[], focusLine: number): void;
  pointer(at: [number, number] | null): void;
  knock(x: number, y: number, colour?: number): void;
  wake(): void;
  night(on: boolean): void;
  still(on: boolean): void;
  dispose(): void;
};
/** Throws when the browser has no WebGL. `onFrame` returns how far down the page is. */
export function createShaft(
  canvas: HTMLCanvasElement,
  options: { night: boolean; still: boolean; onFrame(): number },
): Shaft;
