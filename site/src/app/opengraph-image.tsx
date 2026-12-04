import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const NODES = [
  { x: 830, y: 185, r: 22, color: "#22d3ee" },
  { x: 960, y: 265, r: 19, color: "#d4a84f" },
  { x: 760, y: 315, r: 18, color: "#a78bfa" },
  { x: 895, y: 385, r: 16, color: "#22d3ee" },
  { x: 1045, y: 175, r: 14, color: "#a78bfa" },
  { x: 1065, y: 395, r: 15, color: "#d4a84f" },
  { x: 730, y: 455, r: 13, color: "#64ad62" },
  { x: 980, y: 485, r: 14, color: "#56bdd8" },
  { x: 910, y: 120, r: 12, color: "#e2b540" },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 5],
  [2, 6],
  [3, 7],
  [0, 8],
  [4, 8],
  [5, 7],
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#12191d",
          color: "#e8ece9",
          position: "relative",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", inset: 0 }}
        >
          {EDGES.map(([aIdx, bIdx], i) => {
            const a = NODES[aIdx]!;
            const b = NODES[bIdx]!;
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#425862"
                strokeWidth="2.5"
              />
            );
          })}
          {NODES.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.color}
              stroke="#192328"
              strokeWidth="4"
            />
          ))}
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            maxWidth: "640px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: 18, height: 18, backgroundColor: "#34454c" }} />
            <div style={{ width: 18, height: 18, backgroundColor: "#007190" }} />
            <div style={{ width: 18, height: 18, backgroundColor: "#e2b540" }} />
            <div style={{ width: 18, height: 18, backgroundColor: "#437742" }} />
            <span style={{ fontSize: 22, color: "#99aab2", marginLeft: 8 }}>
              NeoForge 1.21.1 Modpack
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, color: "#f3f6f4" }}>
              Lead &amp; Leylines
            </div>
            <div style={{ fontSize: 28, color: "#99aab2", lineHeight: 1.4 }}>
              Browse installed mods, trace dependency constellations, and inspect release diffs.
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px", fontSize: 22, color: "#d4a84f" }}>
            <span>Brass Ordinance</span>
            <span style={{ color: "#425862" }}>·</span>
            <span style={{ color: "#a78bfa" }}>Arcane Conduits</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
