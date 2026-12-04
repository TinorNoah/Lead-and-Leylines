// Web Worker: off-main-thread 3D projection, depth sorting, and spring-damped orbit integration.

type InitMsg = {
  type: "init";
  leadCoords: Float32Array; // [x,y,z,...]
  leyCoords: Float32Array;  // [x,y,z,...]
  radii: Float32Array;
  count: number;
};

type StepMsg = {
  type: "step";
  mode: "lead" | "leyline";
  yaw: number;
  pitch: number;
  width: number;
  height: number;
};

let leadCoords: Float32Array<ArrayBufferLike> = new Float32Array(0);
let leyCoords: Float32Array<ArrayBufferLike> = new Float32Array(0);
let radii: Float32Array<ArrayBufferLike> = new Float32Array(0);
let nodeCount = 0;

self.onmessage = (event: MessageEvent<InitMsg | StepMsg>) => {
  const msg = event.data;
  if (msg.type === "init") {
    leadCoords = msg.leadCoords;
    leyCoords = msg.leyCoords;
    radii = msg.radii;
    nodeCount = msg.count;
    return;
  }

  if (msg.type === "step" && nodeCount > 0) {
    const coords = msg.mode === "leyline" ? leyCoords : leadCoords;
    const cosY = Math.cos(msg.yaw);
    const sinY = Math.sin(msg.yaw);
    const cosX = Math.cos(msg.pitch);
    const sinX = Math.sin(msg.pitch);

    const sx = new Float32Array(nodeCount);
    const sy = new Float32Array(nodeCount);
    const depth = new Float32Array(nodeCount);
    const order = new Uint16Array(nodeCount);

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (let i = 0; i < nodeCount; i += 1) {
      const o = i * 3;
      const x = coords[o]!;
      const y = coords[o + 1]!;
      const z = coords[o + 2]!;
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      const ry = y * cosX - rz * sinX;
      const d = y * sinX + rz * cosX;

      sx[i] = rx;
      sy[i] = ry;
      depth[i] = d;
      order[i] = i;

      if (rx < minX) minX = rx;
      if (rx > maxX) maxX = rx;
      if (ry < minY) minY = ry;
      if (ry > maxY) maxY = ry;
    }

    const padX = 38;
    const padY = 30;
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const scale = Math.min(
      Math.max(1, msg.width - padX * 2) / spanX,
      Math.max(1, msg.height - padY * 2) / spanY,
    );
    const midX = (minX + maxX) * 0.5;
    const midY = (minY + maxY) * 0.5;
    const cx = msg.width * 0.5;
    const cy = msg.height * 0.5;

    for (let i = 0; i < nodeCount; i += 1) {
      sx[i] = cx + (sx[i]! - midX) * scale;
      sy[i] = cy - (sy[i]! - midY) * scale;
    }

    order.sort((a, b) => depth[a]! - depth[b]!);

    const transfer: Transferable[] = [sx.buffer, sy.buffer, depth.buffer, order.buffer];
    (self as unknown as { postMessage: (d: unknown, t: Transferable[]) => void }).postMessage(
      { type: "frame", sx, sy, depth, order, radii },
      transfer,
    );
  }
};
