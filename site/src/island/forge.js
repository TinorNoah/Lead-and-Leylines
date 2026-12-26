// One worker for the whole page. Finished islands are kept, so the second scene that wants one gets it at once.
const done = new Map(),
  waiting = new Map();
let worker = null;

/** @returns {Promise<import("./isles").VoxelMesh | null>} */
export function forge(job) {
  const key = JSON.stringify(job);
  if (done.has(key)) return done.get(key);
  if (!worker) {
    worker = new Worker(new URL("./forge-worker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => {
      waiting.get(data.key)?.[0](data.mesh);
      waiting.delete(data.key);
    };
    worker.onerror = () => {
      for (const [k, [, fail]] of waiting) {
        done.delete(k);
        fail(new Error("The voxel worker stopped"));
      }
      waiting.clear();
      worker = null;
    };
  }
  const made = new Promise((resolve, reject) => waiting.set(key, [resolve, reject]));
  // Layers of the changelog are large and only used in one place, so only islands are kept.
  if (job.kind === "islet") done.set(key, made);
  worker.postMessage({ ...job, key });
  return made;
}
