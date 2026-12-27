// Builds voxel meshes off the main thread. See forge.js.
import { ISLETS, islet } from "./islets.js";
import { layer, cage } from "./strata.js";

const JOBS = {
  islet: ({ slug, night }) => islet(ISLETS.includes(slug) ? slug : "all", night),
  layer,
  cage,
};
onmessage = ({ data }) => {
  const g = JOBS[data.kind](data),
    mesh = g.mesh(0, 0, 0, g.sx, g.sy, g.sz);
  postMessage({ key: data.key, mesh }, mesh ? Object.values(mesh).map((a) => a.buffer) : []);
};
